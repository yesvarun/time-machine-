/* The future, from tomorrow to 31 December 2090. One shared timeline, so that every town tells the same future.
   "real" events are official targets or published forecasts; the rest is imagined from them. Nothing here is a prediction. */
export const LAST = 2090;
export const isFuture = date => date > Date.now() + 19800000;          // after today in India

/* What the timeline stands on: [English, Punjabi, Hindi, link] */
export const BASIS = [
  ["UN World Population Prospects 2024", "ਸੰਯੁਕਤ ਰਾਸ਼ਟਰ ਦਾ ਆਬਾਦੀ ਅਨੁਮਾਨ 2024", "संयुक्त राष्ट्र का जनसंख्या अनुमान 2024", "https://population.un.org/wpp/"],
  ["IPCC Sixth Assessment, Asia", "ਆਈਪੀਸੀਸੀ ਦੀ ਮੌਸਮ ਰਿਪੋਰਟ, ਏਸ਼ੀਆ", "आईपीसीसी की जलवायु रिपोर्ट, एशिया", "https://www.ipcc.ch/report/ar6/wg2/downloads/outreach/IPCC_AR6_WGII_FactSheet_Asia.pdf"],
  ["Himalayan glaciers by 2100 (ICIMOD)", "2100 ਤੱਕ ਹਿਮਾਲਿਆ ਦੇ ਗਲੇਸ਼ੀਅਰ (ਇਸੀਮੋਡ)", "2100 तक हिमालय के ग्लेशियर (इसीमोड)", "https://www.aljazeera.com/news/2023/6/20/himalayan-glaciers-may-lose-75-percent-of-ice-by-2100-report"],
  ["Punjab groundwater to 2039", "2039 ਤੱਕ ਪੰਜਾਬ ਦਾ ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ", "2039 तक पंजाब का भूजल", "https://india.mongabay.com/2022/06/accelerating-rate-of-groundwater-depletion-in-punjab-worries-farmers-and-experts/"],
  ["Punjab crops to 2080 (PAU study)", "2080 ਤੱਕ ਪੰਜਾਬ ਦੀਆਂ ਫ਼ਸਲਾਂ (ਪੀਏਯੂ)", "2080 तक पंजाब की फ़सलें (पीएयू)", "https://www.downtoearth.org.in/agriculture/climate-change-crop-yields-in-punjab-will-fall-by-up-to-13-in-next-30-years-87317"],
  ["ISRO plans to 2047", "2047 ਤੱਕ ਇਸਰੋ ਦੀਆਂ ਯੋਜਨਾਵਾਂ", "2047 तक इसरो की योजनाएँ", "https://www.business-standard.com/india-news/isro-charts-plan-for-mars-landing-moon-base-and-deep-space-missions-125082900770_1.html"],
  ["High-speed rail by 2047", "2047 ਤੱਕ ਤੇਜ਼ ਰੇਲ", "2047 तक तेज़ रेल", "https://www.tribuneindia.com/news/india/india-to-build-7000-km-high-speed-rail-corridors-by-2047-vaishnaw"],
  ["NITI Aayog, net zero by 2070", "ਨੀਤੀ ਆਯੋਗ, 2070 ਤੱਕ ਨੈੱਟ ਜ਼ੀਰੋ", "नीति आयोग, 2070 तक नेट ज़ीरो", "https://niti.gov.in/sites/default/files/2026-02/Scenarios-Towards-Viksit-Bharat-and-Net-Zero-%20An-Overview-Vol1.pdf"],
  ["Robots by 2050 (Morgan Stanley)", "2050 ਤੱਕ ਰੋਬੋਟ (ਮੌਰਗਨ ਸਟੈਨਲੀ)", "2050 तक रोबोट (मॉर्गन स्टैनली)", "https://www.morganstanley.com/insights/articles/humanoid-robot-market-5-trillion-by-2050"],
  ["Fusion roadmap (ITER)", "ਫ਼ਿਊਜ਼ਨ ਬਿਜਲੀ ਦਾ ਰਾਹ (ਈਟਰ)", "फ़्यूज़न बिजली का रास्ता (ईटर)", "https://usiter.ornl.gov/fusion-ecosystem/"],
  ["Book: AI 2041, Kai-Fu Lee and Chen Qiufan", "ਕਿਤਾਬ: ਏਆਈ 2041, ਕਾਈ-ਫੂ ਲੀ ਤੇ ਚੇਨ ਚਿਊਫ਼ਾਨ", "किताब: एआई 2041, काई-फू ली और चेन चिउफ़ान", "https://www.penguin.co.uk/books/445514/ai-2041-by-qiufan-kai-fu-lee-and-chen/9780753559031"],
  ["Book: Physics of the Future, Michio Kaku", "ਕਿਤਾਬ: ਫ਼ਿਜ਼ਿਕਸ ਆਫ਼ ਦ ਫ਼ਿਊਚਰ, ਮਿਚੀਓ ਕਾਕੂ", "किताब: फ़िज़िक्स ऑफ़ द फ़्यूचर, मिचियो काकू", "https://en.wikipedia.org/wiki/Physics_of_the_Future"],
  ["Book: 2052, Jorgen Randers", "ਕਿਤਾਬ: 2052, ਯੋਰਗਨ ਰੈਂਡਰਜ਼", "किताब: 2052, योर्गन रैंडर्स", "https://en.wikipedia.org/wiki/2052:_A_Global_Forecast_for_the_Next_Forty_Years"]
];

