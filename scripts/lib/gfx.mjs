// Drawing primitives: fonts, easing, photo camera, typography, captions, overlays.
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";

export const W = 1080, H = 1920, FPS = 30;
export const GOLD = "#c5a052", GOLD_L = "#f2d68e", IVORY = "#f7f3ea", INK = "#0b0d10";

GlobalFonts.registerFromPath("assets/fonts/cormorant-garamond-700.ttf", "NMSerif");
GlobalFonts.registerFromPath("assets/fonts/cormorant-garamond-600.ttf", "NMSerifSB");
GlobalFonts.registerFromPath("assets/fonts/manrope-800.ttf", "NMSansXB");
GlobalFonts.registerFromPath("assets/fonts/manrope-700.ttf", "NMSansB");
GlobalFonts.registerFromPath("assets/fonts/manrope-500.ttf", "NMSansM");
GlobalFonts.registerFromPath("assets/fonts/noto-nastaliq-urdu-700.ttf", "NMUrdu");

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const ease = {
  outCubic: (t) => 1 - (1 - t) ** 3,
  inCubic: (t) => t * t * t,
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  outExpo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
  outBack: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; },
};
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const canvas = (w = W, h = H) => createCanvas(w, h);

const imgCache = new Map();
export async function img(path) {
  if (!imgCache.has(path)) imgCache.set(path, await loadImage(path));
  return imgCache.get(path);
}

export const GRADES = {
  none: "none",
  warm: "saturate(1.08) contrast(1.06) sepia(0.06)",
  shine: "saturate(1.12) contrast(1.1) brightness(1.06)",
  dull: "grayscale(0.82) brightness(0.56) contrast(0.82) sepia(0.18)",
  gritty: "grayscale(0.5) brightness(0.68) contrast(1.15)",
  cold: "grayscale(0.65) brightness(0.8) contrast(1.1)",
  dark: "brightness(0.42) saturate(0.85)",
  blurdark: "blur(16px) brightness(0.32) saturate(0.7)",
};

// Pre-scale a photo to cover the frame at its maximum zoom, with the grade baked in.
const prepCache = new Map();
export async function prepPhoto(path, grade = "warm", zmax = 1.2, w = W, h = H) {
  const key = `${path}|${grade}|${zmax}|${w}x${h}`;
  if (prepCache.has(key)) return prepCache.get(key);
  const im = await img(path);
  const s0 = Math.max(w / im.width, h / im.height);
  const pw = Math.ceil(im.width * s0 * zmax), ph = Math.ceil(im.height * s0 * zmax);
  const c = createCanvas(pw, ph), g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.filter = GRADES[grade] ?? grade;
  const bleed = grade === "blurdark" ? 60 : 0;
  g.drawImage(im, -bleed, -bleed, pw + bleed * 2, ph + bleed * 2);
  const P = { c, pw, ph, zmax };
  prepCache.set(key, P);
  return P;
}

// Ken Burns camera. p in [0,1]. Returns the placement so overlays can track the image.
export function drawPhoto(g, P, p, { zoom = [1, 1.1], focus = [0.5, 0.5], focus2 = null } = {}) {
  const z = lerp(zoom[0], zoom[1], p);
  const f2 = focus2 || focus;
  const fx = lerp(focus[0], f2[0], p), fy = lerp(focus[1], f2[1], p);
  const dw = (P.pw * z) / P.zmax, dh = (P.ph * z) / P.zmax;
  const x = clamp(W / 2 - fx * dw, W - dw, 0), y = clamp(H / 2 - fy * dh, H - dh, 0);
  g.drawImage(P.c, x, y, dw, dh);
  return { x, y, dw, dh };
}

