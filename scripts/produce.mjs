// Produces the Nadeem Marbles reels end to end.
//   node scripts/produce.mjs all            -> both reels
//   node scripts/produce.mjs 30s --stills   -> QA stills only (no video encode)
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { reels, voLines } from "./reels.config.mjs";
import { synthLines } from "./lib/voice.mjs";
import { buildTimeline } from "./lib/timeline.mjs";
import { synthMusic, synthSfx, mix, writeWav, loudnorm } from "./lib/audio.mjs";
import { buildCaptions } from "./lib/gfx.mjs";
import { prepScenes, renderVideo, renderStills } from "./lib/render.mjs";
import { sceneSfx } from "./lib/scenes.mjs";
import { ffmpeg, ffprobe, run } from "./lib/ff.mjs";

const arg = process.argv[2] ?? "all";
const stillsOnly = process.argv.includes("--stills");
const ids = arg === "all" ? Object.keys(reels) : [arg];

const srtTime = (t) => {
  const ms = Math.round(t * 1000);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

for (const id of ids) {
  const reel = reels[id];
  const work = `work/${id}`, outDir = "output";
  mkdirSync(work, { recursive: true });
  mkdirSync(outDir, { recursive: true });
  console.log(`\n=== Reel ${id} (${reel.total}s) ===`);

  console.log("1/5 voiceover");
  const lineIds = [...new Set(reel.scenes.flatMap((s) => (Array.isArray(s.vo) ? s.vo : [s.vo])).filter(Boolean))];
  const vo = await synthLines(reel, lineIds, voLines, `work/voice/${id}`);

  console.log("2/5 timeline");
  const tl = buildTimeline(reel, vo);
  tl.progressBar = !!reel.progressBar;
  tl.letterbox = !!reel.letterbox;
  tl.cinematic = !!reel.cinematic;
  tl.demoTag = reel.demoTag === true ? "DEMO · ILLUSTRATIVE VISUALS" : reel.demoTag || false;
  // WRONG -> RIGHT switch in cross-sections lands on the word "Hal?" in the voiceover
  for (const sc of tl.scenes) {
    const own = tl.voice.filter((v) => v.scene === sc.index);
    const at = (k) => (k != null && own[k] ? own[k].start - sc.start : null);
    sc.lineT = own.map((v) => v.start - sc.start);
    if (sc.hitLine != null) sc.hitT = at(sc.hitLine);
    if (sc.bubbleLine != null) sc.bubbleT = at(sc.bubbleLine);
    if (sc.splitAt != null) { sc.split = at(sc.splitAt) - 0.1; continue; }
    if (sc.type !== "xsection") continue;
    const v = tl.voice.find((x) => x.id === sc.vo), ro = voLines[sc.vo].ro;
    sc.split = v.start - sc.start + (v.dur * Math.max(0, ro.indexOf("Hal?"))) / ro.length - 0.1;
  }
  for (const s of tl.scenes) console.log(`   ${s.start.toFixed(2).padStart(6)}s  ${s.dur.toFixed(2)}s  ${s.type.padEnd(9)} ${s.text?.title?.join(" ") ?? ""}`);
  const captions = buildCaptions(tl.voice, voLines);
  writeFileSync(`${work}/timeline.json`, JSON.stringify({ ...tl, scenes: tl.scenes.map(({ P, Pd, Pb, bg, cr, slabs, logo, sweep, shot, ...rest }) => rest) }, null, 2));
  writeFileSync(
    `${outDir}/${reel.prefix ?? "Nadeem-Marbles"}-${id}-captions-roman-urdu.srt`,
    tl.voice.map((v, i) => `${i + 1}\n${srtTime(v.start)} --> ${srtTime(v.start + v.dur)}\n${voLines[v.id].ro}\n`).join("\n"),
  );

  console.log("3/5 scenes");
  await prepScenes(tl);
  if (stillsOnly) {
    const dir = `${work}/stills`;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const times = tl.scenes.map((s, i) => [`${String(i).padStart(2, "0")}-${s.type}`, s.start + Math.min(s.dur * 0.7, s.dur - 0.3)]);
    await renderStills(tl, captions, dir, times);
    console.log(`   stills -> ${dir}`);
    continue;
  }

  console.log("4/5 music, sound design, mix");
  const levels = [];
  for (const s of tl.scenes) if (!levels.length || levels[levels.length - 1].level !== s.mus) levels.push({ t: s.start, level: s.mus });
  const logoStart = tl.scenes.find((s) => s.type === "logo" || s.type === "ysEnd")?.start ?? tl.total;
  const music = synthMusic({ total: tl.total, bpm: reel.bpm, key: reel.key, seed: reel.seed ?? 7, sections: levels, endAt: logoStart });
  const sfx = synthSfx(tl.total, tl.scenes.flatMap(sceneSfx));
  writeWav(`${work}/music.wav`, music);
  writeWav(`${work}/mix-raw.wav`, mix({ total: tl.total, music, sfx, voice: tl.voice, vo }));
  const ln = await loudnorm(`${work}/mix-raw.wav`, `${work}/mix.wav`);
  console.log(`   loudness in ${ln.input_i} LUFS -> -14 LUFS`);

  console.log("5/5 render");
  await renderVideo(tl, captions, `${work}/video.mp4`, {
    onProgress: (f, n, s) => process.stdout.write(`\r   frame ${f}/${n}  ${(f / Math.max(s, 0.01)).toFixed(1)} fps   `),
  });
  process.stdout.write("\n");
  const final = `${outDir}/${reel.prefix ?? "Nadeem-Marbles"}-${id}-Reel.mp4`;
  await run(ffmpeg, ["-y", "-v", "error", "-i", `${work}/video.mp4`, "-i", `${work}/mix.wav`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", String(tl.total), "-movflags", "+faststart", final]);
  const probe = await run(ffprobe, ["-v", "error", "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate", "-of", "compact", final]);
  console.log(`   done -> ${final}\n${probe}`);
  // WhatsApp-friendly copy (under 16 MB so it sends as a video, not a document)
  mkdirSync(`${outDir}/whatsapp`, { recursive: true });
  const wa = `${outDir}/whatsapp/${reel.prefix ?? "Nadeem-Marbles"}-${id}-Reel-WhatsApp.mp4`;
  const vb = Math.floor((14.5 * 8 * 1024) / tl.total - 96);
  const common = ["-vf", "scale=720:1280:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-b:v", `${vb}k`, "-maxrate", `${Math.round(vb * 1.5)}k`, "-bufsize", `${vb * 2}k`, "-profile:v", "main", "-level", "3.1", "-r", "30", "-g", "60"];
  await run(ffmpeg, ["-y", "-v", "error", "-i", final, ...common, "-pass", "1", "-passlogfile", `${work}/2pass`, "-an", "-f", "mp4", "NUL"]);
  await run(ffmpeg, ["-y", "-v", "error", "-i", final, ...common, "-pass", "2", "-passlogfile", `${work}/2pass`, "-c:a", "aac", "-b:a", "96k", "-ar", "44100", "-ac", "2", "-movflags", "+faststart", wa]);
  console.log(`   whatsapp -> ${wa}`);
}
