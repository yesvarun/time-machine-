/* The songs of the future. Each imagined day gets its own song, composed and rendered on the phone: no download, no key, no cost.
   makeSong({seed, year, mix, mood, voice, lines, desi, world}) -> {url, seconds, words:[{t, text}], bpm}
   mix = a new-and-old song: it opens like an old record (algoza, harmonium, tabla, crackle) and then the new sound takes over the same tune. world = outside India: no dhol, tabla or tumbi.
   Tunes and beats are made here from scratch, in the scales of the region. The singer is a machine voice that sings the vowels and consonants of the lines. */
(() => {
const SR = 32000;
function dice(seed) {
  let h = 2166136261; for (const c of String(seed)) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; h = h || 1;
  const f = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
  for (let i = 0; i < 6; i++) f(); f.n = n => Math.floor(f() * n); f.pick = l => l[f.n(l.length)]; f.yes = p => f() < p; return f;
}

/* ---------- words to syllables ---------- */
const VOW = { "\u0A3E": "aa", "\u0A3F": "i", "\u0A40": "ii", "\u0A41": "u", "\u0A42": "uu", "\u0A47": "e", "\u0A48": "ai", "\u0A4B": "o", "\u0A4C": "au", "\u0A49": "au", "\u0A43": "i" };
const ALONE = { "\u0A05": "a", "\u0A06": "aa", "\u0A07": "i", "\u0A08": "ii", "\u0A09": "u", "\u0A0A": "uu", "\u0A0F": "e", "\u0A10": "ai", "\u0A13": "o", "\u0A14": "au", "\u0A11": "au" };
const CON = { k: "\u0A15", K: "\u0A16\u0A59", g: "\u0A17\u0A18\u0A5A\u0A19", c: "\u0A1A\u0A1B", j: "\u0A1C\u0A1D\u0A5B\u0A1E", t: "\u0A1F\u0A24", T: "\u0A20\u0A25", d: "\u0A21\u0A26\u0A22\u0A27", n: "\u0A23\u0A28", p: "\u0A2A", f: "\u0A2B\u0A5E", b: "\u0A2C\u0A2D", m: "\u0A2E", y: "\u0A2F", r: "\u0A30\u0A5C", l: "\u0A32\u0A33", v: "\u0A35", s: "\u0A38\u0A36\u0A37", h: "\u0A39" };
const conOf = c => { for (const k in CON) if (CON[k].includes(c)) return k; return ""; };
function sylIndic(word) {
  const u = [], w = [...word.normalize("NFD").replace(/[\u0900-\u097F]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x100)).replace(/\u0A3C/g, "")];   // Devanagari sits exactly 0x100 below Gurmukhi
  for (let i = 0; i < w.length; i++) {
    const c = w[i], k = conOf(c);
    if (k) { if (w[i - 1] === "\u0A4D" && u.length && !u[u.length - 1].set) { continue; } u.push({ on: k, v: "a", set: false }); }
    else if (VOW[c] && u.length) { u[u.length - 1].v = VOW[c]; u[u.length - 1].set = true; }
    else if (ALONE[c]) u.push({ on: "", v: ALONE[c], set: true });
    else if (/[\u0A01\u0A02\u0A70]/.test(c) && u.length) u[u.length - 1].nas = true;
  }
  const o = [];                                          // an unwritten "a" at the end of a word, or before a full syllable, is not sung
  u.forEach((s, i) => { const prev = o[o.length - 1], next = u[i + 1]; if (!s.set && !s.nas && prev && s.on && (!next || (next.set && !prev.coda))) prev.coda = s.on; else o.push(s); });
  return o;
}
function sylLatin(word, desi) {                          // desi = Punjabi or Hindi written in English letters
  let w = word.toLowerCase().replace(/[^a-z]/g, ""); if (!desi && w.length > 3) w = w.replace(/([^aeiou])e$/, "$1");
  const L = [[/^(ee|ea|ii|ie)/, "ii"], [/^(oo|uu|ew)/, "uu"], [/^aa|^ah/, "aa"], [/^(ai|ay|ei|ey)/, "e"], [/^(ou|ow|au|aw)/, "au"], [/^(oa|o)/, "o"], [/^a/, "aa"], [/^e/, "e"], [/^i/, "i"], [/^u/, desi ? "u" : "a"], [/^y/, "ii"]]; if (desi) L.unshift([/^a$|^a[^aeiouy]/, "a"], [/^(ai|ay)/, "ai"]);
  return (w.match(desi ? /[^aeiou]*[aeiou]+(?:[^aeiou]+$)?/g : /[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/g) || (w ? [w + "a"] : [])).map(s => {
    const on = s.match(/^[^aeiouy]*/)[0], rest = s.slice(on.length), v = (L.find(x => x[0].test(rest)) || [0, "a"])[1], tail = (rest.match(/[^aeiouy]+$/) || [""])[0], one = x => { const q = x[0] || ""; return ({ q: "k", x: "s", z: "j", w: "v" })[q] || (x.startsWith("sh") ? "s" : x.startsWith("ch") ? "c" : x.startsWith("th") ? "T" : q); };
    return { on: one(on), v, coda: one(tail), nas: /^[nm]/.test(tail) };
  });
}
const syllables = (line, desi) => String(line).split(/[\s\-\u2013,.!?\u0964|"'\u2019\u2018\u201C\u201D]+/).filter(Boolean).flatMap(w => /[\u0900-\u0A7F]/.test(w) ? sylIndic(w) : sylLatin(w, desi)).slice(0, 14);

/* ---------- one-shot sounds, made by arithmetic ---------- */
function shot(C, sec, f) { const n = Math.floor(sec * SR), b = C.createBuffer(1, n, SR), d = b.getChannelData(0); f(d, n); return b; }
function drums(C, r) {
  const noise = () => r() * 2 - 1, env = (t, k) => Math.exp(-t * k);
  const hp = (d, a) => { let x = 0, y = 0; for (let i = 0; i < d.length; i++) { const v = d[i]; y = a * (y + v - x); x = v; d[i] = y; } };
  const res = (d, f0, q, g) => { const w = 2 * Math.PI * f0 / SR, R = 1 - w / (2 * q), a = 2 * R * Math.cos(w), b = -R * R; let y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const y = d[i] * (1 - R) * g + a * y1 + b * y2; y2 = y1; y1 = y; d[i] = y; } };
  const o = {};
  o.kick = shot(C, .42, d => { let p = 0; for (let i = 0; i < d.length; i++) { const t = i / SR; p += 2 * Math.PI * (46 + 120 * env(t, 34)) / SR; d[i] = Math.tanh(1.7 * Math.sin(p)) * env(t, 7.5) * .95 + noise() * env(t, 420) * .25; } });
  o.clap = shot(C, .3, d => { for (let i = 0; i < d.length; i++) { const t = i / SR, k = t < .011 ? env(t, 260) : t < .022 ? env(t - .011, 260) : env(t - .022, 21); d[i] = noise() * k; } res(d, 1500, 1.1, 1.6); hp(d, .86); });
  o.hat = shot(C, .06, d => { for (let i = 0; i < d.length; i++) d[i] = noise() * env(i / SR, 85); hp(d, .35); hp(d, .35); });
  o.open = shot(C, .3, d => { for (let i = 0; i < d.length; i++) d[i] = noise() * env(i / SR, 13); hp(d, .35); hp(d, .35); });
  /* dhol: the deep skin that bends, and the thin skin that cracks */
  o.dagga = shot(C, .5, d => { let p = 0, p2 = 0; for (let i = 0; i < d.length; i++) { const t = i / SR, f = 78 + 46 * env(t, 26); p += 2 * Math.PI * f / SR; p2 += 2 * Math.PI * f * 1.59 / SR; d[i] = Math.tanh(1.5 * (Math.sin(p) * env(t, 8) + .42 * Math.sin(p2) * env(t, 17))) * .9 + noise() * env(t, 210) * .22; } });
  o.tilli = shot(C, .13, d => { for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = noise() * env(t, 95) * .9 + Math.sin(2 * Math.PI * 455 * t) * env(t, 48) * .5 + Math.sin(2 * Math.PI * 1030 * t) * env(t, 70) * .32; } hp(d, .8); });
  /* tabla */
  o.na = shot(C, .3, d => { for (let i = 0; i < d.length; i++) { const t = i / SR; d[i] = (Math.sin(2 * Math.PI * 392 * t) * env(t, 13) + .55 * Math.sin(2 * Math.PI * 784 * t) * env(t, 18) + .4 * Math.sin(2 * Math.PI * 1176 * t) * env(t, 26)) * .5 + noise() * env(t, 330) * .3; } });
  o.ge = shot(C, .45, d => { let p = 0; for (let i = 0; i < d.length; i++) { const t = i / SR; p += 2 * Math.PI * (88 + 34 * Math.sin(Math.min(1, t / .16) * Math.PI)) / SR; d[i] = Math.sin(p) * env(t, 8.5) * .8 + noise() * env(t, 300) * .1; } });
  o.crackle = shot(C, 3, d => { let y = 0; for (let i = 0; i < d.length; i++) { y = y * .55 + (r() < .0011 ? noise() * 1.5 : 0); d[i] = y + noise() * .012; } });
  o.air = shot(C, 2, d => { for (let i = 0; i < d.length; i++) d[i] = noise(); });
  /* plucked string: tumbi (bright, short) and santoor (long) */
  const pluck = (f, sec, damp, bright) => shot(C, sec, d => { const n = Math.round(SR / f), q = new Float32Array(n); let y = 0; for (let i = 0; i < n; i++) { y = bright * noise() + (1 - bright) * y; q[i] = y; } let j = 0; for (let i = 0; i < d.length; i++) { const a = q[j], b = q[(j + 1) % n]; q[j] = (a + b) * .5 * damp; d[i] = a; j = (j + 1) % n; } let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < d.length; i++) d[i] *= .9 / m * Math.min(1, (d.length - i) / 900); });
  o.tumbi = pluck(SR / 64, .55, .982, .95); o.tumbiHz = SR / 64;
  o.sant = pluck(SR / 96, 1.7, .9965, .5); o.santHz = SR / 96;
  return o;
}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- scales of the region, with chords that sit in them: [name, steps, chord loops (root step, third)] ---------- */
const SCALES = [
  ["bhairavi", [0, 1, 3, 5, 7, 8, 10], [[0, 5, 3, 6], [0, 6, 5, 6], [0, 3, 5, 0]]],
  ["kafi", [0, 2, 3, 5, 7, 9, 10], [[0, 3, 6, 0], [0, 6, 3, 0], [0, 2, 6, 3]]],
  ["asavari", [0, 2, 3, 5, 7, 8, 10], [[0, 5, 2, 6], [0, 3, 5, 6], [5, 6, 0, 0]]],
  ["pahari", [0, 2, 4, 5, 7, 9, 11], [[0, 4, 5, 3], [0, 5, 3, 4], [0, 3, 0, 4]]],
  ["kirwani", [0, 2, 3, 5, 7, 8, 11], [[0, 5, 3, 0], [0, 3, 5, 4], [0, 0, 5, 4]]]
];
const FORM = { a: [640, 1190, 2390], aa: [740, 1140, 2440], i: [400, 1950, 2550], ii: [290, 2260, 2950], u: [430, 1020, 2240], uu: [310, 850, 2230], e: [480, 1900, 2500], ai: [640, 1720, 2430], o: [500, 860, 2400], au: [620, 960, 2410] };

async function makeSong(q) {
  const r = dice(q.seed), y = q.year, late = y >= 2060, mid = y >= 2043;
  const mood = q.mood || r.pick(["dance", "love", "night", "hope", "folk"]), woman = q.voice === "woman";
  const style = q.world ? (mood === "dance" || mood === "night" ? "club" : "slow") : mood === "dance" ? r.pick(["bhangra", "club"]) : mood === "folk" ? r.pick(["bhangra", "keherwa"]) : mood === "night" ? r.pick(["slow", "club"]) : r.pick(["slow", "keherwa", "bhangra"]);
  const bpm = { bhangra: 96 + r.n(10), club: 118 + r.n(7), slow: 82 + r.n(9), keherwa: 90 + r.n(10) }[style], beat = 60 / bpm, bar = beat * 4;
  const swing = style === "bhangra" ? 1 / 3 : style === "club" ? .06 : .14;                      // how late the off-beat eighth falls
  const sc = SCALES[mood === "hope" ? 3 : mood === "love" ? r.pick([2, 3, 4]) : r.n(SCALES.length)], step = sc[1], loop = r.pick(sc[2]);
  const Sa = woman ? 57 + r.n(4) : 50 + r.n(5);                                                   // the singer's home note
  const note = (deg, base = Sa) => base + 12 * Math.floor(deg / 7) + step[((deg % 7) + 7) % 7];
  const lines = (q.lines || []).map(x => String(x).trim()).filter(Boolean).slice(0, 8); while (lines.length < 8) lines.push(lines.length ? lines[lines.length % Math.max(1, Math.min(4, lines.length))] : "");

  /* ---- the plan: [part, bars] ---- */
  const plan = q.mix ? [["old", 8], ["hook", 8], ["riff", 4], ["oldverse", 8], ["rise", 2], ["hook2", 8], ["oldend", 4]] : [["intro", 4], ["hook", 8], ["riff", 4], ["verse", 8], ["rise", 2], ["hook2", 8], ["end", 4]];
  let at = .15; const parts = plan.map(([name, n]) => { const p = { name, n, t: at }; at += n * bar; return p; }), end = at, seconds = end + 2.6;
  const C = new OfflineAudioContext(2, Math.ceil(seconds * SR), SR), D = drums(C, r);
  const G = (v, to) => { const g = C.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const F = (type, f, Q, to) => { const b = C.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = Q; try { b.frequency.automationRate = b.Q.automationRate = b.gain.automationRate = b.detune.automationRate = "k-rate"; } catch (e) {} if (to) b.connect(to); return b; };

  /* ---- desk ---- */
  const lim = C.createDynamicsCompressor(); lim.threshold.value = -13; lim.ratio.value = 5; lim.attack.value = .004; lim.release.value = .16; lim.knee.value = 8;
  const clip = C.createWaveShaper(), cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(1.25 * x) / Math.tanh(1.25); } clip.curve = cv;
  const master = G(.62); master.connect(lim).connect(clip).connect(G(.88, C.destination));
  const beatBus = G(1.25, master), pump = G(1, master), voxBus = G(.76, master);
  const ir = C.createBuffer(2, SR * (late ? 2.3 : 1.7), SR); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += (.55 - .4 * t) * ((r() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - t, 3.2); } }
  const verb = C.createConvolver(); verb.buffer = ir; verb.connect(G(late ? .42 : .32, master)); const send = G(1, verb);
  const dl = C.createDelay(2), dfb = G(.34); dl.delayTime.value = beat * .75; dl.connect(dfb).connect(dl); dl.connect(F("highpass", 500, .5, G(.5, master))); const echo = G(1, dl);
  /* the old gramophone: narrow, one speaker, a little torn */
  const oldIn = G(1.25), tear = C.createWaveShaper(), tc = new Float32Array(513); for (let i = 0; i < 513; i++) { const x = i / 256 - 1; tc[i] = Math.tanh(2.2 * x) * .72; } tear.curve = tc;
  oldIn.connect(F("highpass", 330, .7, F("lowpass", 2900, .8, tear))); const oldOut = G(.5, master); tear.connect(oldOut); oldOut.connect(G(.12, send));

  const pan = (v, to) => { if (!C.createStereoPanner) return to; const p = C.createStereoPanner(); p.pan.value = v; p.connect(to); return p; };
  const PIECE = SR * 8, tracks = new Map();                                                       // hits are summed by hand into 8-second pieces per bus: thousands of small nodes would choke a phone
  const hit = (b, t, v, to, rate = 1) => {
    const src = b.getChannelData(0), n = Math.floor((src.length - 1) / rate), i0 = Math.max(0, Math.round(t * SR)); let tr = tracks.get(to); if (!tr) tracks.set(to, tr = {});
    for (let i = 0; i < n;) {
      const c = Math.floor((i0 + i) / PIECE), d = tr[c] || (tr[c] = new Float32Array(PIECE)), o = i0 - c * PIECE, stop = Math.min(n, PIECE - o);
      if (rate === 1) for (; i < stop; i++) d[o + i] += src[i] * v; else for (; i < stop; i++) { const x = i * rate, k = x | 0, f = x - k; d[o + i] += (src[k] + (src[k + 1] - src[k]) * f) * v; }
    }
  };
  const layTracks = () => tracks.forEach((tr, to) => Object.keys(tr).forEach(c => { if (c * 8 >= seconds) return; const b = C.createBuffer(1, PIECE, SR), s = C.createBufferSource(); b.copyToChannel(tr[c], 0); tr[c] = null; s.buffer = b; s.connect(to); s.start(c * 8); }));
  const eighth = (t0, i) => t0 + (Math.floor(i / 2) + (i % 2 ? .5 + swing / 2 : 0)) * beat;       // swung time of eighth i
  const chord = b => loop[b % 4];

  /* ---- a line that slides: bass, flute, lead ---- */
  function glide(make, to) { const g = G(0, to), f = []; const osc = make(g, f); osc.forEach(o => { o.start(0); o.stop(seconds); }); return { g: g.gain, set: (hzv, t, tau) => f.forEach(([p, k]) => tau ? p.setTargetAtTime(hzv * k, t, tau) : p.setValueAtTime(hzv * k, t)) }; }
  const osc = (type, to, det = 0) => { const o = C.createOscillator(); o.type = type; o.detune.value = det; o.connect(to); return o; };
  const lfo = (rate, depth, ...params) => { const o = C.createOscillator(), g = G(depth); o.frequency.value = rate; o.connect(g); params.forEach(p => g.connect(p)); o.start(0); o.stop(seconds); };

  const bass = glide((g, f) => { const lp = F("lowpass", late ? 420 : 300, 1.1, g), a = osc("sine", G(.95, g)), b = osc(mid ? "sawtooth" : "triangle", G(.42, lp)); f.push([a.frequency, 1], [b.frequency, 1]); return [a, b]; }, F("highpass", 38, .7, G(.24, pump)));
  const leadBus = G(.27, pump); leadBus.connect(G(.5, echo)); leadBus.connect(G(.4, send));
  const leadCut = F("lowpass", 1900, 1.4, leadBus);
  const lead = glide((g, f) => [-9, 0, 9].map((d, i) => { const o = osc("sawtooth", G(.34, g), d); f.push([o.frequency, i === 1 && late ? 2 : 1]); return o; }), leadCut);
  function flute(to) { const l = glide((g, f) => { const a = osc("sine", G(.8, g)), b = osc("triangle", G(.32, g)), c = osc("sine", G(.13, g)); f.push([a.frequency, 1], [b.frequency, 1], [c.frequency, 3]); lfo(5.3, 9, a.detune, b.detune, c.detune); const n = C.createBufferSource(); n.buffer = D.air; n.loop = true; n.connect(F("bandpass", 2300, 1.2, G(.05, g))); n.start(0); n.stop(seconds); return [a, b, c]; }, to); return l; }
  const newFlute = G(.23, pump); newFlute.connect(G(.55, send)); newFlute.connect(G(.35, echo));
  const fl = flute(newFlute), oldFl = q.mix ? flute(G(.4, oldIn)) : null;
  const play = (inst, list, vol, tau) => list.forEach(n => { inst.set(hz(n.m), n.t, tau); if (n.grace) { inst.set(hz(n.m + n.grace), n.t); inst.set(hz(n.m), n.t + .05, .018); } inst.g.setTargetAtTime(vol * (n.v || 1), n.t, .012); inst.g.setTargetAtTime(0, n.t + n.d * .9, .045); });

  /* ---- chords: soft saws, harmonium, or a choir ---- */
  const hands = new Map(); let turn = 0;                                                        // two hands take turns, so one chord rings while the next begins
  function hand(kind, to) {
    const key = kind + (turn++ % 2); let m = hands.get(to); if (!m) hands.set(to, m = {}); if (m[key]) return m[key];
    const g = G(0, to), cut = F("lowpass", kind === "harm" ? 1700 : kind === "glass" ? 3200 : 900, .8, g), f = [];
    for (let i = 0; i < 3; i++) (kind === "harm" ? [0, 4] : [-7, 7]).forEach((det, j) => { const o = osc(kind === "glass" ? "triangle" : kind === "harm" && j ? "square" : "sawtooth", G(kind === "harm" && j ? .3 : .5, cut), det + i); o.start(0); o.stop(seconds); f.push([o.frequency, i, kind === "glass" && j ? 12 : 0]); });
    return m[key] = { g: g.gain, cut: cut.frequency, f };
  }
  function pad(t, len, deg, vol, kind, to) {
    const h = hand(kind, to), base = 48 + Sa % 12, on = kind === "harm" ? .05 : .22;
    h.g.setValueAtTime(0, t); h.g.linearRampToValueAtTime(vol, t + on); h.g.setValueAtTime(vol, t + len - .12); h.g.linearRampToValueAtTime(0, t + len + .16);
    if (kind === "saw") { h.cut.setValueAtTime(600, t); h.cut.linearRampToValueAtTime(late ? 2300 : 1500, t + len * .7); }
    h.f.forEach(([p, i, up]) => { let m = note(deg + i * 2, base); while (m > base + 17) m -= 12; p.setValueAtTime(hz(m + up), t); });
  }
  const padBus = G(.15, pump); padBus.connect(G(.5, send));

  /* ---- tune: each sung line is two bars; the shape of each line is fixed, so the hook comes back the same ---- */
  const SLOT = [9, 3, 6, 5, 8, 3, 7, 4, 8.5, 3.5, 6.5, 5.5, 7.5]; // which eighths like to carry a word
  const shape = [[2, 4, 3, 2], [4, 3, 2, 0], [4, 6, 7, 5], [5, 4, 2, 0], [0, 1, 2, 1], [2, 1, 0, -2], [0, 2, 4, 3], [4, 2, 1, 0]].map(s => s.map(v => v + (r.yes(.25) ? 1 : 0))); shape[1][3] = shape[3][3] = shape[7][3] = 0;
  const wig = Array.from({ length: 8 }, () => Array.from({ length: 16 }, () => r.pick([0, 0, 0, 1, -1])));
  const tune = lines.map((text, L) => {
    const syl = syllables(text, q.desi), n = Math.max(4, Math.min(13, syl.length || 6)), pick = SLOT.map((w, i) => [w + (i === 0 ? 9 : 0) + wig[L % 4][i] * .6, i]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]).sort((a, b) => a - b);
    let last = null;
    return { text, notes: pick.map((s, i) => {
      const x = s / 12 * 3, a = Math.min(2, Math.floor(x)), want = shape[L][a] + (shape[L][a + 1] - shape[L][a]) * (x - a); let deg = Math.round(want + (i && i < n - 1 ? wig[L][s] : 0));
      if (s % 4 === 0 && i < n - 1) { const c = chord(Math.floor(s / 8) + (L % 2) * 2), tones = [c, c + 2, c + 4, c - 3, c - 5, c + 7, c - 7]; deg = tones.reduce((m, v) => Math.abs(v - deg) < Math.abs(m - deg) ? v : m, tones[0]); }   // strong beats rest on the chord
      if (i === n - 1) deg = shape[L][3]; if (last !== null && Math.abs(deg - last) > 4) deg = last + Math.sign(deg - last) * 3; last = deg;
      return { s, len: (i < n - 1 ? pick[i + 1] : 15.4) - s, deg, syl: syl.length ? syl[Math.min(i, syl.length - 1)] : { on: i % 3 ? "" : "h", v: i % 2 ? "o" : "aa" }, grace: r.yes(.22) ? -1 : 0 };
    }) };
  });
  const sung = [], words = [];
  const lineAt = (L, t0, up = 0) => tune[L].notes.map(n => { const a = eighth(t0, n.s), b = eighth(t0, n.s + n.len); return { t: a, d: b - a, m: note(n.deg) + up, syl: n.syl, grace: n.grace ? note(n.deg + n.grace) - note(n.deg) : 0 }; });
  const sing = (L, t0, bus) => { const l = lineAt(L, t0); sung.push(...l.map(n => ({ ...n, bus, L }))); if (tune[L].text) words.push({ t: t0, end: t0 + bar * 2, text: tune[L].text }); return l; };

  /* ---- the machine singer: one buzzing source shaped by moving throat resonances ---- */
  function singer(list, vol, shift, det, busOf, forms) {
    if (!list.length) return;
    const k = (woman ? 1.17 : 1) * forms, src = G(1), tilt = F("lowpass", woman ? 4200 : 3400, .5); src.connect(tilt);
    const o1 = osc("sawtooth", G(.5, src), det), o2 = osc("sawtooth", G(.32, src), det + 7), sub = osc("sine", G(.5, src), det), trem = [o1.detune, o2.detune, sub.detune];
    const amp = G(0), out = { new: G(0, voxBus), old: q.mix ? G(0, oldIn) : null }; amp.connect(out.new); if (out.old) amp.connect(out.old);
    out.new.connect(G(.34, send)); out.new.connect(G(.26, echo));
    const res = [[1, 7], [.62, 11], [.34, 14], [.2, 14]].map(([g, Q], i) => { const f = F("bandpass", [640, 1190, 2390, 3500][i] * k, Q, G(g, amp)); tilt.connect(f); return f.frequency; }); tilt.connect(G(.07, amp));
    const breath = C.createBufferSource(); breath.buffer = D.air; breath.loop = true; const hiss = G(0), hf = F("bandpass", 2600, .8, hiss); breath.connect(hf); hiss.connect(out.new); if (out.old) hiss.connect(out.old);
    const vib = C.createOscillator(), vg = G(0); vib.frequency.value = 5.4; vib.connect(vg); trem.forEach(p => vg.connect(p));
    [o1, o2, sub, breath, vib].forEach(s => { s.start(0); s.stop(seconds); });
    const go = (f, t, tau) => f.forEach((v, i) => res[i].setTargetAtTime(v * k, t, tau)); let bus = "";
    list.forEach((n, i) => {
      const f = hz(n.m + shift), t = n.t, prev = list[i - 1], tied = prev && t - (prev.t + prev.d) < .03, c = n.syl.on, V = FORM[n.syl.v] || FORM.a, e = t + n.d * .95, want = busOf(n);
      if (want !== bus) { bus = want; out.new.gain.setValueAtTime(want === "old" ? 0 : 1, Math.max(0, t - .07)); if (out.old) out.old.gain.setValueAtTime(want === "old" ? 1 : 0, Math.max(0, t - .07)); }
      [o1, o2, sub].forEach(o => { if (!tied) o.frequency.setValueAtTime(f * .955, Math.max(0, t - .05)); if (n.grace) { o.frequency.setTargetAtTime(f * Math.pow(2, n.grace / 12), t - .02, .012); o.frequency.setTargetAtTime(f, t + .07, .02); } else o.frequency.setTargetAtTime(f, t - .025, .02); });
      vg.gain.setTargetAtTime(0, t, .02); if (n.d > .34) vg.gain.setTargetAtTime(30, t + .2, .12);
      const stop = "kKgcjtTdpfb".includes(c) && c, nose = "mn".includes(c) && c, soft = "yrlv".includes(c) && c, hard = "kKctTpf".includes(c) && c;
      const F2 = "pbmfv".includes(c) ? 900 : "kKg".includes(c) ? 2050 : 1700;
      if (stop) { amp.gain.setTargetAtTime(hard ? 0 : vol * .12, t - .06, .009); go([260, F2, 2500], t - .05, .012); }
      else if (nose) { amp.gain.setTargetAtTime(vol * .42, t - .07, .012); go([270, c === "m" ? 980 : 1650, 2300], t - .07, .012); }
      else if (soft) { amp.gain.setTargetAtTime(vol * .38, t - .055, .012); go(c === "y" ? [290, 2150, 2900] : c === "v" ? [330, 850, 2300] : c === "r" ? [430, 1350, 1750] : [360, 1250, 2650], t - .055, .012); }
      else if (c === "s" || c === "h") { amp.gain.setTargetAtTime(0, t - .09, .012); }
      else if (!tied) amp.gain.setTargetAtTime(0, t - .04, .012);
      if (hard || c === "s" || c === "h") { const a = c === "s" ? .1 : c === "h" ? .07 : "KTfc".includes(c) ? .06 : .022, lv = vol * (c === "s" ? .2 : c === "h" ? .1 : .22); hf.frequency.setValueAtTime(c === "s" ? 5600 : c === "c" ? 3600 : "kK".includes(c) ? 2100 : "tT".includes(c) ? 3900 : c === "h" ? V[1] : 1300, Math.max(0, t - a)); hiss.gain.setTargetAtTime(lv, t - a, .004); hiss.gain.setTargetAtTime(0, t - .004, .012); }
      go(V, t - .004, c ? .022 : .035); amp.gain.setTargetAtTime(vol, t, .014);
      if (n.syl.nas) { go([300, 1500, 2400], e - n.d * .28, .04); amp.gain.setTargetAtTime(vol * .6, e - n.d * .28, .05); }
      if (n.d > .5) amp.gain.setTargetAtTime(vol * .72, t + .3, .25);
      const nx = list[i + 1]; if (!nx || nx.t - (t + n.d) > .03 || n.syl.coda) amp.gain.setTargetAtTime(0, n.syl.coda && !n.syl.nas ? e - .06 : e, .028);
    });
  }

  /* ---- grooves ---- */
  const kicks = [], kick = (t, v = .95) => { hit(D.kick, t, v * .5, beatBus); kicks.push(t); };
  const T3 = i => i / 3 * beat;                                                                    // triplet eighths, twelve to a bar
  function dhol(t, v, full) { if (q.world) return; [0, 2, 3, 5, 6, 8, 9, 11].forEach(i => hit(D.tilli, t + T3(i), v * (i % 3 ? .3 : .5) * (.9 + r() * .2), dholR)); [[0, 1], [5, .8], [9, .95]].concat(full ? [[8, .45], [6, .4]] : []).forEach(([i, k]) => hit(D.dagga, t + T3(i), v * k, dholL, .97 + r() * .05)); }
  function tabla(t, v, to) { if (q.world) return; ["ge na", "ge", "na", "na", "na", "ge", "ge na", "na"].forEach((s, i) => { if (s.includes("ge")) hit(D.ge, eighth(t, i), v * (i ? .7 : .95), to); if (s.includes("na")) hit(D.na, eighth(t, i), v * (i === 0 || i === 6 ? .75 : .5), to, hz(Sa + 12) / 392 * (hz(Sa + 12) > 520 ? .5 : 1)); }); }
  const dholL = pan(-.18, beatBus), dholR = pan(.28, G(1.5, beatBus)), hatBus = pan(.15, G(.95, beatBus)), clapBus = G(.95, beatBus); clapBus.connect(G(.2, send));
  function groove(t, b, big, fill) {
    if (style === "bhangra") { dhol(t, big ? .8 : .55, big); kick(t); kick(t + beat * 2, .8); if (big) { hit(D.clap, t + beat, .8, clapBus); hit(D.clap, t + beat * 3, .8, clapBus); } }
    else if (style === "club") { [0, 1, 2, 3].forEach(i => { kick(t + beat * i, .92); hit(D.open, t + beat * (i + .5), big ? .3 : .17, hatBus); }); hit(D.clap, t + beat, .75, clapBus); hit(D.clap, t + beat * 3, .75, clapBus); for (let i = 0; i < 16; i++) hit(D.hat, t + beat * i / 4, i % 4 ? .18 : .3, hatBus); if (big) dhol(t, .34, false); }
    else if (style === "slow") { kick(t); kick(eighth(t, 5), .75); if (b % 2) kick(eighth(t, 3), .55); hit(D.clap, t + beat * 2, .8, clapBus); for (let i = 0; i < 8; i++) { hit(D.hat, eighth(t, i), i % 2 ? .22 : .34, hatBus); if (big && (i === 7 || i === 3)) hit(D.hat, eighth(t, i) + beat / 4, .22, hatBus); } if (big && mid && b % 4 === 3) for (let i = 0; i < 6; i++) hit(D.hat, t + beat * 3 + i * beat / 6, .12 + i * .03, hatBus); if (big) tabla(t, .3, dholR); }
    else { tabla(t, big ? .62 : .5, beatBus); kick(t, .85); kick(eighth(t, 5), .6); hit(D.clap, t + beat * 2, big ? .6 : .34, clapBus); if (big) { hit(D.clap, eighth(t, 7), .3, clapBus); for (let i = 0; i < 8; i++) hit(D.hat, eighth(t, i), i % 2 ? .24 : .14, hatBus); } }
    if (fill) for (let i = 0; i < 8; i++) hit(i % 2 ? D.tilli : D.dagga, t + beat * 3 + i * beat / 8, .35 + i * .055, i % 2 ? dholR : dholL);
  }
  function bassBar(t, b, v) {
    const c = chord(b); let m = note(c, Sa); while (m > 43) m -= 12; while (m < 31) m += 12;
    const P = { bhangra: [[0, 1.5], [3, 1], [5, 1], [6, 1.6]], club: [[1, .8], [3, .8], [5, .8], [7, .8]], slow: [[0, 2.7], [5, 2.4]], keherwa: [[0, 1.6], [3, .8], [4, 1.5], [6, 1.6]] }[style];
    play(bass, P.map(([i, d], j) => { const a = eighth(t, i); return { t: a, d: d * beat / 2, m: m + (j === P.length - 1 && b % 2 && style !== "slow" ? 12 : 0) }; }), v, mid ? .03 : .006);
  }

  /* ---- riff: tumbi over dhol, or glassy santoor ---- */
  const tumbiBus = pan(-.25, G(.5, pump)), santBus = pan(.32, G(.42, pump)); [tumbiBus, santBus].forEach(b => { b.connect(G(.22, send)); b.connect(G(.2, echo)); });
  const RIFF = Array.from({ length: 8 }, (_, i) => i === 0 ? 7 : r.pick([7, 7, 7, 8, 6, 9, 5, null])), RIFF2 = RIFF.map((x, i) => i > 4 ? r.pick([7, 6, 8, 4, 5]) : x);
  function tumbi(t, b, v, to = tumbiBus) { if (q.world) return sant(t, b, v, to === tumbiBus ? santBus : to); (b % 2 ? RIFF2 : RIFF).forEach((g, i) => { if (g === null) return; let m = note(g, Sa); while (hz(m) < 430) m += 12; while (hz(m) > 900) m -= 12; hit(D.tumbi, eighth(t, i), v * (i % 2 ? .7 : 1), to, hz(m) / D.tumbiHz); if (i === 3 || i === 7) hit(D.tumbi, eighth(t, i) + beat / 6, v * .5, to, hz(m) / D.tumbiHz); }); }
  function sant(t, b, v, to = santBus) { const c = chord(b), A = [0, 2, 4, 7, 4, 2, 4, 6]; for (let i = 0; i < 8; i++) { let m = note(c + A[(i + b) % 8], Sa); while (hz(m) < 300) m += 12; while (hz(m) > 1250) m -= 12; hit(D.sant, eighth(t, i), v * (i % 4 ? .62 : .95), to, hz(m) / D.santHz); } }
  function riser(t, len) { const s = C.createBufferSource(); s.buffer = D.air; s.loop = true; const g = G(0, master), f = F("bandpass", 500, 1.2, g); s.connect(f); f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(7000, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + len * .97); g.gain.linearRampToValueAtTime(0, t + len); s.start(t); s.stop(t + len + .01); }
  const boom = t => { hit(D.kick, t, .8, beatBus, .55); hit(D.open, t, .5, send, .5); };
  const padKind = late ? r.pick(["glass", "saw"]) : mid ? "saw" : r.pick(["harm", "saw"]);
  const useTumbi = style === "bhangra" || r.yes(.45);

  /* ---- lay the parts down ---- */
  for (const p of parts) {
    const B = i => p.t + i * bar, old = p.name.startsWith("old");
    if (p.name === "intro") { for (let i = 0; i < 4; i++) { pad(B(i), bar, chord(i), .8, padKind, padBus); (useTumbi ? tumbi : sant)(B(i), i, i ? 1 : .7); if (i > 1) { if (style === "bhangra") dhol(B(i), .5, false); else tabla(B(i), .4, beatBus); } } riser(B(2), 2 * bar); }
    if (p.name === "old" || p.name === "oldend") {
      for (let i = 0; i < p.n; i++) { pad(B(i), bar, chord(i), .17, "harm", oldIn); if (p.name === "old" || i < 3) tabla(B(i), .5, oldIn); if (i % 2) tumbi(B(i), i, .28, oldIn); }
      if (p.name === "old") { [0, 1, 2, 3].forEach(L => { const l = L < 2 ? lineAt(L, B(L * 2), 12) : sing(L - 2, B(L * 2), "old"); if (L < 2) play(oldFl, l, .8, .02); }); riser(B(6), 2 * bar); }
      else play(oldFl, lineAt(3, B(0), 12).concat(lineAt(1, B(2), 12)), .8, .02);
    }
    if (p.name === "hook" || p.name === "hook2") {
      boom(B(0)); const top = p.name === "hook2";
      for (let i = 0; i < 8; i++) { groove(B(i), i, true, i === 7); bassBar(B(i), i, 1); pad(B(i), bar, chord(i), top ? 1.1 : .9, padKind, padBus); (useTumbi && (i % 4 > 1 || top) ? tumbi : sant)(B(i), i, top ? .8 : .6); }
      for (let L = 0; L < 4; L++) { sing(L, B(L * 2), "new"); play(top ? lead : fl, lineAt(L, B(L * 2), top ? 0 : 12), top ? .62 : .5, .018); }
    }
    if (p.name === "riff") { for (let i = 0; i < 4; i++) { groove(B(i), i, true, i === 3); bassBar(B(i), i, 1); pad(B(i), bar, chord(i), .7, padKind, padBus); tumbi(B(i), i, 1.1); if (late) sant(B(i), i, .5); } play(lead, lineAt(0, B(0), 0).concat(lineAt(1, B(2), 0)), .95, .02); }
    if (p.name === "verse" || p.name === "oldverse") {
      for (let i = 0; i < 8; i++) { const o = old && i < 4; pad(B(i), bar, chord(i), o ? .16 : .8, o ? "harm" : padKind, o ? oldIn : padBus); if (o) tabla(B(i), .55, oldIn); else { groove(B(i), i, i > 5, i === 7); bassBar(B(i), i, .85); } sant(B(i), i, o ? .16 : .55, o ? oldIn : santBus); }
      for (let L = 0; L < 4; L++) sing(4 + L, B(L * 2), old && L < 2 ? "old" : "new");
      if (!old) play(fl, lineAt(5, B(2), 12).slice(-2).concat(lineAt(7, B(6), 12).slice(-3)), .5, .02);
    }
    if (p.name === "rise") { riser(B(0), 2 * bar); for (let i = 0; i < 16; i++) hit(i % 2 ? D.tilli : D.dagga, B(0) + i * bar / 8, .25 + i * .035, i % 2 ? dholR : dholL); pad(B(0), bar, chord(2), .8, padKind, padBus); pad(B(1), bar, chord(3), .9, padKind, padBus); sant(B(0), 2, .7); sant(B(1), 3, .8); }
    if (p.name === "end") { for (let i = 0; i < 4; i++) { pad(B(i), bar, i === 3 ? 0 : chord(i), .8 - i * .1, padKind, padBus); if (i < 3) (useTumbi ? tumbi : sant)(B(i), i, .8 - i * .2); if (i < 2) groove(B(i), i, false, false); } play(fl, lineAt(3, B(0), 12).concat(lineAt(1, B(2), 12)), .8, .02); boom(B(3)); }
    if (old) { const s = C.createBufferSource(), n = p.name === "oldverse" ? 4 : p.n, g = G(0, master); s.buffer = D.crackle; s.loop = true; s.connect(F("bandpass", 1800, .5, g)); g.gain.setValueAtTime(.2, p.t - .1); g.gain.setValueAtTime(.2, B(n) - .05); g.gain.linearRampToValueAtTime(0, B(n)); s.start(Math.max(0, p.t - .1)); s.stop(B(n) + .02); }
  }
  /* the band breathes with the kick drum */
  const dip = style === "club" ? .42 : .7; kicks.sort((a, b) => a - b).forEach(t => { pump.gain.setTargetAtTime(dip, t, .006); pump.gain.setTargetAtTime(1, t + .05, .075); });
  /* voices: the singer, a double, and in the last hook a harmony above and a low machine voice */
  sung.sort((a, b) => a.t - b.t); const busOf = n => n.bus, last = parts.find(p => p.name === "hook2"), inLast = sung.filter(n => n.t >= last.t - .01 && n.t < last.t + 8 * bar), V = .82;
  singer(sung, V, 0, 0, busOf, 1); singer(sung.filter(n => n.bus === "new" && n.L < 4), V * .4, 0, 13, busOf, 1.05);
  singer(inLast.map(n => { const d = tuneDeg(n.m); return { ...n, m: note(d + 2), grace: 0 }; }), V * .36, 0, -6, busOf, 1.08);
  if (mid) singer(inLast.map(n => ({ ...n, grace: 0 })), V * .34, -12, 0, busOf, .93);
  function tuneDeg(m) { for (let d = -9; d < 18; d++) if (note(d) >= m) return d; return 0; }

  layTracks();
  if (q.solo) [["beat", beatBus], ["band", pump], ["vox", voxBus], ["old", oldOut]].forEach(([k, g]) => { if (k !== q.solo) g.gain.cancelScheduledValues(0), g.gain.value = 0; });
  const buf = await C.startRendering(), a = buf.getChannelData(0), b = buf.getChannelData(1), n = buf.length;
  let peak = .0001; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(a[i]), Math.abs(b[i])); const k = Math.min(3, .93 / peak) * 32767, fade = Math.floor(1.8 * SR);
  const wav = new DataView(new ArrayBuffer(44 + n * 4)), str = (o, s) => [...s].forEach((c, i) => wav.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF"); wav.setUint32(4, 36 + n * 4, true); str(8, "WAVEfmt "); wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 2, true); wav.setUint32(24, SR, true); wav.setUint32(28, SR * 4, true); wav.setUint16(32, 4, true); wav.setUint16(34, 16, true); str(36, "data"); wav.setUint32(40, n * 4, true);
  const pcm = new Int16Array(wav.buffer, 44); for (let i = 0; i < n; i++) { const g = k * Math.min(1, (n - i) / fade); pcm[i * 2] = a[i] * g; pcm[i * 2 + 1] = b[i] * g; }
  return { url: URL.createObjectURL(new Blob([wav.buffer], { type: "audio/wav" })), seconds, words, bpm, style, scale: sc[0], sa: Sa, wav: q.keep ? wav.buffer : null, parts, sung: q.keep ? sung : null };
}
window.TMSong = { make: makeSong, syllables };
})();
