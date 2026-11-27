// Downloads a small block of OpenStreetMap tiles around the business pin
// (one-time, light use; attribution "© OpenStreetMap contributors" is shown in the reel).
import { writeFileSync, existsSync } from "node:fs";
const lat = 24.877503, lon = 67.154444, z = 16;
const n = 2 ** z;
const fx = ((lon + 180) / 360) * n;
const fy = ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * n;
const cx = Math.floor(fx), cy = Math.floor(fy);
const meta = { z, fx, fy, x0: cx - 2, y0: cy - 3, cols: 5, rows: 7 };
for (let dy = 0; dy < meta.rows; dy++) for (let dx = 0; dx < meta.cols; dx++) {
  const x = meta.x0 + dx, y = meta.y0 + dy, out = `assets/captures/map/${z}_${x}_${y}.png`;
  if (existsSync(out)) continue;
  const r = await fetch(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`, { headers: { "User-Agent": "NadeemMarblesPromoReel/1.0 (one-off video render)" } });
  if (!r.ok) throw new Error(`${r.status} ${x},${y}`);
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  await new Promise(res => setTimeout(res, 150));
}
writeFileSync("assets/captures/map/meta.json", JSON.stringify(meta, null, 2));
console.log(meta);
