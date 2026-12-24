/* Real places for the man's day. Nothing here is guessed.
   [name, kind, address, sure, maybe, source]. sure = years a source supports. maybe = wider years for a place that is on the map today but whose starting year no source gives. */
import { kmApart } from "./halls.mjs";
import { placeCache } from "./placecache.mjs";
const osm = ["OpenStreetMap", "https://www.openstreetmap.org/"], wp = t => ["Wikipedia", "https://en.wikipedia.org/wiki/" + t], N = 2026;
const jd = ["Justdial", "https://www.justdial.com/Rampura-Phul/Sweet-Shops-in-Pitho/nct-10465567"], guide = ["Bathinda Online", "https://www.bathindaonline.in/guide/tourist-spots-in-bathinda"], trip = ["Tripadvisor", "https://www.tripadvisor.com/Attraction_Review-g1023971-d6501294-Reviews-Dhobi_Bazaar-Bathinda_Bathindar_District_Punjab.html"];
const TOWNS = [
  ["Rampura Phul", 30.27, 75.24, [
    ["Rampura Phul railway station", "station", "Railway Road", [1906, N], [1890, N], ["FIBIS, Rajpura-Bhatinda Railway", "https://wiki.fibis.org/w/Rajpura-Bhatinda_Railway"]],
    ["Main Chowk", "market", "", [2020, N], [1950, N], osm], ["Kachery Bazar", "market", "off Main Chowk", [2020, N], [1950, N], osm], ["Bank Bazaar", "market", "Bank Bazaar Street", [2020, N], [1955, N], osm], ["Phul Bazaar Road", "market", "north of Main Chowk", [2020, N], [1950, N], osm],
    ["Public Library", "landmark", "Main Chowk", [2020, N], [1975, N], osm], ["Guru Nanak Park", "park", "near the railway station", [2020, N], [1975, N], osm], ["Grain Market Park", "park", "Grain Market", [2020, N], [1980, N], osm], ["Rampura Phul Bus Stand", "station", "Bus Stand Road", [2020, N], [1965, N], osm],
    ["Garg Sweets", "eat", "Kachery Bazar", [2022, N], [2000, N], jd], ["Ram Bikaner Misthan Bhandar", "eat", "Bank Bazaar Road", [2022, N], [2000, N], jd], ["V K Sweet Corner", "eat", "Railway Road", [2022, N], [2000, N], jd]]],
  ["Bathinda", 30.21, 74.94, [
    ["Qila Mubarak", "landmark", "Old City", [1890, N], 0, wp("Qila_Mubarak,_Bathinda")], ["Bathinda Junction railway station", "station", "Railway Road", [1890, N], 0, wp("Bathinda_Junction_railway_station")],
    ["Dhobi Bazaar", "market", "Old City, near Qila Mubarak", [2013, N], [1947, N], trip], ["Sirki Bazar", "market", "Old City", [2020, N], [1955, N], osm], ["Kikar Bazar", "market", "Old City", [2020, N], [1955, N], osm],
    ["Rose Garden", "park", "near the thermal plant", [1980, N], 0, ["Bathinda Online", "https://www.bathindaonline.in/guide/the-nightingale-rose-garden-in-bathinda"]], ["Bir Talab Zoo", "fun", "Bir Talab, about 6 km from the city", [1979, N], 0, ["Bathinda Online", "https://www.bathindaonline.in/guide/bir-talab-zoo-in-bathinda"]],
    ["Chetak Park", "park", "Bathinda Cantonment", [2016, N], [1990, N], guide], ["Children's Park", "park", "Civil Lines", [2020, N], [1985, N], osm],
    ["Amrik Dhaba", "eat", "Main Road, near Shiv Mandir, Mehna Chowk", [1979, N], 0, ["Zomato, listed as Since 1978", "https://www.zomato.com/bathinda/amrik-dhaba-since-1978-mehna-chowk"]], ["Manoj Sweets", "eat", "Dhobi Bazaar", [2016, N], [1990, N], trip], ["Mani Dhaba", "eat", "opposite Street 19, Ajit Road, Mehna Chowk", [2020, N], [2010, N], ["Zomato", "https://www.zomato.com/bathinda/mani-dhaba-mehna-chowk/reviews"]],
    ["Holiday Home restaurant", "eat", "Mall Road", [2020, N], [2000, N], osm], ["Shyam Dhaba", "eat", "GT Road", [2020, N], [2005, N], osm], ["Mittal City Mall", "fun", "Goniana Road", [2012, N], 0, ["MyBathinda", "https://www.mybathinda.com/cinema-halls/"]]]],
  ["Ludhiana", 30.91, 75.85, [
    ["Ghanta Ghar (Clock Tower)", "landmark", "Chaura Bazaar", [1907, N], 0, ["The Tribune", "https://www.tribuneindia.com/news/archive/community/ludhiana-s-legacy-in-a-shambles-224339/"]], ["Chaura Bazaar", "market", "Old City", [1890, N], 0, ["Open Travel Guide", "https://opentravelguide.com/india/punjab/ludhiana/history/ghanta-ghar-clock-tower/"]],
    ["Ludhiana Junction railway station", "station", "Railway Road", [1890, N], 0, wp("Ludhiana_Junction_railway_station")], ["Nehru Rose Garden", "park", "Civil Lines", [1968, N], 0, ["Trip.com guide", "https://in.trip.com/travel-guide/attraction/ludhiana-15107/tourist-attractions/type-performances-70-51"]], ["Lodhi Fort", "landmark", "Old City", [1890, N], 0, ["The Tribune", "https://www.tribuneindia.com/news/archive/community/ludhiana-s-legacy-in-a-shambles-224339/"]]]],
  ["Patiala", 30.33, 76.39, [
    ["Baradari Gardens", "park", "near Sheranwala Gate", [1890, N], 0, ["Wikivoyage", "https://en.wikivoyage.org/wiki/Patiala"]], ["Sheesh Mahal", "landmark", "Moti Bagh", [1890, N], 0, ["Apna Patiala", "https://www.apnapatiala.com/patiala/tourist-destinations/"]],
    ["Qila Mubarak", "landmark", "Old City", [1890, N], 0, wp("Patiala")], ["Adalat Bazaar", "market", "Old City, by Qila Mubarak", [1890, N], 0, wp("Patiala")]]],
  ["Amritsar", 31.63, 74.87, [
    ["Bharawan Da Dhaba", "eat", "near Town Hall", [1913, N], 0, ["Curly Tales", "https://curlytales.com/pre-independence-eateries-in-india-that-are-still-around-and-a-visit-is-warranted/"]], ["Kesar Da Dhaba", "eat", "Chowk Passian, near Telephone Exchange", [1948, N], 0, wp("Kesar_Da_Dhaba")],
    ["Golden Temple", "landmark", "Old City", [1890, N], 0, wp("Golden_Temple")], ["Jallianwala Bagh", "park", "near the Golden Temple", [1890, N], 0, wp("Jallianwala_Bagh")], ["Amritsar railway station", "station", "GT Road", [1890, N], 0, wp("Amritsar_Junction_railway_station")]]]
];
const same = (a, b) => (a || "").toLowerCase() === b.toLowerCase(), within = (r, y) => !!r && y >= r[0] && y <= r[1];