/* [year, where (w world, i India, p Punjab), what] */
const LINE = [
  [2027, "i", "India's first own crew flies to orbit on Gaganyaan (ISRO target)"],
  [2027, "i", "the first stretch of the Mumbai-Ahmedabad bullet train opens in Gujarat (official target)"],
  [2028, "i", "electric air ambulances begin trials in big cities; the first module of India's space station goes up (targets)"],
  [2028, "p", "AI voice helpers in Punjabi fill government forms and read farm prices aloud on ordinary phones"],
  [2029, "i", "the general election is held; 6G is switched on in a few metro cities"],
  [2030, "i", "Ahmedabad hosts the centenary Commonwealth Games"],
  [2030, "p", "half of all new two-wheelers sold in Punjab are electric; swap-battery stands replace many petrol pumps"],
  [2031, "w", "one company abroad feeds the first small fusion power into a grid, years later than promised"],
  [2032, "i", "cancer vaccines made for one patient at a time reach government hospitals"],
  [2033, "p", "direct-seeded rice, maize and pulses are paid as well as paddy; the first villages stop growing paddy"],
  [2034, "i", "driverless trucks run at night on expressways; truck drivers' unions win retraining pay"],
  [2035, "i", "the Bharatiya Antariksh Station is complete (ISRO target)"],
  [2036, "i", "people of 60 and over pass 15 in every 100; day-care homes for the old open in every tehsil"],
  [2037, "p", "stubble burning ends: straw is bought by biogas and bio-plastic plants"],
  [2038, "w", "rented walking robots lift patients and stack shelves; most families have only seen one, not owned one"],
  [2039, "p", "the feared dry line is reached: water in central Punjab lies near 300 metres; tubewell metering becomes law"],
  [2040, "i", "an Indian astronaut walks on the Moon (ISRO target)"],
  [2041, "w", "most office work is done with AI partners; 'job changer' becomes a common job"],
  [2042, "p", "canals are roofed with solar panels; canal water reaches fields through metered pipes"],
  [2044, "i", "schools in north India shut from May to mid July; outdoor work moves to dawn and night"],
  [2045, "i", "the last new petrol car is sold in India"],
  [2046, "i", "for the first time there are more people over 60 than children under 15 (UN Population Fund forecast)"],
  [2047, "i", "India marks 100 years of independence; an Indian crew post works on the Moon (ISRO goal)"],
  [2048, "i", "the fast rail line from Delhi reaches Amritsar, after many delays"],
  [2050, "w", "about a billion walking robots are at work in the world (bank forecast)"],
  [2052, "w", "the world is 2 degrees warmer than before factories (Randers' forecast)"],
  [2054, "i", "printed kidneys and livers grown from the patient's own cells become ordinary surgery"],
  [2056, "p", "Punjab's water table rises for the first time in 90 years"],
  [2058, "i", "the four-day week becomes the normal week"],
  [2060, "w", "home robots outnumber cars (bank forecast)"],
  [2061, "i", "India's population peaks near 1.7 billion (UN forecast) and begins to fall"],
  [2063, "i", "the first big fusion power station on Indian soil lights up"],
  [2065, "p", "village schools with too few children turn into homes, clinics and libraries for the old"],
  [2067, "w", "sea walls and floating districts protect Mumbai, Shanghai and Miami"],
  [2070, "i", "India reaches net zero emissions (national goal)"],
  [2072, "w", "earpieces and lenses give way to a soft skin patch that listens, translates and shows"],
  [2074, "i", "magnetic trains link the big cities at 600 km an hour"],
  [2076, "w", "a small permanent town of scientists, some of them Indian, lives on Mars"],
  [2078, "p", "covered farms grow more of Punjab's vegetables than open fields; wheat is still sown under the sky"],
  [2080, "w", "people over 65 outnumber those under 18 across the world (UN forecast)"],
  [2083, "w", "typing by thought is common; thought-privacy laws are fought over in every country"],
  [2085, "w", "world population peaks near 10.3 billion (UN forecast)"],
  [2087, "i", "half the ice of the Himalayan glaciers is gone; rivers live on rain and on big lakes built since the 2050s"],
  [2090, "w", "a person born today can expect to live well past 85; many work, study and rest in turns all their life"]
];

