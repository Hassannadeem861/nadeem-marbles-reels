// Frame compositor: scenes + transitions + overlays -> raw RGBA frames -> ffmpeg (H.264).
import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFileSync } from "node:fs";
import { decoComposite } from "./scenes-deco.mjs";
import { cinemaPass } from "./cinema.mjs";
import { irisComposite } from "./scenes-receipt.mjs";
import { blindsComposite } from "./scenes-myth.mjs";
import { spinComposite, burnComposite, stopwatchOverlay } from "./scenes-weekend2.mjs";
import { W, H, FPS, canvas, clamp, ease, prog, initOverlays, drawDust, finishFrame, drawBug, drawCaption } from "./gfx.mjs";
import { SCENES } from "./scenes.mjs";
import { problemOverlay } from "./scenes-friday.mjs";
import { checksOverlay } from "./scenes-weekend.mjs";
import { trendOverlay } from "./scenes-tuesday.mjs";
import { ANIMS } from "./scenes-mvt.mjs";
import { ffmpeg } from "./ff.mjs";

export async function prepScenes(tl) {
  initOverlays();
  for (const sc of tl.scenes) await SCENES[sc.type].prep(sc);
}

function drawScene(g, sc, T) {
  g.save();
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  const lt = T - sc.start;
  if (sc.hitT != null && lt > sc.hitT) {
    const k = ease.outCubic(prog(lt, sc.hitT, sc.hitT + 0.12)) * (1 - ease.inOutSine(prog(lt, sc.hitT + 1.1, sc.hitT + 1.5)));
    const z = 1 + 0.16 * k, sh = Math.exp(-(lt - sc.hitT) * 12) * 14;
    g.translate(W / 2 + Math.sin(lt * 90) * sh, H * 0.42); g.scale(z, z); g.translate(-W / 2, -H * 0.42);
  }
  SCENES[sc.type].draw(g, lt, sc);
  if (sc.hitT != null && lt > sc.hitT && lt < sc.hitT + 0.5) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = `rgba(200,20,20,${0.35 * (1 - (lt - sc.hitT) / 0.5)})`; g.fillRect(0, 0, W, H);
  }
  if (sc.problem) problemOverlay(g, T - sc.start, sc);
  if (sc.checks) checksOverlay(g, T - sc.start, sc);
  if (sc.stopwatch) stopwatchOverlay(g, T - sc.start, sc);
  if (sc.trend) trendOverlay(g, T - sc.start, sc);
  if (sc.anim && sc.type !== "room") { g.save(); ANIMS[sc.anim](g, T - sc.start, sc.animAt[0], sc.animAt[1]); g.restore(); }
  g.restore();
}

const bufA = { c: null }, bufB = { c: null };
function scaled(g, src, s, alpha = 1) {
  g.globalAlpha = alpha;
  g.drawImage(src, (W - W * s) / 2, (H - H * s) / 2, W * s, H * s);
  g.globalAlpha = 1;
}

function composite(g, type, k, A, B) {
  if (type === "fade") {
    g.drawImage(A, 0, 0);
    scaled(g, B, 1, ease.inOutSine(k));
  } else if (type === "flash") {
    g.drawImage(k < 0.5 ? A : B, 0, 0);
    g.fillStyle = `rgba(255,246,224,${0.95 * (1 - Math.abs(k - 0.5) * 2) ** 1.4})`;
    g.fillRect(0, 0, W, H);
  } else if (type === "zoom") {
    if (k < 0.5) {
      const s = 1 + 0.4 * ease.inCubic(k * 2);
      scaled(g, A, s);
      scaled(g, A, s * 1.04, 0.3);
      scaled(g, A, s * 1.08, 0.18);
    } else {
      const s = 1 + 0.4 * (1 - ease.outCubic((k - 0.5) * 2));
      scaled(g, B, s);
      scaled(g, B, s * 1.04, 0.3 * (1 - (k - 0.5) * 2));
      scaled(g, B, s * 1.08, 0.18 * (1 - (k - 0.5) * 2));
    }
    g.fillStyle = `rgba(255,246,224,${0.35 * (1 - Math.abs(k - 0.5) * 2) ** 2})`;
    g.fillRect(0, 0, W, H);
  } else if (type === "spin") {
    spinComposite(g, k, A, B);
  } else if (type === "burn") {
    burnComposite(g, k, A, B);
  } else if (type === "blinds") {
    blindsComposite(g, k, A, B);
  } else if (type === "iris") {
    irisComposite(g, k, A, B);
  } else if (type === "deco") {
    decoComposite(g, k, A, B);
  } else if (type === "whip" || type === "slide") {
    const e = ease.inOutCubic(k);
    const blur = Math.sin(Math.PI * k) * (type === "whip" ? 70 : 50);
    const horiz = type === "whip";
    const off = -e * (horiz ? W : H);
    const draw = (dx, a) => {
      g.globalAlpha = a;
      if (horiz) { g.drawImage(A, off + dx, 0); g.drawImage(B, off + W + dx, 0); }
      else { g.drawImage(A, 0, off + dx); g.drawImage(B, 0, off + H + dx); }
    };
    draw(0, 1);
    for (const m of [-1, 1, -0.5, 0.5]) draw(m * blur, 0.22);
    g.globalAlpha = 1;
  } else {
    g.drawImage(k < 0.5 ? A : B, 0, 0);
  }
}

