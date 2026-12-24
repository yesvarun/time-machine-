/* Real places around any spot on earth, for towns the hand-made list does not know.
   Wikipedia gives the known sights (often with a founding year); OpenStreetMap gives bazaars, stations, temples, parks and eating places.
   sure = years a source supports. maybe = it is there today, but no source says since when; the app marks these with a star. */
const N = 2026, UA = { "user-agent": "TimeMachine/1.0 (https://machinet.netlify.app)" };
const SINCE = { station: 1890, market: 1890, landmark: 1890, park: 1950, eat: 1995, fun: 1975 };   // how far back an undated place may be shown at all
const txt = s => String(s || "").replace(/[<>{}\n]/g, " ").replace(/\s+/g, " ").trim();
const km = (a, b, c, d) => { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

/* ---- Wikipedia ---- */
function wikiKind(title, desc) {
  if (/^(village|town|city|human settlement|census|tehsil|district|constituenc|municipal|administrative|sub-?division|area|suburb|neighbou?rhood|river|state|former|language|event|company)/i.test(desc) || /\b(district|tehsil|constituency|airport|air force|attack|battle|murder|massacre|bombing|people|list of|railway line|division|bypass|expressway|highway|cantonment board)\b|\bline$/i.test(title)) return "";
  const t = title + " | " + desc;
  return /railway station|junction station|train station|metro station/i.test(t) ? "station"
    : /\b(cinema|theatre|theater|stadium|shopping mall|amusement|circus|cricket ground)\b/i.test(t) ? "fun"
    : /\b(restaurant|dhaba|sweet shop|eatery|caf[eé]|bakery)\b/i.test(t) ? "eat"
    : /\b(bazaa?r|market|chowk|shopping street|mandi)\b/i.test(t) ? "market"
    : /\b(park|garden|zoo|bagh|lake|sanctuary)\b/i.test(t) ? "park"
    : /\b(fort|palace|mahal|haveli|clock tower|temple|mandir|gurdwara|gurudwara|mosque|masjid|church|cathedral|dargah|tomb|mausoleum|samadhi?|museum|monument|memorial|baoli|castle|shrine|library|college|town hall|gate|tower|monastery|abbey|bridge)\b/i.test(t) ? "landmark" : "";
}
const yearIn = s => { const m = /\b(?:built|established|opened|founded|constructed|inaugurated|completed|dates? (?:back )?(?:to|from)|laid|commissioned|started)\b[^.;]{0,70}?\b(1[0-9]\d\d|20[0-2]\d)\b/i.exec(s || ""); return m ? +m[1] : 0; };
async function fromWiki(la, lo, ms) {
  const api = q => fetch("https://en.wikipedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: "2", ...q }), { signal: AbortSignal.timeout(ms), headers: UA }).then(async r => { if (!r.ok) throw new Error("wiki " + r.status); return ((await r.json()).query || {}).pages || []; });
  const l = (await api({ generator: "geosearch", ggscoord: la + "|" + lo, ggsradius: "10000", ggslimit: "100", prop: "description|coordinates", colimit: "max" }))
    .map(x => ({ id: x.pageid, title: x.title, desc: x.description || "", kind: wikiKind(x.title, x.description || ""), at: (x.coordinates || [])[0] })).filter(x => x.kind && !CHAIN.test(x.title)).slice(0, 40);
  if (!l.length) return [];
  const text = {}, ask = ids => api({ pageids: ids.join("|"), prop: "extracts", exintro: "1", explaintext: "1", exlimit: "max", exchars: "700" }).then(p => p.forEach(x => text[x.pageid] = x.extract || "")).catch(() => {});
  await Promise.all([0, 20].map(i => l.slice(i, i + 20)).filter(x => x.length).map(x => ask(x.map(q => q.id))));
  return l.map(x => {
    const y = yearIn(text[x.id]), far = x.at ? Math.round(km(la, lo, x.at.lat, x.at.lon)) : 0;
    return { name: txt(x.title.replace(/ \([^)]*\)$/, "").replace(/, [^,]+$/, "")).slice(0, 60), kind: x.kind, addr: far > 2 ? "about " + far + " km from the centre" : "", known: txt(x.desc.replace(/ in .*/, "")).slice(0, 80), sure: y ? [Math.max(1890, y + 1), N] : null, maybe: y ? null : [/college|university|school|hospital/i.test(x.title) ? 1950 : SINCE[x.kind], N], d: far, src: { title: "Wikipedia", uri: "https://en.wikipedia.org/wiki/" + encodeURIComponent(x.title.replace(/ /g, "_")) } };
  }).filter(x => (x.sure || x.maybe)[0] <= N);
}

/* ---- OpenStreetMap ---- */
const FAITH = { sikh: "a gurdwara", hindu: "a temple", muslim: "a mosque", christian: "a church", buddhist: "a Buddhist temple", jain: "a Jain temple", jewish: "a synagogue" };
function osmKind(t) {
  if (t.railway === "station" || t.railway === "halt" || t.amenity === "bus_station") return "station";
  if (t.amenity === "marketplace") return "market";
  if (t.highway) return "market";
  if (/^(restaurant|fast_food|cafe|ice_cream)$/.test(t.amenity || "") || /^(confectionery|pastry|bakery)$/.test(t.shop || "")) return "eat";
  if (/^(cinema|theatre)$/.test(t.amenity || "") || t.shop === "mall") return "fun";
  if (/^(park|garden)$/.test(t.leisure || "") || t.tourism === "zoo") return "park";
  return "landmark";
}
const CHAIN = /domino|pizza hut|kfc|mc ?donald|subway|burger king|caf[eé] coffee day|starbucks|barista|baskin|haldiram|wow momo|big ?ba[sz]aa?r|sagar ratna|saloon|salon|marriage|palace resort|gym\b|hostel|new morinda/i, PLAIN = /^(the )?(public |city |main |old |new |[a-z] |sweets and )?(park|garden|restaurant|market|mall|dhaba|caf[eé]|temple|mandir|shiv mandir|gurudwara( sahib)?|gurdwara( sahib)?|mosque|masjid|church|school|library|sweet shop|fast food|bus stand|bus stop|playground)$/i;
const MIRRORS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
async function fromOverpass(la, lo, ms) {
  const a = (r => `(around:${r},${la},${lo})`), q = `[out:json][timeout:${Math.round(ms / 1000)}];(nwr${a(9000)}[railway~"^(station|halt)$"][name];nwr${a(5000)}[amenity~"^(marketplace|bus_station|cinema|theatre)$"][name];nwr${a(9000)}[historic][name];nwr${a(9000)}[tourism~"^(attraction|museum|zoo)$"][name];nwr${a(4000)}[amenity=place_of_worship][name];nwr${a(4000)}[leisure~"^(park|garden)$"][name];nwr${a(3000)}[amenity~"^(restaurant|fast_food|cafe)$"][name];nwr${a(3500)}[shop~"^(confectionery|pastry|bakery|mall)$"][name];way${a(3500)}[highway][name~"baza+r|chowk|mandi|market|mall road|ਬਜ਼ਾਰ|बाज़ार",i];);out center tags 400;`;
  const one = async (u, wait) => { await new Promise(k => setTimeout(k, wait)); const r = await fetch(u + "?" + new URLSearchParams({ data: q }), { signal: AbortSignal.timeout(ms - wait), headers: { ...UA, accept: "application/json, */*", referer: "https://machinet.netlify.app/" } }); if (!r.ok) throw new Error(new URL(u).host + " " + r.status); const j = await r.json(); if (!(j.elements || []).length) throw new Error("empty"); return j.elements; };
  return Promise.any(MIRRORS.map((u, i) => one(u, i * 1500)));
}
async function fromNominatim(la, lo, ms) {      // beside it, as Overpass is often down: small searches, one a second as its rules ask
  const out = [], end = Date.now() + ms, b = .07;
  for (const [q, tag] of [["bazar", { amenity: "marketplace" }], ["[restaurant]", { amenity: "restaurant" }], ["[park]", { leisure: "park" }], ["[cinema]", { amenity: "cinema" }], ["dhaba", { amenity: "restaurant" }], ["sweets", { shop: "confectionery" }], ["railway station", { railway: "station" }], ["gurudwara", { amenity: "place_of_worship", religion: "sikh" }], ["mandir", { amenity: "place_of_worship", religion: "hindu" }], ["chowk", { amenity: "marketplace" }], ["fort", { historic: "fort" }]]) {
    if (Date.now() > end - 1200) break;
    try {
      const r = await fetch("https://nominatim.openstreetmap.org/search?" + new URLSearchParams({ q, format: "jsonv2", addressdetails: "1", limit: "20", bounded: "1", viewbox: [lo - b, la + b, lo + b, la - b].join(), "accept-language": "en" }), { signal: AbortSignal.timeout(Math.max(500, end - Date.now())), headers: UA });
      for (const o of r.ok ? await r.json() : []) if (o.name && !(o.category === "highway" && !/bazar|chowk/.test(q)) && !["boundary", "waterway"].includes(o.category) && (o.category !== "place" || /bazar|chowk/.test(q)) && !(o.category === "shop" && !/sweets|dhaba/.test(q))) out.push({ type: o.osm_type, id: o.osm_id, lat: +o.lat, lon: +o.lon, tags: { ...tag, "name:en": o.name, "addr:street": (o.address || {}).road, "addr:suburb": (o.address || {}).suburb } });
    } catch (e) { break; }
    await new Promise(k => setTimeout(k, 1050));
  }
  return out;
}
let over = 1;
async function fromOsm(la, lo, ms) {
  const [a, b] = await Promise.all([fromOverpass(la, lo, ms).catch(e => { console.log("overpass:", (e.errors || [e]).map(x => x.message).join("; ")); over = 0; return []; }), fromNominatim(la, lo, ms)]), l = [...a, ...b];
  return l.map(o => {
    const t = o.tags || {}, at = o.center || o, kind = osmKind(t), y = +(/\b(1[5-9]\d\d|20[0-2]\d)\b/.exec(t.start_date || "") || [])[1] || 0, far = Math.round(km(la, lo, at.lat, at.lon));
    let name = txt(t["name:en"] || t.name).replace(/\s*\([^)]*\)|[\u2122\u00ae]/g, "").trim();
    if (kind === "station" && t.railway && name && !/station/i.test(name)) name += " railway station";
    if (/^(service |link )?road$/i.test(t["addr:street"] || "") || t["addr:street"] === (t["name:en"] || t.name)) t["addr:street"] = "";
    if (!name || name.length < 4 || name.length > 60 || !/[a-z]{3}/i.test(name) || CHAIN.test(name) || PLAIN.test(name)) return null;
    if (/\b(road|street|marg|lane|gali)$/i.test(name) && kind !== "market") return null;
    if (t.highway && !/baza+r|chowk|mandi|market|mall road/i.test(name)) return null;
    return { name, kind, addr: txt([t["addr:street"], t["addr:suburb"] || t["addr:neighbourhood"]].filter(Boolean).join(", ") || (far > 2 ? "about " + far + " km from the centre" : "")).slice(0, 80), known: t.amenity === "place_of_worship" ? FAITH[t.religion] || "a place of worship" : t.amenity === "bus_station" ? "bus stand" : txt(t.cuisine || "").replace(/[_;]/g, " ").slice(0, 50), sure: y ? [Math.max(1890, y + 1), N] : [2024, N], maybe: y ? null : [t.amenity === "bus_station" ? 1955 : SINCE[kind], N], d: far, src: { title: "OpenStreetMap", uri: "https://www.openstreetmap.org/" + o.type + "/" + o.id } };
  }).filter(Boolean);
}

