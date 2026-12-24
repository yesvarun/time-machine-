/* Cross-check of a page against its date: cities that were not built yet, names that came later, and things nobody had seen yet. */

/* [name, country, work began (yyyymm), a working city by (yyyymm), what stood there before, what it was while being built] */
const NEW_CITIES = [
  [/^(chandigarh|sector \d+.*)$/i, "in", 195101, 196611, "There is NO city and no town called Chandigarh. The land is farming villages such as Burail and Attawa, with mango groves and seasonal streams below the Shivalik hills, near the Chandi temple and the old fort and bazaar of Mani Majra, in Kharar tehsil of Ambala district. The nearest towns are Kharar, Kalka and Ambala.",
    "Chandigarh is being built from bare fields: work began in 1951, Le Corbusier, Pierre Jeanneret, Maxwell Fry and Jane Drew plan it, Punjab's government moved there from Shimla on 21 September 1953 and President Rajendra Prasad inaugurated it on 7 October 1953. Most sectors are still empty plots and dust, a few (such as Sector 22) are lived in, labourers' camps stand all round, and even in 1961 it had only about one lakh people. Sukhna Lake was made in 1958; the Rose Garden (1967) and Rock Garden (1976) do not exist. It is the capital of Punjab alone: there is no Haryana and no Union Territory before 1 November 1966."],
  [/^(mohali|(sahibzada )?ajit singh nagar|s\.?a\.?s\.? nagar)/i, "in", 196611, 197512, "There is NO town here: only the farming village of Mohali and its neighbours, in Kharar tehsil.", "The new town of Mohali is being laid out beside Chandigarh, sector by sector, among fields; it was named Sahibzada Ajit Singh Nagar in 1975."],
  [/^panchkula/i, "in", 197001, 199508, "There is NO city here: only small villages by the Ghaggar below the hills, near Mani Majra, Pinjore and Kalka.", "Panchkula is a young planned township of Haryana, still largely plots and new roads; it became a district only in 1995."],
  [/^gandhinagar/i, "in", 196501, 197101, "There is NO city here: only villages and ravines on the bank of the Sabarmati, north of Ahmedabad.", "Gandhinagar is being built as Gujarat's new capital; the government moved in 1970."],
  [/^new delhi/i, "in", 191112, 193102, "New Delhi does NOT exist. The page is about Delhi: the walled city of Shahjahanabad and its bazaars, the Civil Lines, and villages such as Raisina and Malcha to the south.", "New Delhi is being built on Raisina hill (announced 12 December 1911, inaugurated 13 February 1931); daily life is in the old walled city of Delhi."],
  [/^(jamshedpur|tatanagar)/i, "in", 190801, 191901, "There is NO town here: only the village of Sakchi in the forests of Singhbhum.", "A steel town is rising at Sakchi round the Tata works, which made their first steel in 1912; it was named Jamshedpur in 1919."],
  [/^bhilai/i, "in", 195501, 196101, "There is NO steel town here: only villages near Durg.", "Bhilai's steel plant and township are being built with Soviet help; its first furnace was lit in 1959."],
  [/^rourkela/i, "in", 195401, 196101, "There is NO steel city here: only small villages among forest hills, and a railway halt.", "Rourkela's steel plant and township are being built with German help."],
  [/^bokaro steel city/i, "in", 196501, 197301, "There is NO steel city here: only villages near Chas.", "Bokaro's steel plant and township are being built."],
  [/^(navi mumbai|new bombay|vashi|nerul|kharghar|belapur)/i, "in", 197103, 199001, "Navi Mumbai does NOT exist: only fishing and farming villages and salt pans across the creek from Bombay, round Panvel and Thane.", "New Bombay is being laid out by CIDCO, node by node, among villages and marsh."],
  [/^greater noida/i, "in", 199101, 200501, "Greater Noida does NOT exist: only farming villages of Bulandshahr and Ghaziabad districts.", "Greater Noida is new: wide empty roads, plots and villages."],
  [/^noida/i, "in", 197604, 198801, "Noida does NOT exist: only farming villages by the Yamuna, across from Delhi.", "Noida, set up on 17 April 1976, is an industrial township still being laid out among villages."],
  [/^(nava raipur|naya raipur|atal nagar)/i, "in", 200201, 201501, "Naya Raipur does NOT exist: only farming villages south-east of Raipur.", "Naya Raipur is being built among villages; its wide roads are nearly empty."],
  [/^auroville/i, "in", 196802, 198001, "Auroville does NOT exist: only bare red-earth plateau and Tamil fishing and farming villages near Pondicherry.", "Auroville, founded on 28 February 1968, is a few huts, saplings and young settlers on bare red earth."],
  [/^nilokheri/i, "in", 194801, 195201, "There is NO town here: only scrub and marsh beside the Grand Trunk Road near Karnal.", "Nilokheri is being built by and for refugees from West Punjab."],
  [/^gandhidham/i, "in", 194801, 195501, "There is NO town here: only scrub near Anjar and the Kutch coast.", "Gandhidham is being built for Sindhi refugees near the new port of Kandla."],
  [/^ulhasnagar/i, "in", 194201, 195001, "There is NO town here: only villages near Kalyan.", "The place is Kalyan Camp: military barracks, from 1947 full of Sindhi refugees; named Ulhasnagar in 1949."],
  [/^(sri ganganagar|shri ganganagar|ganganagar)/i, "in", 192710, 193501, "There is NO city here: only the small desert settlement of Ramnagar in Bikaner State; the Gang Canal opened in October 1927.", "Sri Ganganagar is a new canal-colony mandi town of Bikaner State."],
  [/^itanagar/i, "in", 197301, 198001, "There is NO town here: only forest, Nyishi villages and the ruins of the old Ita fort.", "Itanagar is being built as the new capital of Arunachal Pradesh."],
  [/^islamabad/i, "pk", 196101, 196801, "There is NO city called Islamabad: only villages such as Saidpur and Golra below the Margalla hills, near Rawalpindi.", "Islamabad is being built as Pakistan's new capital; most offices are still in Rawalpindi."],
  [/^(faisalabad|lyallpur)/i, "pk", 189201, 190401, "There is NO town here: only the dry Sandal Bar with its herders.", "The canal-colony town of Lyallpur is being laid out round its clock tower."],
  [/^bras[ií]lia/i, "br", 195610, 196401, "There is NO city here: only the dry cerrado plateau of Goi\u00e1s, with cattle farms.", "Bras\u00edlia is being built; it was inaugurated on 21 April 1960."],
  [/^canberra/i, "au", 191303, 192705, "There is NO city here: only sheep stations and a village on the Limestone Plains.", "Canberra, named on 12 March 1913, is a scattering of works camps and first buildings; Parliament moved there in May 1927."],
  [/^(naypyidaw|nay pyi taw)/i, "mm", 200201, 200803, "There is NO city here: only scrub and villages near Pyinmana.", "Naypyidaw is being built as the new capital of Myanmar."],
  [/^abuja/i, "ng", 197602, 199112, "There is NO city here: only Gwari villages on the savanna.", "Abuja is being built as Nigeria's new capital."],
  [/^putrajaya/i, "my", 199508, 200201, "There is NO city here: only oil-palm and rubber estates at Prang Besar.", "Putrajaya is being built as Malaysia's government city."],
  [/^las vegas/i, "us", 190505, 191103, "There is NO city here: only a ranch and springs in the desert.", "Las Vegas is a dusty new railway town."],
  [/^tel aviv/i, "il", 190904, 192101, "Tel Aviv does NOT exist: only sand dunes north of the port of Jaffa.", "Tel Aviv is a small new garden suburb of Jaffa."]
];
/* [today's name, country, name until this date (yyyymmdd), old name] */
const OLD_NAMES = [[/^mumbai/i, "in", 19951101, "Bombay"], [/^chennai/i, "in", 19960930, "Madras"], [/^kolkata/i, "in", 20010101, "Calcutta"], [/^(bengaluru|bangalore)/i, "in", 20141101, "Bangalore"], [/^thiruvananthapuram/i, "in", 19911001, "Trivandrum"], [/^kochi/i, "in", 19960101, "Cochin"], [/^kozhikode/i, "in", 19900101, "Calicut"], [/^vadodara/i, "in", 19740101, "Baroda"], [/^pune/i, "in", 19780101, "Poona"], [/^varanasi/i, "in", 19560524, "Benares"], [/^prayagraj/i, "in", 20181016, "Allahabad"], [/^gurugram/i, "in", 20160927, "Gurgaon, a small market town until the 1980s"], [/^puducherry/i, "in", 20061001, "Pondicherry"], [/^faisalabad/i, "pk", 19770901, "Lyallpur"], [/^sahiwal/i, "pk", 19661101, "Montgomery"], [/^attock/i, "pk", 19780101, "Campbellpur"], [/^istanbul/i, "tr", 19300328, "Constantinople"], [/^ho chi minh/i, "vn", 19760702, "Saigon"], [/^(saint|st\.?) petersburg/i, "ru", 19910906, "Petersburg until 1914, Petrograd until 1924, then Leningrad"], [/^volgograd/i, "ru", 19611110, "Tsaritsyn until 1925, then Stalingrad"], [/^beijing/i, "cn", 19490927, "Peking (Peiping from 1928)"], [/^oslo/i, "no", 19250101, "Kristiania"], [/^dhaka/i, "bd", 19821001, "Dacca"], [/^yangon/i, "mm", 19890618, "Rangoon"]];
const VILLAGES = /burail|attawa|mani ?majra|maloya|dhanas|hallomajra|khuda|sarangpur|behlana|kaimbwala|palsora|badheri|buterla/i;

