/* Finds the radio song with YouTube's own search (free, 100 searches a day; every answer is kept for a month).
   Key: YOUTUBE_API_KEY in Netlify. A video is used only if it may be embedded and carries the song's name. */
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
const plain = s => String(s || "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

async function find(t, by) {
  const q = new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", maxResults: "15", regionCode: "IN", q: t + " " + by, key: env("YOUTUBE_API_KEY") || env("GEMINI_API_KEY") });
  const r = await fetch("https://www.googleapis.com/youtube/v3/search?" + q, { signal: AbortSignal.timeout(8000) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(r.status + " " + ((j.error && j.error.message) || "").slice(0, 300));
  return (j.items || []).map((x, i) => {
    const title = plain(x.snippet.title), channel = plain(x.snippet.channelTitle), m = matches(t, title);
    return { id: x.id.videoId, title, channel, m, score: m + matches(by || t, title + " " + channel + " " + plain(x.snippet.description)) / 2 - i / 30 };
  }).filter(x => x.id && x.m >= .6 && !BAD.test(x.title)).sort((a, b) => b.score - a.score);
}
const reply = (status, body, age) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...(age ? { "Netlify-CDN-Cache-Control": "public, durable, max-age=" + age, "Netlify-Vary": "query=q|by|y" } : {}) } });

export default async req => {
  const u = new URL(req.url).searchParams, t = clean(u.get("q"), 80), by = clean(u.get("by"), 80), y = parseInt(u.get("y"), 10);
  if (t.length < 2 || !(y >= 1890 && y <= 2100)) return reply(400, { id: null });
  if (!env("YOUTUBE_API_KEY") && !env("GEMINI_API_KEY")) return reply(503, { id: null });
  try {
    const l = await find(t, by);
    return l.length ? reply(200, { id: l[0].id, title: l[0].title, channel: l[0].channel }, 2592000) : reply(200, { id: null }, 86400);
  } catch (e) { console.log("song:", e.message); return reply(200, { id: null, why: e.message }); }
};
export const config = { path: "/api/song", method: "GET", rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] } };
