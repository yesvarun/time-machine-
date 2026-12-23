// Time Machine: writes one "page" of history with Google Gemini (key: GEMINI_API_KEY in Netlify).
// The browser sends only a date and a place, so nobody can use this address to run their own prompts.
const MODELS = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"]; // best first; steps down when a free limit is used up
const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const KEY_HELP = "Gemini key missing or wrong. In Netlify: machinet \u2192 Environment variables \u2192 GEMINI_API_KEY, then Trigger deploy.";

const env = k => (globalThis.Netlify ? Netlify.env.get(k) : process.env[k]) || "";
const placeParts = p => [p.name, p.district, p.state, p.country].filter((x, i, l) => x && l.indexOf(x) === i);
const clean = s => (s || "").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .,'()\u2019-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 60);

/* The 12 meters change with the era and the country, so 1890 never asks for a Prime Minister of India. */
function meterLabels(d,m,y,p){
  const n=y*10000+m*100+d, L=[];
  const india=p.cc==="in"||((p.cc==="pk"||p.cc==="bd")&&n<19470815);   // one British India before Partition
  if(india){
    const st=p.state||"State";
    if(n<19470815) L.push("Viceroy of India","Province or princely state, and its ruler / governor","British monarch");
    else if(n<19500126) L.push("Prime Minister of India",st+" premier / status","Governor-General of India");
    else L.push("Prime Minister of India",st+" CM / status","President of India");
    L.push("Gold (10g)", y<1930?"Wheat (1 maund)":"Petrol (1 litre)", "\u20B91 could buy", n<19470815?"\u00A31 \u2192 rupees":"USD\u2192INR", "India population");
  }else{
    const c=p.country||"the country";
    L.push("Head of government, "+c,"Local / regional leader","Head of state, "+c,"Gold (10g, local money)", y<1930?"Wheat or bread price":"Petrol (1 litre)","1 unit of local money could buy","US dollar rate",c+" population");
  }
  L.push(y<1913?"Popular stage show / fair":"Top film in cinemas", y<1927?"Popular song / folk tune":"Song on the radio", india?"Cricket / sport note":"Sport note", "Everyday tech");
  return L;
}

/* Checked local history, so the AI does not have to guess. */
function localFacts(p,y){
  if(p.cc==="in" && /bathinda/i.test(p.district) && /^(rampura|phul)\b/i.test(p.name))
    return y<1948 ? "Known fact: this area was in the princely state of Nabha (a Phulkian state), not Patiala and not British Punjab. "
         : y<1957 ? "Known fact: this area, formerly Nabha State, was in PEPSU from 1948 until PEPSU merged into Punjab in November 1956. " : "";
  return "";
}

function buildPrompt(d,m,y,recent,p){
  const where=placeParts(p).join(", ");
  const british=y<1947&&(p.cc==="pk"||p.cc==="bd");
  const inPunjab=(p.cc==="in"||british) && /punjab/i.test(p.state||"");
  const region=(p.state||p.district||p.country||"region").toUpperCase();
  const india=(p.cc==="in"||british)
    ? "Name the place's real status then: British India province, princely state, or Indian state with the borders of that year. "
    : "Name the country, ruler and borders as they really were that year. ";
  const punjab=inPunjab
    ? "Punjab context matters (e.g. Phulkian princely states and British Punjab pre-1947, canal colonies, Gadar and Gurdwara reform movements, Partition, PEPSU pre-1956, undivided Punjab pre-1966, Green Revolution, militancy years, farm movements): reflect it when relevant. "
    : "";
  return `You are the archive engine of a retro "Time Machine".
Place: ${where}.
Target date: ${d} ${MONTHS[m-1]} ${y}.
${recent?"This date is recent. Verify key facts with web search if you have it; leave out anything you are not sure of, and never guess who holds an office or a price: write \"not recorded\".":"Use your historical knowledge; approximate figures with ~ where exact daily data is unknown. If the exact day or place is obscure, describe that district, region, month or period honestly. Never invent a specific local event, name or number; write \"not recorded\" if unknown."}
Give the true feel of THAT time in THAT place: local first, then district/region, national, world, plus era colour. ${localFacts(p,y)}${india}${punjab}Politics, world and sport items must be real events you are confident happened close to that date (check the year and who toured whom); otherwise describe ordinary conditions instead. Mention only things, technology, films, radio and institutions that existed by that date.

Respond with ONLY valid JSON, no markdown, no preamble. Be brief — every string short. Schema:
{
 "overview": "2 sentences: what life felt like around that date in this place",
 "vibe": "max 6 word era stamp",
 "clippings": [ 6 items, each {"tag":"LOCAL|${region}|NATIONAL|WORLD|POLITICS|CINEMA|CULTURE|SPORT|SOCIETY","headline":"max 8 words","body":"max 16 words, period-accurate","source":"outlet that existed then and served this place${inPunjab?(y<1947?", e.g. The Tribune (Lahore), Civil & Military Gazette, Khalsa Akhbar":", e.g. The Tribune, Ajit, Milap, All India Radio, Doordarshan"):""}"} — must include at least one local/regional, one national politics, one entertainment/culture, one world, one sport/society ],
 "params": [ 12 items, each {"label":"...","value":"very short"} — exactly these: ${meterLabels(d,m,y,p).join("; ")} ]
}`;
}

