/* Cinema halls that newspapers or reference pages name. Nothing here is guessed.
   [name, sure, maybe, source, address if known]. sure = years a source supports. maybe = wider years when the hall probably ran, but no source gives its opening or closing year. */
const T = "The Tribune", W = "https://en.wikipedia.org/wiki/";
const S = {
  deep: [T + ", 18 Dec 2007", "https://www.tribuneindia.com/2007/20071218/bathinda.htm"],
  sukh: [T + ", Sept 2020", "https://www.tribuneindia.com/news/once-bathindas-hotspot-its-curtains-for-sukhraj-cinema-146715/"],
  bti: [T + ", Bathinda", "https://www.tribuneindia.com/news/archive/bathinda/single-screen-cinemas-struggle-for-survival-459848/"],
  list: ["Justdial cinema list", "https://www.justdial.com/Rampura-Phul/Multiplex-Cinema-Halls-in-Rampura-Phul/nct-10332503"],
  ldh: ["Old Cinemas of Ludhiana", "https://colorsofpunjab.wordpress.com/2012/08/07/the-old-cinemas-of-ludhiana/"],
  asr: [T + ", Amritsar", "https://www.tribuneindia.com/news/amritsar/bleak-picture-414666/"],
  ptl: [T, "https://www.tribuneindia.com/news/features/geometrical-creativity/"],
  fzr: [T + ", Dec 2008", "https://www.tribuneindia.com/2008/20081221/bathinda.htm"],
  jal: ["Punjab Jalandhar blog, Feb 2008", "http://www.punjabjalandhar.info/2008/02/"],
  abh: ["High Court, Sandeep Theatre Abohar case, 2023", "https://www.casemine.com/judgement/in/645feca996286752ef029880"],
  dhu: ["High Court, Deepak Theatre Dhuri case, 1981", "https://highcourtchd.gov.in/landmark_judgments/HC/English/LPA_913_1980.pdf"],
  ldj: ["Punjabi Jagran, July 2020", "https://www.punjabijagran.com/punjab/ludhiana-make-the-history-of-ludhiana-s-ole-cinemaghar-8795666.html"],
  lhr: ["Dawn", "https://www.dawn.com/news/1571121"]
};
const wp = t => ["Wikipedia", W + t];
const TOWNS = [
  ["Rampura Phul", 30.28, 75.24, [["Deep Cinema", [2007, 2007], [1980, 2012], S.deep, "Mour Road"]]],
  ["Bathinda", 30.21, 74.95, [
    ["Sukhraj Cinema", [1980, 2019], 0, S.sukh], ["Pukhraj Cinema", [2007, 2017], [1980, 2020], S.deep, "Goniana Road"], ["Ajaib Theatre", [2007, 2017], [1980, 2019], S.deep, "G T Road"],
    ["Harchand Cinema", [2012, 2017], [1980, 2019], S.bti, "Goniana Road"], ["Fun Cinemas, Mittal City Mall", [2022, 2022], [2012, 2026], S.list, "Goniana Road"]]],
  ["Ludhiana", 30.90, 75.86, [
    ["Raikhy Theatre", [1934, 2012], 0, S.ldh], ["Naulakha Cinema", [1951, 2010], 0, S.ldh], ["Society Cinema", [1957, 2012], 0, S.ldh], ["Deepak Cinema", [1957, 2012], 0, S.ldh],
    ["Sangeet Cinema", [1976, 1976], [1976, 2000], S.ldh], ["Chand Cinema", [1977, 2010], 0, S.ldh], ["Shingar Cinema", [1977, 2012], [1977, 2022], S.ldh],
    ["Nirmal Palace", [1994, 1994], 0, S.ldj, "Daba Road"]]],
  ["Dhuri", 30.37, 75.87, [["Deepak Theatre", [1975, 1976], [1975, 1981], S.dhu]]],
  ["Abohar", 30.14, 74.20, [["Sandeep Theatre", [1959, 2005], [1958, 2022], S.abh]]],
  ["Ferozepur", 30.93, 74.61, [["Raja Talkies (Dhani Ram Theatre)", [1931, 2007], 0, S.fzr], ["Joshi Palace", [1977, 2007], 0, S.fzr]]],
  ["Patiala", 30.34, 76.39, [["Phul Cinema", [1948, 2026], 0, S.ptl]]],
  ["Jalandhar", 31.33, 75.58, [["Friends Cinema", [1976, 2007], 0, S.jal]]],
  ["Amritsar", 31.63, 74.87, [["Crown Cinema", [1916, 1916], [1916, 1930], S.asr], ["Aanaam Cinema", [1971, 2019], 0, S.asr], ["New Rialto", [1980, 2017], 0, S.asr]]],
  ["Lahore", 31.56, 74.34, [["Sagar Theatre", [1934, 1946], 0, S.lhr], ["Plaza Cinema", [1948, 1948], [1948, 1990], S.lhr]]],
  ["Delhi", 28.63, 77.22, [["Regal Cinema", [1933, 2016], 0, wp("List_of_cinemas_in_Delhi")]]],
  ["Jaipur", 26.91, 75.79, [["Raj Mandir", [1977, 2026], 0, wp("Raj_Mandir_Cinema")]]],
  ["Mumbai", 18.95, 72.83, [["Capitol Cinema", [1929, 1929], [1929, 2000], wp("Capitol_Cinema_(Mumbai)")], ["Plaza Cinema", [1936, 2026], 0, wp("Plaza_cinema,_Mumbai")]]],
  ["Kolkata", 22.57, 88.36, [["Chitra Cinema", [1932, 1962], 0, wp("Mitra_Cinema_Hall,_Calcutta")], ["Mitra Cinema", [1964, 2018], 0, wp("Mitra_Cinema_Hall,_Calcutta")]]],
  ["Kochi", 9.97, 76.28, [["Padma Theatre", [1947, 2026], 0, wp("Padma_Theatre")]]],
  ["Kozhikode", 11.25, 75.78, [["Apsara Theatre", [1972, 2022], 0, wp("Apsara_Theatre")]]],
  ["Thiruvananthapuram", 8.48, 76.95, [["Sri Padmanabha Theatre", [1937, 2026], 0, wp("Sri_Padmanabha_Theatre")]]]
];
const inYears = (r, y) => r && y >= r[0] && y <= r[1];
export function kmApart(a, b, c, d) {
  const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
/* The place's own hall first; else one of the nearest halls a source supports for that year; else the nearest probable one. */
export function listedHall(d, m, y, p) {
  if (y < 1916) return null;
  const same = (a, b) => (a || "").toLowerCase() === b.toLowerCase(), home = TOWNS.find(t => same(p.name, t[0])) || TOWNS.find(t => same(p.district, t[0]));
  const at = p.at || (home && [home[1], home[2]]); if (!at) return null;
  const near = TOWNS.map(t => ({ t, km: same(p.name, t[0]) ? 0 : kmApart(at[0], at[1], t[1], t[2]) })).filter(x => x.km < 170).sort((a, b) => a.km - b.km);
  const pick = (x, i) => { const l = x.t[3].filter(h => inYears(h[i], y)); return l.length ? { h: l[(d * 7 + m * 31 + y) % l.length], sure: i === 1, x } : null; };
  let f = null;
  for (const x of near) if (x.km < 9) f = f || pick(x, 1) || pick(x, 2);
  for (const i of [1, 2]) if (!f) {
    const open = near.filter(x => pick(x, i)), l = open.filter(x => x.km < open[0].km + (open[0].km > 40 ? 25 : 1));   // several towns about equally far: take turns
    if (l.length) f = pick(l[(d + m * 5 + y) % l.length], i);
  }
  return f && { hall: f.h[0], addr: f.h[4] || "", town: f.x.t[0], km: Math.round(f.x.km), sure: f.sure, src: { title: f.h[3][0], uri: f.h[3][1] } };
}