const flat = s => s.toLowerCase().replace(/railway station|junction|sahib|shri|sri|the /g, "").replace(/[^a-z0-9]+/g, "");
const KEEP = { eat: 14, market: 14, landmark: 18, park: 8, fun: 8, station: 5 };
export async function nearby(la, lo, ms = 9000) {
  const [w, o] = await Promise.allSettled([fromWiki(la, lo, Math.min(ms, 7000)), fromOsm(la, lo, ms)]), left = { ...KEEP }, seen = new Set(), out = [];
  for (const r of [w, o]) if (r.status === "rejected") console.log("nearby:", r.reason.message);
  for (const x of [...(w.value || []), ...(o.value || []).sort((a, b) => a.d - b.d)]) { const k = flat(x.name).replace(/junction|railway|cinema|road$/g, ""); if (!k || seen.has(k) || !left[x.kind]) continue; seen.add(k); left[x.kind]--; out.push(x); }
  return { places: out, wiki: (w.value || []).length, osm: (o.value || []).length, overpass: over };
}
/* A street or park named after someone cannot be older than his fame. */
export const tooNew = (name, y) => (y < 1931 && /bhagat singh|udham singh/i.test(name)) || (y < 1948 && /gandhi|nehru|ambedkar|patel|subhash|bose|azad|tilak|shaheed|rajendra|shastri/i.test(name)) || (y < 1984 && /indira|sanjay|rajiv|kalpana|vajpayee|kalam/i.test(name));
