// Creative configuration for the Nadeem Marbles reels.
// Every fact used here comes from the owner-verified brief:
//   20+ years business experience, Karachi coverage, 24/7, WhatsApp +92 316 4593747,
//   website nadeem-marble.vercel.app, Google Maps listing, the verified service list.
// No reviews, prices, project counts or guarantees are stated.
//
// Voiceover lines: `ur` is fed to the Urdu neural voice (Urdu script gives correct
// pronunciation); `ro` is the Roman Urdu version used for captions and the script doc.

export const business = {
  name: "Nadeem Marbles",
  founder: "Muhammad Nadeem",
  whatsapp: "+92 316 4593747",
  website: "nadeem-marble.vercel.app",
  websiteUrl: "https://nadeem-marble.vercel.app/en",
  maps: "https://maps.app.goo.gl/sVjQrGdRx7nybseh7",
};

const lines = {
  h1: { ur: "گھر کی ٹائلز ٹوٹ گئیں؟", ro: "Ghar ki tiles toot gayin?" },
  h2: { ur: "ماربل کی چمک ختم؟", ro: "Marble ki chamak khatam?" },
  h2b: { ur: "ماربل کی چمک ختم ہو گئی؟", ro: "Marble ki chamak khatam ho gayi?" },
  p1s: { ur: "کراچی میں رینوویشن کا کام، اور صحیح کاریگر نہیں مل رہا؟", ro: "Karachi mein renovation ka kaam, aur sahi karigar nahi mil raha?" },
  p1: { ur: "کراچی میں رینوویشن کا سب سے بڑا مسئلہ؟ غلط لیول، ٹیڑھے جوڑ، اور پیسہ ضائع۔", ro: "Karachi mein renovation ka sab se bara masla? Ghalat level, terhe jor, aur paisa zaya." },
  p2: { ur: "لیکن آپ کا گھر اس سے بہتر کا حقدار ہے۔", ro: "Lekin aap ka ghar is se behtar ka haqdaar hai." },
  f1: { ur: "ملیے محمد ندیم سے، ندیم ماربلز کے فاؤنڈر۔", ro: "Miliye Muhammad Nadeem se, Nadeem Marbles ke founder." },
  y1s: { ur: "ندیم ماربلز، بیس سال سے زیادہ کا تجربہ۔", ro: "Nadeem Marbles, bees saal se zyada ka tajurba." },
  y1: { ur: "ندیم ماربلز کے پاس بیس سال سے زیادہ کا تجربہ ہے۔", ro: "Nadeem Marbles ke paas bees saal se zyada ka tajurba hai." },
  s1: { ur: "ٹائل اور ماربل فکسنگ، باتھ روم اور کچن، فلورنگ، پالشنگ اور ریسٹوریشن۔", ro: "Tile aur marble fixing, bathroom aur kitchen, flooring, polishing aur restoration." },
  m1s: { ur: "سائٹ میژرمنٹ سے لے کر ٹو ڈی، تھری ڈی ڈیزائن تک۔", ro: "Site measurement se le kar 2D, 3D design tak." },
  m1: { ur: "کام شروع ہوتا ہے سائٹ میژرمنٹ سے، پھر ٹو ڈی اور تھری ڈی لے آؤٹ، تاکہ آپ پہلے ہی دیکھ لیں کہ رزلٹ کیسا ہوگا۔", ro: "Kaam shuru hota hai site measurement se, phir 2D aur 3D layout, taake aap pehle hi dekh lein ke result kaisa hoga." },
  d1: { ur: "سرفیس ڈیزائن، پیٹرن پلاننگ، اور ٹائلز اور ماربل کی سپلائی بھی۔", ro: "Surface design, pattern planning, aur tiles aur marble ki supply bhi." },
  i1: { ur: "پھر ٹائل اور ماربل فکسنگ، سیدھے لیول اور صاف جوڑوں کے ساتھ۔", ro: "Phir tile aur marble fixing, seedhe level aur saaf joron ke saath." },
  b1: { ur: "باتھ روم ہو یا کچن، فلورنگ ہو یا وال کلیڈنگ، ہر کام پریمیم فنش کے ساتھ۔", ro: "Bathroom ho ya kitchen, flooring ho ya wall cladding, har kaam premium finish ke saath." },
  r1: { ur: "پرانے ماربل کی پالشنگ اور ریسٹوریشن، اور چمک واپس۔", ro: "Purane marble ki polishing aur restoration, aur chamak wapas." },
  x1: { ur: "اور سیڑھیوں سے لے کر کسٹم ماربل ورک تک۔", ro: "Aur seerhiyon se le kar custom marble work tak." },
  g1: { ur: "گوگل میپس پر ندیم ماربلز سرچ کریں،", ro: "Google Maps par Nadeem Marbles search karein," },
  w1: { ur: "یا ہماری ویب سائٹ وزٹ کریں۔", ro: "ya hamari website visit karein." },
  c1s: { ur: "پورے کراچی میں، چوبیس گھنٹے۔ ابھی واٹس ایپ کریں!", ro: "Poore Karachi mein, chobees ghante. Abhi WhatsApp karein!" },
  c1: { ur: "پورے کراچی میں، چوبیس گھنٹے، ساتوں دن۔ ابھی واٹس ایپ کریں!", ro: "Poore Karachi mein, chobees ghante, saaton din. Abhi WhatsApp karein!" },
  l1s: { ur: "ندیم ماربلز۔", ro: "Nadeem Marbles." },
  l1: { ur: "ندیم ماربلز۔ ٹائلز، ماربل، معیاری کام۔", ro: "Nadeem Marbles. Tiles, marble, meyari kaam." },
};

const P = (name) => `assets/photos/${name}.webp`;
const FOUNDER = "assets/brand/founder-portrait.webp";

// Scene fields:
//  type   renderer (see scripts/lib/scenes.mjs)
//  vo     voiceover line id; `cont: true` scenes share the previous scene's line
//  min    minimum seconds; `fill` makes the scene take the remaining time
//  in     transition into the scene: zoom | whip | flash | fade | slide | cut
//  mus    music intensity from this scene on: 0 tension, 1 build, 2 full groove
//  text   English on-screen copy

const reel30 = {
  id: "30s",
  total: 30,
  voice: "ur-PK-AsadNeural",
  rate: "+6%",
  bpm: 112,
  scenes: [
    { type: "crack", vo: "h1", min: 1.5, lead: 0.3, tail: 0.05, photo: P("white-tiles-grout-lines"), focus: [0.66, 0.5], bug: false, mus: 0, text: { title: ["CRACKED", "TILES?"], y: 330, size: 168, color: "white", delay: 0.25 } },
    { type: "photo", vo: "h2", min: 1.3, lead: 0.05, tail: 0.15, in: "flash", photo: P("floor-polished-marble"), grade: "dull", zoom: [1.18, 1.04], focus: [0.5, 0.62], bug: false, text: { title: ["DULL", "MARBLE?"], y: 330, size: 168, color: "white", delay: 0.05 } },
    { type: "photo", vo: "p1s", min: 3, in: "whip", photo: P("tile-installation-adhesive"), grade: "gritty", zoom: [1.0, 1.14], focus: [0.6, 0.5], text: { kicker: "KARACHI HOME RENOVATION", title: ["STRESSED", "ALREADY?"], sub: "Hard to find the right craftsmen", y: 250 } },
    { type: "founder", vo: "f1", min: 2.6, in: "zoom", mus: 1, photo: FOUNDER },
    { type: "counter", vo: "y1s", min: 2.4, in: "flash", photo: P("hero-marble-lobby") },
    { type: "photo", vo: "s1", min: 1.2, in: "whip", mus: 2, photo: P("install-trowel-floor-tiles"), zoom: [1.12, 1.0], focus: [0.45, 0.42], text: { kicker: "SERVICES", title: ["TILE & MARBLE", "FIXING"], y: 250, size: 104 } },
    { type: "photo", cont: true, min: 1.1, in: "whip", photo: P("bathroom-marble-walls"), zoom: [1.0, 1.1], focus: [0.5, 0.5], text: { kicker: "SERVICES", title: ["BATHROOMS"], y: 250, size: 120 } },
    { type: "photo", cont: true, min: 1.1, in: "whip", photo: P("kitchen-gold-vein-island"), zoom: [1.08, 1.0], focus: [0.6, 0.55], focus2: [0.48, 0.55], text: { kicker: "SERVICES", title: ["KITCHENS"], y: 250, size: 120 } },
    { type: "polish", cont: true, min: 1.6, w: 1.4, in: "whip", photo: P("floor-polished-marble"), zoom: [1.0, 1.08], focus: [0.5, 0.55], text: { kicker: "SERVICES", title: ["POLISHING &", "RESTORATION"], y: 250, size: 104 } },
    { type: "blueprint", vo: "m1s", min: 3.2, in: "zoom", text: { kicker: "PLANNED BEFORE WORK STARTS", title: ["MEASURED IN", "2D & 3D"], y: 210, size: 96 } },
    { type: "whatsapp", vo: "c1s", min: 3.0, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "l1s", fill: true, min: 3.4, in: "zoom", lead: 0.9, bug: false, captions: false },
  ],
};

const reel60 = {
  id: "60s",
  total: 60,
  voice: "ur-PK-AsadNeural",
  rate: "+8%",
  bpm: 100,
  scenes: [
    { type: "crack", vo: "h1", min: 1.6, lead: 0.3, tail: 0.1, photo: P("white-tiles-grout-lines"), focus: [0.66, 0.5], bug: false, mus: 0, text: { title: ["CRACKED", "TILES?"], y: 330, size: 168, color: "white", delay: 0.25 } },
    { type: "photo", vo: "h2b", min: 1.6, lead: 0.05, tail: 0.2, in: "flash", photo: P("floor-polished-marble"), grade: "dull", zoom: [1.18, 1.04], focus: [0.5, 0.62], bug: false, text: { title: ["DULL, TIRED", "MARBLE?"], y: 330, size: 150, color: "white", delay: 0.05 } },
    { type: "photo", vo: "p1", min: 4, in: "whip", photo: P("tile-installation-adhesive"), grade: "gritty", zoom: [1.0, 1.15], focus: [0.6, 0.5], text: { kicker: "KARACHI RENOVATION HEADACHES", title: ["UNEVEN LEVELS.", "CROOKED JOINTS."], sub: "And money wasted on rework", y: 250, size: 104 } },
    { type: "photo", vo: "p2", min: 2.6, in: "fade", mus: 1, photo: P("residential-living-room"), grade: "warm", zoom: [1.12, 1.0], focus: [0.45, 0.55], text: { title: ["YOUR HOME", "DESERVES", "BETTER."], y: 250, size: 128 } },
    { type: "founder", vo: "f1", min: 3, in: "zoom", photo: FOUNDER },
    { type: "counter", vo: "y1", min: 3, in: "flash", photo: P("commercial-elevator-lobby") },
    { type: "blueprint", vo: "m1", min: 6, in: "zoom", mus: 2, text: { kicker: "STEP 01 · PLAN FIRST", title: ["SITE MEASUREMENT", "+ 2D / 3D LAYOUT"], y: 210, size: 84 } },
    { type: "swatches", vo: "d1", min: 3.5, in: "slide", text: { kicker: "PATTERN PLANNING · SUPPLY", title: ["SURFACE DESIGN"], y: 230, size: 104 } },
    { type: "photo", vo: "i1", min: 1.8, in: "whip", photo: P("install-trowel-floor-tiles"), zoom: [1.14, 1.0], focus: [0.45, 0.42], text: { kicker: "STEP 02 · INSTALLATION", title: ["TILE & MARBLE", "FIXING"], y: 250, size: 104 } },
    { type: "photo", cont: true, min: 1.8, in: "whip", photo: P("install-large-format-tiles"), zoom: [1.0, 1.12], focus: [0.5, 0.45], text: { kicker: "STEP 02 · INSTALLATION", title: ["STRAIGHT LEVELS,", "CLEAN JOINTS"], y: 250, size: 96 } },
    { type: "photo", vo: "b1", min: 1.3, in: "whip", photo: P("bathroom-marble-walls"), zoom: [1.0, 1.1], focus: [0.5, 0.5], text: { kicker: "SERVICES", title: ["BATHROOMS"], y: 250, size: 120 } },
    { type: "photo", cont: true, min: 1.3, in: "whip", photo: P("kitchen-gold-vein-island"), zoom: [1.08, 1.0], focus: [0.6, 0.55], focus2: [0.48, 0.55], text: { kicker: "SERVICES", title: ["KITCHENS"], y: 250, size: 120 } },
    { type: "photo", cont: true, min: 1.3, in: "whip", photo: P("hero-marble-lobby"), zoom: [1.0, 1.1], focus: [0.5, 0.6], text: { kicker: "SERVICES", title: ["FLOORING"], y: 250, size: 120 } },
    { type: "photo", cont: true, min: 1.3, in: "whip", photo: P("hospitality-corridor"), zoom: [1.1, 1.0], focus: [0.5, 0.5], text: { kicker: "SERVICES", title: ["WALL", "CLADDING"], y: 250, size: 120 } },
    { type: "polish", vo: "r1", min: 3.4, in: "flash", photo: P("floor-polished-marble"), zoom: [1.0, 1.1], focus: [0.5, 0.55], text: { kicker: "BRING BACK THE SHINE", title: ["POLISHING &", "RESTORATION"], y: 250, size: 104 } },
    { type: "photo", vo: "x1", min: 1.4, in: "whip", photo: P("marble-staircase-grand"), zoom: [1.0, 1.12], focus: [0.5, 0.55], text: { kicker: "SERVICES", title: ["STAIRCASES"], y: 250, size: 120 } },
    { type: "photo", cont: true, min: 1.4, in: "whip", photo: P("kitchen-waterfall-island"), zoom: [1.1, 1.0], focus: [0.42, 0.6], text: { kicker: "SERVICES", title: ["CUSTOM", "MARBLE WORK"], y: 250, size: 112 } },
    { type: "map", vo: "g1", min: 3.4, in: "zoom", bug: false },
    { type: "website", vo: "w1", min: 2.6, in: "slide", bug: false },
    { type: "whatsapp", vo: "c1", min: 4, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "l1", fill: true, min: 4.2, in: "zoom", lead: 0.9, bug: false, captions: false },
  ],
};

// ---------------- Friday special (60s): common problems, founder, Hassan's website + review guide ----------------
// Muhammad Hassan: Full Stack Developer, designed and developed the website, son of founder Muhammad Nadeem
// (as stated on the website's "Meet the developer" section).
const UZMA = "ur-PK-UzmaNeural"; // customer voice (female); the narrator is Asad (male)
const fridayLines = {
  fj: { ur: "جمعہ مبارک!", ro: "Jumma Mubarak!" },
  fq: { ur: "اُف! ہمارے گھر کی ٹائلز پھر خراب ہو گئیں!", ro: "Uff! Hamare ghar ki tiles phir kharab ho gayin!", voice: UZMA },
  fk: { ur: "کراچی کے گھروں کی، پانچ سب سے عام پرابلمز۔", ro: "Karachi ke gharon ki, paanch sab se aam problems." },
  fn1: { ur: "ایک۔ ٹوٹی ہوئی ٹائلز۔", ro: "Ek. Tooti hui tiles." },
  fn2: { ur: "دو۔ کھوکھلی ٹائلز، جو ٹھک ٹھک بجتی ہیں۔", ro: "Do. Khokhli tiles, jo thak thak bajti hain." },
  fn3: { ur: "تین۔ اونچی نیچی ٹائلز، اور ٹیڑھے جوڑ۔", ro: "Teen. Oonchi neechi tiles, aur terhe jor." },
  fn4: { ur: "چار۔ باتھ روم میں پانی کھڑا رہنا۔", ro: "Chaar. Bathroom mein paani khara rehna." },
  fn5: { ur: "پانچ۔ ماربل کی چمک ختم۔", ro: "Paanch. Marble ki chamak khatam." },
  fe: { ur: "آپ کے گھر میں کون سی پرابلم ہے؟ کمنٹ میں نمبر لکھیں!", ro: "Aap ke ghar mein kaunsi problem hai? Comment mein number likhein!", voice: UZMA },
  fs: { ur: "ان سب کا حل، ندیم ماربلز۔", ro: "In sab ka hal, Nadeem Marbles." },
  ff: { ur: "ان سب کا حل، ندیم ماربلز۔ بیس سال سے زیادہ کا تجربہ۔ اور اس کے فاؤنڈر ہیں، محمد ندیم۔", ro: "In sab ka hal, Nadeem Marbles. Bees saal se zyada ka tajurba. Aur iske founder hain, Muhammad Nadeem." },
  fv: { ur: "پہلے ناپ اور ڈیزائن، پھر فٹنگ اور پالش۔", ro: "Pehle naap aur design, phir fitting aur polish." },
  fh: { ur: "اور یہ ہیں محمد حسن، فاؤنڈر کے بیٹے، جنہوں نے ندیم ماربلز کی ویب سائٹ بنائی۔", ro: "Aur yeh hain Muhammad Hassan, founder ke bete, jinhon ne Nadeem Marbles ki website banayi." },
  fw: { ur: "ویب سائٹ کھولیں۔ پہلے ہی صفحے پر، سروسز، کوٹ کا بٹن، اور واٹس ایپ۔", ro: "Website kholein. Pehle hi safhe par, services, quote ka button, aur WhatsApp." },
  fr: { ur: "گوگل میپس پر ندیم ماربلز کھولیں، ریویوز میں جائیں، اسٹار دیں، اور پوسٹ کریں۔", ro: "Google Maps par Nadeem Marbles kholein, reviews mein jaayein, star dein, aur post karein." },
  fc: { ur: "پورے کراچی میں، چوبیس گھنٹے۔ ابھی واٹس ایپ کریں!", ro: "Poore Karachi mein, chobees ghante. Abhi WhatsApp karein!" },
  fl: { ur: "ندیم ماربلز کی طرف سے، جمعہ مبارک!", ro: "Nadeem Marbles ki taraf se, Jumma Mubarak!" },
};
Object.assign(lines, fridayLines);

