// Re-downloads the Pexels stock clips used by the reels (they are not stored in git: too large).
// Pexels License: free for commercial use. Each entry: local name -> Pexels video id.
//   node scripts/fetch-clips.mjs
import { mkdirSync, existsSync, createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";

const CLIPS = {
  "tea-29532362": 29532362, "hotel-34867896": 34867896, "handshake-8426338": 8426338,
  "bricks-37500519": 37500519, "plaster-6474181": 6474181, "showcase-11630727": 11630727,
  "living-32477168": 32477168, "living2-29681897": 29681897, "cement-5019548": 5019548,
  "concrete-10210999": 10210999, "hose-853784": 853784, "bucket-4159572": 4159572,
  "drip-10811027": 10811027, "shower-15887131": 15887131, "cementload-2073130": 2073130,
  "cementtruck-3365496": 3365496, "calc-6266262": 6266262, "sunset-1096620": 1096620,
  "night-5510395": 5510395,
};

mkdirSync("assets/clips", { recursive: true });
for (const [name, id] of Object.entries(CLIPS)) {
  const out = `assets/clips/${name}.mp4`;
  if (existsSync(out)) { console.log(`have ${out}`); continue; }
  const r = await fetch(`https://www.pexels.com/download/video/${id}/`, { headers: { "User-Agent": "Mozilla/5.0" }, redirect: "follow" });
  if (!r.ok) { console.error(`failed ${name}: ${r.status} (open https://www.pexels.com/video/${id}/ and download manually)`); continue; }
  await finished(Readable.fromWeb(r.body).pipe(createWriteStream(out)));
  console.log(`saved ${out}`);
}
