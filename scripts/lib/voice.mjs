// Voiceover: Microsoft Edge neural TTS (free, no API key) -> cleaned, compressed PCM.
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { ffmpeg, run } from "./ff.mjs";

export const SR = 44100;

// Trim silence at both ends, gentle voice EQ and compression.
const VOICE_FILTER = [
  "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02",
  "areverse",
  "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04",
  "areverse",
  "highpass=f=75",
  "equalizer=f=220:t=q:w=1.2:g=-1.5",
  "equalizer=f=3200:t=q:w=1.0:g=2.5",
  "equalizer=f=9000:t=q:w=1.0:g=1.5",
  "acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3",
  "alimiter=limit=0.89",
].join(",");

export async function synthLines(reel, lineIds, voLines, cacheDir) {
  mkdirSync(cacheDir, { recursive: true });
  const out = {};
  let tts = null;
  for (const id of lineIds) {
    const line = voLines[id];
    const voice = line.voice ?? reel.voice, rate = line.rate ?? reel.rate, pitch = line.pitch;
    const key = createHash("sha1").update(`${voice}|${rate}|${pitch ?? ''}|${line.ur}`).digest("hex").slice(0, 10);
    const dir = join(cacheDir, `${id}-${key}`);
    const raw = join(dir, "voice.f32");
    if (!existsSync(raw)) {
      mkdirSync(dir, { recursive: true });
      // A fresh connection per line avoids the service closing reused streams early.
      let ok = false;
      for (let attempt = 1; attempt <= 8 && !ok; attempt++) {
        if (attempt > 1) await new Promise((r) => setTimeout(r, 1500 * attempt));
        tts = new MsEdgeTTS();
        try {
          await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
          await tts.toFile(dir, line.ur, pitch ? { rate, pitch } : { rate });
          ok = true;
        } catch (e) {
          console.warn(`  TTS retry ${attempt} for ${id}: ${e.message}`);
        } finally {
          tts.close();
          tts = null;
        }
      }
      if (!ok) throw new Error(`TTS failed for line ${id}`);
      await run(ffmpeg, ["-y", "-v", "error", "-i", join(dir, "audio.mp3"), "-af", VOICE_FILTER, "-ar", String(SR), "-ac", "1", "-f", "f32le", raw]);
      writeFileSync(join(dir, "line.json"), JSON.stringify({ id, ...line, voice, rate }, null, 2));
    }
    const buf = readFileSync(raw);
    const samples = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
    out[id] = { samples: Float32Array.from(samples), dur: samples.length / SR, mp3: join(dir, "audio.mp3") };
    console.log(`  voice ${id.padEnd(4)} ${out[id].dur.toFixed(2)}s  ${line.ro}`);
  }
  return out;
}
