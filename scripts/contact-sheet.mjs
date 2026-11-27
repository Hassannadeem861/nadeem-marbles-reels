import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { readdirSync, writeFileSync } from "node:fs";
const dir = "assets/photos";
const files = readdirSync(dir).filter(f => f.endsWith(".webp"));
const cols = 6, cw = 300, ch = 260, rows = Math.ceil(files.length / cols);
const c = createCanvas(cols * cw, rows * ch), g = c.getContext("2d");
g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height);
for (const [i, f] of files.entries()) {
  const img = await loadImage(`${dir}/${f}`);
  const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
  const s = Math.min((cw - 8) / img.width, (ch - 34) / img.height);
  g.drawImage(img, x + 4, y + 4, img.width * s, img.height * s);
  g.fillStyle = "#fff"; g.font = "15px sans-serif";
  g.fillText(`${f.replace(".webp", "")} ${img.width}x${img.height}`, x + 4, y + ch - 10);
}
writeFileSync(process.argv[2], c.toBuffer("image/jpeg", 80));