/* Everyday life by period: [from year, what is normal] */
const ERAS = [
  [2027, "Phones still rule. AI helpers speak every Indian language and book, fill, translate and tutor. UPI for everything. Electric scooters and e-rickshaws are common, petrol cars still many. Solar roofs. Air purifiers in November. Big fat weddings, reels, cricket. Young people still try for Canada but fewer go. Jobs in call centres, typing and simple coding shrink."],
  [2032, "Light smart glasses beside phones. An AI tutor for each child, a doctor's AI at the village clinic. Drones spray and deliver. 6G in cities. Electric tractors on hire. Cooling roofs, white paint, afternoon curfews in heat. Millets back on the plate. Cash is rare."],
  [2040, "Glasses and earpieces replace most phones. Driverless buses and trucks on main roads, people still drive in lanes. Robots in mills, mandis, hospitals and hotels. Offices half empty. Old parents watched over by sensors and paid carers. Life runs early morning and night from May to July. Solar on every canal and roof, village batteries."],
  [2050, "A shared helper robot in many streets, own one in rich homes. Gene cures for thalassaemia, diabetes held by a yearly shot. Lab-grown milk and meat are cheap, real desi ghee is a luxury. Few children, many old people. Air taxis for hospitals and the rich. Old bazaars roofed, shaded and misted. Turbans and phulkari with cooling thread."],
  [2060, "Four-day week. Most hard work done by machines; people care, teach, repair, grow, perform and guide. Basic income for all adults. Houses are thick, shaded, half underground or retrofitted. Fusion and sun make power nearly free; water is what costs. Villages quiet and green, some empty, some full of returned families from abroad."],
  [2070, "Net zero. No smoke anywhere; old people describe the smell of diesel. Magnetic trains. Skin patches instead of glasses. People of 90 play kabaddi in veterans' leagues with soft exosuits. Memory rooms where one walks through old photos of the family. Handmade things, live singers and human cooks are prized."],
  [2080, "Thought-typing, talking walls, clothes that heal small cuts. Many live past 95. Weather is harsh but planned for: rain halls, cool streets, lake cities. Relatives on the Moon or Mars send letters with a delay. Small families, chosen families. Old crafts, gurbani, folk song and langar go on by human hands, on purpose."]
];