const HASSAN = "assets/brand/hassan-portrait.jpg";
const reelFriday = {
  id: "60s-Friday",
  total: 60,
  voice: "ur-PK-AsadNeural",
  rate: "+6%",
  bpm: 104,
  progressBar: true,
  scenes: [
    { type: "jumma", vo: "fj", min: 2.4, lead: 0.35, bug: false, mus: 0 },
    { type: "listTitle", vo: "fk", min: 2.6, in: "zoom", bug: false },
    { type: "crack", vo: "fn1", min: 2.2, in: "whip", photo: P("white-tiles-grout-lines"), focus: [0.4, 0.5], seed: 9, problem: { n: 1, title: "CRACKED TILES" } },
    { type: "hollow", vo: "fn2", min: 2.6, in: "whip", problem: { n: 2, title: "HOLLOW TILES" } },
    { type: "level", vo: "fn3", min: 2.6, in: "whip", problem: { n: 3, title: "UNEVEN LEVELS" } },
    { type: "water", vo: "fn4", min: 2.4, in: "whip", photo: P("sample-bathroom-plain"), problem: { n: 4, title: "WATER POOLING" } },
    { type: "scratch", vo: "fn5", min: 2.2, in: "whip", photo: P("floor-polished-marble"), problem: { n: 5, title: "DULL MARBLE" } },
    { type: "engage", vo: "fe", min: 3, in: "zoom", bug: false, mus: 1 },
    { type: "solution", vo: "ff", min: 2.0, w: 2.0, in: "flash", mus: 2, bug: false },
    { type: "founder", cont: true, min: 5.6, w: 5.8, in: "zoom", photo: FOUNDER, extended: true },
    { type: "blueprint", vo: "fv", min: 1.5, in: "whip", w: 1.2, text: { kicker: "MEASURE · DESIGN", title: ["2D / 3D PLAN"], y: 220, size: 96 } },
    { type: "polish", cont: true, min: 1.4, in: "whip", photo: P("floor-polished-marble"), zoom: [1.0, 1.08], focus: [0.5, 0.55], text: { kicker: "FIT · POLISH", title: ["PERFECT FINISH"], y: 250, size: 104 } },
    { type: "hassan", vo: "fh", min: 4.4, in: "zoom", photo: HASSAN, bug: false },
    { type: "web", vo: "fw", min: 5, in: "slide", photo: HASSAN, bug: false },
    { type: "review", vo: "fr", min: 5.6, in: "slide", photo: HASSAN, bug: false },
    { type: "whatsapp", vo: "fc", min: 3.3, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "fl", fill: true, min: 3.4, in: "zoom", lead: 0.8, bug: false, captions: false, jumma: true },
  ],
};

// ---------------- Weekend specials: movie-style stories ----------------
// Methods described below are taken from the website's own service pages (base check before fixing,
// adhesive bed suited to tile size, level fixing, falls to the drain, movement joints at walls,
// grinding / honing / sealing for marble). Both stories are labelled as dramatised.
const GUL = "ur-IN-GulNeural", SALMAN = "ur-IN-SalmanNeural";
Object.assign(lines, {
  // Saturday: "Shaadi Wala Ghar"
  sa1: { ur: "کراچی۔ شادی سے صرف ایک مہینہ پہلے۔", ro: "Karachi. Shaadi se sirf ek mahina pehle." },
  sa2: { ur: "ثنا کی شادی سر پر ہے، اور اس گھر کا فرش دیکھو! بالکل بے جان۔", ro: "Sana ki shaadi sar par hai, aur is ghar ka farsh dekho! Bilkul bejaan.", voice: UZMA, who: "AMMI" },
  sa3: { ur: "اور باتھ روم کے جوڑ کالے ہو گئے ہیں۔ مہمان کیا سوچیں گے؟", ro: "Aur bathroom ke jor kaale ho gaye hain. Mehmaan kya sochenge?", voice: SALMAN, who: "ABBU" },
  sa4: { ur: "پچھلی دفعہ جو کاریگر آیا تھا، آدھا کام چھوڑ کر چلا گیا۔", ro: "Pichli dafa jo karigar aaya tha, aadha kaam chhor kar chala gaya.", voice: UZMA, who: "AMMI" },
  sa5: { ur: "ابو، فکر نہ کریں! میں ندیم ماربلز کو واٹس ایپ کرتی ہوں۔", ro: "Abbu, fikar na karein! Main Nadeem Marbles ko WhatsApp karti hoon.", voice: GUL, who: "SANA" },
  sa6: { ur: "ندیم ماربلز۔ فاؤنڈر محمد ندیم، اور بیس سال سے زیادہ کا تجربہ۔", ro: "Nadeem Marbles. Founder Muhammad Nadeem, aur bees saal se zyada ka tajurba." },
  sa7: { ur: "پہلے ہر کمرے کا ناپ۔ پھر ٹو ڈی اور تھری ڈی ڈیزائن، تاکہ امی پہلے ہی دیکھ لیں کہ گھر کیسا لگے گا۔", ro: "Pehle har kamre ka naap. Phir 2D aur 3D design, taake Ammi pehle hi dekh lein ke ghar kaisa lagega." },
  sa8: { ur: "پرانے ماربل پر مشین گرائنڈنگ، پالش اور سیلنگ، اور چمک واپس۔", ro: "Purane marble par machine grinding, polish aur sealing, aur chamak wapas." },
  sa9: { ur: "باتھ روم میں نئی ٹائلز، ڈرین کی طرف صحیح ڈھلان، اور صاف جوڑ۔", ro: "Bathroom mein nayi tiles, drain ki taraf sahi dhalaan, aur saaf jor." },
  sa10: { ur: "ماشاءاللہ! اب لگ رہا ہے شادی والا گھر۔", ro: "MashaAllah! Ab lag raha hai shaadi wala ghar.", voice: UZMA, who: "AMMI" },
  sa11: { ur: "آپ کے گھر میں بھی خوشی آنے والی ہے؟ پہلے ندیم ماربلز کو واٹس ایپ کریں۔", ro: "Aap ke ghar mein bhi khushi aane wali hai? Pehle Nadeem Marbles ko WhatsApp karein." },
  sa12: { ur: "ندیم ماربلز۔ پورے کراچی میں، چوبیس گھنٹے۔", ro: "Nadeem Marbles. Poore Karachi mein, chobees ghante." },
  // Sunday: "Case File"
  su1: { ur: "سنڈے اسپیشل۔ ایک کیس۔ نئی ٹائلز، اور چھ مہینے میں ٹوٹ گئیں۔", ro: "Sunday special. Ek case. Nayi tiles, aur chhe mahine mein toot gayin." },
  su2: { ur: "کیوں؟ چلیے، ثبوت دیکھتے ہیں۔", ro: "Kyun? Chaliye, saboot dekhte hain." },
  su3: { ur: "ثبوت ایک۔ ٹائل کے نیچے خالی جگہ۔ حل؟ ٹائل کے سائز کے حساب سے، پورا ایڈہیسو۔", ro: "Saboot ek. Tile ke neeche khali jagah. Hal? Tile ke size ke hisaab se, poora adhesive." },
  su4: { ur: "ثبوت دو۔ کراچی کی گرمی۔ ٹائلز پھیلتی ہیں اور ابھر آتی ہیں۔ حل؟ دیوار کے ساتھ موومنٹ جوائنٹ۔", ro: "Saboot do. Karachi ki garmi. Tiles phailti hain aur ubhar aati hain. Hal? Deewar ke saath movement joint." },
  su5: { ur: "ثبوت تین۔ نیچے کا فرش ہی ٹیڑھا تھا۔ حل؟ پہلے بیس چیک، پھر ہر ٹائل لیول پر۔", ro: "Saboot teen. Neeche ka farsh hi terha tha. Hal? Pehle base check, phir har tile level par." },
  su6: { ur: "ثبوت چار۔ الٹی ڈھلان۔ حل؟ ڈرین کی طرف صحیح فال۔", ro: "Saboot chaar. Ulti dhalaan. Hal? Drain ki taraf sahi fall." },
  su7: { ur: "فیصلہ: مسئلہ ٹائلز کا نہیں، طریقے کا تھا۔", ro: "Faisla: masla tiles ka nahi, tareeqe ka tha." },
  su8: { ur: "اسی لیے ندیم ماربلز میں، پہلے ناپ، پھر پلان، پھر فکسنگ۔", ro: "Isi liye Nadeem Marbles mein, pehle naap, phir plan, phir fixing." },
  su9: { ur: "ٹائلز لگوانے سے پہلے، یہ چیک لسٹ یاد رکھیں۔ اسکرین شاٹ لے لیں!", ro: "Tiles lagwane se pehle, yeh checklist yaad rakhein. Screenshot le lein!" },
  su10: { ur: "اپنا کیس ندیم ماربلز کو واٹس ایپ کریں، چوبیس گھنٹے۔", ro: "Apna case Nadeem Marbles ko WhatsApp karein, chobees ghante." },
  su11: { ur: "ندیم ماربلز۔ کیس کلوزڈ۔", ro: "Nadeem Marbles. Case closed." },
});

// v2 lines: comedy + everyday comparisons so non-technical viewers follow easily.
const PHUPHO = { voice: UZMA, pitch: "-14%", rate: "-4%", who: "PHUPHO" };
Object.assign(lines, {
  // Saturday v2: "Phupho Aa Rahi Hain!"
  pa1: { ur: "ہائے اللہ! پھپھو اتوار کو آ رہی ہیں!", ro: "Haaye Allah! Phupho itwaar ko aa rahi hain!", voice: UZMA, who: "AMMI" },
  pa2: { ur: "تو کیا ہوا؟", ro: "To kya hua?", voice: SALMAN, who: "ABBU" },
  pa3: { ur: "یہ فرش دیکھو! پھپھو کہیں گی، بھابھی نے گھر کا کیا حال کر دیا!", ro: "Yeh farsh dekho! Phupho kahengi, bhabhi ne ghar ka kya haal kar diya!", voice: UZMA, who: "AMMI" },
  pa4: { ur: "اور باتھ روم کے جوڑ؟ بالکل کالے!", ro: "Aur bathroom ke jor? Bilkul kaale!", voice: GUL, who: "SANA" },
  pa5: { ur: "میں چاچا کاریگر کو بلا لیتا ہوں۔", ro: "Main Chacha karigar ko bula leta hoon.", voice: SALMAN, who: "ABBU" },
  pa6: { ur: "وہی جو، کل پکا آؤں گا، کہہ کر تین ہفتے غائب رہے؟", ro: "Wohi jo, kal pakka aaunga, keh kar teen hafte ghaib rahe?", voice: UZMA, who: "AMMI" },
  pa7: { ur: "ٹینشن نہ لیں! میں ندیم ماربلز کو واٹس ایپ کرتی ہوں، وہ چوبیس گھنٹے دستیاب ہیں۔", ro: "Tension na lein! Main Nadeem Marbles ko WhatsApp karti hoon, woh chobees ghante dastiyab hain.", voice: GUL, who: "SANA" },
  pa8: { ur: "ندیم ماربلز۔ بیس سال سے زیادہ کا تجربہ۔", ro: "Nadeem Marbles. Bees saal se zyada ka tajurba." },
  pa9: { ur: "پہلے ناپ لیا۔ پھر کمپیوٹر پر تھری ڈی میں دکھایا، کہ کام کے بعد گھر ایسا لگے گا۔", ro: "Pehle naap liya. Phir computer par 3D mein dikhaya, ke kaam ke baad ghar aisa lagega." },
  pa10: { ur: "پرانا ماربل توڑا نہیں۔ مشین سے گھسائی اور پالش کی، بالکل جیسے پرانے جوتے پالش سے چمک جاتے ہیں۔", ro: "Purana marble tora nahi. Machine se ghisai aur polish ki, bilkul jaise purane joote polish se chamak jaate hain." },
  pa11: { ur: "اور باتھ روم میں ایسی ڈھلان، کہ پانی سیدھا نالی میں۔", ro: "Aur bathroom mein aisi dhalaan, ke paani seedha naali mein." },
  pa12: { ur: "بھابھی! یہ فرش تو شیشے کی طرح چمک رہا ہے!", ro: "Bhabhi! Yeh farsh to sheeshe ki tarah chamak raha hai!", ...PHUPHO },
  pa13: { ur: "بس، اللہ کا شکر ہے۔", ro: "Bas, Allah ka shukar hai.", voice: UZMA, who: "AMMI" },
  pa14: { ur: "آپ کے گھر بھی کوئی پھپھو آنے والی ہیں؟ ندیم ماربلز کو واٹس ایپ کریں!", ro: "Aap ke ghar bhi koi phupho aane wali hain? Nadeem Marbles ko WhatsApp karein!" },
  pa15: { ur: "ندیم ماربلز۔ پورے کراچی میں، چوبیس گھنٹے۔", ro: "Nadeem Marbles. Poore Karachi mein, chobees ghante." },
  // Sunday v2: "Detective aur Bhola"
  db1: { ur: "کیس نمبر سات۔ نئی ٹائلز، چھ مہینے میں ٹوٹ گئیں۔", ro: "Case number saat. Nayi tiles, chhe mahine mein toot gayin.", who: "DETECTIVE" },
  db2: { ur: "سر، ٹائلز ہی گھٹیا ہوں گی!", ro: "Sir, tiles hi ghatiya hongi!", voice: SALMAN, who: "BHOLA" },
  db3: { ur: "نہیں بھولا۔ طریقہ غلط تھا۔ دیکھو۔", ro: "Nahi Bhola. Tareeqa ghalat tha. Dekho.", who: "DETECTIVE" },
  db4: { ur: "ٹائل کے نیچے مسالہ صرف کونوں میں لگایا۔ بیچ میں خالی جگہ۔", ro: "Tile ke neeche masala sirf konon mein lagaya. Beech mein khali jagah.", who: "DETECTIVE" },
  db5: { ur: "یعنی خالی ڈبہ؟ اوپر سے دباؤ تو ٹوٹ جائے!", ro: "Yaani khali dabba? Upar se dabao to toot jaye!", voice: SALMAN, who: "BHOLA" },
  db6: { ur: "بالکل۔ اس لیے نیچے، پورا مسالہ۔", ro: "Bilkul. Is liye neeche, poora masala.", who: "DETECTIVE" },
  db7: { ur: "گرمی میں ٹائلز تھوڑی پھیلتی ہیں۔ دیوار سے چپکا دو، تو جگہ نہیں ملتی۔", ro: "Garmi mein tiles thori phailti hain. Deewar se chipka do, to jagah nahi milti.", who: "DETECTIVE" },
  db8: { ur: "جیسے رش والی بس میں سب پھیل کر بیٹھ جائیں!", ro: "Jaise rush wali bus mein sab phail kar baith jayen!", voice: SALMAN, who: "BHOLA" },
  db9: { ur: "ہاں! اس لیے دیوار کے ساتھ، تھوڑی جگہ چھوڑتے ہیں۔", ro: "Haan! Is liye deewar ke saath, thori jagah chhorte hain.", who: "DETECTIVE" },
  db10: { ur: "اور باتھ روم کی ڈھلان الٹی ہو، تو پانی نالی کے بجائے کھڑا رہتا ہے۔", ro: "Aur bathroom ki dhalaan ulti ho, to paani naali ke bajaye khara rehta hai.", who: "DETECTIVE" },
  db11: { ur: "ہمارے گھر میں تو روز یہی ہوتا ہے!", ro: "Hamare ghar mein to roz yahi hota hai!", voice: SALMAN, who: "BHOLA" },
  db12: { ur: "اس لیے ڈھلان، ہمیشہ نالی کی طرف۔", ro: "Is liye dhalaan, hamesha naali ki taraf.", who: "DETECTIVE" },
  db13: { ur: "کیس سولو۔ مسئلہ ٹائلز کا نہیں، طریقے کا تھا۔", ro: "Case solved. Masla tiles ka nahi, tareeqe ka tha.", who: "DETECTIVE" },
  db14: { ur: "اسی لیے ندیم ماربلز میں، پہلے ناپ، پھر پلان، پھر فکسنگ۔", ro: "Isi liye Nadeem Marbles mein, pehle naap, phir plan, phir fixing." },
  db15: { ur: "سر، میں اسکرین شاٹ لے لیتا ہوں!", ro: "Sir, main screenshot le leta hoon!", voice: SALMAN, who: "BHOLA" },
  db16: { ur: "آپ کے گھر میں بھی کوئی کیس ہے؟ ندیم ماربلز کو واٹس ایپ کریں۔", ro: "Aap ke ghar mein bhi koi case hai? Nadeem Marbles ko WhatsApp karein.", who: "DETECTIVE" },
  db17: { ur: "ندیم ماربلز۔ کیس کلوزڈ۔", ro: "Nadeem Marbles. Case closed." },
});