/* The hand-made list above plus the growing cache. The same place in both: the cache wins, being newer. */
function joined(extra) {
  const out = TOWNS.map(t => [...t.slice(0, 3), [...t[3]]]);
  for (const t of extra) {
    let o = out.find(x => same(x[0], t[0])); if (!o) out.push(o = [t[0], t[1], t[2], []]);
    for (const q of t[3]) { const i = o[3].findIndex(x => same(x[0], q[0])); if (i < 0) o[3].push(q); else o[3][i] = q; }
  }
  return out;
}
/* His own town (or the nearest one, for a village), and one town he may travel to: a different one for each man. */
function listed(y, p, extra, seed, hallTown) {
  const towns = joined(extra), home = towns.find(t => same(p.name, t[0])), at = p.at || (home && [home[1], home[2]]); if (!at) return [];
  const near = towns.map(t => ({ t, km: same(p.name, t[0]) ? 0 : Math.round(kmApart(at[0], at[1], t[1], t[2])), l: t[3].filter(q => within(q[3], y) || within(q[4], y)) })).filter(x => x.l.length && x.km <= 40).sort((a, b) => a.km - b.km);
  const own = near.filter(x => x.km < 9).slice(0, 1), far = near.filter(x => !own.includes(x)), big = far.filter(x => x.l.length > 2 || same(hallTown, x.t[0])), trips = big.length ? big : far;
  const trip = trips.length ? [trips[seed % trips.length]] : [];
  return [...own, ...trip].flatMap(({ t, km, l }) => l.map(q => ({ name: q[0], kind: q[1], addr: q[2], town: t[0], km, sure: within(q[3], y), src: { title: q[5][0], uri: q[5][1] }, known: q[6] || "" })));
}

