/* Finds the radio song on YouTube. Gemini searches the web for the video; YouTube's own oEmbed page then has to confirm that
   the video exists, may be embedded, and carries the song's name. Only a checked video is returned, never Gemini's words. */
const MODELS = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"];
const env = k => (globalThis.Netlify ? Netlify.env.get(k) : process.env[k]) || "";
const clean = (s, n) => (s || "").normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .,'()&\u2019-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, n);
/* "Awaara Hoon" and "Awara Hun" are one song: compare the consonants only. */
const bones = w => w.replace(/ph/g, "f").replace(/w/g, "v").replace(/z/g, "j").replace(/[aeiouyh]/g, "").replace(/(.)\1+/g, "$1") || w[0];
const words = s => (s.toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g) || []).filter(w => !/^(the|a|an|of|and|song|film|movie|from|folk|traditional)$/.test(w));
export function matches(want, got) {
  const a = words(want.replace(/\(.*?\)/g, " ")).map(bones), b = new Set(words(got).map(bones)); if (!a.length) return 0;
  return a.filter(x => b.has(x)).length / a.length;
}
const BAD = /karaoke|reaction|instrumental|tutorial|remix|\bdj\b|status|ringtone|\bcover\b|slowed|lo-?fi|jukebox|non-?stop|dance practice/i;
const ids = s => [...String(s).matchAll(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^\s"']*&)?v=|embed\/|shorts\/))([\w-]{11})(?![\w-])/g)].map(m => m[1]);

async function ask(model, t, by, y, signal) {
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST", signal, headers: { "content-type": "application/json", "x-goog-api-key": env("GEMINI_API_KEY") },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: `Search the web for YouTube videos of this song: "${t}"${by ? ", " + by : ""} (known by ${y}). Prefer the original recording, from the record label or a film channel. List up to 6 full watch addresses, https://www.youtube.com/watch?v=..., one per line, exactly as found. Nothing else.` }] }],
      tools: [{ google_search: {} }], generationConfig: { maxOutputTokens: 1500, thinkingConfig: { thinkingLevel: "low" } }
    })
  });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(model + " " + r.status + " " + ((j.error && j.error.message) || "").slice(0, 400));
  const c = (j.candidates || [])[0] || {}, text = ((c.content || {}).parts || []).map(x => x.text || "").join("\n");
  const web = ((c.groundingMetadata || {}).groundingChunks || []).map(x => x.web).filter(w => w && /youtube/i.test(w.title + w.uri)).slice(0, 6);
  // The pages Google really opened come as redirect addresses; following one step shows the video.
  const real = await Promise.all(web.map(w => ids(w.uri).length ? w.uri : fetch(w.uri, { redirect: "manual", signal }).then(x => x.headers.get("location") || "").catch(() => "")));
  return [...new Set([...ids(real.join("\n")), ...ids(text)])].slice(0, 10);
}
async function check(id, t, by, signal) {
  const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id), { signal }); if (!r.ok) return null;
  const o = await r.json(), m = matches(t, o.title || ""); if (m < .6 || BAD.test(o.title)) return null;
  return { id, title: o.title, channel: o.author_name || "", score: m + matches(by || t, o.title + " " + o.author_name) / 2 };
}
const reply = (status, body, age) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...(age ? { "Netlify-CDN-Cache-Control": "public, durable, max-age=" + age, "Netlify-Vary": "query=q|by|y" } : {}) } });

export default async req => {
  const u = new URL(req.url).searchParams, t = clean(u.get("q"), 80), by = clean(u.get("by"), 80), y = parseInt(u.get("y"), 10);
  if (t.length < 2 || !(y >= 1890 && y <= 2100)) return reply(400, { id: null });
  if (!env("GEMINI_API_KEY")) return reply(503, { id: null, why: "nokey" });
  const signal = AbortSignal.timeout(20000); let asked = false; const why = [];
  for (const model of MODELS) {
    if (signal.aborted) break;
    try {
      const l = await ask(model, t, by, y, signal); asked = true;
      const ok = (await Promise.all(l.map(id => check(id, t, by, signal).catch(() => null)))).filter(Boolean).sort((a, b) => b.score - a.score);
      console.log("song:", t, "|", model, l.length, "found,", ok.length, "checked");
      if (ok.length) return reply(200, { id: ok[0].id, title: ok[0].title, channel: ok[0].channel }, 2592000);
      if (l.length) break;
    } catch (e) { console.log("song:", e.message); why.push(e.message); }
  }
  return reply(200, { id: null, why }, asked ? 86400 : 0);
};
export const config = { path: "/api/song", method: "GET", rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] } };