const reelSaturday = {
  id: "60s-Saturday", total: 60, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 100, letterbox: true,
  scenes: [
    { type: "filmOpen", vo: "pa1", min: 2.6, lead: 0.7, tail: 0.15, ring: true, urTitle: "پھپھو آ رہی ہیں!", enTitle: "PHUPHO IS COMING!", bug: false, mus: 0 },
    { type: "dialogue", vo: ["pa2", "pa3"], hitLine: 1, min: 4.4, tail: 0.15, in: "flash", photo: P("residential-living-room"), grade: "dull", fx: "scratches", focus: [0.45, 0.6], bug: false, label: "FRIDAY NIGHT", tag: "DULL FLOOR" },
    { type: "grout", vo: "pa4", min: 2.4, tail: 0.15, in: "whip", bug: false },
    { type: "dialogue", vo: ["pa5", "pa6"], hitLine: 1, min: 4.6, tail: 0.15, in: "whip", photo: P("tile-installation-adhesive"), grade: "gritty", focus: [0.6, 0.5], bug: false, tag: "KAL PAKKA AAUNGA..." },
    { type: "dialogue", vo: "pa7", min: 3.8, tail: 0.15, in: "flash", mus: 1, photo: P("phone-mockup"), grade: "warm", focus: [0.6, 0.5], zoom: [1.2, 1.02], bug: false, label: "SATURDAY MORNING" },
    { type: "founder", vo: "pa8", min: 3.4, tail: 0.2, in: "zoom", mus: 2, photo: FOUNDER, extended: true, bug: false },
    { type: "blueprint", vo: "pa9", min: 4.6, tail: 0.15, in: "whip", bug: false, text: { kicker: "STEP 1  ·  MEASURE", title: ["SEE IT IN 3D", "BEFORE WORK"], y: 210, size: 88 } },
    { type: "polish", vo: "pa10", min: 4.6, tail: 0.15, in: "whip", photo: P("floor-polished-marble"), zoom: [1.0, 1.08], focus: [0.5, 0.55], bug: false, text: { kicker: "LIKE POLISHING OLD SHOES", title: ["NO BREAKING.", "JUST SHINE."], y: 230, size: 100 } },
    { type: "photo", vo: "pa11", min: 3.0, tail: 0.15, in: "whip", photo: P("bathroom-marble-shower"), zoom: [1.12, 1.0], focus: [0.6, 0.55], bug: false, checks: ["NEW TILES", "WATER GOES TO THE DRAIN"], text: { kicker: "BATHROOM", title: ["DONE RIGHT"], y: 250, size: 120 } },
    { type: "polish", vo: ["pa12", "pa13"], min: 4.4, tail: 0.15, in: "fade", photo: P("residential-living-room"), zoom: [1.0, 1.06], focus: [0.45, 0.6], bug: false, label: "SUNDAY  ·  PHUPHO ARRIVES" },
    { type: "whatsapp", vo: "pa14", min: 3.8, tail: 0.15, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "pa15", fill: true, min: 3.4, in: "zoom", lead: 0.6, bug: false, captions: false, endTag: "THE END  ·  SATURDAY SPECIAL" },
  ],
};

const reelSunday = {
  id: "60s-Sunday", total: 60, voice: "ur-PK-AsadNeural", rate: "+8%", bpm: 96,
  scenes: [
    { type: "caseOpen", vo: "db1", min: 3.8, lead: 0.4, tail: 0.15, bug: false, mus: 0 },
    { type: "board", vo: ["db2", "db3"], min: 4, tail: 0.15, in: "zoom", bug: false },
    { type: "xsection", vo: ["db4", "db5", "db6"], splitAt: 2, bubbleLine: 1, bubble: "LIKE AN EMPTY BOX: PRESS IT, IT BREAKS", min: 6, tail: 0.15, in: "whip", variant: "airgap", clue: 1, title: "EMPTY SPACE UNDER", bug: false },
    { type: "xsection", vo: ["db7", "db8", "db9"], splitAt: 2, bubbleLine: 1, bubble: "LIKE A PACKED BUS IN KARACHI HEAT", min: 6, tail: 0.15, in: "whip", variant: "expansion", clue: 2, title: "TILES NEED ROOM", bug: false, mus: 1 },
    { type: "xsection", vo: ["db10", "db11", "db12"], splitAt: 2, bubbleLine: 1, bubble: "WATER STAYS IN THE ROOM", min: 5.5, tail: 0.15, in: "whip", variant: "slope", clue: 3, title: "THE WRONG SLOPE", bug: false },
    { type: "verdict", vo: "db13", min: 3, tail: 0.15, in: "flash", bug: false, mus: 2 },
    { type: "founder", vo: "db14", min: 3.6, tail: 0.15, in: "zoom", photo: FOUNDER, extended: true },
    { type: "checklist", vo: "db15", min: 3.6, tail: 0.15, in: "slide", bug: false, items: ["No empty space under tiles", "Small gap at the walls", "Every tile flat and level", "Floor slopes to the drain", "Clean joints"] },
    { type: "whatsapp", vo: "db16", min: 3.6, tail: 0.15, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "db17", fill: true, min: 3.2, in: "zoom", lead: 0.35, tail: 0.15, bug: false, captions: false, endTag: "CASE CLOSED  ·  SUNDAY SPECIAL" },
  ],
};

// ---------------- Tuesday: 2026 trends + "don't be afraid of going online" ----------------
// Trend sources (Nov 2026 search): matte over gloss, larger formats with fewer grout lines,
// warm natural tones replacing grey (House Digest, Hunker, The Design Files, MSI, Nitco).
// Website facts used: no login/password/payment on the site (static site, contact form only),
// green WhatsApp button links to wa.me/923164593747, Google Maps listing is named "Nadeem Marbles".
// Large tiles need a very flat base and matte/textured finishes grip better (website service pages).
const NP = (id) => `assets/photos-new/pexels-${id}.jpg`;
Object.assign(lines, {
  tu1: { ur: "آپ کے گھر کا لُک، کہیں دو ہزار پندرہ میں تو اٹکا ہوا نہیں؟", ro: "Aap ke ghar ka look, kahin 2015 mein to atka hua nahi?" },
  tu2: { ur: "دو ہزار چھبیس کے تین بڑے ٹرینڈز، ایک منٹ میں۔", ro: "2026 ke teen bare trends, ek minute mein." },
  tu3: { ur: "ایک۔ میٹ فنش۔ داغ اور پانی کے نشان، کم نظر آتے ہیں۔", ro: "Ek. Matte finish. Daag aur paani ke nishaan, kam nazar aate hain." },
  tu4: { ur: "دو۔ بڑی ٹائلز، کم جوڑ۔ بس فرش بالکل سیدھا ہونا چاہیے۔", ro: "Do. Bari tiles, kam jor. Bas farsh bilkul seedha hona chahiye." },
  tu5: { ur: "تین۔ گرے کی جگہ گرم رنگ، کریم اور بیج۔", ro: "Teen. Grey ki jagah garm rang, cream aur beige." },
  tu6: { ur: "آپ کے گھر پر کون سا جچے گا؟ ہم ناپ لے کر، تھری ڈی میں پہلے دکھا دیتے ہیں۔", ro: "Aap ke ghar par kaunsa jachega? Hum naap le kar, 3D mein pehle dikha dete hain." },
  tu7: { ur: "لیکن مجھے تو آن لائن چیزوں سے ڈر لگتا ہے!", ro: "Lekin mujhe to online cheezon se dar lagta hai!", voice: UZMA, who: "AMMI" },
  tu8: { ur: "گھبرائیں نہیں۔ صرف تین قدم۔", ro: "Ghabrayein nahi. Sirf teen qadam." },
  tu9: { ur: "پہلا قدم۔ فون میں کروم کھولیں، اور اوپر لکھیں، ندیم ماربل ڈاٹ ورسل ڈاٹ ایپ۔", ro: "Pehla qadam. Phone mein Chrome kholein, aur upar likhein, nadeem-marble.vercel.app." },
  tu10: { ur: "ویب سائٹ پر نہ لاگ اِن ہے، نہ پاس ورڈ، نہ کوئی پیمنٹ۔", ro: "Website par na login hai, na password, na koi payment." },
  tu11: { ur: "دوسرا قدم۔ ہرا واٹس ایپ بٹن دبائیں، اور کمرے کی تصویر بھیج دیں۔", ro: "Doosra qadam. Hara WhatsApp button dabayein, aur kamre ki tasveer bhej dein." },
  tu12: { ur: "تیسرا قدم۔ گوگل میپس میں ندیم ماربلز لکھیں، ڈائریکشنز دبائیں۔", ro: "Teesra qadam. Google Maps mein Nadeem Marbles likhein, Directions dabayein." },
  tu13: { ur: "ارے واہ، یہ تو بہت آسان ہے!", ro: "Arey wah, yeh to bohat aasaan hai!", voice: UZMA, who: "AMMI" },
  tu14: { ur: "بالکل! ابھی واٹس ایپ کریں۔ پورے کراچی میں، چوبیس گھنٹے۔", ro: "Bilkul! Abhi WhatsApp karein. Poore Karachi mein, chobees ghante." },
  tu15: { ur: "ندیم ماربلز۔", ro: "Nadeem Marbles." },
});

// ---------------- Tuesday v2: "Marble ya Tiles?" (simple Urdu, few English words) ----------------
// Room advice is taken from the website's blog "Marble or porcelain tiles for a Pakistani home":
// kitchen: lemon/vinegar leave dull marks on marble, tiles usually more practical; bathroom: polished
// floors are slippery when wet, matt/textured tiles are safer; lounge/drawing room: marble suits well and
// dull patches can be re-polished. "Marble vs tiles" is a common Pakistani question (Zameen forum, Graana).
Object.assign(lines, {
  mt1: { ur: "ماربل ہی لگے گا! شان الگ ہے۔", ro: "Marble hi lagega! Shaan alag hai.", voice: SALMAN, who: "ABBU" },
  mt2: { ur: "ٹائلز! صاف کرنا آسان ہے۔", ro: "Tiles! Saaf karna aasaan hai.", voice: UZMA, who: "AMMI" },
  mt3: { ur: "ماربل یا ٹائلز؟ جواب، کمرے پر ہے۔", ro: "Marble ya tiles? Jawab, kamre par hai." },
  mt4: { ur: "کچن میں لیموں یا سرکہ گرے، تو ماربل پر دھبے۔ وہاں ٹائلز بہتر۔", ro: "Kitchen mein leemu ya sirka gire, to marble par dhabbe. Wahan tiles behtar." },
  mt5: { ur: "باتھ روم میں چمکدار فرش، گیلا ہو کر پھسلتا ہے۔ کھردری ٹائلز لگائیں۔", ro: "Bathroom mein chamakdar farsh, geela ho kar phisalta hai. Khurdari tiles lagayein." },
  mt6: { ur: "ڈرائنگ روم میں ماربل کی شان۔ چمک گئی، تو پالش۔", ro: "Drawing room mein marble ki shaan. Chamak gayi, to polish." },
  mt7: { ur: "یعنی دونوں؟", ro: "Yaani dono?", voice: SALMAN, who: "ABBU" },
  mt8: { ur: "جی! جھگڑا ختم۔", ro: "Ji! Jhagra khatam." },
  mt9: { ur: "غلط چیز لگ جائے، تو پیسہ بھی جاتا ہے، اور سکون بھی۔ اس لیے پہلے ناپ، پھر ڈیزائن۔", ro: "Ghalat cheez lag jaye, to paisa bhi jata hai, aur sukoon bhi. Is liye pehle naap, phir design." },
  mt10: { ur: "گھبرائیں نہیں۔ صرف تین کام۔", ro: "Ghabrayein nahi. Sirf teen kaam." },
  mt11: { ur: "پہلا کام۔ کروم کھولیں، اور اسکرین والا پتہ لکھیں۔", ro: "Pehla kaam. Chrome kholein, aur screen wala pata likhein." },
  mt12: { ur: "نہ کوئی اکاؤنٹ، نہ آن لائن پیسہ۔", ro: "Na koi account, na online paisa." },
  mt13: { ur: "دوسرا کام۔ ہرا بٹن دبائیں، اور کمرے کی تصویر بھیج دیں۔", ro: "Doosra kaam. Hara button dabayein, aur kamre ki tasveer bhej dein." },
  mt14: { ur: "تیسرا کام۔ گوگل میپس میں ندیم ماربلز لکھیں۔", ro: "Teesra kaam. Google Maps mein Nadeem Marbles likhein." },
  mt15: { ur: "ابھی واٹس ایپ کریں، چوبیس گھنٹے۔", ro: "Abhi WhatsApp karein, chobees ghante." },
});

const reelTuesday = {
  id: "60s-Tuesday", total: 60, voice: "ur-PK-AsadNeural", rate: "+8%", bpm: 108, progressBar: true,
  scenes: [
    { type: "versus", vo: ["mt1", "mt2"], min: 4.6, lead: 0.4, tail: 0.15, photoA: NP(15011349), photoB: NP(7005297), bug: false, mus: 0 },
    { type: "listTitle", vo: "mt3", min: 2.6, tail: 0.15, in: "zoom", bug: false, big: "?", kicker: "KARACHI KA SAB SE BARA SAWAL", line1: "MARBLE YA TILES?", line2: "Jawab har kamre ka alag hai" },
    { type: "room", vo: "mt4", min: 4, tail: 0.15, in: "whip", mus: 1, photo: P("kitchen-open-plan"), room: { n: 1, name: "KITCHEN", anim: "lemon", marble: ["MARBLE", "Dhabbe", false], tiles: ["TILES", "Behtar", true] } },
    { type: "room", vo: "mt5", min: 4, tail: 0.15, in: "whip", photo: P("sample-bathroom-plain"), room: { n: 2, name: "BATHROOM", anim: "slip", marble: ["CHAMAKDAR", "Phislan", false], tiles: ["KHURDARI TILES", "Mehfooz", true] } },
    { type: "room", vo: "mt6", min: 4, tail: 0.15, in: "whip", photo: P("hero-marble-lobby"), room: { n: 3, name: "DRAWING ROOM", anim: "shine", marble: ["MARBLE", "Shaan", true], tiles: ["TILES", "Bhi theek", true] } },
    { type: "checklist", vo: ["mt7", "mt8"], min: 3.0, tail: 0.15, in: "flash", mus: 2, bug: false, kicker: "JHAGRA KHATAM", pill: "FAISLA", cardTitle: "MARBLE YA TILES?", cardSub: "HAR KAMRE KA JAWAB", items: ["Drawing room: Marble", "Kitchen: Tiles", "Bathroom: Khurdari tiles", "Chamak kam? Polish"] },
    { type: "founder", vo: "mt9", min: 5, tail: 0.15, in: "zoom", photo: FOUNDER, extended: true },
    { type: "dialogue", vo: ["tu7", "mt10"], min: 3.6, tail: 0.15, in: "flash", photo: NP(11594551), grade: "warm", focus: [0.45, 0.5], zoom: [1.15, 1.02], bug: false, tag: "ONLINE SE DAR?" },
    { type: "phoneWeb", vo: ["mt11", "mt12"], splitAt: 1, min: 6.4, tail: 0.15, in: "slide", bug: false, chips: ["KOI ACCOUNT NAHI", "ONLINE PAISA NAHI"] },
    { type: "phoneWA", vo: "mt13", min: 4.85, tail: 0.15, in: "slide", bug: false },
    { type: "phoneMaps", vo: "mt14", min: 4.6, tail: 0.15, in: "slide", bug: false },
    { type: "whatsapp", vo: ["tu13", "mt15"], min: 3.8, tail: 0.15, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.3, in: "zoom", lead: 0.4, bug: false, captions: false, endTag: "MARBLE YA TILES?  ·  TUESDAY" },
  ],
};