/* Anywhere else: places near the spot that Wikidata dates to that year. */
const TYPES = { eat: "Q11707 Q30022 Q212198", park: "Q22698 Q22746 Q1107656 Q167346", fun: "Q24354 Q43501 Q194195 Q483110 Q570116 Q1060829 Q153562 Q33506 Q207694", market: "Q330284 Q216107 Q11315 Q174782", landmark: "Q57831 Q1785071 Q16560 Q4989906 Q751876 Q7075" };
const UA = { "user-agent": "TimeMachine/1.0 (https://machinet.netlify.app)" };
async function wikidataPlaces(y, p, ms, radius) {
  const kinds = Object.entries(TYPES).flatMap(([k, l]) => l.split(" ").map(q => `(wd:${q} "${k}")`)).join(" ");
  const q = `SELECT ?i ?iLabel ?k ?n (MIN(YEAR(?o)) AS ?a) (MIN(YEAR(?c)) AS ?z) (SAMPLE(?ad) AS ?d) WHERE { VALUES (?t ?k) { ${kinds} } SERVICE wikibase:around { ?i wdt:P625 ?loc. bd:serviceParam wikibase:center "Point(${p.at[1]} ${p.at[0]})"^^geo:wktLiteral; wikibase:radius "${radius}". } ?i wdt:P31 ?t; wikibase:sitelinks ?n; wdt:P1619|wdt:P571 ?o. OPTIONAL { ?i wdt:P576|wdt:P3999 ?c } OPTIONAL { ?i wdt:P6375 ?ad } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,mul,fr,de,es,it,nl,pt" } } GROUP BY ?i ?iLabel ?k ?n ORDER BY DESC(?n) LIMIT 150`;
  const r = await fetch("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(q), { signal: AbortSignal.timeout(ms), headers: { ...UA, accept: "application/sparql-results+json" } });
  if (!r.ok) throw new Error("wikidata " + r.status);
  const seen = {};
  return (await r.json()).results.bindings.map(b => ({ name: b.iLabel && b.iLabel.value, kind: b.k.value, a: b.a ? +b.a.value : 9999, z: b.z ? +b.z.value : 9999, addr: (b.d && b.d.value) || "", town: p.name, km: 0, sure: true, src: { title: "Wikidata", uri: b.i.value.replace(/^http:/, "https:") } }))
    .filter(x => x.name && !/^Q\d+$/.test(x.name) && x.a < y && x.z > y && (x.a >= 1700 || !/eat|fun/.test(x.kind)) && !seen[x.name] && (seen[x.name] = 1));
}
/* For recent years only: named places on today's OpenStreetMap, one request at a time as its rules ask. */
async function mapPlaces(p, ms) {
  const out = [], [la, lo] = p.at, end = Date.now() + ms;
  for (const [q, kind] of [["restaurant", "eat"], ["park", "park"], ["marketplace", "market"], ["mall", "fun"]]) {
    if (Date.now() > end - 1200) break;
    try {
      const r = await fetch("https://nominatim.openstreetmap.org/search?" + new URLSearchParams({ q, format: "jsonv2", addressdetails: "1", limit: "8", bounded: "1", viewbox: [lo - .04, la + .04, lo + .04, la - .04].join(), "accept-language": "en" }), { signal: AbortSignal.timeout(Math.max(500, end - Date.now())), headers: UA });
      for (const o of r.ok ? await r.json() : []) if (o.name && !/^(the )?(public )?(park|garden|restaurant|market|mall|dhaba|cafe)$/i.test(o.name) && !out.some(x => x.name === o.name)) out.push({ name: o.name, kind, addr: [(o.address || {}).road, (o.address || {}).suburb].filter(Boolean).join(", "), town: p.name, km: 0, sure: true, src: { title: "OpenStreetMap", uri: "https://www.openstreetmap.org/" + o.osm_type + "/" + o.osm_id } });
    } catch (e) { break; }
    await new Promise(k => setTimeout(k, 1050));
  }
  return out;
}

/* Up to ten places, mixed in kind, a different mix for each man. */
export async function findPlaces(d, m, y, p, v, hall, ms = 7000) {
  const seed = d * 7 + m * 31 + y + v * 13;
  let all = listed(y, p, await placeCache(), seed, hall && hall.town); const trip = all.find(x => x.km > 8);
  if (hall && hall.km <= 40 && (hall.km < 9 || !trip || same(trip.town, hall.town))) all.push({ name: hall.hall, kind: "fun", addr: hall.addr || "", town: hall.town, km: hall.km < 9 ? 0 : hall.km, sure: hall.sure, src: hall.src, cinema: true });
  if (p.at && all.filter(x => !x.km).length < 5) {
    // The wide search is too slow in the middle of a huge city, so a narrow one runs beside it.
    const wd = km => wikidataPlaces(y, p, ms, km).catch(e => (console.log("places:", km, e.message), []));
    const [wide, close, b] = await Promise.all([wd(8), wd(.8), y >= 2020 ? mapPlaces(p, ms) : []]), a = wide.length ? wide : close;
    for (const x of [...a, ...b]) if (!all.some(z => same(z.name, x.name))) all.push(x);
  }
  const by = {};
  for (const x of all) (by[(x.km ? "far " : "") + x.kind] = by[(x.km ? "far " : "") + x.kind] || []).push(x);
  const out = [], ORDER = ["eat", "park", "fun", "market", "station", "landmark"], rank = k => (k.startsWith("far") ? 10 : 0) + ORDER.indexOf(k.replace("far ", "")), turn = Object.keys(by).sort((a, b) => rank(a) - rank(b));
  for (const k of turn) { const l = by[k].slice(0, 12), s = seed % l.length; by[k] = [...l.slice(s), ...l.slice(0, s)].sort((a, b) => (b.cinema || 0) - (a.cinema || 0)); }
  for (let i = 0; i < 5 && out.length < 11; i++) for (const k of turn) if (by[k][i] && out.length < 11 && (!by[k][i].km || out.filter(x => x.km).length < 5)) out.push(by[k][i]);
  return out;
}

const flat = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim(), short = n => flat(n.replace(/\s*\(.*\)|,.*$/g, "").replace(/ (railway station|restaurant|bus stand)$/i, ""));
/* The listed places one moment names, the one he is "at" first. */
function spots(k, places) {
  const t = " " + flat(k.text) + " ", at = places[+k.at - 1];
  const named = x => t.includes(" " + flat(x.name) + " ") || (t.includes(" " + short(x.name) + " ") && !(x.kind === "station" && flat(x.town).startsWith(short(x.name)) && !/ station | platform /.test(t)));   // "Rampura Phul" alone means the town
  const hit = places.filter(named), l = [...new Set([...(at ? [at] : []), ...hit])];
  return l.filter(x => x === at || !l.some(z => z !== x && flat(z.addr).includes(short(x.name))));   // "Public Library at Main Chowk" is one place
}
export const namedCount = (day, places) => new Set(day.flatMap(k => k && typeof k === "object" ? spots({ text: k.text }, places) : [])).size;
/* Replace the AI's numbers with the real records, each with a map link, shown once in the day. */
export function pinPlaces(day, places) {
  const done = new Set();
  for (const k of day) {
    if (!k || typeof k !== "object") continue;
    const l = spots(k, places).filter(x => !done.has(x)).slice(0, 2); delete k.at; delete k.places; l.forEach(x => done.add(x));
    if (l.length) k.places = l.map(x => ({ name: x.name, addr: [x.addr, x.town].filter((s, i, a) => s && !(i && flat(a[0]).includes(flat(s)))).join(", "), sure: x.sure, src: x.src, map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([x.name, x.addr.replace(/^(near|off|opposite|about|north of) .*/i, ""), x.town].filter(Boolean).join(", ")) }));
  }
}
