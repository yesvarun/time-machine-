/* Real places around a spot. The answer is kept by Netlify for a month, so each town is looked up once and is ready the next time. */
import { nearby } from "../../lib/nearby.mjs";
export default async req => {
  const m = (new URL(req.url).searchParams.get("ll") || "").match(/^(-?\d{1,2}\.\d\d),(-?\d{1,3}\.\d\d)$/);
  if (!m) return new Response("[]", { status: 400 });
  const r = await nearby(+m[1], +m[2], 13000), good = r.places.length >= 8 && r.osm > 0;
  return new Response(JSON.stringify(r), { headers: { "content-type": "application/json", "cache-control": "no-store", "Netlify-CDN-Cache-Control": "public, durable, max-age=" + (good ? 2592000 : r.osm ? 86400 : 300), "Netlify-Vary": "query=ll" } });
};
export const config = { path: "/api/near", method: "GET", rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] } };