// ---------------- Week 1 content plan reels (demo visuals from Pexels; swap in real footage later) ----------------
// Advice sources: website blog (marble care: lemon/vinegar etch, grit acts like sandpaper, mats at
// entrances, pH-neutral stone cleaner; re-polishing removes dull patches without lifting the floor),
// service pages (base checked before fixing, falls to the drain, keep spare tiles from the same batch).
Object.assign(lines, {
  // Reel 1: Sikka Test
  s1a: { ur: "اپنے گھر کی ٹائلز پر، ایک سکہ مار کے دیکھیں۔", ro: "Apne ghar ki tiles par, ek sikka maar ke dekhein." },
  s1b: { ur: "آواز صاف ہو تو ٹھیک۔ بھاری اور کھوکھلی آئے، تو دھیان دیں۔", ro: "Awaaz saaf ho to theek. Bhaari aur khokhli aaye, to dhyan dein." },
  s1c: { ur: "مطلب نیچے خالی جگہ ہے۔ ایسی ٹائل ٹوٹ سکتی ہے۔ حل؟ نیچے پورا مسالہ۔", ro: "Matlab neeche khali jagah hai. Aisi tile toot sakti hai. Hal? Neeche poora masala." },
  s1d: { ur: "ایسی ٹائل پر نشان لگائیں، اور تصویر لے لیں۔", ro: "Aisi tile par nishaan lagayein, aur tasveer le lein." },
  s1e: { ur: "تصویر ندیم ماربلز کو واٹس ایپ کریں۔ ہم دیکھ کر بتائیں گے۔", ro: "Tasveer Nadeem Marbles ko WhatsApp karein. Hum dekh kar batayenge." },
  // Reel 2: Aadha Purana, Aadha Naya
  s2a: { ur: "یہ ایک ہی فرش ہے۔ یقین نہیں آتا؟", ro: "Yeh ek hi farsh hai. Yaqeen nahi aata?" },
  s2b: { ur: "ایک طرف پرانا، بے جان ماربل۔ دوسری طرف، وہی ماربل، پالش کے بعد۔", ro: "Ek taraf purana, bejaan marble. Doosri taraf, wohi marble, polish ke baad." },
  s2c: { ur: "مشین سے گھسائی، پھر پالش، اور آخر میں سیلنگ۔", ro: "Machine se ghisai, phir polish, aur aakhir mein sealing." },
  s2d: { ur: "اکثر نیا فرش لگانے کی ضرورت نہیں ہوتی۔ ماربل وہی، چمک واپس۔", ro: "Aksar naya farsh lagane ki zaroorat nahi hoti. Marble wohi, chamak wapas." },
  s2e: { ur: "آپ کے ماربل کی چمک بھی چلی گئی ہے؟ تصویر واٹس ایپ کریں۔", ro: "Aap ke marble ki chamak bhi chali gayi hai? Tasveer WhatsApp karein." },
  // Reel 3: Marble ke 3 Dushman
  s3a: { ur: "آپ کے کچن میں ماربل کا سب سے بڑا دشمن، پہلے سے موجود ہے۔ لیموں! گرے تو فوراً صاف کریں۔", ro: "Aap ke kitchen mein marble ka sab se bara dushman, pehle se mojood hai. Leemu! Gire to foran saaf karein." },
  s3b: { ur: "دشمن نمبر دو۔ جوتے کی مٹی۔ یہ ریگ مال کی طرح رگڑتی ہے۔ دروازے پر میٹ رکھیں۔", ro: "Dushman number do. Joote ki mitti. Yeh regmaal ki tarah ragadti hai. Darwaze par mat rakhein." },
  s3c: { ur: "تیسرا۔ تیز کلینر۔ ہلکا کلینر استعمال کریں، جو پتھر کے لیے بنا ہو۔", ro: "Teesra. Tez cleaner. Halka cleaner istemal karein, jo pathar ke liye bana ho." },
  s3d: { ur: "چمک جا چکی ہے؟ پالش سے واپس آ سکتی ہے۔ واٹس ایپ کریں۔", ro: "Chamak ja chuki hai? Polish se wapas aa sakti hai. WhatsApp karein." },
  // Reel 4: Karigar bulane se pehle 3 sawal
  s4a: { ur: "بھائی صاحب! کام شروع کرنے سے پہلے، تین سوال!", ro: "Bhai sahab! Kaam shuru karne se pehle, teen sawal!", voice: UZMA, who: "AMMI" },
  s4b: { ur: "پہلا سوال۔ نیچے کا فرش سیدھا ہے؟ پہلے چیک کریں گے؟", ro: "Pehla sawal. Neeche ka farsh seedha hai? Pehle check karenge?", voice: UZMA, who: "AMMI" },
  s4c: { ur: "دوسرا۔ باتھ روم کا پانی، نالی کی طرف جائے گا؟", ro: "Doosra. Bathroom ka paani, naali ki taraf jayega?", voice: UZMA, who: "AMMI" },
  s4d: { ur: "تیسرا۔ کچھ فالتو ٹائلز بچیں گی؟ بعد میں وہی ڈیزائن ملنا مشکل ہوتا ہے۔", ro: "Teesra. Kuch faltu tiles bachengi? Baad mein wohi design milna mushkil hota hai.", voice: UZMA, who: "AMMI" },
  s4e: { ur: "ندیم ماربلز میں، کام سے پہلے فرش چیک ہوتا ہے، اور باتھ روم کی ڈھلان نالی کی طرف رکھی جاتی ہے۔", ro: "Nadeem Marbles mein, kaam se pehle farsh check hota hai, aur bathroom ki dhalaan naali ki taraf rakhi jaati hai." },
  s4f: { ur: "کام کا پلان بنانا ہے؟ واٹس ایپ کریں۔", ro: "Kaam ka plan banana hai? WhatsApp karein." },
});

const reelW1R1 = {
  id: "W1-R1-SikkaTest", total: 23, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 104, progressBar: true,
  scenes: [
    { type: "coinTap", vo: "s1a", min: 2.6, lead: 0.15, tail: 0.1, variant: "intro", bug: false, mus: 0 },
    { type: "coinTap", vo: "s1b", min: 3.8, tail: 0.1, in: "flash", variant: "tap", bug: false },
    { type: "xsection", vo: "s1c", min: 4.6, tail: 0.1, in: "whip", variant: "airgap", title: "KHALI JAGAH", headKicker: "NEECHE KYA HAI?", bug: false, mus: 1 },
    { type: "coinTap", vo: "s1d", min: 3, tail: 0.1, in: "whip", variant: "mark", bug: false },
    { type: "whatsapp", vo: "s1e", fill: true, min: 3.2, in: "flash", photo: P("phone-mockup"), lead: 0.15 },
  ],
};

Object.assign(lines, {
  r2x1: { ur: "اتنا پرانا فرش! نیا لگوا لیتے ہیں!", ro: "Itna purana farsh! Naya lagwa lete hain!", voice: UZMA, who: "AMMI" },
  r2x2: { ur: "رکو! پہلے یہ دیکھو۔", ro: "Ruko! Pehle yeh dekho.", voice: SALMAN, who: "ABBU" },
  r2f: { ur: "ندیم ماربلز کے فاؤنڈر، محمد ندیم۔", ro: "Nadeem Marbles ke founder, Muhammad Nadeem." },
});
const reelW1R2 = {
  id: "W1-R2-AadhaPurana-DEMO", total: 50, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 100, progressBar: true, demoTag: true,
  scenes: [
    { type: "polish", vo: "s2a", half: true, min: 3, lead: 0.2, tail: 0.1, photo: P("floor-polished-marble"), zoom: [1.06, 1.0], focus: [0.5, 0.6], bug: false, mus: 0, text: { kicker: "SAME FLOOR", title: ["EK HI FARSH?"], y: 250, size: 120 } },
    { type: "dialogue", vo: ["r2x1", "r2x2"], hitLine: 1, min: 4, tail: 0.1, in: "flash", photo: P("residential-living-room"), grade: "dull", fx: "scratches", focus: [0.45, 0.6], bug: false, tag: "NAYA FARSH?" },
    { type: "polish", vo: "s2b", min: 4.6, tail: 0.1, in: "whip", mus: 1, photo: NP(15011349), zoom: [1.0, 1.1], focus: [0.5, 0.7], bug: false, text: { kicker: "BEFORE  ·  AFTER", title: ["PEHLE AUR BAAD"], y: 250, size: 104 } },
    { type: "photo", vo: "s2c", min: 3.6, tail: 0.1, in: "whip", photo: P("hero-marble-lobby"), zoom: [1.1, 1.0], focus: [0.5, 0.65], checks: ["GHISAI", "POLISH", "SEALING"], checksAt: 0.3, bug: false, text: { kicker: "KAAM KAISE HOTA HAI", title: ["3 QADAM"], y: 250, size: 120 } },
    { type: "photo", vo: "s2d", min: 3.6, tail: 0.1, in: "fade", photo: P("floor-polished-marble"), grade: "shine", zoom: [1.0, 1.1], focus: [0.5, 0.55], bug: false, text: { kicker: "SAME MARBLE", title: ["CHAMAK WAPAS"], y: 250, size: 120 } },
    { type: "founder", vo: "r2f", min: 5, tail: 0.1, in: "zoom", mus: 2, photo: FOUNDER, extended: true, look: "alt" },
    { type: "phoneWeb", vo: ["mt11", "mt12"], splitAt: 1, min: 6.4, tail: 0.1, in: "slide", bug: false, chips: ["KOI ACCOUNT NAHI", "ONLINE PAISA NAHI"] },
    { type: "review", vo: "fr", min: 5.6, tail: 0.1, in: "slide", photo: NP(1458283), noPip: true, bug: false },
    { type: "whatsapp", vo: "s2e", fill: true, min: 3.4, in: "flash", photo: P("phone-mockup") },
  ],
};

const reelW1R3 = {
  id: "W1-R3-3Dushman", total: 27, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 100, progressBar: true,
  scenes: [
    { type: "photo", vo: "s3a", min: 5.4, lead: 0.15, tail: 0.1, photo: NP(18039822), zoom: [1.12, 1.0], focus: [0.45, 0.62], anim: "lemon", animAt: [395, 1040], bug: false, mus: 0, problem: { n: 1, title: "LEEMU AUR SIRKA", kicker: "MARBLE KE 3 DUSHMAN", total: 3, stamp: "DUSHMAN" }, checks: ["FORAN SAAF KAREIN"], checksAt: 3.6 },
    { type: "photo", vo: "s3b", min: 5, tail: 0.1, in: "whip", mus: 1, photo: NP(1909014), zoom: [1.12, 1.0], focus: [0.45, 0.6], problem: { n: 2, title: "JOOTE KI MITTI", kicker: "MARBLE KE 3 DUSHMAN", total: 3, stamp: "DUSHMAN" }, checks: ["DARWAZE PAR MAT"], checksAt: 3.4 },
    { type: "photo", vo: "s3c", min: 4.6, tail: 0.1, in: "whip", photo: NP(4440533), zoom: [1.1, 1.0], focus: [0.5, 0.5], problem: { n: 3, title: "TEZ CLEANER", kicker: "MARBLE KE 3 DUSHMAN", total: 3, stamp: "DUSHMAN" }, checks: ["HALKA, PATHAR WALA CLEANER"], checksAt: 2.2 },
    { type: "polish", vo: "s3d", fill: true, min: 4, in: "flash", mus: 2, photo: P("floor-polished-marble"), zoom: [1.0, 1.08], focus: [0.5, 0.55], text: { kicker: "CHAMAK GAYI?", title: ["POLISH SE WAPAS"], y: 250, size: 104 } },
  ],
};

const reelW1R4 = {
  id: "W1-R4-3Sawal", total: 30, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 104, progressBar: true,
  scenes: [
    { type: "dialogue", vo: "s4a", min: 2.8, lead: 0.2, tail: 0.1, photo: NP(6835092), grade: "warm", focus: [0.5, 0.5], zoom: [1.15, 1.02], bug: false, tag: "POV: AMMI READY HAI", mus: 0 },
    { type: "xsection", vo: "s4b", min: 4.6, tail: 0.1, in: "whip", variant: "base", title: "FARSH SEEDHA HAI?", headKicker: "SAWAL 1", bug: false, mus: 1 },
    { type: "xsection", vo: "s4c", min: 4.2, tail: 0.1, in: "whip", variant: "slope", title: "PAANI NAALI MEIN?", headKicker: "SAWAL 2", bug: false },
    { type: "spare", vo: "s4d", min: 5, tail: 0.1, in: "whip", bug: false },
    { type: "checklist", vo: "s4e", min: 5.4, tail: 0.1, in: "flash", mus: 2, bug: false, kicker: "TEEN SAWAL", pill: "SAVE KAREIN", cardTitle: "KARIGAR SE POOCHEIN", cardSub: "KAAM SE PEHLE", items: ["Farsh seedha? Pehle check", "Paani naali ki taraf", "Extra tiles sambhaal kar"] },
    { type: "whatsapp", vo: "s4f", fill: true, min: 3, in: "flash", photo: P("phone-mockup") },
  ],
};

Object.assign(lines, {
  h1: { ur: "مہمان گھر آتے ہی سب سے پہلے کیا دیکھتے ہیں؟ فرش!", ro: "Mehmaan ghar aate hi sab se pehle kya dekhte hain? Farsh!" },
  h2: { ur: "سیڑھیاں۔ ہر قدم سیدھا، اور کنارے پر پکڑ، تاکہ کوئی نہ پھسلے۔", ro: "Seerhiyan. Har qadam seedha, aur kinare par pakar, taake koi na phisle." },
  h3: { ur: "ٹی وی والی دیوار پر ماربل لگائیں، تو کمرے کا رنگ ہی بدل جاتا ہے۔", ro: "TV wali deewar par marble lagayein, to kamre ka rang hi badal jata hai." },
  h4: { ur: "کچن میں وہ پتھر لگائیں، جو تیل اور لیموں سے جلدی خراب نہ ہو۔", ro: "Kitchen mein woh pathar lagayein, jo tel aur leemu se jaldi kharab na ho." },
  h5: { ur: "باتھ روم میں کھردری ٹائلز، اور پانی سیدھا نالی میں۔", ro: "Bathroom mein khurdari tiles, aur paani seedha naali mein." },
  h6: { ur: "لاؤنج میں بڑی ٹائلز۔ جوڑ کم، اور کمرہ کھلا کھلا۔", ro: "Lounge mein bari tiles. Jor kam, aur kamra khula khula." },
  h7: { ur: "اور کام سے پہلے، ناپ اور تھری ڈی ڈیزائن۔ تاکہ پہلے ہی پتہ ہو، گھر کیسا لگے گا۔", ro: "Aur kaam se pehle, naap aur 3D design. Taake pehle hi pata ho, ghar kaisa lagega." },
  h8: { ur: "ندیم ماربلز۔ بیس سال سے زیادہ کا تجربہ، پورے کراچی میں۔", ro: "Nadeem Marbles. Bees saal se zyada ka tajurba, poore Karachi mein." },
  h9: { ur: "اپنے گھر کی تصویر واٹس ایپ کریں۔ ہم بتائیں گے، کہاں کیا لگے گا۔", ro: "Apne ghar ki tasveer WhatsApp karein. Hum batayenge, kahan kya lagega." },
});
const tour = (vo, photo, kicker, title, extra = {}) => ({ type: "photo", vo, min: 5.6, tail: 0.15, in: "whip", photo: NP(photo), zoom: [1.12, 1.0], focus: [0.5, 0.55], text: { kicker, title, y: 250, size: 116 }, ...extra });
const reelTour = {
  id: "W1-R5-GharKaTour", total: 60, voice: "ur-PK-AsadNeural", rate: "+4%", bpm: 96, key: "major", progressBar: true,
  scenes: [
    { ...tour("h1", 28729467, "SAWAL", ["PEHLI NAZAR?"]), in: undefined, lead: 0.3, bug: false, mus: 0, zoom: [1.2, 1.02] },
    tour("h2", 6587827, "SEERHIYAN  ·  STAIRS", ["SEEDHA AUR MEHFOOZ"], { mus: 1 }),
    tour("h3", 27164974, "DEEWAR  ·  WALL CLADDING", ["TV WALL"], { focus: [0.3, 0.5] }),
    tour("h4", 6835092, "KITCHEN", ["DAAG SE BACHAO"]),
    tour("h5", 8082194, "BATHROOM", ["PHISLAN NAHI"], { checks: ["KHURDARI TILES", "PAANI NAALI MEIN"], checksAt: 1.6 }),
    tour("h6", 28729467, "LOUNGE", ["BARI TILES"], { focus: [0.4, 0.7], zoom: [1.0, 1.15] }),
    { type: "blueprint", vo: "h7", min: 6.4, tail: 0.15, in: "zoom", mus: 2, text: { kicker: "KAAM SE PEHLE", title: ["NAAP + 3D DESIGN"], y: 210, size: 88 } },
    { type: "founder", vo: "h8", min: 5.4, tail: 0.15, in: "zoom", photo: FOUNDER, extended: true, look: "alt" },
    { type: "whatsapp", vo: "h9", min: 5.4, tail: 0.15, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 3, in: "zoom", lead: 0.5, bug: false, captions: false, endTag: "GHAR KA TOUR  ·  NADEEM MARBLES" },
  ],
};

Object.assign(lines, {
  k1: { ur: "ہائے! ماربل پر یہ داغ کہاں سے آیا؟", ro: "Haaye! Marble par yeh daagh kahan se aaya?", voice: UZMA, who: "AMMI" },
  k2: { ur: "یہ داغ نہیں، لیموں کا اثر ہے۔ لیموں اور سرکہ، ماربل کی چمک کھا جاتے ہیں۔", ro: "Yeh daagh nahi, leemu ka asar hai. Leemu aur sirka, marble ki chamak kha jate hain." },
  k3: { ur: "ماربل ہے؟ لیموں گرے، تو فوراً صاف کریں۔ سیلر تیل سے بچاتا ہے، لیموں سے نہیں۔", ro: "Marble hai? Leemu gire, to foran saaf karein. Sealer tel se bachata hai, leemu se nahi." },
  k4: { ur: "گلیزڈ ٹائلز پر لیموں کا اثر، نہ ہونے کے برابر۔ بس جوڑوں کی صفائی ضروری ہے۔", ro: "Glazed tiles par leemu ka asar, na hone ke barabar. Bas joron ki safai zaroori hai." },
  k5: { ur: "آپ کے کچن میں کیا ہے؟ کمنٹ میں بتائیں۔", ro: "Aap ke kitchen mein kya hai? Comment mein batayein." },
  k6: { ur: "کچن کی تصویر واٹس ایپ کریں، ہم مشورہ دیں گے۔", ro: "Kitchen ki tasveer WhatsApp karein, hum mashwara denge." },
});
const reelKitchen = {
  id: "R6-KitchenKaDaagh", total: 28, voice: "ur-PK-AsadNeural", rate: "+12%", bpm: 104, progressBar: true, demoTag: "INSPIRATION / DESIGN REFERENCE",
  scenes: [
    { type: "photo", vo: "k1", min: 2.6, lead: 0.15, tail: 0.1, photo: NP(18039822), zoom: [1.12, 1.0], focus: [0.45, 0.62], anim: "lemon", animAt: [395, 1040], bug: false, mus: 0, text: { kicker: "KITCHEN", title: ["YEH DAAGH KYUN?"], y: 250, size: 110 } },
    { type: "photo", vo: "k2", min: 4.4, tail: 0.1, in: "flash", mus: 1, photo: NP(6835092), grade: "dull", zoom: [1.0, 1.14], focus: [0.5, 0.6], bug: false, text: { kicker: "DAAGH NAHI  ·  ETCHING", title: ["CHAMAK KA JALNA"], y: 250, size: 100 } },
    { type: "photo", vo: "k3", min: 5.2, tail: 0.1, in: "whip", photo: NP(18039822), zoom: [1.05, 1.15], focus: [0.6, 0.8], bug: false, text: { kicker: "MARBLE WALON KE LIYE", title: ["2 ASOOL"], y: 250, size: 120 }, checks: ["LEEMU GIRE? FORAN SAAF", "SEALER = TEL SE BACHAO"], checksAt: 1.2 },
    { type: "photo", vo: "k4", min: 4.4, tail: 0.1, in: "whip", photo: NP(19991820), zoom: [1.12, 1.0], focus: [0.5, 0.45], bug: false, text: { kicker: "TILES WALON KE LIYE", title: ["JOR SAAF RAKHEIN"], y: 250, size: 104 }, checks: ["GLAZED TILES: ASAR KAM", "GROUT = JOR, SEAL KAREIN"], checksAt: 1.2 },
    { type: "listTitle", vo: "k5", min: 3.4, tail: 0.1, in: "zoom", mus: 2, bug: false, big: "?", kicker: "AAP KA KITCHEN", line1: "MARBLE YA TILES?", line2: "Aap ka jawab?" },
    { type: "whatsapp", vo: "k6", min: 3, tail: 0.1, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 1.6, in: "zoom", lead: 0.3, bug: false, captions: false, endTag: "KITCHEN KA DAAGH  ·  NADEEM MARBLES" },
  ],
};

