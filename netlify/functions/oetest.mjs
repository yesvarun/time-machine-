export default async()=>{const h=await (await fetch("https://raw.githubusercontent.com/yesvarun/time-machine-/song-fix/index.html")).text();const a=h.indexOf("const STATION=["),b=h.indexOf("]];",a);
const l=[...h.slice(a,b+3).matchAll(/^\[(\d+),"([^"]+)".*?(\[[^\]]*\])\]/gm)].flatMap(m=>JSON.parse(m[3]).map(v=>[m[2],v]));
const o=await Promise.all(l.map(async([t,v])=>{const r=await fetch("https://www.youtube.com/oembed?format=json&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D"+v);const j=r.ok?await r.json():{};return [r.status,v,t,j.title,j.author_name].join(" | ")}));return new Response(o.join("\n"))};
export const config={path:"/api/oetest"};
