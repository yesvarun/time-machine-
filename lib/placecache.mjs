/* The growing file of real places in the towns and villages around.
   The live copy is places.json on the branch "place-cache". The background search adds to it there, so new places reach the app without a new Netlify deploy.
   SEED is the copy that is used when GitHub cannot be reached. */
import SEED from "./placeseed.mjs";
const URL_ = "https://raw.githubusercontent.com/yesvarun/time-machine-/place-cache/places.json";
const KINDS = ["eat", "park", "fun", "market", "station", "landmark"];
const text = (s, n) => typeof s === "string" && s.length <= n && !/[<>{}\n]/.test(s), years = r => r == null || (Array.isArray(r) && r.length === 2 && r.every(Number.isInteger) && r[0] >= 1890 && r[0] <= r[1] && r[1] <= 2100);
const okPlace = q => q && text(q.name, 60) && q.name.length > 2 && KINDS.includes(q.kind) && text(q.addr, 80) && text(q.known, 120) && years(q.sure) && years(q.maybe) && (q.sure || q.maybe) && q.source && text(q.source.title, 80) && /^https?:\/\/[^\s"'<>]+$/.test(q.source.url || "");
/* [town, lat, lon, [[name, kind, address, sure, maybe, [source title, link], known for]]], the shape places.mjs uses. A bad row is dropped, never shown. */
export function readCache(j) {
  return (j && Array.isArray(j.towns) ? j.towns : []).filter(t => t && text(t.town, 60) && Array.isArray(t.at) && t.at.length === 2 && t.at.every(Number.isFinite) && Array.isArray(t.places))
    .map(t => [t.town, t.at[0], t.at[1], t.places.filter(okPlace).map(q => [q.name, q.kind, q.addr, q.sure, q.maybe, [q.source.title, q.source.url], q.known])]);
}
const seed = readCache(SEED); let kept = seed, until = 0;
export async function placeCache(ms = 1500) {
  if (Date.now() < until) return kept;
  try {
    const r = await fetch(URL_, { signal: AbortSignal.timeout(ms) }); if (!r.ok) throw new Error(r.status);
    const l = readCache(await r.json()); if (!l.length) throw new Error("empty");
    kept = l; until = Date.now() + 6e5;
  } catch (e) { console.log("place cache:", e.message); until = Date.now() + 6e4; }
  return kept;
}