/* Imagined hard times, for north India: [yyyymm, what] */
const HARD = [
  [202906, "The long summer of 2029: 40 days in a row above 45 degrees across Punjab, Haryana and Rajasthan; power cuts, schools closed, hospitals full"],
  [203309, "The September floods of 2033: the Sutlej, Beas and Ghaggar break their banks after a week of rain; thousands of villages under water"],
  [203806, "The three dark days of June 2038: a cyber failure shuts the power grid and payments across north India; people share cash, water and hand pumps"],
  [203911, "The dry line of 2039: deep tubewells fail in dozens of blocks of central Punjab and water comes by tanker trains"],
  [204406, "The heat dome of June 2044: 51.6 degrees and hot nights for three weeks; schools, gurdwaras and mandirs become cooling halls"],
  [204908, "The cloudbursts of August 2049: hill rivers tear down roads and bridges in Himachal and flood the plains below"],
  [205403, "The wheat blight of 2054: a new fungus takes a third of the crop of the north; bread is rationed for a season"],
  [205906, "The water summer of 2059: rivers run at half their flow and every home gets a daily water ration"],
  [206307, "The lake burst of July 2063: a glacier lake above the Sutlej gives way; warnings save most people but the valley towns are wrecked"],
  [206810, "The silent week of October 2068: a fault stops AI services across the continent; people relearn driving, billing and cooking by hand"],
  [207405, "The white sky of May 2074: 52.4 degrees; millions live by night for a month"],
  [207909, "The great monsoon of 2079: two seasons' rain in ten days; the new lakes hold, the old drains do not"],
  [208501, "The winter fever of 2085: a new flu spreads across Asia and is stopped by a vaccine within nine weeks"],
  [208806, "The empty rivers of 2088: glaciers no longer feed the summer flow and the lakes fall to their lowest mark"]
];

/* What Punjab's districts are known for today, to grow their future from */
const HOME = {
  amritsar: "the Golden Temple and its langar, the walled city, Wagah road, textile and food trade, airport", barnala: "tractor and combine makers, Trident mills, grain mandi", bathinda: "the refinery at Phullo Khari, the closed Guru Nanak thermal plant and its lakes, AIIMS, the cotton belt, sand dunes, Qila Mubarak, a huge rail junction",
  faridkot: "medical university, princely buildings, cotton and wheat", "fatehgarh sahib": "Sirhind, the Shaheedi Sabha, steel mills of Mandi Gobindgarh", fazilka: "kinnow orchards, border villages, the clock tower, solar farms", ferozepur: "the Sutlej border, cantonment, Hussainiwala, floods", gurdaspur: "sugar mills, Dera Baba Nanak and the Kartarpur corridor, the Beas and Ravi",
  hoshiarpur: "the Shivalik foothills, wood inlay craft, mango orchards, seasonal choes", jalandhar: "sports goods, hand tools, NRIs' homes, media houses, hospitals", kapurthala: "the Rail Coach Factory, princely palaces, Sultanpur Lodhi and the Kali Bein", ludhiana: "hosiery, bicycles, machine tools, Punjab Agricultural University, the Buddha Nullah",
  malerkotla: "vegetables, badges and embroidery, a tradition of harmony between faiths", mansa: "cotton, salty groundwater, the Talwandi Sabo power plant at Banawala", moga: "the big milk plant, NRIs' villages, grain", muktsar: "waterlogged salty land, shrimp ponds, cotton, the Maghi mela", "sri muktsar sahib": "waterlogged salty land, shrimp ponds, cotton, the Maghi mela",
  pathankot: "the gateway to Jammu and Himachal, Shahpur Kandi and Ranjit Sagar dams, the Ravi, stone crushers, litchi orchards", patiala: "the royal city, Rajindra hospital, Punjabi University, locomotive works, the Ghaggar floods, phulkari and jutti", rupnagar: "the Sutlej headworks, wetlands, IIT Ropar, Harappan remains", "sahibzada ajit singh nagar": "IT parks, the airport, sports stadiums, fast growing sectors", sangrur: "the big biogas plant at Lehragaga, wheat and paddy, PGI satellite hospital", "shahid bhagat singh nagar": "Banga and Khatkar Kalan, NRIs' homes, sugar mill", "tarn taran": "the great sarovar, basmati, border villages, Harike wetland"
};

