// Google Veo (the model behind Google Flow) through the official Gemini API.
// The API key is read from the GEMINI_API_KEY environment variable and is never printed or saved.
//
//   node scripts/veo.mjs --list                                   list Veo models this key can use
//   node scripts/veo.mjs <image.jpg> "<motion prompt>" <out.mp4> [seconds]   image-to-video, 9:16
//
// Optional: VEO_MODEL env var picks the model (default below; check --list).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, extname } from "node:path";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error("GEMINI_API_KEY is not set. Set it in Windows environment variables, then open a new terminal."); process.exit(1); }
const BASE = "https://generativelanguage.googleapis.com/v1beta";
const H = { "x-goog-api-key": KEY, "Content-Type": "application/json" };

async function api(path, opts = {}) {
  const r = await fetch(`${BASE}/${path}`, { headers: H, ...opts });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${r.status}: ${j.error?.message ?? JSON.stringify(j).slice(0, 300)}`);
  return j;
}

const args = process.argv.slice(2);
if (args[0] === "--list") {
  const j = await api("models?pageSize=200");
  const veo = (j.models ?? []).filter((m) => /veo/i.test(m.name));
  console.log(veo.length ? veo.map((m) => `${m.name.replace("models/", "")}  ${m.displayName ?? ""}`).join("\n") : "No Veo models available to this key.");
  process.exit(0);
}

const [img, prompt, out, seconds = "8"] = args;
if (!img || !prompt || !out) { console.error('Usage: node scripts/veo.mjs <image> "<prompt>" <out.mp4> [seconds]'); process.exit(1); }
const model = process.env.VEO_MODEL ?? "veo-3.1-generate-preview";
const mimeType = extname(img).toLowerCase() === ".png" ? "image/png" : "image/jpeg";

const op = await api(`models/${model}:predictLongRunning`, {
  method: "POST",
  body: JSON.stringify({
    instances: [{ prompt, image: { bytesBase64Encoded: readFileSync(img).toString("base64"), mimeType } }],
    parameters: { aspectRatio: "9:16", durationSeconds: Number(seconds), personGeneration: "allow_adult" },
  }),
});
console.log(`started ${op.name}`);
let done = op;
while (!done.done) {
  await new Promise((r) => setTimeout(r, 10000));
  done = await api(op.name);
  process.stdout.write(".");
}
console.log("");
if (done.error) throw new Error(done.error.message);
const uri = done.response?.generateVideoResponse?.generatedSamples?.[0]?.video?.uri;
if (!uri) throw new Error("No video in response: " + JSON.stringify(done.response ?? {}).slice(0, 400));
const vid = await fetch(uri, { headers: { "x-goog-api-key": KEY } });
if (!vid.ok) throw new Error(`download ${vid.status}`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.from(await vid.arrayBuffer()));
console.log(`saved ${out}`);