export function shade(g, { top = 0.6, bottom = 0.75, topEnd = 820, bottomStart = 1100 } = {}) {
  let gr = g.createLinearGradient(0, 0, 0, topEnd);
  gr.addColorStop(0, `rgba(5,6,8,${top})`);
  gr.addColorStop(1, "rgba(5,6,8,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, topEnd);
  gr = g.createLinearGradient(0, bottomStart, 0, H);
  gr.addColorStop(0, "rgba(5,6,8,0)");
  gr.addColorStop(1, `rgba(5,6,8,${bottom})`);
  g.fillStyle = gr;
  g.fillRect(0, bottomStart, W, H - bottomStart);
}

export function goldGrad(g, y0, y1) {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, "#fff0c2");
  gr.addColorStop(0.42, "#e8c477");
  gr.addColorStop(0.7, "#c59a45");
  gr.addColorStop(1, "#94702e");
  return gr;
}

// Text with manual tracking; returns width.
export function textWidth(g, text, font, tracking = 0) {
  g.font = font;
  g.letterSpacing = "0px";
  return g.measureText(text).width + tracking * Math.max(0, text.length - 1);
}
export function drawText(g, text, x, y, { font, tracking = 0, align = "center", fill = IVORY, stroke = null, strokeW = 0 }) {
  const w = textWidth(g, text, font, tracking);
  const x0 = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
  g.font = font;
  g.letterSpacing = `${tracking}px`;
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  if (stroke) {
    g.lineJoin = "round";
    g.lineWidth = strokeW;
    g.strokeStyle = stroke;
    g.strokeText(text, x0, y);
  }
  g.fillStyle = fill;
  g.fillText(text, x0, y);
  g.letterSpacing = "0px";
  return w;
}
export function fitSize(g, text, family, size, maxW, tracking = 0) {
  let s = size;
  while (s > 20 && textWidth(g, text, `${s}px ${family}`, tracking * (s / size)) > maxW) s -= 2;
  return s;
}

// Animated headline block: kicker, title lines, divider, sub.
export function textBlock(g, spec, t, dur) {
  if (!spec) return;
  const out = clamp((dur - t) / 0.28);
  const t0 = spec.delay ?? 0.18;
  const size0 = spec.size ?? 118;
  let y = spec.y ?? 300;
  let i = 0;
  const anim = () => {
    const a = ease.outCubic(prog(t, t0 + i * 0.08, t0 + i * 0.08 + 0.55));
    i++;
    return { a: a * out, dy: (1 - a) * 46 };
  };
  g.save();
  g.shadowColor = "rgba(0,0,0,0.7)";
  g.shadowBlur = 30;
  g.shadowOffsetY = 4;
  if (spec.kicker) {
    const { a, dy } = anim();
    g.globalAlpha = a;
    const font = "30px NMSansB";
    const w = drawText(g, spec.kicker, W / 2, y + 30 + dy, { font, tracking: 7, fill: GOLD_L });
    g.fillStyle = GOLD;
    const lw = 46 * a;
    g.fillRect(W / 2 - w / 2 - 22 - lw, y + 19 + dy, lw, 2);
    g.fillRect(W / 2 + w / 2 + 22, y + 19 + dy, lw, 2);
    y += 52;
  }
  const lines = spec.title ?? [];
  const size = Math.min(...lines.map((l) => fitSize(g, l, "NMSerif", size0, 960, 2)), size0);
  lines.forEach((line, k) => {
    const { a, dy } = anim();
    g.globalAlpha = a;
    const base = y + size * 0.86 + k * size * 0.94;
    const fill = spec.color === "white" ? IVORY : goldGrad(g, base - size * 0.75 + dy, base + size * 0.12 + dy);
    drawText(g, line, W / 2, base + dy, { font: `${size}px NMSerif`, tracking: 2, fill });
  });
  y += size * 0.86 + (lines.length - 1) * size * 0.94;
  if (spec.sub) {
    const { a, dy } = anim();
    g.globalAlpha = a;
    g.fillStyle = GOLD;
    const dw = 110 * a;
    g.fillRect(W / 2 - dw / 2, y + 34, dw, 3);
    const s = fitSize(g, spec.sub, "NMSansB", 40, 940);
    drawText(g, spec.sub, W / 2, y + 100 + dy, { font: `${s}px NMSansB`, fill: "#efe7d6" });
  }
  g.restore();
}