export function renderFrame(g, tl, captions, frame) {
  const T = frame / FPS;
  const S = tl.scenes;
  let i = S.findIndex((s) => T >= s.start && T < s.end);
  if (i < 0) i = S.length - 1;
  // transition window around the boundary into scene i (or into scene i+1)
  let pair = null;
  if (i > 0 && T < S[i].start + S[i].trDur / 2) pair = [i - 1, i];
  else if (i + 1 < S.length && T >= S[i + 1].start - S[i + 1].trDur / 2 && S[i + 1].trDur > 0) pair = [i, i + 1];
  if (pair && S[pair[1]].trDur > 0) {
    const inc = S[pair[1]];
    const k = clamp((T - (inc.start - inc.trDur / 2)) / inc.trDur);
    bufA.c ??= canvas(); bufB.c ??= canvas();
    drawScene(bufA.c.getContext("2d"), S[pair[0]], T);
    drawScene(bufB.c.getContext("2d"), inc, T);
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    composite(g, inc.tr, k, bufA.c, bufB.c);
  } else {
    drawScene(g, S[i], T);
  }
  if (tl.cinematic) cinemaPass(g, T, S[i]);
  const sc = S[i];
  drawDust(g, T, sc.type === "logo" ? 1.3 : sc.type === "crack" ? 0 : 0.6);
  // brand bug: hidden on scenes that carry their own branding
  const bugOn = (s) => (s.bug === false ? 0 : 1);
  let bug = bugOn(sc);
  if (pair) {
    const inc = S[pair[1]];
    const k = clamp((T - (inc.start - inc.trDur / 2)) / Math.max(inc.trDur, 1e-3));
    bug = bugOn(S[pair[0]]) * (1 - k) + bugOn(inc) * k;
  }
  drawBug(g, bug);
  if (sc.captions !== false) drawCaption(g, captions, T);
  finishFrame(g, frame);
  if (tl.letterbox) {
    const lb = 120 * ease.inOutCubic(clamp(T / 0.8));
    g.fillStyle = "#000"; g.fillRect(0, 0, W, lb); g.fillRect(0, H - lb, W, lb);
  }
  if (tl.demoTag) {
    g.save();
    g.font = "22px NMSansXB"; g.letterSpacing = "3px";
    const tw = g.measureText(tl.demoTag).width + 40;
    g.fillStyle = "rgba(0,0,0,0.55)"; g.fillRect(W - 40 - tw, 40, tw, 44);
    g.fillStyle = "#ffffff"; g.textAlign = "center"; g.fillText(tl.demoTag, W - 40 - tw / 2, 70);
    g.letterSpacing = "0px"; g.textAlign = "left";
    g.restore();
  }
  if (tl.progressBar) {
    g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, 0, W, 8);
    g.fillStyle = "#e8c477"; g.fillRect(0, 0, (W * T) / tl.total, 8);
  }
}

export async function renderVideo(tl, captions, outPath, { onProgress } = {}) {
  const frames = Math.round(tl.total * FPS);
  const args = [
    "-y", "-v", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-",
    "-vf", "unsharp=5:5:0.4:5:5:0,format=yuv420p",
    "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-profile:v", "high", "-level", "4.2",
    "-g", String(FPS * 2), "-maxrate", "16M", "-bufsize", "32M",
    "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
    "-movflags", "+faststart", outPath,
  ];
  const ff = spawn(ffmpeg, args, { stdio: ["pipe", "inherit", "pipe"] });
  let err = "";
  ff.stderr.on("data", (d) => (err += d));
  const c = canvas(), g = c.getContext("2d");
  const t0 = Date.now();
  for (let f = 0; f < frames; f++) {
    renderFrame(g, tl, captions, f);
    if (!ff.stdin.write(Buffer.from(c.data()))) await once(ff.stdin, "drain");
    if (onProgress && f % 60 === 0) onProgress(f, frames, (Date.now() - t0) / 1000);
  }
  ff.stdin.end();
  const [code] = await once(ff, "close");
  if (code !== 0) throw new Error(`ffmpeg video encode failed: ${err}`);
}

export async function renderStills(tl, captions, dir, times) {
  const c = canvas(), g = c.getContext("2d");
  for (const [name, T] of times) {
    renderFrame(g, tl, captions, Math.round(T * FPS));
    writeFileSync(`${dir}/${name}.jpg`, c.toBuffer("image/jpeg", 82));
  }
}
