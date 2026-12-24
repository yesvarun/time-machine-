/* Story ideas for the imagined future: [from, to, desk, idea, where]. Desks: work, folk, state, nation, world, play. where: p Punjab, i India, "" anywhere.
   Every town and day draws its own set, and the AI only fills in names, places and numbers. */
const S = [
/* work, farms, water, trade */
[2027,2033,"work","a farmer's group buys one spray drone for twelve villages; the pilot is a 22-year-old woman who learnt on a phone game","p"],
[2027,2036,"work","straw that used to be burnt now sells by the bale to a gas plant; two brothers quarrel over whose straw it is","p"],
[2028,2040,"work","shopkeepers of the old bazaar pool money for one shared AI accountant; the munshi of 40 years becomes its teacher",""],
[2030,2044,"work","the last petrol pump on the main road turns into a battery-swap stand and tea stall",""],
[2032,2048,"work","a village votes to stop sowing paddy; half the fields go to maize, moong and one pond","p"],
[2034,2050,"work","truck drivers win a year of paid training after driverless lorries take the night route","i"],
[2036,2052,"work","water meters come to tubewells; an old farmer frames his last free electricity bill","p"],
[2038,2058,"work","the closed power station's lakes become a cooling park and fish farm",""],
[2040,2060,"work","robots now lift the sacks at the grain market; the loaders' union buys six of them and rents them out","i"],
[2042,2065,"work","solar roofs over the canal pay the village school's whole budget","p"],
[2045,2070,"work","a sweet shop refuses its tenth offer from a machine kitchen; the queue for hand-made jalebi reaches the road","i"],
[2047,2075,"work","cotton grown indoors by night light brings weavers back to a closed mill",""],
[2050,2078,"work","an empty cinema becomes a tower of spinach and strawberries; the ticket window sells salad",""],
[2055,2085,"work","the town's first repair lane for home robots opens; they are treated like old tractors, with a mechanic who listens to the sound",""],
[2056,2075,"work","after ninety years the well water rises by a hand's width; people bring sweets to the pump","p"],
[2060,2090,"work","the refinery's last tower is taken down and its steel goes into a bridge",""],
[2062,2090,"work","a grandmother's seed box brings back a wheat lost for eighty years; it stands up to the heat better than the lab's","i"],
[2066,2090,"work","rain is stored under the football ground; one good week in July now lasts the town till March",""],
[2070,2090,"work","a cow shed with eleven cows is protected by law as heritage; its milk costs forty times the made kind",""],
[2075,2090,"work","the town exports night: its quiet, dark and cool deep cellars are rented for sleep by people from hot cities",""],
[2027,2034,"work","the old bus stand gets forty charging points, and one tea seller who knows every driver decides who goes first",""],
[2027,2035,"work","half the desks in a typing and billing office are empty; three of its clerks open a shop that checks the machines' mistakes",""],
/* people */
[2027,2036,"folk","a retired postman walks his old route once a month to teach neighbours how to spot a faked voice call",""],
[2027,2034,"folk","a family swaps its second car for a cargo cycle and becomes the joke, then the envy, of the street",""],
[2027,2036,"folk","a grandmother learns to read at 74 with an AI teacher that speaks her village's dialect","i"],
[2028,2042,"folk","a son in Canada comes home for good, to run a care home in his grandfather's empty house","p"],
[2029,2045,"folk","neighbours take a noisy delivery drone to the panchayat; it is fined one box of laddoos","i"],
[2031,2050,"folk","a wedding is held at 4 in the morning to beat the heat; the band plays softly by order",""],
[2034,2055,"folk","a boy of ten, cured of thalassaemia by one gene injection, joins the school kabaddi team","i"],
[2037,2060,"folk","an AI voice made from old phone calls lets a family hear their late mother's recipes; the priest and the lawyer disagree about it",""],
[2040,2064,"folk","a helper robot that carried water at the langar for five years is given a farewell garland","p"],
[2043,2068,"folk","the town's cooling hall becomes the place where marriages are arranged",""],
[2046,2072,"folk","the primary school admits nine children this year; its evening class for people over 70 has two hundred",""],
[2048,2070,"folk","a man of 58 begins his fourth career, as a night gardener",""],
[2052,2080,"folk","twins separated by the Moon: one works on the lunar post, one runs the family dhaba; they talk with a pause of three seconds","i"],
[2054,2082,"folk","a farmer walks home nine days after getting a kidney printed from his own cells",""],
[2058,2088,"folk","young couples win a street of free houses if they promise to stay ten years and keep the trees alive",""],
[2061,2090,"folk","a translator patch fails in the market and strangers find they can still bargain with their hands",""],
[2064,2090,"folk","a woman of 101 beats her great-granddaughter at seep, the old card game","p"],
[2068,2090,"folk","children ask their teacher what a traffic jam was; she lays out toy cars",""],
[2072,2090,"folk","a letter written on paper reaches the wrong house and brings two old friends together after fifty years",""],
[2078,2090,"folk","the last man in town who can drive a car with a gear lever gives lessons on Sundays",""],
[2083,2090,"folk","a school bans thought-notes in exams; pupils rediscover whispering",""],
/* state or region */
[2027,2040,"state","a new law makes builders leave one tree or one white roof for every house",""],
[2030,2045,"state","schools shift summer classes to 5 in the morning",""],
[2033,2050,"state","villages that save water are paid by the city downstream",""],
[2039,2060,"state","a water card is issued to each family; selling one's unused share becomes a small business","i"],
[2042,2062,"state","nurses trained here are asked to stay: old people at home now need more hands than hospitals abroad","i"],
[2047,2070,"state","a chain of new lakes is joined, so that one river's flood fills another's dry bed",""],
[2050,2075,"state","a language festival records the last speakers of three local dialects",""],
[2055,2080,"state","every adult's monthly basic income begins; tea stalls report record sales and tailors a shortage of hands",""],
[2063,2088,"state","forty empty villages are given to forest, with one lamp kept lit in each shrine",""],
[2070,2090,"state","clean winter sky for the tenth year running: the hills are seen from the plains and people come out to look","p"],
[2076,2090,"state","storm warnings now come nine days early; the whole coast or river belt moves and returns like a tide of buses",""],
/* nation */
[2027,2034,"nation","courts clear a mountain of old cases with AI clerks, but a judge must still sign each one","i"],
[2029,2040,"nation","one health card works in every hospital, from the village post to the capital",""],
[2032,2046,"nation","a cancer vaccine made for one patient in eleven days costs less than a scooter","i"],
[2036,2055,"nation","the space station crew grows its first coriander","i"],
[2040,2041,"nation","children across the country stay up to watch an Indian boot touch the Moon, and the replays of it for years","i"],
[2044,2065,"nation","outdoor work between 11 and 5 is banned in summer; cities learn to live at night",""],
[2048,2070,"nation","trains reach the far cities in the time a film takes",""],
[2054,2078,"nation","the retirement age is dropped as an idea: people take rest years in the middle of life instead",""],
[2061,2075,"nation","the count is in: for the first time there are fewer people than last year; maternity wards become music rooms","i"],
[2063,2085,"nation","electricity is free after midnight as fusion and wind fill the grid",""],
[2070,2080,"nation","the last coal mine closes with its old miners as guests of honour",""],
[2077,2090,"nation","a robot is refused the vote in court; it had not asked for one",""],
[2084,2090,"nation","children born on the Moon base are given citizenship and one free school year on Earth",""],
[2027,2032,"nation","schools get one rule for AI: it may explain, but the child must write",""],
[2027,2031,"nation","night trains return on eleven routes and sell out in a morning",""],
[2038,2048,"nation","office towers are turned into flats, with gardens where the car parks were",""],
/* world and space */
[2027,2038,"world","delegates agree a label for every picture and voice made by AI",""],
[2031,2050,"world","a small fusion plant runs for a full month without stopping",""],
[2035,2055,"world","a desert city sells sunlight, sent as hydrogen in ships",""],
[2040,2065,"world","a sea town moves uphill, house by house, with its graves and its bakery",""],
[2045,2070,"world","a robot diver plants the millionth coral that can bear warm water",""],
[2050,2080,"world","malaria is declared gone from its last country",""],
[2056,2085,"world","a shared rule book for thinking machines is signed; each must be able to say why",""],
[2060,2090,"world","ice cores from vanished glaciers are read in a cold library in the far south",""],
[2066,2090,"world","a telescope on the Moon's far side hears a pattern; scientists ask for ten years before anyone gets excited",""],
[2074,2090,"world","the Mars town harvests potatoes and quarrels about the menu",""],
[2080,2090,"world","whales return to a bay where none had been seen for two hundred years",""],
[2085,2090,"world","the world's population stops growing; the news is read out in every language on the same evening",""],
/* sport, film, music */
[2027,2042,"play","a village kabaddi team trains with an AI coach and loses to one that trained with buffaloes","p"],
[2027,2033,"play","a singer cancels her AI double and plays a small hall without a microphone; tickets go for a day's wage",""],
[2030,2050,"play","cricket bats now carry sensors; an old umpire still trusts his ears",""],
[2033,2058,"play","a film with no human actors flops; the street play about it is full every night",""],
[2038,2062,"play","matches are played after 10 at night under cool mist; families bring mattresses",""],
[2045,2075,"play","a tumbi player of 19 tops the charts with a song recorded in one take","p"],
[2048,2070,"play","in Olympic year a runner from a small town, trained on canal banks at dawn, reaches the final","i"],
[2052,2085,"play","viewers walk about inside the film and argue over whose ending was real",""],
[2058,2090,"play","the over-80s league needs a second division",""],
[2065,2090,"play","robots play football beautifully; the crowd still comes for the human team that finishes last",""],
[2072,2090,"play","a folk song from the 1960s is found in an attic and becomes the summer's hit",""],
[2080,2090,"play","a wrestler refuses the strength suit and wins the town's oldest akhara in the mud","i"]
];
/* Invented papers and channels: [English, Punjabi, Hindi, from, where] */
const PAPERS = [["Malwa Mesh","ਮਾਲਵਾ ਮੈਸ਼","मालवा मेश",2030,"p"],["Sada Pind Daily","ਸਾਡਾ ਪਿੰਡ ਰੋਜ਼ਾਨਾ","साडा पिंड रोज़ाना",2027,"p"],["Nahar Kinare","ਨਹਿਰ ਕਿਨਾਰੇ","नहर किनारे",2027,"p"],["Panj Paani Voice","ਪੰਜ ਪਾਣੀ ਵਾਣੀ","पंज पाणी वाणी",2035,"p"],["Desh Kiran","ਦੇਸ਼ ਕਿਰਨ","देश किरण",2027,"i"],["Naya Savera","ਨਵਾਂ ਸਵੇਰਾ","नया सवेरा",2027,"i"],["Chandrama Post","ਚੰਦਰਮਾ ਪੋਸਟ","चंद्रमा पोस्ट",2040,"i"],["Open Sky News","ਖੁੱਲ੍ਹਾ ਅਸਮਾਨ","खुला आसमान",2027,""],["World Thread","ਜਗਤ ਤੰਦ","जगत तंतु",2030,""],["Town Circle","ਸ਼ਹਿਰ ਦੀ ਸੱਥ","शहर की चौपाल",2027,""],["Evening Lamp","ਸ਼ਾਮ ਦਾ ਦੀਵਾ","शाम का दीया",2027,""],["Second Earth Radio","ਦੂਜੀ ਧਰਤੀ ਰੇਡੀਓ","दूसरी धरती रेडियो",2060,""]];
function dice(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return n => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h % n; }; }
const fits = (w, india, punjab) => !w || (w === "i" && india) || (w === "p" && punjab);
/* Six ideas for the front page, one per desk */
export function storySeeds(d, m, y, name, india, punjab) {
  const roll = dice([name, d, m, y, "news"].join("|")); for (let i = 0; i < 5; i++) roll(9);
  return ["work", "folk", "state", "nation", "world", "play"].map(k => {
    const l = S.filter(x => x[2] === k && x[0] <= y && x[1] >= y && fits(x[4], india, punjab)), own = l.filter(x => x[4]), pool = own.length > 1 && roll(3) ? own : l;   // home ideas come first two times in three
    return pool.length ? pool[roll(pool.length)][3] : "";
  });
}
/* Two small things for one man's day */
export function daySeeds(d, m, y, name, v, india, punjab) {
  const roll = dice([name, d, m, y, v, "day"].join("|")); for (let i = 0; i < 5; i++) roll(9);
  const l = S.filter(x => (x[2] === "folk" || x[2] === "work") && x[0] <= y && x[1] >= y && fits(x[4], india, punjab)), a = roll(l.length);
  return l.length > 1 ? [l[a][3], l[(a + 1 + roll(l.length - 1)) % l.length][3]] : [];
}
export function papers(d, m, y, name, india, punjab, i) {
  const roll = dice([name, d, m, y, "papers"].join("|")); for (let j = 0; j < 5; j++) roll(9);
  const near = PAPERS.filter(x => x[3] <= y && fits(x[4], india, punjab) && x[0] !== "World Thread" && x[0] !== "Second Earth Radio" && x[0] !== "Chandrama Post"), far = PAPERS.filter(x => x[3] <= y && ["World Thread", "Second Earth Radio", "Open Sky News"].includes(x[0]));
  const s = roll(near.length); return Array.from({ length: 6 }, (_, k) => k === 4 ? far[roll(far.length)] : near[(s + k) % near.length]).map(x => x[i]);
}