/* ---------- numbers: the same for every town, so nothing contradicts ---------- */
const at = (y, l) => { for (let i = 1; i < l.length; i++) if (y <= l[i][0]) { const [a, b] = [l[i - 1], l[i]]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return l[l.length - 1][1]; };
export const dearer = y => Math.pow(1.04, Math.min(y, 2050) - 2026) * Math.pow(1.03, Math.max(0, y - 2050));   // 4% a year to 2050, then 3%
const nice = n => { const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - 1)), k = n / p < 20 ? 1 : 5; return Math.round(n / (p * k)) * p * k; };
const inr = n => "\u20B9" + nice(n).toLocaleString("en-IN");
const L3 = (l, en, pa, hi) => l === "pa" ? pa : l === "hi" ? hi : en;
export function futureMeters(y, india, punjab, l) {
  const o = [], f = dearer(y), add = (a, b) => o.push({ label: L3(l, ...a), value: L3(l, ...b) }), same = s => [s, s, s];
  if (india) {
    const p = at(y, [[2024, 145], [2036, 159], [2050, 168], [2061, 170], [2081, 164], [2100, 150.5]]).toFixed(0);
    add(["India's population", "ਭਾਰਤ ਦੀ ਆਬਾਦੀ", "भारत की आबादी"], ["~" + (p / 100).toFixed(2) + " billion", "~" + p + " ਕਰੋੜ", "~" + p + " करोड़"]);
    const a = Math.round(at(y, [[2024, 28.4], [2050, 39.2], [2081, 46.6], [2100, 48]]));
    add(["Half of India is older than", "ਅੱਧਾ ਭਾਰਤ ਇਸ ਉਮਰ ਤੋਂ ਵੱਡਾ", "आधा भारत इस उम्र से बड़ा"], ["~" + a + " years", "~" + a + " ਸਾਲ", "~" + a + " साल"]);
  } else {
    const p = at(y, [[2024, 82], [2054, 98], [2085, 103], [2100, 102]]) / 10;
    add(["World population", "ਦੁਨੀਆ ਦੀ ਆਬਾਦੀ", "दुनिया की आबादी"], ["~" + p.toFixed(1) + " billion", "~" + (p * 100).toFixed(0) + " ਕਰੋੜ", "~" + (p * 100).toFixed(0) + " करोड़"]);
    const a = Math.round(at(y, [[2024, 73.3], [2054, 77.4], [2100, 82]]));
    add(["World life expectancy", "ਦੁਨੀਆ ਦੀ ਔਸਤ ਉਮਰ", "दुनिया की औसत उम्र"], ["~" + a + " years", "~" + a + " ਸਾਲ", "~" + a + " साल"]);
  }
  add(["World warmer by", "ਧਰਤੀ ਕਿੰਨੀ ਗਰਮ ਹੋਈ", "धरती कितनी गर्म हुई"], same("~" + at(y, [[2026, 1.4], [2052, 2], [2090, 2.6]]).toFixed(1) + " \u00B0C"));
  if (punjab) { const w = Math.round(at(y, [[2026, 190], [2039, 300], [2056, 310], [2090, 180]]) / 10) * 10; add(["Depth of tubewells, central Punjab", "ਟਿਊਬਵੈੱਲਾਂ ਦੀ ਡੂੰਘਾਈ, ਕੇਂਦਰੀ ਪੰਜਾਬ", "ट्यूबवेल की गहराई, मध्य पंजाब"], ["~" + w + " metres", "~" + w + " ਮੀਟਰ", "~" + w + " मीटर"]); }
  else { const s = Math.round(at(y, [[2026, 2], [2050, 20], [2090, 55]])); add(["Sea higher than in 2020 by", "2020 ਤੋਂ ਸਮੁੰਦਰ ਕਿੰਨਾ ਉੱਚਾ", "2020 से समुद्र कितना ऊँचा"], ["~" + s + " cm", "~" + s + " ਸੈਂਟੀਮੀਟਰ", "~" + s + " सेंटीमीटर"]); }
  const b = at(y, [[2026, .0001], [2035, .013], [2050, 1], [2060, 3], [2090, 6]]), cr = nice(Math.max(1, b * 100));
  add(["Walking robots in the world", "ਦੁਨੀਆ ਵਿੱਚ ਤੁਰਦੇ ਰੋਬੋਟ", "दुनिया में चलते रोबोट"], b < .01 ? ["under 1 crore", "1 ਕਰੋੜ ਤੋਂ ਘੱਟ", "1 करोड़ से कम"].map((x, i) => i ? x : "under 10 million") : ["~" + (b < 1 ? nice(b * 1000) + " million" : b.toFixed(1) + " billion"), "~" + cr + " ਕਰੋੜ", "~" + cr + " करोड़"]);
  if (india) {
    add(["Gold (10g)", "ਸੋਨਾ (10 ਗ੍ਰਾਮ)", "सोना (10 ग्राम)"], same("~" + inr(126000 * Math.pow(1.05, y - 2026))));
    add(["Cup of tea", "ਚਾਹ ਦਾ ਕੱਪ", "चाय का कप"], same("~" + inr(15 * f)));
    add(["\u20B9100 of 2026 feels like", "2026 ਦੇ ₹100 ਬਰਾਬਰ", "2026 के ₹100 के बराबर"], same("~" + inr(100 * f)));
  }
  return o;
}