Object.assign(lines, {
  j1: { ur: "ہر خوابوں کا گھر، پہلے بس اینٹوں کا ڈھیر ہوتا ہے۔", ro: "Har khwabon ka ghar, pehle bas eenton ka dher hota hai." },
  j2: { ur: "پہلے چُنائی۔ ہر اینٹ سیدھی، ہر لائن برابر، تاکہ دیوار مضبوط رہے۔", ro: "Pehle chonai. Har eent seedhi, har line barabar, taake deewar mazboot rahe." },
  j3: { ur: "پھر پلستر۔ دیوار ہموار ہو، تو رنگ بھی اچھا لگتا ہے، اور ٹائلز بھی۔", ro: "Phir plaster. Deewar hamwar ho, to rang bhi acha lagta hai, aur tiles bhi." },
  j4: { ur: "پھر ٹائلز۔ ناپ کے ساتھ، سیدھے جوڑ، تاکہ کوئی ٹائل کھوکھلی نہ رہے۔", ro: "Phir tiles. Naap ke saath, seedhe jor, taake koi tile khokhli na rahe." },
  j5: { ur: "اور آخر میں ماربل۔ نیا لگانا بھی، اور پرانے کی چمک واپس لانا بھی۔", ro: "Aur aakhir mein marble. Naya lagana bhi, aur purane ki chamak wapas lana bhi." },
  j6: { ur: "کچن، باتھ روم، سیڑھیاں۔ ہر کونا مکمل۔", ro: "Kitchen, bathroom, seerhiyan. Har kona mukammal." },
  j7: { ur: "چُنائی سے ماربل تک، اپنے گھر کا کام، ایک بھروسہ مند ٹیم کے ساتھ۔", ro: "Chonai se marble tak, apne ghar ka kaam, ek bharosemand team ke saath." },
  j8: { ur: "گھر کی تعمیر یا فنشنگ کے لیے، آج ہی واٹس ایپ کریں۔", ro: "Ghar ki tameer ya finishing ke liye, aaj hi WhatsApp karein." },
});
const step = (vo, photo, n, en, extra = {}) => ({ type: "photo", vo, min: 4, tail: 0.1, in: "whip", photo: NP(photo), zoom: [1.14, 1.0], focus: [0.5, 0.55], bug: false, text: { kicker: `STEP ${n}  ·  ${en}`, title: [extra.title], y: 250, size: 112 }, ...extra });
const reelJourney = {
  id: "R7-EentSeMarbleTak", total: 38, voice: "ur-PK-AsadNeural", rate: "+6%", bpm: 96, key: "major", progressBar: true, demoTag: "INSPIRATION / DESIGN REFERENCE",
  scenes: [
    { type: "photo", vo: "j1", min: 3.4, lead: 0.3, tail: 0.1, photo: NP(39576121), zoom: [1.2, 1.02], focus: [0.5, 0.55], bug: false, mus: 0, text: { kicker: "KHWABON KA GHAR", title: ["SHURU KAHAN SE?"], y: 250, size: 108 }, sfx: [{ type: "impact", at: 0.05, amp: 0.6 }] },
    step("j2", 35281188, 1, "BRICK MASONRY", { title: "CHONAI", mus: 1, focus: [0.4, 0.55], sfx: [{ type: "tak", at: 0.9, amp: 0.7 }, { type: "tak", at: 1.6, amp: 0.6 }, { type: "tak", at: 2.3, amp: 0.7 }] }),
    step("j3", 5493665, 2, "WALL PLASTER", { title: "PLASTER", focus: [0.55, 0.5], shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", sfx: [{ type: "whoosh", at: 1.0, dur: 0.7, amp: 0.35 }, { type: "whoosh", at: 2.2, dur: 0.7, amp: 0.3 }] }),
    step("j4", 8293686, 3, "TILE INSTALLATION", { title: "TILES", focus: [0.45, 0.6], shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", checks: ["NAAP", "SEEDHE JOR", "KHOKHLI NAHI"], checksAt: 1.0, sfx: [{ type: "knock", at: 1.2, amp: 0.6 }, { type: "knock", at: 2.0, amp: 0.5 }] }),
    { type: "polish", vo: "j5", half: true, min: 4.4, tail: 0.1, in: "whip", photo: NP(15011349), zoom: [1.0, 1.08], focus: [0.5, 0.7], bug: false, text: { kicker: "STEP 4  ·  MARBLE", title: ["CHAMAK"], y: 250, size: 120 } },
    { type: "photo", vo: "j6", min: 3.6, tail: 0.1, in: "zoom", mus: 2, photo: NP(14613822), zoom: [1.12, 1.0], focus: [0.5, 0.5], bug: false, text: { kicker: "FINISHING", title: ["HAR KONA"], y: 250, size: 120 }, checks: ["KITCHEN", "BATHROOM", "SEERHIYAN"], checksAt: 0.2 },
    { type: "photo", vo: "j7", min: 4.6, tail: 0.1, in: "fade", photo: NP(28729467), zoom: [1.0, 1.12], focus: [0.5, 0.6], grade: "shine", bug: false, text: { kicker: "EENT SE MARBLE TAK", title: ["APNA GHAR"], y: 250, size: 120 }, sfx: [{ type: "shimmer", at: 0.3, amp: 0.7 }] },
    { type: "whatsapp", vo: "j8", min: 3.4, tail: 0.1, in: "flash", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "zoom", lead: 0.4, bug: false, captions: false, endTag: "TILES  ·  MARBLE  ·  QUALITY WORK" },
  ],
};

Object.assign(lines, {
  y1: { ur: "اپنے گھر کو دینا چاہتے ہیں، ایک خوبصورت اور بہترین لُک؟", ro: "Apne ghar ko dena chahte hain, ek khoobsurat aur behtareen look?" },
  y2: { ur: "ہر مضبوط گھر کی شروعات، مضبوط بنیاد سے ہوتی ہے۔", ro: "Har mazboot ghar ki shuruaat, mazboot bunyaad se hoti hai." },
  y3: { ur: "کنسٹرکشن اور چُنائی، پوری محنت کے ساتھ۔", ro: "Construction aur chonai, poori mehnat ke saath." },
  y4: { ur: "پھر ٹائلز۔ فرش ہو یا دیوار، ناپ کے ساتھ، سیدھے جوڑ۔", ro: "Phir tiles. Farsh ho ya deewar, naap ke saath, seedhe jor." },
  y5: { ur: "کچن اور باتھ روم کی ٹائلز، صاف اور برابر فنشنگ۔", ro: "Kitchen aur bathroom ki tiles, saaf aur barabar finishing." },
  y6: { ur: "اور ماربل کا کام۔ فرش، سیڑھیاں، اور کچن کاؤنٹر۔", ro: "Aur marble ka kaam. Farsh, seerhiyan, aur kitchen counter." },
  y7: { ur: "ہر کونا سیدھا، ہر کنارہ صاف۔", ro: "Har kona seedha, har kinara saaf." },
  y8: { ur: "باتھ روم ہو یا لاؤنج، اندر کی فنشنگ بھی۔", ro: "Bathroom ho ya lounge, andar ki finishing bhi." },
  y9: { ur: "تاکہ گھر ویسا ہی بنے، جیسا آپ نے سوچا تھا۔", ro: "Taake ghar waisa hi bane, jaisa aap ne socha tha." },
  y10: { ur: "کنسٹرکشن۔", ro: "Construction." },
  y11: { ur: "ٹائلز۔", ro: "Tiles." },
  y12: { ur: "ماربل۔", ro: "Marble." },
  y13: { ur: "فنشنگ۔", ro: "Finishing." },
  y14: { ur: "یونس اینڈ سنز۔ کنسٹرکشن، ٹائلز اور ماربل ورک کے لیے، آپ کا بھروسہ مند نام۔", ro: "Younus & Sons. Construction, tiles aur marble work ke liye, aap ka bharosemand naam." },
  y15: { ur: "ابھی کال یا واٹس ایپ کریں۔", ro: "Abhi call ya WhatsApp karein." },
});
const NV = "rgba(10,28,72,0.28)";
const ys = (vo, photo, kicker, title, extra = {}) => ({ type: "photo", vo, min: 4.75, tail: 0.1, in: "whip", photo: NP(photo), tint: NV, zoom: [1.14, 1.0], focus: [0.5, 0.55], bug: false, text: { kicker, title: [title], y: 250, size: 112 }, ...extra });
const cut = (vo, photo, title, extra = {}) => ({ type: "photo", vo, min: 2.25, tail: 0.05, in: "zoom", photo: NP(photo), tint: "rgba(6,16,42,0.5)", zoom: [1.2, 1.05], focus: [0.5, 0.55], bug: false, text: { kicker: "YOUNUS & SONS", title: [title], y: 860, size: 130, delay: 0.02 }, ...extra });
const reelYounus = {
  id: "YounusSons-60s", prefix: "Younus-Sons", total: 60, voice: "ur-PK-AsadNeural", rate: "+2%", bpm: 100, key: "major", progressBar: true, demoTag: "INSPIRATION / DESIGN REFERENCE",
  scenes: [
    { type: "ysIntro", vo: "y1", min: 5, lead: 0.9, tail: 0.15, bug: false, mus: 0 },
    ys("y2", 39576121, "CONSTRUCTION", "MAZBOOT BUNYAAD", { min: 3.5, mus: 1, focus: [0.5, 0.55], zoom: [1.2, 1.02] }),
    ys("y3", 35281188, "BRICK MASONRY", "CHONAI", { min: 3.5, focus: [0.4, 0.55], sfx: [{ type: "tak", at: 0.8, amp: 0.7 }, { type: "tak", at: 1.5, amp: 0.6 }, { type: "tak", at: 2.2, amp: 0.7 }] }),
    ys("y4", 8293686, "TILE INSTALLATION", "TILES", { shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", focus: [0.45, 0.6], checks: ["NAAP", "SEEDHE JOR"], checksAt: 1.6, sfx: [{ type: "knock", at: 1.0, amp: 0.6 }, { type: "knock", at: 1.7, amp: 0.5 }] }),
    ys("y5", 19991820, "KITCHEN  ·  BATHROOM", "SAAF FINISHING", { focus: [0.5, 0.45] }),
    ys("y6", 15011349, "MARBLE WORK", "MARBLE", { in: "slide", zoom: [1.0, 1.12], focus: [0.5, 0.7], grade: "shine", checks: ["FARSH", "SEERHIYAN", "KITCHEN COUNTER"], checksAt: 1.4 }),
    ys("y7", 14613822, "DETAIL", "HAR KINARA SAAF", { focus: [0.5, 0.5], sfx: [{ type: "shimmer", at: 0.6, amp: 0.6 }] }),
    ys("y8", 16113325, "INTERIOR FINISHING", "ANDAR KI FINISHING", { in: "fade", size: 100, focus: [0.5, 0.5] }),
    ys("y9", 28729467, "AAP KA GHAR", "JAISA SOCHA THA", { focus: [0.5, 0.6], zoom: [1.0, 1.12], grade: "shine" }),
    cut("y10", 39576121, "CONSTRUCTION", { mus: 2, zoom: [1.35, 1.1], focus: [0.35, 0.45] }),
    cut("y11", 5316972, "TILES", { focus: [0.4, 0.5] }),
    cut("y12", 18039822, "MARBLE", { focus: [0.5, 0.75] }),
    cut("y13", 7005297, "FINISHING", { focus: [0.5, 0.6] }),
    { type: "ysBrand", vo: "y14", min: 5, tail: 0.15, in: "zoom", bug: false },
    { type: "ysEnd", vo: "y15", fill: true, min: 4, in: "fade", lead: 0.3, bug: false, captions: false },
  ],
};

Object.assign(lines, {
  sh1: { ur: "شادی میں صرف دو ہفتے، اور یہ فرش دیکھو!", ro: "Shaadi mein sirf do hafte, aur yeh farsh dekho!", voice: UZMA, who: "AMMI" },
  sh2: { ur: "شادی کا سیزن ہے۔ مہمان آئیں گے، اور سب کی نظر فرش پر۔", ro: "Shaadi ka season hai. Mehmaan aayenge, aur sab ki nazar farsh par." },
  sh3: { ur: "پرانے ماربل کی چمک، گھسائی اور پالش سے واپس آ سکتی ہے۔", ro: "Purane marble ki chamak, ghisai aur polish se wapas aa sakti hai." },
  sh4: { ur: "ٹوٹی یا ہلتی ٹائلز؟ مہمانوں سے پہلے ٹھیک کروا لیں۔", ro: "Tooti ya hilti tiles? Mehmaanon se pehle theek karwa lein." },
  sh5: { ur: "ندیم ماربلز کے فاؤنڈر، محمد ندیم۔", ro: "Nadeem Marbles ke founder, Muhammad Nadeem." },
  sh6: { ur: "ہمارا کام دیکھنا ہو، تو ویب سائٹ کھولیں۔", ro: "Hamara kaam dekhna ho, to website kholein." },
  sh7: { ur: "یا گوگل میپس میں، ندیم ماربلز لکھیں۔", ro: "Ya Google Maps mein, Nadeem Marbles likhein." },
  sh8: { ur: "ویڈیو اچھی لگی؟ پیج لائک کریں، اور کمنٹ میں بتائیں، شادی کب ہے؟", ro: "Video achi lagi? Page like karein, aur comment mein batayein, shaadi kab hai?" },
  sh9: { ur: "فرش کی تصویر، واٹس ایپ کریں۔", ro: "Farsh ki tasveer, WhatsApp karein." },
});
const reelShaadi = {
  id: "R8-ShaadiSeasonFarsh", total: 40, voice: "ur-IN-SalmanNeural", rate: "+10%", bpm: 92, key: "major", seed: 21, progressBar: true, demoTag: "INSPIRATION / DESIGN REFERENCE",
  scenes: [
    { type: "album", vo: "sh1", min: 2.8, lead: 0.2, tail: 0.1, photo: P("residential-living-room"), grade: "dull", from: "bottom", tilt: -4, focus: [0.5, 0.7], bug: false, mus: 0, tag: "2 HAFTE BAQI!", text: { kicker: "SHAADI SEASON", title: ["FARSH READY HAI?"], y: 200, size: 100 } },
    { type: "album", vo: "sh2", min: 4, tail: 0.1, mus: 1, photo: NP(39193790), from: "right", tilt: 4, focus: [0.5, 0.3], bug: false, tag: "SAB KI NAZAR FARSH PAR", text: { kicker: "MEHMAAN  ·  TASVEEREIN", title: ["PEHLI NAZAR"], y: 200, size: 104 } },
    { type: "album", vo: "sh3", min: 4.6, tail: 0.1, photo: NP(15011349), grade: "dull", photo2: NP(6587830), grade2: "shine", focus: [0.5, 0.75], focus2: [0.5, 0.8], at2: 1.4, bug: false, text: { kicker: "GHISAI + POLISH", title: ["CHAMAK WAPAS"], y: 200, size: 104 } },
    { type: "album", vo: "sh4", min: 3.6, tail: 0.1, photo: NP(2083961), from: "left", tilt: -3, focus: [0.5, 0.8], bug: false, tag: "TOOTI YA HILTI TILES?", text: { kicker: "MEHMAANON SE PEHLE", title: ["THEEK KARWAYEIN"], y: 200, size: 100 } },
    { type: "album", vo: "sh5", min: 4.6, tail: 0.1, mus: 2, photo: FOUNDER, from: "bottom", tilt: 2, focus: [0.52, 0.18], zoom: [1.05, 1.12], bug: false, name: "MUHAMMAD NADEEM", role: "FOUNDER  ·  NADEEM MARBLES", text: { kicker: "NADEEM MARBLES  ·  20+ SAAL", title: ["OWNER SE MILIYE"], y: 200, size: 100 } },
    { type: "phoneWeb", vo: "sh6", stepKicker: "HAMARA KAAM DEKHEIN", min: 5.4, tail: 0.1, in: "slide", bug: false, chips: ["NADEEM-MARBLE.VERCEL.APP"] },
    { type: "phoneMaps", vo: "sh7", stepKicker: "HUMEIN DHOONDEIN", min: 3.1, tail: 0.1, in: "slide", bug: false },
    { type: "fbLike", vo: "sh8", min: 4.6, tail: 0.1, in: "zoom", photo: NP(6587830), bug: false, text: { kicker: "FACEBOOK", title: ["LIKE + COMMENT"], y: 200, size: 96 } },
    { type: "whatsapp", vo: "sh9", min: 2.6, tail: 0.1, in: "zoom", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 1.8, in: "zoom", lead: 0.3, bug: false, captions: false, endTag: "SHAADI SEASON  ·  NADEEM MARBLES" },
  ],
};

Object.assign(lines, {
  mf1: { ur: "کراچی میں اپنا گھر بنا رہے ہیں؟ یاد رکھیں، گھر کی خوبصورتی صرف مہنگی ٹائلز سے نہیں بنتی۔", ro: "Karachi mein apna ghar bana rahe hain? Yaad rakhein, ghar ki khoobsurti sirf mehngi tiles se nahi banti." },
  mf2: { ur: "اچھی کنسٹرکشن اور صاف فنشنگ سے بنتی ہے۔", ro: "Achi construction aur saaf finishing se banti hai." },
  mf3: { ur: "مضبوط چُنائی، ہر اینٹ سیدھی۔", ro: "Mazboot chonai, har eent seedhi." },
  mf4: { ur: "اور دیواروں کا ہموار پلستر۔ ہر کام میں صحیح طریقہ ضروری ہے۔", ro: "Aur deewaron ka hamwar plaster. Har kaam mein sahi tareeqa zaroori hai." },
  mf5: { ur: "آج کل ہلکے، قدرتی رنگ اور بڑی ٹائلز پسند کی جا رہی ہیں۔", ro: "Aaj kal halke, qudrati rang aur bari tiles pasand ki ja rahi hain." },
  mf6: { ur: "لیکن سیدھی لائن اور برابر جوڑ، سب سے ضروری۔", ro: "Lekin seedhi line aur barabar jor, sab se zaroori." },
  mf7: { ur: "ماربل کی صحیح کٹنگ، فٹنگ اور پالش، گھر کو دیتی ہے شاندار لُک۔", ro: "Marble ki sahi cutting, fitting aur polish, ghar ko deti hai shandaar look." },
  mf8: { ur: "سیڑھیاں ہوں یا فرش، ہر کنارہ صاف۔", ro: "Seerhiyan hon ya farsh, har kinara saaf." },
  mf9: { ur: "یہ ہیں محمد ندیم، ندیم ماربلز کے فاؤنڈر۔ مقصد، کراچی میں کنسٹرکشن اور فنشنگ کا بہترین کام۔", ro: "Yeh hain Muhammad Nadeem, Nadeem Marbles ke founder. Maqsad, Karachi mein construction aur finishing ka behtareen kaam." },
  mf10: { ur: "ہماری سروسز دیکھنے کے لیے، ویب سائٹ کھولیں۔", ro: "Hamari services dekhne ke liye, website kholein." },
  mf11: { ur: "یا گوگل میپس میں، ندیم ماربلز کراچی لکھیں۔", ro: "Ya Google Maps mein, Nadeem Marbles Karachi likhein." },
  mf12: { ur: "اپنے گھر کی کنسٹرکشن اور فنشنگ کے لیے، آج ہی ندیم ماربلز سے رابطہ کریں۔", ro: "Apne ghar ki construction aur finishing ke liye, aaj hi Nadeem Marbles se raabta karein." },
});
const mf = (vo, photo, kicker, title, extra = {}) => ({ type: "photo", vo, min: 3.6, tail: 0.1, in: "whip", photo, grade: "contrast(1.06) saturate(1.05) sepia(0.12) brightness(0.97)", zoom: [1.14, 1.0], focus: [0.5, 0.55], bug: false, text: { kicker, title: [title], y: 250, size: 108 }, ...extra });
const reelModern = {
  id: "R9-ModernFinishing2026", total: 60, voice: "ur-IN-SalmanNeural", rate: "+11%", bpm: 104, key: "major", seed: 33, progressBar: true, demoTag: "INSPIRATION / DESIGN REFERENCE",
  scenes: [
    mf("mf1", NP(20418771), "KARACHI  ·  2026", "APNA GHAR?", { shadeTop: 0.9, in: undefined, lead: 0.2, mus: 0, zoom: [1.25, 1.02], min: 5 }),
    mf("mf2", NP(17174766), "ASAL KHOOBSURTI", "SAAF FINISHING", { shadeTop: 0.92, in: "zoom", focus: [0.5, 0.5], sfx: [{ type: "shimmer", at: 0.4, amp: 0.6 }] }),
    mf("mf3", NP(40059198), "BRICK MASONRY", "CHONAI", { mus: 1, focus: [0.4, 0.55], sfx: [{ type: "tak", at: 0.7, amp: 0.7 }, { type: "tak", at: 1.3, amp: 0.6 }, { type: "tak", at: 1.9, amp: 0.7 }] }),
    mf("mf4", NP(5691596), "PLASTER WORK", "HAMWAR DEEWAR", { focus: [0.4, 0.5], shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", min: 4.4, sfx: [{ type: "whoosh", at: 0.9, dur: 0.7, amp: 0.35 }] }),
    mf("mf5", NP(5793547), "TRENDING 2026  ·  BARI TILES", "HALKE RANG", { size: 92, focus: [0.5, 0.65], checks: ["NATURAL COLOURS", "BARI TILES"], checksAt: 1.4 }),
    mf("mf6", NP(5691640), "MODERN TILE INSTALLATION", "SEEDHE JOR", { shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", focus: [0.45, 0.6], checks: ["SEEDHI LINE", "BARABAR JOR"], checksAt: 1.0, sfx: [{ type: "knock", at: 0.9, amp: 0.6 }, { type: "knock", at: 1.6, amp: 0.5 }] }),
    { type: "polish", vo: "mf7", half: true, min: 5, tail: 0.1, in: "whip", photo: NP(6587831), zoom: [1.0, 1.08], focus: [0.5, 0.6], bug: false, text: { kicker: "MARBLE  ·  CUTTING  ·  POLISHING", title: ["SHANDAAR LOOK"], y: 250, size: 100 } },
    mf("mf8", NP(14327299), "SEERHIYAN  ·  FARSH", "HAR KINARA SAAF", { focus: [0.5, 0.5] }),
    { type: "album", vo: "mf9", min: 6.6, tail: 0.1, in: "zoom", mus: 2, photo: FOUNDER, from: "bottom", tilt: 2, focus: [0.52, 0.18], zoom: [1.05, 1.12], bug: false, name: "MUHAMMAD NADEEM", role: "FOUNDER  ·  TILES | MARBLE | CONSTRUCTION", text: { kicker: "NADEEM MARBLES", title: ["FOUNDER SE MILIYE"], y: 200, size: 96 } },
    { type: "phoneWeb", vo: "mf10", stepKicker: "SERVICES DEKHEIN", min: 5.4, tail: 0.1, in: "slide", bug: false, chips: ["NADEEM-MARBLE.VERCEL.APP"] },
    { type: "phoneMaps", vo: "mf11", stepKicker: "SEARCH: NADEEM MARBLES KARACHI", min: 4, tail: 0.1, in: "slide", bug: false },
    { type: "whatsapp", vo: "mf12", min: 4.6, tail: 0.1, in: "zoom", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "zoom", lead: 0.4, bug: false, captions: false, endTag: "MODERN FINISHING  ·  2026" },
  ],
};

const BILAL = { voice: "ur-PK-AsadNeural", rate: "+6%", pitch: "+4%", who: "BILAL" };
const FARAZ = { voice: SALMAN, rate: "-2%", pitch: "-4%", who: "FARAZ" };
const NADEEM_V = { voice: "ur-PK-AsadNeural", rate: "-8%", pitch: "-12%", who: "NADEEM SAHIB" };
Object.assign(lines, {
  cp0: { voice: GUL, ur: "ایک شام، دو دوست، اور ایک کپ چائے۔", ro: "Ek shaam, do dost, aur ek cup chai." },
  cp1: { ...BILAL, ur: "یار، گھر بنوایا تھا بڑی امیدوں سے۔ اب کبھی پلستر میں کریک، کبھی ٹائلز کا مسئلہ… اور ایک دیوار سے سیلن بھی شروع ہو گئی ہے۔", ro: "Yaar, ghar banwaya tha bari umeedon se. Ab kabhi plaster mein crack, kabhi tiles ka masla… aur ek deewar se seelan bhi shuru ho gayi hai." },
  cp2: { ...FARAZ, ur: "سیم یار۔ ہمارے ہاں فرش ایک جگہ سے بیٹھ گیا، اور باتھ روم کی فنشنگ… بس، دل نہیں کرتا دیکھنے کو۔", ro: "Same yaar. Hamare haan farsh ek jagah se baith gaya, aur bathroom ki finishing… bas, dil nahi karta dekhne ko." },
  cp3: { ...BILAL, ur: "وہ سامنے… کہیں دیکھا ہوا لگ رہا ہے۔", ro: "Woh saamne… kahin dekha hua lag raha hai." },
  cp4: { ...FARAZ, ur: "رکو… میپس پہ دیکھا تھا شاید۔ ندیم ماربلز۔", ro: "Ruko… Maps pe dekha tha shayad. Nadeem Marbles." },
  cp5: { ...FARAZ, ur: "میژرڈ اینڈ پلینڈ، بیفور ورک سٹارٹس… اچھا۔", ro: "Measured and planned before work starts… acha." },
  cp6: { ...NADEEM_V, ur: "السلام علیکم۔ میں محمد ندیم، ندیم ماربلز سے۔ ہماری کوشش ہوتی ہے کہ چُنائی سے لے کر فنشنگ تک، ہر کام ذمہ داری سے ہو۔", ro: "Assalam-o-Alaikum. Main Muhammad Nadeem, Nadeem Marbles se. Hamari koshish hoti hai ke chonai se le kar finishing tak, har kaam zimmedari se ho." },
  cp7: { ...NADEEM_V, ur: "پہلے سائٹ ناپتے ہیں، لے آؤٹ بناتے ہیں، پھر کام شروع۔ کلائنٹ کو پہلے سے پتہ ہو، گھر کیسا لگے گا۔", ro: "Pehle site naapte hain, layout banate hain, phir kaam shuru. Client ko pehle se pata ho, ghar kaisa lagega." },
  cp8: { ...BILAL, ur: "یار، کام کا طریقہ سمجھ آ رہا ہے۔ پہلے ناپ، پھر کام۔", ro: "Yaar, kaam ka tareeqa samajh aa raha hai. Pehle naap, phir kaam." },
  cp9: { ...FARAZ, ur: "چلو، میسج کرتے ہیں۔ پہلے مل کر بات کر لیتے ہیں۔", ro: "Chalo, message karte hain. Pehle mil kar baat kar lete hain." },
  cp10: { ...NADEEM_V, ur: "السلام علیکم، آئیے، تشریف رکھیے۔ بتائیں، کیا کام کروانا ہے؟", ro: "Assalam-o-Alaikum, aaiye, tashreef rakhiye. Batayein, kya kaam karwana hai?" },
  cp11: { ...BILAL, ur: "سر، پلستر، ٹائلز اور ماربل، تینوں میں کچھ مسئلے ہیں۔ اس دفعہ کام پلان ہو کے ہو۔", ro: "Sir, plaster, tiles aur marble, teeno mein kuch masle hain. Is dafa kaam plan ho ke ho." },
  cp12: { ...FARAZ, ur: "اور سارے کام میں کوآرڈینیشن بھی ہو۔", ro: "Aur saare kaam mein coordination bhi ho." },
  cp13: { ...NADEEM_V, ur: "بالکل۔ پہلے سائٹ دیکھتے ہیں، مسئلہ سمجھتے ہیں، پھر ٹیم کے ساتھ پلان بناتے ہیں۔", ro: "Bilkul. Pehle site dekhte hain, masla samajhte hain, phir team ke saath plan banate hain." },
  cp14: { voice: GUL, ur: "پھر کام شروع۔ چُنائی۔", ro: "Phir kaam shuru. Chonai." },
  cp15: { voice: GUL, ur: "پلستر۔", ro: "Plaster." },
  cp16: { voice: GUL, ur: "ٹائلز۔", ro: "Tiles." },
  cp17: { voice: GUL, ur: "ماربل۔", ro: "Marble." },
  cp18: { voice: GUL, ur: "پہلے… اور بعد۔", ro: "Pehle… aur baad." },
  cp19: { ...BILAL, ur: "اب گھر دیکھ کے واقعی اچھا لگ رہا ہے۔ شکریہ، ندیم صاحب۔", ro: "Ab ghar dekh ke waqai acha lag raha hai. Shukriya, Nadeem Sahib." },
  cp20: { ...FARAZ, ur: "ٹیم نے بہت محنت کی۔", ro: "Team ne bohat mehnat ki." },
  cp21: { ...NADEEM_V, ur: "شکریہ۔ کلائنٹ کا اطمینان، ہمارے لیے سب سے ضروری ہے۔", ro: "Shukriya. Client ka itminan, hamare liye sab se zaroori hai." },
  cp22: { voice: GUL, ur: "اپنے گھر کی کنسٹرکشن اور فنشنگ کے لیے، ندیم ماربلز سے رابطہ کریں۔", ro: "Apne ghar ki construction aur finishing ke liye, Nadeem Marbles se raabta karein." },
});
const dlg = (vo, photo, extra = {}) => ({ type: "dialogue", vo, min: 3, tail: 0.25, in: "fade", photo, grade: "warm", zoom: [1.12, 1.0], focus: [0.5, 0.5], bug: false, ...extra });
const scut = (vo, photo, title, extra = {}) => ({ type: "photo", vo, min: 2.2, tail: 0.05, in: "zoom", photo, zoom: [1.18, 1.04], focus: [0.5, 0.55], bug: false, text: { kicker: "NADEEM MARBLES", title: [title], y: 250, size: 120, delay: 0.02 }, ...extra });
const reelStory = {
  id: "R10-ChaiPeCharcha", total: 124, cinematic: true, voice: "ur-PK-AsadNeural", rate: "+0%", bpm: 84, key: "major", seed: 51, letterbox: true, progressBar: false, demoTag: "DRAMATISED · AI VISUALS & VOICES",
  scenes: [
    { type: "decoTitle", vo: "cp0", min: 4, lead: 1.6, tail: 0.3, bug: false, mus: 0, captions: false, kicker: "NADEEM MARBLES  ·  KARACHI", title: ["CHAI PE", "CHARCHA"], sub: "Ek shaam, do dost, ek cup chai" },
    { type: "clip", vo: "cp1", clip: "assets/clips/tea-29532362.mp4", speed: 0.5, min: 3.2, w: 3.2, in: "deco", lead: 0.4, tail: 0.25, bug: false },
    dlg(null, "assets/story/imagine/kf-twoshot-v2.jpg", { cont: true, w: 6, in: "fade", focus: [0.5, 0.55], label: "KARACHI  ·  EK SHAAM", zoom: [1.22, 1.02], sfx: [{ type: "tak", at: 0.6, amp: 0.35 }] }),
    dlg("cp2", "assets/story/imagine/kf-faraz-cu.jpg", { focus: [0.5, 0.4] }),
    { type: "clip", vo: "cp3", clip: "assets/clips/hotel-34867896.mp4", clipStart: 2, speed: 0.8, min: 2.2, w: 2.2, in: "whip", tail: 0.25, bug: false },
    dlg(null, "assets/story/imagine/kf-founder-lobby.jpg", { cont: true, w: 3, in: "fade", focus: [0.5, 0.45], tag: "WOH KAUN HAIN?" }),
    { type: "phoneMaps", vo: "cp4", stepKicker: "GOOGLE MAPS", min: 5.4, tail: 0.15, in: "slide", bug: false },
    { type: "phoneWeb", vo: "cp5", stepKicker: "NADEEM-MARBLE.VERCEL.APP", min: 5.8, tail: 0.15, in: "slide", bug: false, chips: ["MEASURED + PLANNED"] },
    { type: "founder", vo: "cp6", min: 9, tail: 0.25, in: "deco", mus: 1, photo: "assets/story/imagine/kf-founder-studio.jpg", extended: true },
    { type: "blueprint", vo: "cp7", min: 6.2, tail: 0.2, in: "fade", text: { kicker: "PEHLE NAAP", title: ["PHIR KAAM"], y: 210, size: 96 } },
    dlg(["cp8", "cp9"], "assets/story/imagine/kf-bilal-cu.jpg", { in: "fade", focus: [0.5, 0.45], tag: "FAISLA" }),
    dlg("cp10", "assets/story/imagine/kf-founder-office.jpg", { in: "deco", mus: 1, label: "MEETING", focus: [0.5, 0.5], w: 3.5 }),
    { type: "clip", cont: true, w: 2.2, min: 2.2, clip: "assets/clips/handshake-8426338.mp4", clipStart: 2, speed: 0.7, in: "fade", bug: false },
    dlg(["cp11", "cp12"], NP(7989239), { focus: [0.5, 0.5] }),
    dlg("cp13", P("marble-gold-veined"), { focus: [0.5, 0.5], tag: "PEHLE SITE, PHIR PLAN" }),
    scut("cp14", null, "CHONAI", { type: "clip", clip: "assets/clips/bricks-37500519.mp4", clipStart: 3, speed: 0.8, mus: 2, sfx: [{ type: "tak", at: 1.0, amp: 0.7 }, { type: "tak", at: 1.5, amp: 0.6 }] }),
    scut("cp15", null, "PLASTER", { type: "clip", clip: "assets/clips/plaster-6474181.mp4", clipStart: 3, shadeTop: 0.95, sfx: [{ type: "whoosh", at: 0.5, dur: 0.6, amp: 0.35 }] }),
    scut("cp16", NP(5691640), "TILES", { shadeTop: 0.95, grade: "contrast(1.08) brightness(0.85)", sfx: [{ type: "knock", at: 0.6, amp: 0.6 }] }),
    scut("cp17", null, "MARBLE", { type: "clip", clip: "assets/clips/showcase-11630727.mp4", clipStart: 1, speed: 0.7 }),
    { type: "polish", vo: "cp18", half: true, min: 4, tail: 0.1, in: "whip", photo: NP(15011349), zoom: [1.0, 1.08], focus: [0.5, 0.7], bug: false, text: { kicker: "AI VISUALISATION", title: ["PEHLE / BAAD"], y: 250, size: 110 } },
    { type: "clip", vo: ["cp19", "cp20", "cp21"], clip: "assets/clips/living-32477168.mp4", speed: 0.6, min: 3, w: 3, in: "fade", tail: 0.3, bug: false },
    dlg(null, NP(20418771), { cont: true, w: 8, in: "fade", mus: 1, focus: [0.5, 0.6], tag: "KAAM MUKAMMAL", sfx: [{ type: "shimmer", at: 0.3, amp: 0.6 }] }),
    { type: "whatsapp", vo: "cp22", min: 4.4, tail: 0.15, in: "zoom", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 3, in: "deco", lead: 0.5, bug: false, captions: false, endTag: "FINISHING  ·  HAMARI ZIMMEDARI" },
  ],
};

Object.assign(lines, {
  ks1: { ur: "کراچی میں بارش کا موسم گزر گیا۔ اب موسم خشک ہے۔", ro: "Karachi mein barish ka mausam guzar gaya. Ab mausam khushk hai." },
  ks2: { ur: "یہی وقت ہے، گھر کا کام شروع کرنے کا۔ چُنائی، پلستر، اور چھت۔", ro: "Yahi waqt hai, ghar ka kaam shuru karne ka. Chonai, plaster, aur chhat." },
  ks3: { ur: "لیکن ایک غلطی، بہت لوگ کرتے ہیں۔", ro: "Lekin ek ghalti, bohat log karte hain." },
  ks4: { ur: "سردی ہو یا گرمی، پلستر اور کنکریٹ کو کم از کم ایک ہفتہ پانی دینا ضروری ہے۔ اسے کیورنگ کہتے ہیں۔", ro: "Sardi ho ya garmi, plaster aur concrete ko kam az kam ek hafta paani dena zaroori hai. Isay curing kehte hain." },
  ks5: { ur: "پانی نہ ملے، تو پلستر کمزور، اور بعد میں کریک۔", ro: "Paani na mile, to plaster kamzor, aur baad mein crack." },
  ks6: { ur: "اور چُنائی سے پہلے اینٹیں گیلی کریں، ورنہ وہ مسالے کا پانی چوس لیتی ہیں۔", ro: "Aur chonai se pehle eentein geeli karein, warna woh masale ka paani choos leti hain." },
  ks7: { ur: "پھر آتا ہے، ٹائلز اور ماربل کا وقت۔", ro: "Phir aata hai, tiles aur marble ka waqt." },
  ks8: { ur: "ندیم ماربلز۔ چُنائی سے ماربل تک، پورے کراچی میں۔", ro: "Nadeem Marbles. Chonai se marble tak, poore Karachi mein." },
  ks9: { ur: "اپنے گھر کا پلان، آج ہی واٹس ایپ کریں۔", ro: "Apne ghar ka plan, aaj hi WhatsApp karein." },
});
const kc = (vo, clip, kicker, title, extra = {}) => ({ type: "clip", vo, clip: `assets/clips/${clip}.mp4`, min: 3, tail: 0.15, in: "whip", bug: false, text: { kicker, title: [title], y: 250, size: 112 }, ...extra });
const reelSeason = {
  id: "R11-ConstructionSeason", total: 45, voice: "ur-IN-SalmanNeural", rate: "+8%", bpm: 96, key: "major", seed: 77, cinematic: true, letterbox: true, demoTag: "STOCK FOOTAGE · AI VOICE",
  scenes: [
    { type: "photo", vo: "ks1", min: 4, lead: 0.5, tail: 0.15, photo: NP(34096455), zoom: [1.3, 1.05], focus: [0.5, 0.5], grade: "contrast(1.1) saturate(1.1)", bug: false, mus: 0, text: { kicker: "KARACHI  ·  NOVEMBER 2026", title: ["MAUSAM KHUSHK"], y: 250, size: 108 } },
    kc("ks2", "cement-5019548", "CONSTRUCTION SEASON", "KAAM SHURU", { in: "deco", mus: 1, speed: 0.7, sfx: [{ type: "tak", at: 0.8, amp: 0.5 }, { type: "tak", at: 1.6, amp: 0.5 }] }),
    kc("ks3", "concrete-10210999", "EK AAM GHALTI", "DHYAN DEIN!", { clipStart: 3, size: 120 }),
    kc("ks4", "hose-853784", "CURING", "EK HAFTA PAANI", { in: "fade", shadeTop: 0.95, grade: "eq=brightness=-0.18:contrast=1.15:saturation=1.1", speed: 0.8, sfx: [{ type: "whoosh", at: 0.4, dur: 1.4, amp: 0.3 }] }),
    kc("ks5", "plaster-6474181", "PAANI NAHI?", "CRACK!", { clipStart: 3, shadeTop: 0.95, sfx: [{ type: "crack", at: 1.2, amp: 0.8 }] }),
    kc("ks6", "bricks-37500519", "CHONAI SE PEHLE", "EENTEIN GEELI", { clipStart: 3, speed: 0.8 }),
    kc("ks7", "showcase-11630727", "PHIR FINISHING", "TILES + MARBLE", { in: "deco", mus: 2, clipStart: 1, speed: 0.7, sfx: [{ type: "shimmer", at: 0.6, amp: 0.7 }] }),
    { type: "founder", vo: "ks8", min: 4.4, tail: 0.15, in: "zoom", photo: "assets/story/imagine/kf-founder-studio.jpg", extended: true },
    { type: "whatsapp", vo: "ks9", min: 3.4, tail: 0.15, in: "zoom", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "deco", lead: 0.4, bug: false, captions: false, endTag: "CONSTRUCTION SEASON  ·  KARACHI" },
  ],
};

Object.assign(lines, {
  pk1: { ur: "کراچی میں پھر پانی کی کمی۔ گھر گھر بالٹیاں بھری جا رہی ہیں۔", ro: "Karachi mein phir paani ki kami. Ghar ghar baltiyan bhari ja rahi hain." },
  pk2: { ur: "لیکن کیا آپ کے گھر کا پانی، چپکے سے ضائع تو نہیں ہو رہا؟", ro: "Lekin kya aap ke ghar ka paani, chupke se zaya to nahi ho raha?" },
  pk3: { ur: "تین نشانیاں، جو چھپی لیکیج بتاتی ہیں۔", ro: "Teen nishaniyan, jo chupi leakage batati hain." },
  pk4: { ur: "پہلی: نہانے کے بعد، پانی فرش پر رکا رہتا ہے۔", ro: "Pehli: nahane ke baad, paani farsh par ruka rehta hai." },
  pk5: { ur: "فرش کا ہلکا ڈھلان، نالی کی طرف ہونا چاہیے۔", ro: "Farsh ka halka dhalan, naali ki taraf hona chahiye." },
  pk6: { ur: "دوسری: ٹائلز کے جوڑ کالے یا ٹوٹے ہوں۔ وہاں سے پانی نیچے جاتا ہے۔", ro: "Doosri: tiles ke jor kaale ya toote hon. Wahan se paani neeche jata hai." },
  pk7: { ur: "تیسری: ساتھ والی دیوار پر سیلن کے دھبے۔ پہلے پلمبر سے پائپ چیک کروائیں، پھر ٹائلز۔", ro: "Teesri: saath wali deewar par seelan ke dhabbe. Pehle plumber se pipe check karwayein, phir tiles." },
  pk8: { ur: "آسان ٹیسٹ: رات کو سب نل بند کریں، ٹنکی پر نشان لگائیں، اور صبح دیکھیں۔", ro: "Aasaan test: raat ko sab nal band karein, tanki par nishan lagayein, aur subah dekhein." },
  pk9: { ur: "ندیم ماربلز۔ باتھ روم کی ٹائلز، جوڑ اور ڈھلان، صحیح ناپ کے ساتھ۔", ro: "Nadeem Marbles. Bathroom ki tiles, jor aur dhalan, sahi naap ke saath." },
  pk10: { ur: "باتھ روم کی تصویر، واٹس ایپ کریں۔", ro: "Bathroom ki tasveer, WhatsApp karein." },
});
const reelPaani = {
  id: "R12-PaaniKiKami", total: 46, voice: "ur-PK-UzmaNeural", rate: "+6%", bpm: 88, seed: 91, cinematic: true, progressBar: true, demoTag: "STOCK FOOTAGE · AI VOICE",
  scenes: [
    { type: "clip", vo: "pk1", clip: "assets/clips/bucket-4159572.mp4", clipStart: 1, speed: 0.6, min: 4, lead: 0.4, tail: 0.15, bug: false, mus: 0, text: { kicker: "KARACHI  ·  NOVEMBER 2026", title: ["PAANI KI KAMI"], y: 250, size: 116 }, sfx: [{ type: "drip", at: 0.6, amp: 1 }] },
    { type: "clip", vo: "pk2", clip: "assets/clips/drip-10811027.mp4", speed: 0.5, min: 3.6, tail: 0.15, in: "slide", bug: false, text: { kicker: "AAP KE GHAR MEIN", title: ["CHUPI LEAKAGE?"], y: 250, size: 112 }, sfx: [{ type: "drip", at: 0.8, amp: 1.2 }, { type: "drip", at: 2.0, amp: 1.2 }] },
    { type: "listTitle", vo: "pk3", min: 2.8, tail: 0.15, in: "zoom", mus: 1, bug: false, big: "3", kicker: "BATHROOM CHECK", line1: "3 NISHANIYAN", line2: "Jo chupi leakage batati hain" },
    { type: "clip", vo: "pk4", clip: "assets/clips/shower-15887131.mp4", min: 3.4, tail: 0.15, in: "whip", bug: false, problem: { n: 1, title: "PAANI RUKTA HAI", kicker: "NISHANI", total: 3, stamp: "CHECK" } },
    { type: "xsection", vo: "pk5", min: 4.2, tail: 0.15, in: "slide", variant: "slope", fixLabel: "PAANI NAALI KI TARAF", title: "DHALAN NAALI KI TARAF", headKicker: "NISHANI 1  ·  FIX", bug: false },
    { type: "crack", vo: "pk6", min: 4.2, tail: 0.15, in: "whip", photo: P("white-tiles-grout-lines"), focus: [0.45, 0.5], seed: 13, bug: false, problem: { n: 2, title: "KAALE YA TOOTE JOR", kicker: "NISHANI", total: 3, stamp: "CHECK" } },
    { type: "photo", vo: "pk7", min: 5, tail: 0.15, in: "whip", photo: NP(16113325), grade: "dull", zoom: [1.15, 1.0], focus: [0.5, 0.5], bug: false, problem: { n: 3, title: "DEEWAR PAR SEELAN", kicker: "NISHANI", total: 3, stamp: "CHECK" }, checks: ["PEHLE PLUMBER", "PHIR TILES"], checksAt: 2.6 },
    { type: "checklist", vo: "pk8", min: 4.8, tail: 0.15, in: "slide", mus: 2, bug: false, kicker: "ASAAN TEST", pill: "RAAT KO", cardTitle: "LEAKAGE TEST", cardSub: "BINA KHARCHA", items: ["Sab nal band karein", "Tanki par nishan lagayein", "Subah level dekhein", "Kam hua? Leakage hai"] },
    { type: "founder", vo: "pk9", min: 4.6, tail: 0.15, in: "zoom", photo: "assets/story/imagine/kf-founder-studio.jpg", extended: true },
    { type: "whatsapp", vo: "pk10", min: 3, tail: 0.15, in: "zoom", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "fade", lead: 0.4, bug: false, captions: false, endTag: "HAR BOOND QEEMTI  ·  KARACHI" },
  ],
};

Object.assign(lines, {
  mh1: { ur: "کراچی میں سیمنٹ کا ایک بیگ، تقریباً پندرہ سو روپے کا ہے۔", ro: "Karachi mein cement ka ek bag, taqreeban pandrah sau rupay ka hai." },
  mh2: { ur: "ایسے میں گھر بناتے وقت، سب سے بڑا نقصان، ضائع ہونے والا مال ہے۔", ro: "Aise mein ghar banate waqt, sab se bara nuqsaan, zaya hone wala maal hai." },
  mh3: { ur: "غلط ناپ، زیادہ کٹی ٹائلز، اور سوکھا ہوا مسالا۔ یہ سب بل میں جڑ جاتا ہے۔", ro: "Ghalat naap, zyada kati tiles, aur sookha hua masala. Yeh sab bill mein jud jata hai." },
  mh4: { ur: "حل؟ کام سے پہلے، ناپ اور حساب۔", ro: "Hal? Kaam se pehle, naap aur hisaab." },
  mh5: { ur: "ٹائلز اور ماربل کا لے آؤٹ پہلے بنائیں، تو کٹائی کم، اور ضیاع کم۔", ro: "Tiles aur marble ka layout pehle banayein, to katai kam, aur zaya kam." },
  mh6: { ur: "مسالا تھوڑا تھوڑا بنائیں۔ سوکھے مسالے میں دوبارہ پانی ڈال کر استعمال نہ کریں۔", ro: "Masala thora thora banayein. Sookhe masale mein dobara paani daal kar istemal na karein." },
  mh7: { ur: "پھر فنشنگ بھی صاف، اور بجٹ بھی قابو میں۔", ro: "Phir finishing bhi saaf, aur budget bhi qaabu mein." },
  mh8: { ur: "ندیم ماربلز۔ پہلے ناپ، ٹو ڈی اور تھری ڈی لے آؤٹ، پھر کام۔", ro: "Nadeem Marbles. Pehle naap, 2D aur 3D layout, phir kaam." },
  mh9: { ur: "اپنے گھر کا ناپ اور لے آؤٹ، واٹس ایپ پر ڈسکس کریں۔", ro: "Apne ghar ka naap aur layout, WhatsApp par discuss karein." },
});
const reelMehngai = {
  id: "R13-MehngaiMeinGhar", total: 46, voice: "ur-IN-GulNeural", rate: "+6%", bpm: 100, key: "major", seed: 123, cinematic: true, demoTag: "STOCK FOOTAGE · AI VOICE",
  scenes: [
    { type: "clip", vo: "mh1", clip: "assets/clips/cementload-2073130.mp4", clipStart: 4, speed: 0.6, min: 4, lead: 0.4, tail: 0.15, bug: false, mus: 0, text: { kicker: "CEMENT  ·  TAQREEBAN RS 1,500 / BAG", title: ["MEHNGAI"], y: 250, size: 130 } },
    { type: "clip", vo: "mh2", clip: "assets/clips/cementtruck-3365496.mp4", clipStart: 2, speed: 0.8, min: 4, tail: 0.15, in: "iris", bug: false, text: { kicker: "SAB SE BARA NUQSAAN", title: ["ZAYA MAAL"], y: 250, size: 120 } },
    { type: "receipt", vo: "mh3", min: 5.6, tail: 0.2, in: "iris", mus: 1, bug: false, kicker: "AAP KE GHAR KA BILL", receipt: { title: "ZAYA HONE WALA KHARCHA", lines: [["Ghalat naap", "DOBARA KAAM", "waste"], ["Zyada kati tiles", "ZAYA", "waste"], ["Sookha masala", "PHENK DIYA", "waste"]], total: "NUQSAAN AAP KA" } },
    { type: "clip", vo: "mh4", clip: "assets/clips/calc-6266262.mp4", clipStart: 5, speed: 0.8, min: 3, tail: 0.15, in: "iris", bug: false, text: { kicker: "HAL", title: ["PEHLE HISAAB"], y: 250, size: 120 } },
    { type: "photo", vo: "mh5", min: 4.8, tail: 0.15, in: "slide", photo: NP(34964854), zoom: [1.18, 1.02], focus: [0.4, 0.5], bug: false, text: { kicker: "TILES + MARBLE", title: ["LAYOUT PEHLE"], y: 250, size: 116 }, checks: ["KATAI KAM", "ZAYA KAM"], checksAt: 1.8 },
    { type: "photo", vo: "mh6", min: 5.2, tail: 0.15, in: "slide", photo: NP(10945186), zoom: [1.0, 1.14], focus: [0.5, 0.6], bug: false, text: { kicker: "CONSTRUCTION TIP", title: ["MASALA THORA THORA"], y: 250, size: 104 }, checks: ["SOOKHA MASALA? NAHI"], checksAt: 2.4 },
    { type: "clip", vo: "mh7", clip: "assets/clips/living2-29681897.mp4", speed: 0.6, min: 3.4, tail: 0.15, in: "iris", mus: 2, bug: false, text: { kicker: "NATEEJA", title: ["BUDGET QAABU MEIN"], y: 250, size: 108 }, sfx: [{ type: "shimmer", at: 0.4, amp: 0.6 }] },
    { type: "founder", vo: "mh8", min: 4.6, tail: 0.15, in: "zoom", photo: "assets/story/imagine/kf-founder-office.jpg", extended: true },
    { type: "whatsapp", vo: "mh9", min: 3.4, tail: 0.15, in: "iris", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "iris", lead: 0.4, bug: false, captions: false, endTag: "PEHLE NAAP  ·  PHIR KAAM" },
  ],
};

const UNCLE = { voice: SALMAN, rate: "-4%", pitch: "-8%", who: "UNCLE" };
const EXPERT = { who: "EXPERT" };
Object.assign(lines, {
  mv1: { ur: "کراچی میں دن ابھی بھی گرم، لیکن راتیں ٹھنڈی ہو رہی ہیں۔", ro: "Karachi mein din abhi bhi garam, lekin raatein thandi ho rahi hain." },
  mv2: { ur: "اس گرمی اور ٹھنڈ میں، فرش بھی ہلکا سا پھیلتا اور سکڑتا ہے۔", ro: "Is garmi aur thand mein, farsh bhi halka sa phailta aur sikurta hai." },
  mv3: { ur: "اس لیے آج، ٹائلز اور ماربل کی تین غلط فہمیاں۔", ro: "Is liye aaj, tiles aur marble ki teen ghalat fehmiyan." },
  mv4: { ...UNCLE, ur: "ٹائلز دیوار سے بالکل چپکا دو، گیپ کی کیا ضرورت!", ro: "Tiles deewar se bilkul chipka do, gap ki kya zaroorat!" },
  mv5: { ...EXPERT, ur: "نہیں! کناروں پر چھوٹا سا گیپ چاہیے۔ ورنہ گرمی میں ٹائلز اٹھ سکتی ہیں۔", ro: "Nahi! Kinaron par chhota sa gap chahiye. Warna garmi mein tiles uth sakti hain." },
  mv6: { ...UNCLE, ur: "مسالا صرف چاروں کونوں پر لگا دو، کافی ہے۔", ro: "Masala sirf chaaron konon par laga do, kaafi hai." },
  mv7: { ...EXPERT, ur: "بالکل نہیں! ٹائل کے نیچے پورا مسالا ہو، ورنہ وہ کھوکھلی ہو کر ٹوٹ جاتی ہے۔", ro: "Bilkul nahi! Tile ke neeche poora masala ho, warna woh khokhli ho kar toot jati hai." },
  mv8: { ...UNCLE, ur: "ماربل میں بس چمک دیکھو، باقی سب ٹھیک۔", ro: "Marble mein bas chamak dekho, baqi sab theek." },
  mv9: { ...EXPERT, ur: "چمک تو پالش سے آ جاتی ہے۔ پہلے فرش کا لیول اور جوڑ دیکھیں۔", ro: "Chamak to polish se aa jati hai. Pehle farsh ka level aur jor dekhein." },
  mv10: { ur: "ندیم ماربلز۔ ٹائلز، ماربل اور کنسٹرکشن، صحیح طریقے سے۔", ro: "Nadeem Marbles. Tiles, marble aur construction, sahi tareeqe se." },
  mv11: { ur: "کوئی اور سوال؟ واٹس ایپ کریں۔", ro: "Koi aur sawal? WhatsApp karein." },
});
const mvf = (vo, photo, n, myth, fact, extra = {}) => ({ type: "mythFact", vo, splitAt: 1, photo, n, total: 3, myth, fact, min: 6, tail: 0.25, in: "blinds", bug: false, ...extra });
const reelMyth = {
  id: "R14-MythVsFact", total: 50, voice: "ur-PK-AsadNeural", rate: "+4%", bpm: 108, seed: 140, cinematic: true, progressBar: true, demoTag: "STOCK FOOTAGE · AI VOICES",
  scenes: [
    { type: "clip", vo: "mv1", clip: "assets/clips/sunset-1096620.mp4", speed: 0.8, min: 4, lead: 0.4, tail: 0.15, bug: false, mus: 0, text: { kicker: "KARACHI  ·  33°C DIN  ·  16°C RAAT", title: ["DIN GARAM"], y: 250, size: 124 } },
    { type: "clip", vo: "mv2", clip: "assets/clips/night-5510395.mp4", speed: 0.8, min: 4, tail: 0.15, in: "blinds", bug: false, text: { kicker: "FARSH BHI", title: ["PHAILTA, SIKURTA"], y: 250, size: 110 } },
    { type: "photo", vo: "mv3", min: 3.2, tail: 0.15, in: "blinds", mus: 1, photo: NP(18861859), zoom: [1.2, 1.04], focus: [0.5, 0.5], bug: false, text: { kicker: "TILES  ·  MARBLE  ·  CONSTRUCTION", title: ["MYTH vs FACT"], y: 250, size: 124 } },
    mvf(["mv4", "mv5"], NP(29181494), 1, "Tiles deewar se bilkul chipka do!", "Kinaron par chhota sa gap rakhein. Warna garmi mein tiles uth sakti hain.", { focus: [0.5, 0.6] }),
    mvf(["mv6", "mv7"], NP(11806477), 2, "Masala sirf chaaron konon par kaafi hai.", "Tile ke neeche poora masala. Warna tile khokhli ho kar toot jati hai."),
    mvf(["mv8", "mv9"], NP(13821521), 3, "Marble mein bas chamak dekho!", "Chamak polish se aati hai. Pehle level aur jor dekhein.", { mus: 2 }),
    { type: "founder", vo: "mv10", min: 4.6, tail: 0.15, in: "blinds", photo: "assets/story/imagine/kf-founder-lobby.jpg", extended: true },
    { type: "whatsapp", vo: "mv11", min: 3, tail: 0.15, in: "blinds", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "blinds", lead: 0.4, bug: false, captions: false, endTag: "MYTH vs FACT  ·  NADEEM MARBLES" },
  ],
};

const HOST = { voice: SALMAN, rate: "+12%", pitch: "+6%" };
const AMMI2 = { voice: UZMA, rate: "-4%", pitch: "-10%", who: "AMMI" };
const SANA = { voice: GUL, rate: "+6%", pitch: "+4%", who: "SANA" };
Object.assign(lines, {
  st1: { ...HOST, ur: "آج چھٹی ہے، اور موسم خشک۔ صرف ساٹھ سیکنڈ میں، گھر کا چیک اپ!", ro: "Aaj chutti hai, aur mausam khushk. Sirf saath second mein, ghar ka check up!" },
  st2: { ...HOST, ur: "چیک ایک: سکہ مار کر سنیں۔ کھوکھلی آواز، مطلب ٹائل کے نیچے مسالا نہیں۔", ro: "Check ek: sikka maar kar sunein. Khokhli awaaz, matlab tile ke neeche masala nahi." },
  st3: { ...HOST, ur: "چیک دو: ٹائلز کے جوڑ۔ کالے یا ٹوٹے ہوں، تو پانی اندر جاتا ہے۔", ro: "Check do: tiles ke jor. Kaale ya toote hon, to paani andar jata hai." },
  st4: { ...HOST, ur: "چیک تین: دیوار پر بال جیسی باریک دراڑ عام ہے۔ لیکن چوڑی یا بڑھتی دراڑ ہو، تو انجینئر کو دکھائیں۔", ro: "Check teen: deewar par baal jaisi bareek daraar aam hai. Lekin chauri ya barhti daraar ho, to engineer ko dikhayein." },
  st5: { ...HOST, ur: "چیک چار: باتھ روم میں ایک بالٹی پانی ڈالیں۔ پانی نالی تک نہ جائے، تو ڈھلان غلط۔", ro: "Check chaar: bathroom mein ek balti paani daalein. Paani naali tak na jaye, to dhalan ghalat." },
  st6: { ...HOST, ur: "چیک پانچ: ماربل پر روشنی کا عکس دیکھیں۔ دھندلا ہو، تو پالش کا وقت۔", ro: "Check paanch: marble par roshni ka aks dekhein. Dhundla ho, to polish ka waqt." },
  st7: { ...HOST, ur: "ندیم ماربلز۔ ٹائلز، ماربل، چُنائی اور پلستر، پورے کراچی میں۔", ro: "Nadeem Marbles. Tiles, marble, chonai aur plaster, poore Karachi mein." },
  st8: { ...HOST, ur: "کوئی چیک فیل ہوا؟ تصویر واٹس ایپ کریں۔", ro: "Koi check fail hua? Tasveer WhatsApp karein." },
  sn1: { ...SANA, ur: "امی، آج اتوار ہے، صفائی کا دن! ماربل پر وہ تیز والا کلینر لگا دوں؟", ro: "Ammi, aaj Itwaar hai, safai ka din! Marble par woh tez wala cleaner laga doon?" },
  sn2: { ...AMMI2, ur: "نہیں بیٹا! تیزابی کلینر اور سرکہ، ماربل کی چمک کھا جاتے ہیں۔", ro: "Nahi beta! Tezaabi cleaner aur sirka, marble ki chamak kha jate hain." },
  sn3: { ...AMMI2, ur: "ماربل کے لیے ہلکا، نیوٹرل کلینر، اور نرم کپڑا۔", ro: "Marble ke liye halka, neutral cleaner, aur naram kapra." },
  sn4: { ...SANA, ur: "اور نئے گھر کی ٹائلز پر سیمنٹ کے سفید دھبے؟", ro: "Aur naye ghar ki tiles par cement ke safed dhabbe?" },
  sn5: { ...AMMI2, ur: "وہ ٹائلز کے لیے الگ کلینر آتا ہے۔ لیکن ماربل پر تیزاب بالکل نہیں۔", ro: "Woh tiles ke liye alag cleaner aata hai. Lekin marble par tezaab bilkul nahi." },
  sn6: { ...AMMI2, ur: "پوچا نچوڑ کر لگاؤ۔ زیادہ پانی جوڑوں میں جاتا ہے۔", ro: "Pocha nichod kar lagao. Zyada paani joron mein jata hai." },
  sn7: { ...SANA, ur: "اور ہفتے میں ایک دفعہ؟", ro: "Aur hafte mein ek dafa?" },
  sn8: { ...AMMI2, ur: "جوڑ چیک کرو۔ کالے ہوں تو صاف کرو، ٹوٹے ہوں تو بھرواؤ۔", ro: "Jor check karo. Kaale hon to saaf karo, toote hon to bharwao." },
  sn9: { voice: UZMA, rate: "-4%", pitch: "-10%", ur: "ندیم ماربلز۔ ماربل کی پالش، اور ٹائلز کے جوڑ، دوبارہ نئے جیسے۔", ro: "Nadeem Marbles. Marble ki polish, aur tiles ke jor, dobara naye jaise." },
  sn10: { ...SANA, ur: "اپنے فرش کی تصویر، واٹس ایپ کریں!", ro: "Apne farsh ki tasveer, WhatsApp karein!" },
});
const reelSaturday2 = {
  id: "R15-SaturdayGharCheck", total: 51, voice: SALMAN, rate: "+12%", bpm: 118, seed: 151, cinematic: true, progressBar: false, demoTag: "STOCK FOOTAGE · AI VOICE",
  scenes: [
    { type: "clip", vo: "st1", clip: "assets/clips/inspect-8293314.mp4", speed: 0.9, min: 3.6, lead: 0.3, tail: 0.15, bug: false, mus: 0, text: { kicker: "SATURDAY  ·  SIRF 60 SECOND", title: ["GHAR CHECK"], y: 250, size: 130 } },
    { type: "coinTap", vo: "st2", min: 4.6, tail: 0.15, in: "spin", variant: "tap", mus: 1, bug: false, stopwatch: { n: 1, total: 5, from: 0, to: 12 } },
    { type: "photo", vo: "st3", min: 4, tail: 0.15, in: "spin", photo: P("white-tiles-grout-lines"), zoom: [1.25, 1.05], focus: [0.5, 0.5], bug: false, stopwatch: { n: 2, total: 5, from: 12, to: 24 }, checks: ["KAALE JOR", "TOOTE JOR"], checksAt: 1.2, text: { kicker: "TILES", title: ["JOR"], y: 360, size: 130 } },
    { type: "clip", vo: "st4", clip: "assets/clips/touchwall-7592534.mp4", speed: 0.8, min: 5, tail: 0.15, in: "spin", bug: false, stopwatch: { n: 3, total: 5, from: 24, to: 36 }, checks: ["BAREEK: AAM", "CHAURI: ENGINEER"], checksAt: 2.4, text: { kicker: "PLASTER", title: ["DARAAR"], y: 360, size: 130 } },
    { type: "photo", vo: "st5", min: 4.4, tail: 0.15, in: "spin", photo: P("bathroom-marble-shower"), zoom: [1.15, 1.0], focus: [0.5, 0.6], bug: false, stopwatch: { n: 4, total: 5, from: 36, to: 48 }, checks: ["EK BALTI PAANI", "NAALI TAK?"], checksAt: 1.6, text: { kicker: "BATHROOM", title: ["DHALAN"], y: 360, size: 130 } },
    { type: "clip", vo: "st6", clip: "assets/clips/mop2-6195524.mp4", speed: 0.7, min: 4.4, tail: 0.15, in: "spin", mus: 2, bug: false, stopwatch: { n: 5, total: 5, from: 48, to: 60 }, checks: ["AKS SAAF?", "DHUNDLA = POLISH"], checksAt: 1.8, text: { kicker: "FARSH", title: ["MARBLE"], y: 360, size: 130 } },
    { type: "founder", vo: "st7", min: 4.4, tail: 0.15, in: "zoom", photo: FOUNDER, extended: true },
    { type: "whatsapp", vo: "st8", min: 3, tail: 0.15, in: "spin", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "spin", lead: 0.4, bug: false, captions: false, endTag: "SATURDAY  ·  GHAR CHECK" },
  ],
};
const reelSunday2 = {
  id: "R16-SundayKiSafai", total: 47, voice: UZMA, rate: "+0%", bpm: 84, key: "major", seed: 166, cinematic: true, letterbox: true, demoTag: "STOCK FOOTAGE · AI VOICES",
  scenes: [
    { type: "chat", vo: ["sn1", "sn2"], min: 6, lead: 0.5, tail: 0.3, bug: false, mus: 0, chatTitle: "Ghar Wale", msgs: [{ from: "beti", text: "Ammi, aaj Itwaar hai! Marble par woh tez wala cleaner laga doon?" }, { from: "ammi", text: "Nahi beta! Tezaabi cleaner aur sirka marble ki chamak kha jate hain." }] },
    { type: "clip", vo: "sn3", clip: "assets/clips/wipe-4473820.mp4", speed: 0.8, min: 4, tail: 0.15, in: "burn", mus: 1, bug: false, text: { kicker: "MARBLE KI SAFAI", title: ["NEUTRAL CLEANER"], y: 250, size: 108 }, checks: ["HALKA CLEANER", "NARAM KAPRA"], checksAt: 1.4 },
    { type: "chat", vo: ["sn4", "sn5"], min: 6, tail: 0.3, in: "burn", bug: false, msgs: [{ from: "beti", text: "Aur naye ghar ki tiles par cement ke safed dhabbe?" }, { from: "ammi", text: "Tiles ke liye alag cleaner aata hai. Lekin marble par tezaab bilkul nahi." }] },
    { type: "clip", vo: "sn6", clip: "assets/clips/mop-9462889.mp4", speed: 0.8, min: 3.6, tail: 0.15, in: "burn", bug: false, text: { kicker: "POCHA", title: ["NICHOD KAR"], y: 250, size: 120 }, checks: ["ZYADA PAANI = JOR KHARAB"], checksAt: 1.2 },
    { type: "chat", vo: ["sn7", "sn8"], min: 5.4, tail: 0.3, in: "burn", mus: 2, bug: false, msgs: [{ from: "beti", text: "Aur hafte mein ek dafa?" }, { from: "ammi", text: "Jor check karo. Kaale hon to saaf karo, toote hon to bharwao." }] },
    { type: "album", vo: "sn9", min: 5, tail: 0.15, in: "burn", photo: "assets/story/imagine/kf-founder-office.jpg", from: "bottom", tilt: -2, focus: [0.3, 0.25], zoom: [1.05, 1.12], bug: false, name: "NADEEM MARBLES", role: "POLISH  ·  TILES  ·  JOR", text: { kicker: "SUNDAY KI SAFAI KE BAAD", title: ["NAYE JAISA"], y: 200, size: 104 } },
    { type: "whatsapp", vo: "sn10", min: 3, tail: 0.15, in: "burn", photo: P("phone-mockup") },
    { type: "logo", vo: "tu15", fill: true, min: 2.4, in: "burn", lead: 0.4, bug: false, captions: false, endTag: "SUNDAY KI SAFAI  ·  NADEEM MARBLES" },
  ],
};

export const reels = { "30s": reel30, "60s": reel60, "60s-Friday": reelFriday, "60s-Saturday": reelSaturday, "60s-Sunday": reelSunday, "60s-Tuesday": reelTuesday, "W1-R1-SikkaTest": reelW1R1, "W1-R2-AadhaPurana-DEMO": reelW1R2, "W1-R3-3Dushman": reelW1R3, "W1-R4-3Sawal": reelW1R4, "W1-R5-GharKaTour": reelTour, "R6-KitchenKaDaagh": reelKitchen, "R7-EentSeMarbleTak": reelJourney, "YounusSons-60s": reelYounus, "R8-ShaadiSeasonFarsh": reelShaadi, "R9-ModernFinishing2026": reelModern, "R10-ChaiPeCharcha": reelStory, "R11-ConstructionSeason": reelSeason, "R12-PaaniKiKami": reelPaani, "R13-MehngaiMeinGhar": reelMehngai, "R14-MythVsFact": reelMyth, "R15-SaturdayGharCheck": reelSaturday2, "R16-SundayKiSafai": reelSunday2 };
export const voLines = lines;
