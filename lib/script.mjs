/* One page, one language. Counts letters by script; a page in the wrong script, or Hindi written in Gurmukhi letters, is refused and asked for again. */
const SKIP = new Set(["tag", "seat", "iso", "latin", "uri", "src", "cur", "mood", "voice"]);
const words = (x, k) => typeof x === "string" ? (SKIP.has(k) || /^not recorded$/i.test(x) ? [] : [x]) : Array.isArray(x) ? x.flatMap(v => words(v, k)) : x && typeof x === "object" ? Object.entries(x).flatMap(([a, v]) => words(v, a)) : [];
const HINDI_IN_GURMUKHI = new Set("ਔਰ ਮੇਂ ਥਾ ਥੀ ਥੇ ਯਹ ਵਹ ਲੀਏ ਲਿਏ ਅਪਨੇ ਅਪਨੀ ਅਪਨਾ ਉਸਕੇ ਉਸਕਾ ਉਸਕੀ ਇਸਕੇ ਜਾਤਾ ਜਾਤੀ ਜਾਤੇ ਰਹਾ ਗਯਾ ਕੋ ਸੇ ਹੈਂ ਨਹੀ ਕਿਯਾ ਲੋਗ ਸਾਥ".split(" "));
const PUNJABI_IN_DEVA = new Set("नूं विच तों उत्ते दियां दियाँ किहा औह".split(" "));

export function wrongLanguage(page, lang) {
  const s = words(page).join(" "), n = r => (s.match(r) || []).length, g = n(/[\u0A05-\u0A65\u0A70-\u0A7F]/g), d = n(/[\u0904-\u0963\u0970-\u097F]/g), e = n(/[A-Za-z]/g), other = n(/[\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF]/g), all = g + d + e + other || 1;
  if (lang === "pa") { if (d / all > .01) return "Hindi letters " + d; if (e / all > .1) return "English letters " + e; if (s.split(/[\s,.;:!?\u0964'"()]+/).filter(w => HINDI_IN_GURMUKHI.has(w)).length > 3 + all / 1500) return "Hindi words"; }
  else if (lang === "hi") { if (g / all > .01) return "Punjabi letters " + g; if (e / all > .1) return "English letters " + e; if (s.split(/[\s,.;:!?\u0964'"()]+/).filter(w => PUNJABI_IN_DEVA.has(w)).length > 4) return "Punjabi words"; }
  else if ((g + d) / all > .02) return "not English";
  return other > 6 ? "other script" : "";
}
/* A stray letter or two that slipped through is put into the right script. */
export function oneScript(x, lang) {
  if (typeof x === "string") return (lang === "pa" ? x.replace(/[\u0901-\u0939\u093C-\u094D\u0958-\u095F]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x100)) : lang === "hi" ? x.replace(/[\u0A01-\u0A39\u0A3C-\u0A4D\u0A59-\u0A5E]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x100)) : x).replace(/[\u0600-\u06FF]/g, "");
  return Array.isArray(x) ? x.map(v => oneScript(v, lang)) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, SKIP.has(k) ? v : oneScript(v, lang)])) : x;
}