const near = (y, yy) => Math.abs(yy - y) <= 2;
/* The part of every future prompt that is the same: the world as it stands on that day. */
export function futureWorld(d, m, y, p, india, punjab, about) {
  const past = LINE.filter(x => x[0] < y || (x[0] === y && m > 6)), seen = past.filter(x => india ? x[1] !== "p" || punjab : x[1] === "w"), next = LINE.filter(x => x[0] > y || (x[0] === y && m <= 6)).filter(x => india ? x[1] !== "p" || punjab : x[1] === "w").slice(0, 5);
  const era = ERAS.filter(x => x[0] <= y).pop() || ERAS[0], f = dearer(y), k = HOME[(p.district || "").toLowerCase()] || HOME[(p.name || "").toLowerCase()];
  return `You are a careful futurologist, with a storyteller's eye. The date is AFTER today, so you IMAGINE it, from real forecasts and present-day inventions. Follow this shared timeline exactly; every town uses it.
HAS HAPPENED BY NOW: ${seen.slice(-16).map(x => x[0] + ": " + x[2]).join("; ") || "little has changed since 2026"}.
FRESH NEWS OF THESE YEARS: ${seen.filter(x => near(y, x[0])).map(x => x[2]).join("; ") || "steady years"}.
NOT YET HAPPENED (you may only show it as a hope, plan or worry): ${next.map(x => x[0] + ": " + x[2]).join("; ") || "unknown"}.
EVERYDAY LIFE NOW: ${era[1]}
${india ? `PRICES: everything costs about ${f.toFixed(1)} times the 2026 price. Tea ${inr(15 * f)}, a simple thali ${inr(100 * f)}, a town bus ride ${inr(15 * f)}, a cinema seat ${inr(200 * f)}, a day's plain wage ${inr(700 * f * (1 + (y - 2026) * .015))}.` : `Prices are about ${f.toFixed(1)} times those of 2026.`}
THIS PLACE TODAY, to grow its future from: ${k ? p.district + " district is known for " + k + ". " : ""}${about || ""} Think as people who live there would: what becomes of its real industries, crops, rivers, markets, buildings, people who left and people who stayed. Some things get better, some worse, much stays the same: festivals, food, faith, gossip, family. Each town must feel different from any other.
RULES: concrete and believable, no magic, no war, no blame on any community or country. Use invented ordinary names for all people. Never name a real person, living or dead (no real singer, film star, player or politician), and no real party or company, and do not say who holds high office. Newspapers and channels are invented ones.`;
}
export const futureHard = (n, y) => { const l = HARD.filter(x => x[0] * 100 + 28 <= n); return l.length ? l[l.length - 1][1] : ""; };
export const FUTURE_NAMES = [[2027,2060,"Harpreet Singh"],[2027,2055,"Sandeep Kumar"],[2027,2065,"Gagandeep Singh"],[2027,2075,"Gurnoor Singh"],[2027,2090,"Arjan Singh"],[2030,2090,"Fateh Singh"],[2030,2090,"Aarav Sharma"],[2027,2070,"Salim Mohammad"],[2035,2090,"Zorawar Singh"],[2035,2090,"Vihaan Kumar"],[2040,2090,"Agamjot Singh"],[2045,2090,"Kabir Masih"],[2050,2090,"Nihal Singh"],[2050,2090,"Rehmat Ali"],[2055,2090,"Suraj Prakash"]];
export const FUTURE_WORK = [[2027,2090,"farmer with a few acres"],[2027,2090,"sweet-maker who still works by hand"],[2027,2090,"schoolteacher, teaching beside an AI tutor"],[2027,2050,"truck driver who sees driverless trucks coming"],[2027,2045,"tractor mechanic learning electric tractors"],[2027,2050,"spray-drone pilot for hire"],[2027,2090,"tailor"],[2030,2080,"robot repairman"],[2030,2090,"carer for old people"],[2035,2090,"water keeper who watches the wells"],[2040,2090,"solar-canal keeper"],[2040,2090,"grower in a covered farm"],[2042,2090,"operator of a cooling hall"],[2045,2090,"guide to old buildings"],[2050,2090,"organ-printing technician at the hospital"],[2050,2090,"night-market cook"],[2055,2090,"collector of family memories"],[2060,2090,"retired Moon-base welder"],[2060,2090,"folk singer with a tumbi"],[2065,2090,"seed keeper of old wheats"]];
export const HIT_LABELS = [["New song on everyone's lips", "ਸਭ ਦੀ ਜ਼ੁਬਾਨ ’ਤੇ ਨਵਾਂ ਗੀਤ", "सबकी ज़ुबान पर नया गीत"], ["Show everyone follows", "ਪ੍ਰੋਗਰਾਮ ਜੋ ਸਭ ਵੇਖਦੇ ਹਨ", "कार्यक्रम जो सब देखते हैं"], ["Ad everyone knows", "ਇਸ਼ਤਿਹਾਰ ਜੋ ਸਭ ਨੂੰ ਯਾਦ ਹੈ", "विज्ञापन जो सबको याद है"]];
export const lang3 = (l, x) => l === "pa" ? x[1] : l === "hi" ? x[2] : x[0];
/* Real people must not be put into an invented future. */
export const REAL_PEOPLE = /\b(modi|rahul gandhi|kejriwal|bhagwant mann|amit shah|trump|musk|putin|xi jinping|zelensky|ambani|adani|kuldeep manak|gurdas maan|diljit|sidhu moose|babbu maan|chamkila|shah rukh|salman khan|amitabh|kohli|tendulkar)\b|ਕੁਲਦੀਪ ਮਾਣਕ|ਗੁਰਦਾਸ ਮਾਨ|ਦਿਲਜੀਤ|ਸਿੱਧੂ ਮੂਸੇ|ਬੱਬੂ ਮਾਨ|ਚਮਕੀਲਾ|ਸ਼ਾਹਰੁਖ|ਅਮਿਤਾਭ|ਕੋਹਲੀ|कुलदीप माणक|गुरदास मान|दिलजीत|शाहरुख|अमिताभ|कोहली|ਮੋਦੀ|ਕੇਜਰੀਵਾਲ|ਭਗਵੰਤ ਮਾਨ|ਅਮਿਤ ਸ਼ਾਹ|ਟਰੰਪ|ਅੰਬਾਨੀ|ਅਡਾਨੀ|मोदी|केजरीवाल|भगवंत मान|अमित शाह|ट्रंप|अंबानी|अडानी/i;