export function cityStage(d, m, y, p) {
  const ym = y * 100 + m, n = y * 10000 + m * 100 + d, own = p.name || "", name = /^chandigarh$/i.test(p.state || "") && !VILLAGES.test(own) ? "Chandigarh" : own;
  const c = NEW_CITIES.find(k => k[1] === p.cc && k[0].test(name) && k[4]), o = OLD_NAMES.find(k => k[1] === p.cc && k[2] && n < k[2] && k[0].test(own));
  const stage = !c ? "" : ym < c[2] ? "before" : ym < c[3] ? "building" : "";
  let fact = stage === "before" ? c[4] : stage === "building" ? c[5] : "";
  if (stage === "before" && name === "Chandigarh" && ym >= 194803) fact += " In March 1948 the government chose this land for Punjab's new capital, to replace Lahore; the villagers know their land will be taken, but nothing is built. Punjab's government sits in Shimla.";
  if (o) fact = (fact + " At this date the place is called " + o[3] + "; use that name in the text.").trim();
  return { stage, began: stage ? Math.floor(c[2] / 100) : 0, fact: fact && "CHECKED HISTORY OF THE PLACE (stronger than anything else you believe): " + fact + (stage === "before" ? " Write the whole page about those villages and the nearest towns: no city streets, sectors, cinemas, colleges, offices or shops of the later city, and call the later city's name nothing but the future." : "") };
}