// ---------- logo mark (vector, from the approved logo-mark.svg) ----------
export function drawMark(g, cx, cy, size, { fill = GOLD, outline = GOLD, lw = 2.5 } = {}) {
  const k = size / 100;
  const tiles = [[50, 26, true], [26, 50, false], [74, 50, true], [50, 74, true]];
  g.save();
  g.translate(cx - 50 * k, cy - 50 * k);
  for (const [x, y, solid] of tiles) {
    g.beginPath();
    g.moveTo(x * k, (y - 22) * k);
    g.lineTo((x + 22) * k, y * k);
    g.lineTo(x * k, (y + 22) * k);
    g.lineTo((x - 22) * k, y * k);
    g.closePath();
    if (solid) { g.fillStyle = fill; g.fill(); }
    else { g.strokeStyle = outline; g.lineWidth = lw * k; g.stroke(); }
  }
  g.restore();
}

export function drawBug(g, alpha) {
  if (alpha <= 0) return;
  g.save();
  g.globalAlpha = alpha * 0.92;
  g.shadowColor = "rgba(0,0,0,0.6)";
  g.shadowBlur = 14;
  const font = "26px NMSansXB";
  const tw = textWidth(g, "NADEEM MARBLES", font, 6);
  const total = 46 + 14 + tw;
  const x0 = W / 2 - total / 2;
  drawMark(g, x0 + 23, 142, 46);
  drawText(g, "NADEEM MARBLES", x0 + 60, 152, { font, tracking: 6, align: "left", fill: IVORY });
  g.restore();
}

export function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// ---------- captions (Roman Urdu, word highlight) ----------
export function buildCaptions(voice, voLines) {
  const chunks = [];
  for (const v of voice) {
    const words = voLines[v.id].ro.split(/\s+/).filter(Boolean);
    const weight = (w) => w.replace(/[^\w]/g, "").length + 2 + (/[,?.!]$/.test(w) ? 4 : 0);
    const total = words.reduce((s, w) => s + weight(w), 0);
    // timed words, then phrases split at punctuation; long phrases split into balanced halves
    let t = v.start;
    const timed = words.map((w) => { const d = (v.dur * weight(w)) / total; const o = { w, s: t, e: t + d }; t += d; return o; });
    const phrases = [[]];
    for (const w of timed) { phrases[phrases.length - 1].push(w); if (/[,?.!]$/.test(w.w)) phrases.push([]); }
    const who = voLines[v.id].who;
    const push = (ws) => { if (ws.length) chunks.push({ start: ws[0].s, end: ws[ws.length - 1].e, words: ws, who }); };
    for (const ph of phrases) {
      if (ph.length <= 5) push(ph);
      else { const n = Math.ceil(ph.length / Math.ceil(ph.length / 5)); for (let i = 0; i < ph.length; i += n) push(ph.slice(i, i + n)); }
    }
  }
  // keep each chunk on screen until the next one starts (no flicker in short gaps)
  for (let i = 0; i < chunks.length; i++) {
    const next = chunks[i + 1];
    chunks[i].hold = next && next.start - chunks[i].end < 0.5 ? next.start : chunks[i].end + 0.25;
  }
  return chunks;
}

