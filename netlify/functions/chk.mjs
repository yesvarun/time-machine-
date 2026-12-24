export default async req => { const l = (new URL(req.url).searchParams.get("ids") || "").split(",").filter(x => /^[\w-]{11}$/.test(x)).slice(0, 60);
  const o = await Promise.all(l.map(async v => { try { const r = await fetch("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + v, { signal: AbortSignal.timeout(8000) }); return v + " " + r.status + " " + (r.ok ? (await r.json()).title.slice(0, 60) : ""); } catch (e) { return v + " " + e.message; } }));
  return new Response(o.join("\n")); };
export const config = { path: "/api/chk" };