/* [first seen in the world, first ordinary in India, what, how it is written] */
const w = s => new RegExp("(?:^|[^\\p{L}\\p{M}])(?:" + s + ")(?![\\p{L}\\p{M}])", "iu");
const NOT_YET = [
  [1920, 1927, "radio", w("radio(?: sets?)?|ਰੇਡੀਓ|रेडियो")], [1896, 1899, "cinema", w("cinemas?|ਸਿਨੇਮਾ|ਸਿਨੇਮੇ|सिनेमा")], [1927, 1931, "talking films", w("talkies?")],
  [1936, 1959, "television", w("televisions?|t\\.?v\\.?|ਟੈਲੀਵਿਜ਼ਨ|ਟੀ\\.?ਵੀ\\.?|टेलीविज़न|टेलीविजन|टी\\.?वी\\.?")], [1954, 1960, "transistor radio", w("transistors?|ਟ੍ਰਾਂਜ਼ਿਸਟਰ|ट्रांज़िस्टर|ट्रांजिस्टर")],
  [1963, 1975, "cassettes", w("(?:audio )?cassettes?|ਕੈਸੇਟ|ਕੈਸਟ|कैसेट")], [1972, 1980, "VCR", w("vcrs?|video cassettes?|ਵੀਸੀਆਰ|वीसीआर")], [1960, 1978, "plastic bags and bottles", w("plastic (?:bags?|bottles?)|polythene(?: bags?)?|water bottles?|mineral water|ਪਲਾਸਟਿਕ|ਪਾਣੀ ਦੀ ਬੋਤਲ|प्लास्टिक|पानी की बोतल")],
  [1946, 1985, "computers", w("computers?|laptops?|ਕੰਪਿਊਟਰ|कंप्यूटर|कम्प्यूटर")], [1983, 1995, "mobile phones", w("mobile(?: phones?)?|cell ?phones?|ਮੋਬਾਈਲ|मोबाइल")], [2007, 2009, "smartphones", w("smart ?phones?|ਸਮਾਰਟਫ਼?ੋਨ|स्मार्टफ़?ोन")], [1991, 1996, "internet", w("internet|websites?|e-?mails?|ਇੰਟਰਨੈੱਟ|इंटरनेट|ईमेल")],
  [2009, 2010, "WhatsApp", w("whats ?app|ਵਟਸਐਪ|व्हाट्सएप")], [2005, 2006, "YouTube", w("youtube|ਯੂਟਿਊਬ|यूट्यूब")], [2004, 2006, "Facebook", w("facebook|ਫੇਸਬੁੱਕ|फ़ेसबुक|फेसबुक")], [2016, 2016, "UPI", w("upi|paytm|phonepe|ਯੂਪੀਆਈ|यूपीआई")], [1967, 1990, "ATMs", w("atms?|ਏਟੀਐੱਮ|एटीएम")],
  [1928, 1965, "LPG cooking gas", w("lpg|gas cylinders?|ਗੈਸ ਸਿਲੰਡਰ|गैस सिलेंडर")], [1983, 1983, "Maggi", w("maggi|ਮੈਗੀ|मैगी")], [1983, 1983, "Maruti cars", w("maruti|ਮਾਰੂਤੀ|मारुति")], [1958, 1958, "Ambassador cars", w("ambassador cars?|ਅੰਬੈਸਡਰ ਕਾਰ|एंबेसडर कार")], [1886, 1950, "Coca-Cola", w("coca[- ]cola|ਕੋਕਾ[- ]ਕੋਲਾ|कोका[- ]कोला")], [1977, 1977, "Thums Up", w("thums up")], [1937, 1937, "Dalda", w("dalda|ਡਾਲਡਾ|डालडा")], [1936, 1936, "All India Radio", w("all india radio|ਆਲ ਇੰਡੀਆ ਰੇਡੀਓ|ऑल इंडिया रेडियो")], [1959, 1959, "Doordarshan", w("doordarshan|ਦੂਰਦਰਸ਼ਨ|दूरदर्शन")],
  [2002, 2002, "Delhi Metro", w("delhi metro|ਦਿੱਲੀ ਮੈਟਰੋ|दिल्ली मेट्रो")], [2019, 2019, "Vande Bharat trains", w("vande bharat|ਵੰਦੇ ਭਾਰਤ|वंदे भारत")], [1988, 1988, "Shatabdi trains", w("shatabdi(?: express)?|ਸ਼ਤਾਬਦੀ ਐਕਸਪ੍ਰੈੱ?ਸ|शताब्दी एक्सप्रेस")], [1969, 1969, "Rajdhani Express", w("rajdhani express|ਰਾਜਧਾਨੀ ਐਕਸਪ੍ਰੈੱ?ਸ|राजधानी एक्सप्रेस")],
  [2008, 2008, "IPL", w("ipl|ਆਈਪੀਐੱਲ|आईपीएल")], [1971, 1971, "Bangladesh", w("bangladesh|ਬੰਗਲਾਦੇਸ਼|बांग्लादेश")], [1966, 1967, "Haryana as a state", w("haryana (?:state|government)")], [1945, 1945, "atom bomb", w("atom(?:ic)? bombs?|ਐਟਮ ਬੰਬ|परमाणु बम")], [1945, 1945, "United Nations", w("united nations|ਸੰਯੁਕਤ ਰਾਸ਼ਟਰ|संयुक्त राष्ट्र")], [1938, 1955, "nylon", w("nylon|ਨਾਈਲੋਨ|नायलॉन")], [1903, 1911, "aeroplanes", w("aeroplanes?|airplanes?|ਹਵਾਈ ਜਹਾਜ਼|हवाई जहाज़?")]
];
export const notYet = (y, india) => NOT_YET.filter(k => k[india ? 1 : 0] > y);
export const notYetList = (y, india) => { const l = notYet(y, india).map(k => k[2]); return l.length ? "NOT KNOWN HERE YET at this date, so never mention: " + l.join(", ") + "." : ""; };