export function drawCaption(g, chunks, T) {
  const c = chunks.find((ch) => T >= ch.start && T < ch.hold);
  if (!c) return;
  const font = "56px NMSansXB";
  const space = textWidth(g, " ", font);
  const ws = c.words.map((w) => ({ ...w, width: textWidth(g, w.w, font) }));
  const rows = [[]];
  let rowW = 0;
  for (const w of ws) {
    if (rowW + w.width > 900 && rows[rows.length - 1].length) { rows.push([]); rowW = 0; }
    rows[rows.length - 1].push(w);
    rowW += w.width + space;
  }
  const pop = ease.outBack(prog(T, c.start, c.start + 0.16));
  const fade = clamp((c.hold - T) / 0.1);
  g.save();
  g.globalAlpha = fade;
  const cy = 1430;
  if (c.who) {
    const top = cy + (0 - (rows.length - 1) / 2) * 70 - 50;
    const lw = textWidth(g, c.who, "26px NMSansXB", 4) + 40;
    roundRect(g, W / 2 - lw / 2, top - 30, lw, 44, 22);
    g.fillStyle = "rgba(197,160,82,0.95)"; g.fill();
    drawText(g, c.who, W / 2, top + 1, { font: "26px NMSansXB", tracking: 4, fill: "#14171b" });
  }
  g.translate(W / 2, cy);
  g.scale(0.88 + 0.12 * pop, 0.88 + 0.12 * pop);
  g.translate(-W / 2, -cy);
  rows.forEach((row, ri) => {
    const rw = row.reduce((s, w) => s + w.width, 0) + space * (row.length - 1);
    let x = W / 2 - rw / 2;
    const y = cy + (ri - (rows.length - 1) / 2) * 70 + 20;
    for (const w of row) {
      const active = T >= w.s && T < w.e + 0.05;
      g.shadowColor = "rgba(0,0,0,0.8)";
      g.shadowBlur = 16;
      drawText(g, w.w, x, y, { font, align: "left", fill: active ? "#f6cf6a" : "#ffffff", stroke: "rgba(0,0,0,0.9)", strokeW: 9 });
      x += w.width + space;
    }
  });
  g.restore();
}

// ---------- film overlays ----------
let vignetteC = null, grainC = [], dotC = null;
export function initOverlays() {
  vignetteC = createCanvas(W, H);
  const vg = vignetteC.getContext("2d");
  const gr = vg.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1250);
  gr.addColorStop(0, "rgba(0,0,0,0)");
  gr.addColorStop(1, "rgba(0,0,0,0.6)");
  vg.fillStyle = gr;
  vg.fillRect(0, 0, W, H);
  const r = rng(3);
  for (let k = 0; k < 6; k++) {
    const c = createCanvas(540, 960), cg = c.getContext("2d");
    const id = cg.createImageData(540, 960);
    for (let i = 0; i < id.data.length; i += 4) {
      const v = 128 + (r() - 0.5) * 160;
      id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
      id.data[i + 3] = 255;
    }
    cg.putImageData(id, 0, 0);
    grainC.push(c);
  }
  dotC = createCanvas(48, 48);
  const dg = dotC.getContext("2d");
  const dgr = dg.createRadialGradient(24, 24, 0, 24, 24, 24);
  dgr.addColorStop(0, "rgba(255,232,170,1)");
  dgr.addColorStop(0.3, "rgba(230,190,100,0.55)");
  dgr.addColorStop(1, "rgba(200,150,60,0)");
  dg.fillStyle = dgr;
  dg.fillRect(0, 0, 48, 48);
}
export const dotSprite = () => dotC;

const DUST = (() => {
  const r = rng(21);
  return Array.from({ length: 70 }, () => ({ x: r() * W, y: r() * H, sp: 18 + r() * 45, sz: 4 + r() * 14, ph: r() * 6.28, a: 0.15 + r() * 0.45 }));
})();
export function drawDust(g, T, strength = 1) {
  if (strength <= 0) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  for (const d of DUST) {
    const y = (((d.y - T * d.sp) % H) + H) % H;
    const x = d.x + Math.sin(T * 0.6 + d.ph) * 24;
    g.globalAlpha = d.a * strength * (0.6 + 0.4 * Math.sin(T * 2 + d.ph));
    g.drawImage(dotC, x - d.sz / 2, y - d.sz / 2, d.sz, d.sz);
  }
  g.restore();
}

export function finishFrame(g, frame) {
  g.drawImage(vignetteC, 0, 0);
  g.save();
  g.globalCompositeOperation = "overlay";
  g.globalAlpha = 0.07;
  g.drawImage(grainC[frame % grainC.length], 0, 0, W, H);
  g.restore();
}
