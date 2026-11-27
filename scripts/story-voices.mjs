// Dialogue audio for the "Chai Pe Charcha" story reel: one WAV per line, for lip-sync tools.
// Bilal and Faraz = dramatised characters (TTS). NADEEM = TEMP guide track only; replace with the founder's own recording.
import { mkdirSync, writeFileSync } from "node:fs";
import { synthLines, SR } from "./lib/voice.mjs";

const BILAL = { voice: "ur-PK-AsadNeural", rate: "+6%", pitch: "+4%" };
const FARAZ = { voice: "ur-IN-SalmanNeural", rate: "-2%", pitch: "-4%" };
const NADEEM = { voice: "ur-PK-AsadNeural", rate: "-8%", pitch: "-12%" };

const lines = {
  S01_A_BILAL: { ...BILAL, ur: "یار، گھر بنوایا تھا بڑی امیدوں سے۔ اب کبھی پلستر میں کریک، کبھی ٹائلز کا مسئلہ… اور ایک دیوار سے سیلن بھی شروع ہو گئی ہے۔", ro: "Yaar, ghar banwaya tha bari umeedon se. Ab kabhi plaster mein crack, kabhi tiles ka masla… aur ek deewar se seelan bhi shuru ho gayi hai." },
  S01_B_FARAZ: { ...FARAZ, ur: "سیم یار۔ ہمارے ہاں فرش ایک جگہ سے بیٹھ گیا، اور باتھ روم کی فنشنگ… بس، دل نہیں کرتا دیکھنے کو۔", ro: "Same yaar. Hamare haan farsh ek jagah se baith gaya, aur bathroom ki finishing… bas, dil nahi karta dekhne ko." },
  S02_A_BILAL: { ...BILAL, ur: "وہ سامنے… کہیں دیکھا ہوا لگ رہا ہے۔", ro: "Woh saamne… kahin dekha hua lag raha hai." },
  S02_B_FARAZ: { ...FARAZ, ur: "رکو… میپس پہ دیکھا تھا شاید۔ ندیم ماربلز۔", ro: "Ruko… Maps pe dekha tha shayad. Nadeem Marbles." },
  S02_C_FARAZ: { ...FARAZ, ur: "میژرڈ اینڈ پلینڈ، بیفور ورک سٹارٹس… اچھا۔", ro: "Measured and planned before work starts… acha." },
  S03_A_NADEEM: { ...NADEEM, ur: "السلام علیکم۔ میں محمد ندیم، ندیم ماربلز سے۔ ہماری کوشش ہوتی ہے کہ چُنائی سے لے کر فنشنگ تک، ہر کام ذمہ داری سے ہو۔", ro: "Assalam-o-Alaikum. Main Muhammad Nadeem, Nadeem Marbles se. Hamari koshish hoti hai ke chonai se le kar finishing tak, har kaam zimmedari se ho." },
  S03_B_NADEEM: { ...NADEEM, ur: "پہلے سائٹ ناپتے ہیں، لے آؤٹ بناتے ہیں، پھر کام شروع۔ کلائنٹ کو پہلے سے پتہ ہو، گھر کیسا لگے گا۔", ro: "Pehle site naapte hain, layout banate hain, phir kaam shuru. Client ko pehle se pata ho, ghar kaisa lagega." },
  S04_A_BILAL: { ...BILAL, ur: "یار، کام کا طریقہ سمجھ آ رہا ہے۔ پہلے ناپ، پھر کام۔", ro: "Yaar, kaam ka tareeqa samajh aa raha hai. Pehle naap, phir kaam." },
  S04_B_FARAZ: { ...FARAZ, ur: "چلو، میسج کرتے ہیں۔ پہلے مل کر بات کر لیتے ہیں۔", ro: "Chalo, message karte hain. Pehle mil kar baat kar lete hain." },
  S05_A_NADEEM: { ...NADEEM, ur: "السلام علیکم، آئیے، تشریف رکھیے۔ بتائیں، کیا کام کروانا ہے؟", ro: "Assalam-o-Alaikum, aaiye, tashreef rakhiye. Batayein, kya kaam karwana hai?" },
  S05_B_BILAL: { ...BILAL, ur: "سر، پلستر، ٹائلز اور ماربل، تینوں میں کچھ مسئلے ہیں۔ اس دفعہ کام پلان ہو کے ہو۔", ro: "Sir, plaster, tiles aur marble, teeno mein kuch masle hain. Is dafa kaam plan ho ke ho." },
  S05_C_FARAZ: { ...FARAZ, ur: "اور سارے کام میں کوآرڈینیشن بھی ہو۔", ro: "Aur saare kaam mein coordination bhi ho." },
  S05_D_NADEEM: { ...NADEEM, ur: "بالکل۔ پہلے سائٹ دیکھتے ہیں، مسئلہ سمجھتے ہیں، پھر ٹیم کے ساتھ پلان بناتے ہیں۔", ro: "Bilkul. Pehle site dekhte hain, masla samajhte hain, phir team ke saath plan banate hain." },
  S07_A_BILAL: { ...BILAL, ur: "اب گھر دیکھ کے واقعی اچھا لگ رہا ہے۔ شکریہ، ندیم صاحب۔", ro: "Ab ghar dekh ke waqai acha lag raha hai. Shukriya, Nadeem Sahib." },
  S07_B_FARAZ: { ...FARAZ, ur: "ٹیم نے بہت محنت کی۔", ro: "Team ne bohat mehnat ki." },
  S07_C_NADEEM: { ...NADEEM, ur: "شکریہ۔ کلائنٹ کا اطمینان، ہمارے لیے سب سے ضروری ہے۔", ro: "Shukriya. Client ka itminan, hamare liye sab se zaroori hai." },
  S08_A_NADEEM: { ...NADEEM, ur: "اپنے گھر کی کنسٹرکشن اور فنشنگ کے لیے، ندیم ماربلز سے رابطہ کریں۔", ro: "Apne ghar ki construction aur finishing ke liye, Nadeem Marbles se raabta karein." },
};

const outDir = "output/story-audio";
mkdirSync(outDir, { recursive: true });
const res = await synthLines({ voice: BILAL.voice, rate: "+0%" }, Object.keys(lines), lines, "work/_voicecache-story");
const wav = (f32) => {
  const n = f32.length, b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(f32[i] * 32767))), 44 + i * 2);
  return b;
};
const rows = ["file,character,seconds,roman_urdu"];
for (const [id, r] of Object.entries(res)) {
  const name = id.endsWith("NADEEM") ? `${id}_TEMP-GUIDE` : id;
  writeFileSync(`${outDir}/${name}.wav`, wav(r.samples));
  rows.push(`${name}.wav,${id.split("_").pop()},${r.dur.toFixed(2)},"${lines[id].ro}"`);
}
writeFileSync(`${outDir}/lines.csv`, rows.join("\n"));
console.log(`ok -> ${outDir}`);