/* Every line of a page that a reader sees, numbered, with a way to write it back */
export function lines(o) {
  const l = [], put = (box, k, what) => { if (box && typeof box[k] === "string" && box[k].trim() && !/^not recorded$/i.test(box[k])) l.push({ what, get: () => box[k], set: v => { box[k] = v; } }); };
  put(o, "overview", "overview"); put(o, "vibe", "era stamp");
  (o.clippings || []).forEach((c, i) => { put(c, "headline", "news " + (i + 1) + " headline"); put(c, "body", "news " + (i + 1) + " text"); put(c, "source", "news " + (i + 1) + " newspaper"); });
  (o.params || []).forEach(q => put(q, "value", "fact: " + q.label));
  (o.hits || []).forEach(h => { put(h, "title", h.label); put(h, "by", h.label + ", by"); put(h, "note", h.label + ", note"); });
  if (o.life) { const f = o.life; ["work", "earns", "title", "intro"].forEach(k => put(f, k, "story " + k)); (f.day || []).forEach(k => { put(k, "text", "story, " + k.time); put(k, "buy", "story, " + k.time + ", he pays for"); put(k, "price", "story, " + k.time + ", price"); (k.places || []).forEach(z => put(z, "name", "story, " + k.time + ", place he is at")); }); put(f, "close", "story end"); }
  return l;
}
/* Things on the page that did not exist yet. World news may speak of what India did not have. */
export function tooEarly(o, y, india) {
  return lines(o).flatMap((x, i) => { const t = x.get(), k = (/^news|^fact|^overview/.test(x.what) ? notYet(y, false) : notYet(y, india)).find(z => z[3].test(t)); return k ? [{ no: i + 1, what: k[2] }] : []; });
}
