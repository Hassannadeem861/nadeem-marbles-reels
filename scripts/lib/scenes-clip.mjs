// Real video footage as a scene: the clip is decoded once to raw RGBA frames (cropped to 9:16) and drawn frame by frame.
// Scene fields: clip (path), clipStart (s), speed (0.5 = half-speed slow motion), text, shadeTop.
import { openSync, readSync, existsSync, mkdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { ImageData } from "@napi-rs/canvas";
import { W, H, FPS, canvas, shade, textBlock } from "./gfx.mjs";
import { ffmpeg, run } from "./ff.mjs";

const FRAME = W * H * 4;
const DIR = "work/_clips";
let tmp;

const clip = {
  async prep(sc) {
    mkdirSync(DIR, { recursive: true });
    const speed = sc.speed ?? 1, start = sc.clipStart ?? 0;
    sc.nFrames = Math.ceil((sc.dur + (sc.trDur ?? 0) + 1) * FPS);
    const key = createHash("sha1").update(`${sc.clip}|${start}|${speed}|${sc.nFrames}|${sc.grade ?? ""}`).digest("hex").slice(0, 12);
    sc.raw = `${DIR}/${key}.rgba`;
    if (!existsSync(sc.raw) || statSync(sc.raw).size < FRAME * 2) {
      const vf = [`setpts=PTS/${speed}`, `scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos`, `crop=${W}:${H}`, `fps=${FPS}`];
      if (sc.grade) vf.push(sc.grade);
      await run(ffmpeg, ["-y", "-v", "error", "-stream_loop", "-1", "-ss", String(start), "-i", sc.clip, "-an", "-vf", vf.join(","), "-frames:v", String(sc.nFrames), "-pix_fmt", "rgba", "-f", "rawvideo", sc.raw]);
    }
    sc.have = Math.floor(statSync(sc.raw).size / FRAME);
    sc.fd = openSync(sc.raw, "r");
    sc.buf = Buffer.alloc(FRAME);
  },
  draw(g, t, sc) {
    const f = Math.max(0, Math.min(sc.have - 1, Math.floor(t * FPS)));
    readSync(sc.fd, sc.buf, 0, FRAME, f * FRAME);
    tmp ??= canvas();
    const tg = tmp.getContext("2d");
    tg.putImageData(new ImageData(new Uint8ClampedArray(sc.buf.buffer, sc.buf.byteOffset, FRAME), W, H), 0, 0);
    g.drawImage(tmp, 0, 0);
    if (sc.text || sc.shadeTop) shade(g, { top: sc.shadeTop ?? 0.72, bottom: 0.7 });
    else shade(g, { top: 0.3, bottom: 0.7, bottomStart: 1150 });
    if (sc.text) textBlock(g, sc.text, t, sc.dur);
  },
};

export const CLIP_SCENES = { clip };