/* Forgiving JSON parser: repairs replies cut off mid-stream */
function parseLoose(s) {
  s = (s || "").replace(/```json|```/g, "").trim();
  const start = s.indexOf("{"); if (start < 0) return null;
  s = s.slice(start);
  for (let cut = s.lastIndexOf("}"); cut > 0; cut = s.lastIndexOf("}", cut - 1)) {
    const t = s.slice(0, cut + 1), n = c => t.split(c).length - 1;
    try { return JSON.parse(t + "]".repeat(Math.max(0, n("[") - n("]"))) + "}".repeat(Math.max(0, n("{") - n("}")))); } catch (e) {}
  }
  return null;
}

const reply = (status, body, headers = {}) => new Response(JSON.stringify(body),
  { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });

async function gemini(model, prompt, search, signal) {
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": env("GEMINI_API_KEY") },
    signal,
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 6000, thinkingConfig: { thinkingLevel: "low" }, ...(search ? {} : { responseMimeType: "application/json" }) },
      ...(search ? { tools: [{ google_search: {} }] } : {})
    })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return { status: r.status, msg: (j.error && j.error.message) || "" };
  const c = (j.candidates || [])[0] || {};
  const page = parseLoose(((c.content || {}).parts || []).filter(x => !x.thought).map(x => x.text || "").join(""));
  return page && Array.isArray(page.clippings) ? { page, g: c.groundingMetadata } : { status: 0, msg: "unreadable reply" };
}

/* Start with the best model. If it fails, or is still thinking after HEDGE ms, start the next one too; first good page wins.
   Netlify drops a request that stays silent for about half a minute, so everything ends by LIMIT. */
const HEDGE = +env("HEDGE_MS") || 5000, LIMIT = +env("LIMIT_MS") || 24000;
function race(tries, prompt) {
  return new Promise(resolve => {
    const t0 = Date.now(), out = { limited: false }, stop = [];
    let i = 0, open = 0, left = tries, again = [], done = false, hedge;
    const finish = x => { if (done) return; done = true; clearTimeout(hedge); clearTimeout(limit); stop.forEach(c => c.abort()); resolve({ ...out, ...x }); };
    const limit = setTimeout(finish, LIMIT, {});
    const next = () => {
      clearTimeout(hedge); if (done) return;
      if (i >= left.length) {                        // all tried: go round again with the ones that were only busy
        if (open) return;
        if (!again.length) return finish({ limited: true });
        if (Date.now() - t0 > LIMIT - 6000) return finish({});
        left = again; again = []; i = 0; hedge = setTimeout(next, 1000); return;
      }
      const [model, search] = left[i++], c = new AbortController(); stop.push(c); open++;
      gemini(model, prompt, search, c.signal).catch(e => ({ status: 0, msg: "connection: " + e.message })).then(r => {
        open--; if (done) return;
        const by = model + (search ? "+search " : " ") + (Date.now() - t0) + "ms";
        console.log(by, r.page ? "ok" : r.status + " " + r.msg.slice(0, 200));
        if (r.page) return finish({ win: { ...r, by } });
        if (!search && (r.status === 401 || r.status === 403 || /api key/i.test(r.msg))) return finish({ badKey: true });
        if (r.status !== 429 && !search) again.push([model, search]);   // 429 = this model's free limit is used up
        next();
      });
      hedge = setTimeout(next, HEDGE);
    };
    next();
  });
}

export default async req => {
  const u = new URL(req.url).searchParams, int = k => parseInt(u.get(k), 10);
  const d = int("d"), m = int("m"), y = int("y"), date = new Date(Date.UTC(y, m - 1, d));
  if (!(y >= 1890) || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d || date > Date.now() + 864e5) return reply(400, { error: "That date is outside the machine's range." });
  const p = { name: clean(u.get("n")), district: clean(u.get("t")), state: clean(u.get("s")), country: clean(u.get("c")), cc: /^[a-z]{2}$/.test(u.get("cc") || "") ? u.get("cc") : "" };
  if (!p.name) return reply(400, { error: "Choose a place first." });
  if (!env("GEMINI_API_KEY")) return reply(503, { error: KEY_HELP });

  const recent = y >= 2025, prompt = buildPrompt(d, m, y, recent, p);
  const tries = MODELS.map(x => [x, false]); if (recent) tries.unshift([MODELS[0], true]);
  const { win, badKey, limited } = await race(tries, prompt);
  if (win) {
    const o = { overview: win.page.overview, vibe: win.page.vibe, clippings: win.page.clippings, params: win.page.params };
    const src = ((win.g && win.g.groundingChunks) || []).map(x => x.web).filter(Boolean).slice(0, 6).map(w => ({ uri: w.uri, title: w.title }));
    if (src.length) { o.sources = src; o.searchHtml = (win.g.searchEntryPoint || {}).renderedContent; }
    else if (recent) o.unchecked = true;
    // The same date and place is served from Netlify's cache, so it costs no Gemini quota.
    return reply(200, o, { "x-page-by": win.by, "Netlify-CDN-Cache-Control": "public, durable, max-age=" + (recent ? 86400 : 2592000), "Netlify-Vary": "query=d|m|y|n|t|s|c|cc" });
  }
  if (badKey) return reply(503, { error: KEY_HELP });
  return limited ? reply(429, { error: "Gemini's free limit is used up for now. Try again in a minute; if it repeats, tomorrow." })
                 : reply(502, { error: "Gemini is very busy right now. Try again in a few minutes.", retry: true });
};

export const config = { path: "/api/page", method: "GET", rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] } };
