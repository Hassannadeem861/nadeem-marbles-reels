// Scene renderers. Each type has prep(sc) (async, once) and draw(g, t, sc) (t = local seconds;
// may be slightly negative/over during transitions). Each draw paints the full frame.
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, img, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, fitSize, goldGrad, drawMark, roundRect, dotSprite, GRADES,
} from "./gfx.mjs";
import { readFileSync } from "node:fs";
import { FRIDAY_SCENES, fridaySfx } from "./scenes-friday.mjs";
import { WEEKEND_SCENES, weekendSfx } from "./scenes-weekend.mjs";
import { TUESDAY_SCENES, tuesdaySfx } from "./scenes-tuesday.mjs";
import { MVT_SCENES, mvtSfx } from "./scenes-mvt.mjs";
import { WEEK1_SCENES, week1Sfx } from "./scenes-week1.mjs";
import { YOUNUS_SCENES, younusSfx } from "./scenes-younus.mjs";
import { ALBUM_SCENES, albumSfx } from "./scenes-album.mjs";
import { DECO_SCENES, decoSfx } from "./scenes-deco.mjs";
import { CLIP_SCENES } from "./scenes-clip.mjs";
import { RECEIPT_SCENES, receiptSfx } from "./scenes-receipt.mjs";
import { MYTH_SCENES, mythSfx } from "./scenes-myth.mjs";
import { WEEKEND2_SCENES, weekend2Sfx } from "./scenes-weekend2.mjs";

const camP = (t, sc) => ease.inOutSine(clamp(t / sc.dur));
const zmaxOf = (sc, d = 1.15) => Math.max(...(sc.zoom ?? [1, d]), 1.0001);

// ---------------- photo ----------------
const photo = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, sc.grade ?? "warm", zmaxOf(sc)); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), sc);
    if (sc.tint) { g.fillStyle = sc.tint; g.fillRect(0, 0, W, H); }
    shade(g, { top: sc.shadeTop ?? 0.72, bottom: 0.7 });
    textBlock(g, sc.text, t, sc.dur);
  },
};

// ---------------- crack (hook) ----------------
function genCracks(seed, ox, oy) {
  const r = rng(seed), segs = [];
  const grow = (x, y, ang, len, depth, d0) => {
    let d = d0;
    while (len > 0) {
      const step = 14 + r() * 26;
      ang += (r() - 0.5) * 0.7;
      const nx = x + Math.cos(ang) * step, ny = y + Math.sin(ang) * step;
      segs.push({ x1: x, y1: y, x2: nx, y2: ny, d, depth });
      d += step;
      x = nx; y = ny; len -= step;
      if (depth < 2 && r() < 0.12) grow(x, y, ang + (r() < 0.5 ? 1 : -1) * (0.5 + r() * 0.7), len * 0.55, depth + 1, d);
    }
  };
  const n = 8;
  for (let k = 0; k < n; k++) grow(ox, oy, (k / n) * Math.PI * 2 + r() * 0.5, 380 + r() * 520, 0, 0);
  const max = Math.max(...segs.map((s) => s.d));
  segs.forEach((s) => (s.f = s.d / max));
  const chips = Array.from({ length: 22 }, () => ({ a: r() * Math.PI * 2, v: 300 + r() * 700, s: 4 + r() * 10, rot: r() * 6 }));
  return { segs, chips };
}
const crack = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, "cold", 1.12);
    sc.ox = 560; sc.oy = 1060;
    sc.cr = genCracks(sc.seed ?? 5, sc.ox, sc.oy);
  },
  draw(g, t, sc) {
    const hit = 0.16;
    const sh = t > hit ? Math.exp(-(t - hit) * 9) * 16 : 0;
    g.save();
    g.translate(Math.sin(t * 91) * sh, Math.cos(t * 77) * sh);
    const punch = t > hit ? 1 + 0.05 * Math.exp(-(t - hit) * 6) : 1;
    g.translate(W / 2, H / 2); g.scale(punch, punch); g.translate(-W / 2, -H / 2);
    drawPhoto(g, sc.P, clamp(t / sc.dur), { zoom: [1.12, 1.03], focus: sc.focus });
    const gr = ease.outExpo(prog(t, hit, hit + 0.75));
    g.lineCap = "round";
    for (const s of sc.cr.segs) {
      if (s.f > gr) continue;
      const w = (s.depth === 0 ? 5.5 : s.depth === 1 ? 3 : 1.8) * (1 - s.f * 0.7);
      g.strokeStyle = "rgba(255,255,255,0.45)";
      g.lineWidth = w * 0.5;
      g.beginPath(); g.moveTo(s.x1 + 1.6, s.y1 + 1.6); g.lineTo(s.x2 + 1.6, s.y2 + 1.6); g.stroke();
      g.strokeStyle = "rgba(18,18,20,0.92)";
      g.lineWidth = w;
      g.beginPath(); g.moveTo(s.x1, s.y1); g.lineTo(s.x2, s.y2); g.stroke();
    }
    // impact flash + flying chips
    if (t > hit) {
      const k = t - hit;
      const fl = Math.exp(-k * 10);
      const rg = g.createRadialGradient(sc.ox, sc.oy, 0, sc.ox, sc.oy, 420);
      rg.addColorStop(0, `rgba(255,255,255,${0.75 * fl})`);
      rg.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);
      for (const c of sc.cr.chips) {
        if (k > 0.9) break;
        const x = sc.ox + Math.cos(c.a) * c.v * k, y = sc.oy + Math.sin(c.a) * c.v * k + 900 * k * k;
        g.save();
        g.globalAlpha = clamp(1 - k / 0.9);
        g.translate(x, y); g.rotate(c.rot + k * 8);
        g.fillStyle = "#e9e6e0";
        g.fillRect(-c.s / 2, -c.s / 2, c.s, c.s * 0.7);
        g.restore();
      }
    }
    g.restore();
    shade(g, { top: 0.6, bottom: 0.65 });
    textBlock(g, sc.text, t, sc.dur);
  },
};

// ---------------- polish / restoration wipe ----------------
const polish = {
  async prep(sc) {
    const z = zmaxOf(sc);
    sc.Pd = await prepPhoto(sc.photo, "dull", z);
    sc.Pb = await prepPhoto(sc.photo, "shine", z);
  },
  draw(g, t, sc) {
    const p = camP(t, sc);
    drawPhoto(g, sc.Pd, p, sc);
    const w = sc.half ? 0.5 * ease.inOutCubic(prog(t, 0.2, 0.9)) : ease.inOutCubic(prog(t, sc.dur * 0.12, sc.dur * 0.62));
    const x = lerp(-700, W + 700, w);
    g.save();
    g.beginPath();
    g.moveTo(-10, -10); g.lineTo(x + 350, -10); g.lineTo(x - 350, H + 10); g.lineTo(-10, H + 10); g.closePath();
    g.clip();
    drawPhoto(g, sc.Pb, p, sc);
    g.restore();
    if (sc.half && t > 0.9) {
      const lk = ease.outBack(prog(t, 0.9, 1.2));
      for (const [lx, label, col] of [[250, "PEHLE", "#e5383b"], [830, "BAAD", "#2fbf71"]]) {
        g.save(); g.translate(lx, 1180); g.scale(lk, lk);
        roundRect(g, -120, -40, 240, 80, 40); g.fillStyle = col; g.fill();
        drawText(g, label, 0, 14, { font: "40px NMSansXB", tracking: 3, fill: "#fff" });
        g.restore();
      }
    }
    if (w > 0 && (w < 1 || sc.half)) {
      g.save();
      g.shadowColor = GOLD_L; g.shadowBlur = 40;
      g.strokeStyle = "rgba(255,236,180,0.95)"; g.lineWidth = 5;
      g.beginPath(); g.moveTo(x + 350, -10); g.lineTo(x - 350, H + 10); g.stroke();
      g.restore();
    }
    // glint sweep after the reveal
    const gl = prog(t, sc.dur * 0.62, sc.dur * 0.95);
    if (gl > 0 && gl < 1) {
      const gx = lerp(-400, W + 400, ease.inOutSine(gl));
      const lg = g.createLinearGradient(gx - 160, 0, gx + 160, 0);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, "rgba(255,250,235,0.28)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      g.save();
      g.globalCompositeOperation = "lighter";
      g.setTransform(1, 0, -0.35, 1, 0, 0);
      g.fillStyle = lg;
      g.fillRect(gx - 160 - 400, 0, 1120, H);
      g.restore();
    }
    shade(g, { top: 0.72, bottom: 0.7 });
    textBlock(g, sc.text, t, sc.dur);
  },
};

// ---------------- founder ----------------
const founder = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, sc.look === "alt" ? "contrast(1.1) saturate(0.85) sepia(0.15) brightness(0.95)" : "warm", sc.look === "alt" ? 1.5 : 1.08); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), sc.look === "alt" ? { zoom: [1.5, 1.38], focus: [0.53, 0.2] } : { zoom: [1.0, 1.07], focus: [0.52, 0.34] });
    shade(g, { top: 0.35, bottom: 0.92, bottomStart: 820 });
    // warm light leak
    const lx = lerp(1000, 760, clamp(t / sc.dur));
    const rg = g.createRadialGradient(lx, 250, 0, lx, 250, 700);
    rg.addColorStop(0, "rgba(255,200,120,0.16)");
    rg.addColorStop(1, "rgba(255,200,120,0)");
    g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore();
    const out = clamp((sc.dur - t) / 0.28);
    const a1 = ease.outCubic(prog(t, 0.25, 0.8)), a2 = ease.outCubic(prog(t, 0.4, 0.95)), a3 = ease.outCubic(prog(t, 0.6, 1.15));
    const dy = sc.extended ? -110 : 0;
    g.save();
    g.translate(0, dy);
    g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 24;
    g.globalAlpha = a1 * out;
    drawText(g, "MEET THE FOUNDER", 90 - (1 - a1) * 30, 1110, { font: "30px NMSansB", tracking: 8, align: "left", fill: GOLD_L });
    g.globalAlpha = a2 * out;
    const s = fitSize(g, "MUHAMMAD NADEEM", "NMSerif", 110, 900, 3);
    drawText(g, "MUHAMMAD NADEEM", 90 - (1 - a2) * 40, 1222, { font: `${s}px NMSerif`, tracking: 3, align: "left", fill: IVORY });
    g.globalAlpha = out;
    g.fillStyle = goldGrad(g, 1250, 1256);
    g.fillRect(92, 1252, 320 * a3, 4);
    g.globalAlpha = a3 * out;
    drawText(g, "Founder  ·  Nadeem Marbles", 92, 1316, { font: "40px NMSansB", align: "left", fill: "#eee3cb" });
    if (sc.extended) {
      const chips = [["20+ YEARS EXPERIENCE", 1.4], ["ALL KARACHI  ·  24/7", 1.7]];
      let x = 92;
      for (const [label, at] of chips) {
        const k = ease.outBack(prog(t, at, at + 0.35));
        const lw = textWidth(g, label, "28px NMSansXB", 2) + 44;
        if (k > 0) {
          g.save();
          g.globalAlpha = clamp(k) * out;
          g.translate(x + lw / 2, 1392); g.scale(k, k);
          roundRect(g, -lw / 2, -30, lw, 60, 30);
          g.fillStyle = "rgba(10,12,15,0.75)"; g.fill();
          g.strokeStyle = GOLD_L; g.lineWidth = 2; g.stroke();
          g.shadowColor = "transparent";
          drawText(g, label, 0, 10, { font: "28px NMSansXB", tracking: 2, fill: GOLD_L });
          g.restore();
        }
        x += lw + 18;
      }
    }
    g.restore();
  },
};

// ---------------- counter (20+ years) ----------------
export const counterTimes = (target = 20, t0 = 0.3, t1 = 1.3) => {
  const out = [];
  let last = 0;
  for (let t = t0; t <= t1; t += 0.005) {
    const n = Math.round(target * ease.outCubic(prog(t, t0, t1)));
    if (n > last) { out.push(t); last = n; }
  }
  return out;
};
const counter = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, "dark", 1.12); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.12, 1.0], focus: [0.5, 0.5] });
    g.fillStyle = "rgba(6,7,9,0.35)"; g.fillRect(0, 0, W, H);
    const out = clamp((sc.dur - t) / 0.28);
    const cx = W / 2, cy = 760;
    const ring = ease.inOutCubic(prog(t, 0.1, 1.3));
    g.save();
    g.globalAlpha = out;
    g.strokeStyle = "rgba(197,160,82,0.25)"; g.lineWidth = 2;
    g.beginPath(); g.arc(cx, cy, 330, 0, Math.PI * 2); g.stroke();
    g.shadowColor = GOLD; g.shadowBlur = 24;
    g.strokeStyle = GOLD_L; g.lineWidth = 6;
    g.beginPath(); g.arc(cx, cy, 330, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); g.stroke();
    g.shadowBlur = 0;
    const n = Math.round(20 * ease.outCubic(prog(t, 0.3, 1.3)));
    const font = "400px NMSerif";
    const nw = textWidth(g, String(n), font);
    const plusA = ease.outBack(prog(t, 1.3, 1.6));
    const pw = textWidth(g, "+", "300px NMSerif");
    const total = nw + (plusA > 0 ? pw * 0.9 : 0);
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30;
    drawText(g, String(n), cx - total / 2, cy + 130, { font, align: "left", fill: goldGrad(g, cy - 170, cy + 140) });
    if (plusA > 0) {
      g.save();
      g.translate(cx - total / 2 + nw + pw * 0.45, cy + 20);
      g.scale(plusA, plusA);
      drawText(g, "+", 0, 90, { font: "300px NMSerif", fill: goldGrad(g, -150, 100) });
      g.restore();
    }
    const a = ease.outCubic(prog(t, 0.6, 1.1));
    g.globalAlpha = a * out;
    drawText(g, "YEARS OF EXPERIENCE", cx, 1180 + (1 - a) * 30, { font: "54px NMSansXB", tracking: 9, fill: IVORY });
    const b = ease.outCubic(prog(t, 0.8, 1.3));
    g.globalAlpha = b * out;
    drawText(g, "NADEEM MARBLES  ·  KARACHI", cx, 1252 + (1 - b) * 30, { font: "34px NMSansB", tracking: 8, fill: GOLD_L });
    g.restore();
  },
};

// ---------------- blueprint: site measurement -> 2D plan -> 3D ----------------
const PW = 8, PH = 9.8;
const ROOMS = [
  { name: "LIVING", x: 0, y: 0, w: 8, h: 5.2, tex: "assets/photos/marble-white-veined.webp", ts: 0.8 },
  { name: "KITCHEN", x: 0, y: 5.2, w: 4.4, h: 4.6, tex: "assets/photos/marble-black-nero.webp", ts: 0.6 },
  { name: "BATH", x: 4.4, y: 5.2, w: 3.6, h: 4.6, tex: "assets/photos/marble-grey-veined.webp", ts: 0.45 },
];
const WALLS = [[0, 0, 8, 0], [8, 0, 8, 9.8], [8, 9.8, 0, 9.8], [0, 9.8, 0, 0], [0, 5.2, 8, 5.2], [4.4, 5.2, 4.4, 9.8]];
const blueprint = {
  async prep(sc) {
    for (const r of ROOMS) r.img = await img(r.tex);
    const bg = canvas(), bgc = bg.getContext("2d");
    bgc.fillStyle = "#0a0f13"; bgc.fillRect(0, 0, W, H);
    const rg = bgc.createRadialGradient(W / 2, 1000, 0, W / 2, 1000, 1000);
    rg.addColorStop(0, "rgba(197,160,82,0.12)"); rg.addColorStop(1, "rgba(0,0,0,0)");
    bgc.fillStyle = rg; bgc.fillRect(0, 0, W, H);
    for (let x = 0; x <= W; x += 40) { bgc.fillStyle = x % 200 === 0 ? "rgba(197,160,82,0.11)" : "rgba(197,160,82,0.05)"; bgc.fillRect(x, 0, 1, H); }
    for (let y = 0; y <= H; y += 40) { bgc.fillStyle = y % 200 === 0 ? "rgba(197,160,82,0.11)" : "rgba(197,160,82,0.05)"; bgc.fillRect(0, y, W, 1); }
    sc.bg = bg;
  },
  draw(g, t, sc) {
    const d = sc.dur;
    g.drawImage(sc.bg, 0, 0);
    const m = ease.inOutCubic(prog(t, d * 0.6, d * 0.9));
    const s = 74 * (1 - 0.18 * m) * (1 + 0.03 * clamp(t / d));
    const ang = -0.62 * m, sy = 1 - 0.42 * m;
    const CX = W / 2, CY = 1040 + 30 * m;
    const a = s * Math.cos(ang), b = s * Math.sin(ang) * sy, c = -s * Math.sin(ang), dd = s * Math.cos(ang) * sy;
    const e = CX - a * PW / 2 - c * PH / 2, f = CY - b * PW / 2 - dd * PH / 2;
    const P = (x, y) => [a * x + c * y + e, b * x + dd * y + f];
    const out = clamp((d - t) / 0.28);
    g.save();
    g.globalAlpha = out;
    // tiles (floor), revealed in a diagonal wave
    const tp = prog(t, d * 0.36, d * 0.62);
    if (tp > 0) {
      for (const r of ROOMS) {
        g.save();
        g.setTransform(a, b, c, dd, e, f);
        g.beginPath();
        const nx = Math.ceil(r.w / r.ts), ny = Math.ceil(r.h / r.ts);
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
          const k = clamp((tp * 1.4 - ((i + j) / (nx + ny)) * 1.0) / 0.4);
          if (k <= 0) continue;
          const tw = Math.min(r.ts, r.w - i * r.ts), th = Math.min(r.ts, r.h - j * r.ts);
          const sx = r.x + i * r.ts + (tw * (1 - k)) / 2, syy = r.y + j * r.ts + (th * (1 - k)) / 2;
          g.rect(sx + 0.015, syy + 0.015, tw * k - 0.03, th * k - 0.03);
        }
        g.clip();
        g.drawImage(r.img, r.x, r.y, r.w, r.h);
        g.restore();
      }
    }
    // walls / plan lines
    const wp = ease.inOutSine(prog(t, d * 0.04, d * 0.36));
    const lens = WALLS.map(([x1, y1, x2, y2]) => Math.hypot(x2 - x1, y2 - y1));
    const tot = lens.reduce((p, q) => p + q, 0);
    let acc = 0;
    const wallH = 2.6 * s * 0.5 * m;
    const quads = [];
    WALLS.forEach(([x1, y1, x2, y2], i) => {
      const k = clamp((wp * tot - acc) / lens[i]);
      acc += lens[i];
      if (k <= 0) return;
      const ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
      quads.push([P(x1, y1), P(ex, ey)]);
    });
    if (m > 0) {
      quads.sort((q1, q2) => (q1[0][1] + q1[1][1]) - (q2[0][1] + q2[1][1]));
      for (const [p1, p2] of quads) {
        const lg = g.createLinearGradient(0, Math.min(p1[1], p2[1]) - wallH, 0, Math.max(p1[1], p2[1]));
        lg.addColorStop(0, "rgba(242,214,142,0.32)"); lg.addColorStop(1, "rgba(197,160,82,0.08)");
        g.fillStyle = lg;
        g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p2[0], p2[1] - wallH); g.lineTo(p1[0], p1[1] - wallH); g.closePath(); g.fill();
        g.strokeStyle = "rgba(242,214,142,0.8)"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(p1[0], p1[1] - wallH); g.lineTo(p2[0], p2[1] - wallH); g.stroke();
        g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p1[0], p1[1] - wallH); g.stroke();
      }
    }
    g.shadowColor = GOLD; g.shadowBlur = 14;
    g.strokeStyle = GOLD_L; g.lineWidth = 5; g.lineCap = "round";
    for (const [p1, p2] of quads) { g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); }
    g.shadowBlur = 0;
    // dimension annotations (2D only)
    const dimA = prog(t, d * 0.3, d * 0.4) * (1 - m);
    if (dimA > 0) {
      g.globalAlpha = dimA * out;
      g.strokeStyle = "rgba(242,214,142,0.7)"; g.lineWidth = 1.5;
      const [l1, l2] = [P(-0.55, 0), P(-0.55, PH)];
      g.beginPath(); g.moveTo(...l1); g.lineTo(...l2); g.stroke();
      g.save(); g.translate(l1[0] - 18, (l1[1] + l2[1]) / 2); g.rotate(-Math.PI / 2);
      drawText(g, "9.80 m", 0, 0, { font: "30px NMSansB", fill: GOLD_L }); g.restore();
      for (const r of ROOMS) {
        const [rx, ry] = P(r.x + r.w / 2, r.y + r.h / 2);
        drawText(g, r.name, rx, ry + 10, { font: "28px NMSansXB", tracking: 6, fill: "rgba(247,243,234,0.85)" });
      }
      g.globalAlpha = out;
    }
    // laser measurement along the top wall
    const lp = ease.inOutSine(prog(t, d * 0.06, d * 0.34));
    const la = (1 - m) * (lp > 0 ? 1 : 0);
    if (la > 0) {
      g.globalAlpha = la * out;
      const [x0, y0] = P(0, -0.55), [x1, y1] = P(PW * lp, -0.55);
      g.strokeStyle = "#ff5a4e"; g.lineWidth = 3; g.shadowColor = "#ff5a4e"; g.shadowBlur = 16;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      g.fillStyle = "#ffd2cd"; g.beginPath(); g.arc(x1, y1, 7, 0, Math.PI * 2); g.fill();
      g.shadowBlur = 0;
      const bx = clamp(x1, 190, W - 190);
      roundRect(g, bx - 92, y1 + 26, 184, 60, 14);
      g.fillStyle = "rgba(10,12,15,0.88)"; g.fill();
      g.strokeStyle = GOLD; g.lineWidth = 1.5; g.stroke();
      drawText(g, `${(PW * lp).toFixed(2)} m`, bx, y1 + 68, { font: "34px NMSansXB", fill: IVORY });
    }
    // HUD stage label
    g.globalAlpha = out;
    const stage = t < d * 0.36 ? "SITE MEASUREMENT" : t < d * 0.6 ? "2D LAYOUT PLAN" : "3D VIEW";
    g.fillStyle = GOLD; g.fillRect(90, 572, 14, 14);
    drawText(g, stage, 118, 586, { font: "28px NMSansB", tracking: 6, align: "left", fill: GOLD_L });
    drawText(g, "ILLUSTRATIVE LAYOUT", W - 90, 586, { font: "22px NMSansM", tracking: 4, align: "right", fill: "rgba(247,243,234,0.45)" });
    g.restore();
    shade(g, { top: 0.5, bottom: 0.5, topEnd: 560 });
    textBlock(g, sc.text, t, d);
  },
};

// ---------------- swatches: surface design / pattern planning / supply ----------------
const SLABS = [
  ["marble-gold-veined", "GOLD VEIN"], ["marble-black-nero", "BLACK MARBLE"], ["marble-grey-veined", "GREY VEIN"],
  ["stone-green", "GREEN STONE"], ["stone-quartzite-gold", "QUARTZITE"], ["marble-white-veined", "WHITE MARBLE"],
];
const SW = 300, SH = 700, GAP = 34, STOP = 600;
const swatches = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "blurdark", 1.1);
    sc.slabs = [];
    for (const [f, name] of SLABS) {
      const P = await prepPhoto(`assets/photos/${f}.webp`, "warm", 1, SW, SH);
      const c = canvas(SW, SH), cg = c.getContext("2d");
      roundRect(cg, 0, 0, SW, SH, 22); cg.clip();
      cg.drawImage(P.c, (SW - P.pw) / 2, (SH - P.ph) / 2);
      const lg = cg.createLinearGradient(0, SH - 220, 0, SH);
      lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.75)");
      cg.fillStyle = lg; cg.fillRect(0, 0, SW, SH);
      drawText(cg, name, SW / 2, SH - 40, { font: "26px NMSansXB", tracking: 4, fill: IVORY });
      sc.slabs.push(c);
    }
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.0, 1.1] });
    const totalW = SLABS.length * SW + (SLABS.length - 1) * GAP;
    const drift = lerp(0, totalW - W + 180, ease.inOutSine(clamp(t / sc.dur)));
    const out = clamp((sc.dur - t) / 0.28);
    sc.slabs.forEach((c, i) => {
      const a = ease.outCubic(prog(t, 0.1 + i * 0.09, 0.7 + i * 0.09));
      const x = 90 + i * (SW + GAP) - drift, y = STOP + (1 - a) * 260;
      if (x > W || x + SW < 0) return;
      g.save();
      g.globalAlpha = a * out;
      g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
      g.drawImage(c, x, y);
      g.shadowColor = "transparent";
      roundRect(g, x, y, SW, SH, 22);
      g.strokeStyle = "rgba(242,214,142,0.7)"; g.lineWidth = 2; g.stroke();
      g.restore();
    });
    const gl = prog(t, sc.dur * 0.45, sc.dur * 0.9);
    if (gl > 0 && gl < 1) {
      const gx = lerp(-300, W + 300, gl);
      const lg = g.createLinearGradient(gx - 120, 0, gx + 120, 0);
      lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,248,230,0.18)"); lg.addColorStop(1, "rgba(255,255,255,0)");
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lg; g.fillRect(gx - 120, STOP, 240, SH); g.restore();
    }
    shade(g, { top: 0.5, bottom: 0.6 });
    textBlock(g, sc.text, t, sc.dur);
  },
};

// ---------------- map (Google Maps listing callout) ----------------
const map = {
  async prep(sc) {
    const meta = JSON.parse(readFileSync("assets/captures/map/meta.json", "utf8"));
    const mw = meta.cols * 256, mh = meta.rows * 256;
    const raw = canvas(mw, mh), rg = raw.getContext("2d");
    for (let j = 0; j < meta.rows; j++) for (let i = 0; i < meta.cols; i++) {
      rg.drawImage(await img(`assets/captures/map/${meta.z}_${meta.x0 + i}_${meta.y0 + j}.png`), i * 256, j * 256);
    }
    const styled = canvas(mw, mh), sg = styled.getContext("2d");
    sg.filter = "grayscale(1) invert(1) brightness(0.85) contrast(1.25)";
    sg.drawImage(raw, 0, 0);
    sg.filter = "none";
    sg.globalCompositeOperation = "multiply";
    sg.fillStyle = "#d9b56a"; sg.fillRect(0, 0, mw, mh);
    sg.globalCompositeOperation = "source-over";
    sc.mapImgPath = styled;
    const s0 = Math.max(W / mw, H / mh), zmax = 1.45;
    const pw = Math.ceil(mw * s0 * zmax), ph = Math.ceil(mh * s0 * zmax);
    const c = canvas(pw, ph), cg = c.getContext("2d");
    cg.imageSmoothingQuality = "high";
    cg.drawImage(styled, 0, 0, pw, ph);
    sc.P = { c, pw, ph, zmax };
    sc.pin = [(meta.fx - meta.x0) / meta.cols, (meta.fy - meta.y0) / meta.rows];
  },
  draw(g, t, sc) {
    const d = sc.dur;
    const p = ease.inOutSine(clamp(t / d));
    const pl = drawPhoto(g, sc.P, p, { zoom: [1.0, 1.4], focus: [0.5, 0.5], focus2: sc.pin });
    g.fillStyle = "rgba(8,9,11,0.35)"; g.fillRect(0, 0, W, H);
    shade(g, { top: 0.85, bottom: 0.8, topEnd: 700 });
    const px = pl.x + sc.pin[0] * pl.dw, py = pl.y + sc.pin[1] * pl.dh;
    const out = clamp((d - t) / 0.28);
    g.save();
    g.globalAlpha = out;
    // pulse rings
    const drop = ease.outBack(prog(t, 1.05, 1.5));
    if (drop > 0) {
      for (let k = 0; k < 3; k++) {
        const q = ((t - 1.3 + k * 0.4) % 1.2) / 1.2;
        if (t < 1.3 || q < 0) continue;
        g.strokeStyle = `rgba(242,214,142,${0.6 * (1 - q)})`; g.lineWidth = 3;
        g.beginPath(); g.ellipse(px, py, 30 + 120 * q, (30 + 120 * q) * 0.45, 0, 0, Math.PI * 2); g.stroke();
      }
      // gold pin
      const yy = py - (1 - drop) * 300;
      g.save();
      g.translate(px, yy);
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(-18, -34, -52, -60, -52, -100);
      g.arc(0, -100, 52, Math.PI, 0);
      g.bezierCurveTo(52, -60, 18, -34, 0, 0);
      g.fillStyle = goldGrad(g, -160, 0); g.fill();
      g.shadowColor = "transparent";
      g.beginPath(); g.arc(0, -100, 30, 0, Math.PI * 2); g.fillStyle = "#101318"; g.fill();
      drawMark(g, 0, -100, 40);
      g.restore();
    }
    // search pill with typing
    const sa = ease.outCubic(prog(t, 0.1, 0.5));
    g.globalAlpha = sa * out;
    const q = "Nadeem Marbles", typed = q.slice(0, Math.round(q.length * prog(t, 0.35, 1.0)));
    roundRect(g, 90, 520 - (1 - sa) * 30, 900, 112, 56);
    g.fillStyle = "rgba(247,243,234,0.96)"; g.fill();
    g.strokeStyle = "#3a3a3a"; g.lineWidth = 5;
    g.beginPath(); g.arc(160, 570 - (1 - sa) * 30, 18, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(173, 583 - (1 - sa) * 30); g.lineTo(190, 600 - (1 - sa) * 30); g.stroke();
    const tw = drawText(g, typed, 220, 594 - (1 - sa) * 30, { font: "48px NMSansB", align: "left", fill: "#1b1d20" });
    if (Math.floor(t * 3) % 2 === 0 || t < 1.0) { g.fillStyle = "#1b1d20"; g.fillRect(226 + tw, 548, 3, 56); }
    // listing card
    const ca = ease.outCubic(prog(t, 1.4, 1.9));
    g.globalAlpha = ca * out;
    const cy = 1110 + (1 - ca) * 60;
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40;
    roundRect(g, 80, cy, 920, 200, 30);
    g.fillStyle = "rgba(12,14,18,0.9)"; g.fill();
    g.shadowColor = "transparent";
    g.strokeStyle = "rgba(242,214,142,0.6)"; g.lineWidth = 2; g.stroke();
    g.beginPath(); g.arc(178, cy + 100, 56, 0, Math.PI * 2); g.fillStyle = "#1a1d22"; g.fill();
    drawMark(g, 178, cy + 100, 70);
    drawText(g, "Nadeem Marbles", 262, cy + 92, { font: "62px NMSerif", align: "left", fill: IVORY });
    drawText(g, "Karachi  ·  Open 24/7", 264, cy + 150, { font: "34px NMSansB", align: "left", fill: GOLD_L });
    g.globalAlpha = 0.55 * out;
    drawText(g, "Map data © OpenStreetMap contributors", W - 40, H - 40, { font: "20px NMSansM", align: "right", fill: IVORY });
    g.restore();
    textBlock(g, { kicker: "FIND US ON", title: ["GOOGLE MAPS"], y: 250, size: 120, delay: 0.1 }, t, d);
  },
};

// ---------------- website ----------------
const website = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "blurdark", 1.1);
    sc.shot = await img("assets/captures/website-mobile.png");
  },
  draw(g, t, sc) {
    const d = sc.dur;
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    const glow = g.createRadialGradient(W / 2, 850, 0, W / 2, 850, 700);
    glow.addColorStop(0, "rgba(197,160,82,0.22)"); glow.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    const out = clamp((d - t) / 0.28);
    const a = ease.outCubic(prog(t, 0.0, 0.7));
    const pw = 540, ph = 1060, px = (W - pw) / 2, py = 300 + (1 - a) * 260 + Math.sin(t * 2) * 6;
    g.save();
    g.globalAlpha = a * out;
    g.translate(W / 2, py + ph / 2); g.rotate((1 - a) * -0.06); g.translate(-W / 2, -(py + ph / 2));
    g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 60; g.shadowOffsetY = 30;
    roundRect(g, px, py, pw, ph, 66); g.fillStyle = "#08090b"; g.fill();
    g.shadowColor = "transparent";
    g.strokeStyle = goldGrad(g, py, py + ph); g.lineWidth = 3; g.stroke();
    const sx = px + 16, sy = py + 16, sw = pw - 32, sh = ph - 32;
    g.save();
    roundRect(g, sx, sy, sw, sh, 52); g.clip();
    const sc2 = Math.max(sw / sc.shot.width, sh / sc.shot.height);
    const scroll = ease.inOutSine(prog(t, 0.8, d)) * Math.max(0, sc.shot.height * sc2 - sh);
    g.drawImage(sc.shot, sx + (sw - sc.shot.width * sc2) / 2, sy - scroll, sc.shot.width * sc2, sc.shot.height * sc2);
    const gl = g.createLinearGradient(sx, sy, sx + sw, sy + sh);
    gl.addColorStop(0, "rgba(255,255,255,0.10)"); gl.addColorStop(0.4, "rgba(255,255,255,0)");
    g.fillStyle = gl; g.fillRect(sx, sy, sw, sh);
    g.restore();
    roundRect(g, W / 2 - 60, sy + 14, 120, 30, 15); g.fillStyle = "#08090b"; g.fill();
    g.restore();
    // URL pill
    const ua = ease.outBack(prog(t, 0.45, 0.85));
    if (ua > 0) {
      g.save();
      g.globalAlpha = clamp(ua) * out;
      g.translate(W / 2, 1300); g.scale(ua, ua);
      const font = "42px NMSansXB", label = "nadeem-marble.vercel.app";
      const lw = textWidth(g, label, font) + 140;
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30;
      roundRect(g, -lw / 2, -52, lw, 104, 52); g.fillStyle = goldGrad(g, -52, 52); g.fill();
      g.shadowColor = "transparent";
      g.strokeStyle = "#14171b"; g.lineWidth = 3.5;
      const gx = -lw / 2 + 58;
      g.beginPath(); g.arc(gx, 0, 20, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(gx, 0, 9, 20, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(gx - 20, 0); g.lineTo(gx + 20, 0); g.stroke();
      drawText(g, label, gx + 38, 15, { font, align: "left", fill: "#14171b" });
      g.restore();
    }
    textBlock(g, { kicker: "VISIT OUR WEBSITE", title: [], y: 200, delay: 0.1 }, t, d);
  },
};

// ---------------- WhatsApp CTA ----------------
function waIcon(g, x, y, r) {
  g.save();
  g.translate(x, y);
  g.strokeStyle = "#fff"; g.lineWidth = r * 0.14;
  g.beginPath(); g.arc(0, 0, r, 0.75 * Math.PI, 0.65 * Math.PI); g.stroke();
  g.beginPath(); g.moveTo(Math.cos(0.65 * Math.PI) * r, Math.sin(0.65 * Math.PI) * r); g.lineTo(-r * 0.95, r * 1.05); g.lineTo(Math.cos(0.75 * Math.PI) * r, Math.sin(0.75 * Math.PI) * r); g.fillStyle = "#fff"; g.fill();
  g.beginPath();
  g.moveTo(-r * 0.38, -r * 0.42);
  g.quadraticCurveTo(-r * 0.5, r * 0.15, r * 0.05, r * 0.45);
  g.quadraticCurveTo(r * 0.35, r * 0.6, r * 0.45, r * 0.3);
  g.lineWidth = r * 0.22; g.lineCap = "round"; g.stroke();
  g.restore();
}
const whatsapp = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, "warm", 1.18); },
  draw(g, t, sc) {
    const d = sc.dur;
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.18, 1.0], focus: [0.6, 0.5] });
    shade(g, { top: 0.97, bottom: 0.85, topEnd: 1000, bottomStart: 980 });
    const tp = g.createLinearGradient(0, 0, 0, 720);
    tp.addColorStop(0, "rgba(5,6,8,0.92)"); tp.addColorStop(0.75, "rgba(5,6,8,0.88)"); tp.addColorStop(1, "rgba(5,6,8,0)");
    g.fillStyle = tp; g.fillRect(0, 0, W, 720);
    const out = clamp((d - t) / 0.28);
    const a = ease.outBack(prog(t, 0.3, 0.75));
    const cy = 1210;
    if (a > 0) {
      g.save();
      g.globalAlpha = clamp(a) * out;
      for (let k = 0; k < 2; k++) {
        const q = ((t - 0.8 + k * 0.5) % 1.0) / 1.0;
        if (t < 0.8) break;
        g.strokeStyle = `rgba(37,211,102,${0.7 * (1 - q)})`; g.lineWidth = 4;
        roundRect(g, 90 - q * 40, cy - 80 - q * 40, 900 + q * 80, 160 + q * 80, 80 + q * 40); g.stroke();
      }
      g.translate(W / 2, cy); g.scale(a, a); g.translate(-W / 2, -cy);
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 10;
      roundRect(g, 90, cy - 80, 900, 160, 80);
      const lg = g.createLinearGradient(0, cy - 80, 0, cy + 80);
      lg.addColorStop(0, "#36de78"); lg.addColorStop(1, "#18a64e");
      g.fillStyle = lg; g.fill();
      g.shadowColor = "transparent";
      waIcon(g, 190, cy, 44);
      const s = fitSize(g, "+92 316 4593747", "NMSansXB", 70, 700);
      drawText(g, "+92 316 4593747", 600, cy + 25, { font: `${s}px NMSansXB`, fill: "#ffffff" });
      g.restore();
    }
    textBlock(g, { kicker: "OPEN 24/7  ·  ALL OVER KARACHI", title: ["WHATSAPP", "NOW"], y: 240, size: 150, delay: 0.05 }, t, d);
  },
};

// ---------------- logo reveal ----------------
const logo = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "dark", 1.1);
    const L = 1000, im = await img("assets/brand/logo-nadeem-marbles.webp");
    const c = canvas(L, L), cg = c.getContext("2d");
    cg.imageSmoothingQuality = "high";
    cg.drawImage(im, 0, 0, L, L);
    cg.globalCompositeOperation = "destination-in";
    const rg = cg.createRadialGradient(L / 2, L / 2, L * 0.3, L / 2, L / 2, L * 0.5);
    rg.addColorStop(0, "rgba(0,0,0,1)"); rg.addColorStop(1, "rgba(0,0,0,0)");
    cg.fillStyle = rg; cg.fillRect(0, 0, L, L);
    sc.logo = c;
    sc.sweep = canvas(L, L);
    const r = rng(9);
    sc.sparks = Array.from({ length: 46 }, () => ({ a: r() * Math.PI * 2, v: 120 + r() * 520, s: 6 + r() * 18, d: 0.9 + r() * 1.4 }));
  },
  draw(g, t, sc) {
    const d = sc.dur, L = 1000, cx = W / 2, cy = 780;
    g.fillStyle = "#060708"; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.55;
    drawPhoto(g, sc.bg, clamp(t / d), { zoom: [1.0, 1.1] });
    g.globalAlpha = 1;
    const a = ease.outCubic(prog(t, 0.0, 1.0));
    const s = 1.14 - 0.14 * a + 0.02 * clamp(t / d);
    g.save();
    g.globalAlpha = a;
    g.translate(cx, cy); g.scale(s, s);
    if (a < 1) g.filter = `blur(${((1 - a) * 14).toFixed(1)}px)`;
    g.drawImage(sc.logo, -L / 2, -L / 2);
    g.filter = "none";
    // light sweep over the gold
    const sp = prog(t, 0.9, 1.9);
    if (sp > 0 && sp < 1) {
      const sw = sc.sweep.getContext("2d");
      sw.globalCompositeOperation = "source-over";
      sw.clearRect(0, 0, L, L);
      sw.drawImage(sc.logo, 0, 0);
      sw.globalCompositeOperation = "destination-in";
      const bx = lerp(-300, L + 300, ease.inOutSine(sp));
      const lg = sw.createLinearGradient(bx - 140, 0, bx + 140, L * 0.3);
      lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.5, "rgba(0,0,0,1)"); lg.addColorStop(1, "rgba(0,0,0,0)");
      sw.fillStyle = lg; sw.fillRect(0, 0, L, L);
      g.globalCompositeOperation = "lighter";
      g.globalAlpha = 0.9;
      g.drawImage(sc.sweep, -L / 2, -L / 2);
      g.globalCompositeOperation = "source-over";
    }
    g.restore();
    // sparks
    const dot = dotSprite();
    g.save();
    g.globalCompositeOperation = "lighter";
    for (const p of sc.sparks) {
      const k = t - 0.15;
      if (k < 0 || k > p.d) continue;
      const q = k / p.d;
      g.globalAlpha = (1 - q) * 0.9;
      const r = p.v * ease.outCubic(q);
      g.drawImage(dot, cx + Math.cos(p.a) * r - p.s / 2, cy + Math.sin(p.a) * r * 0.8 - p.s / 2 - 60 * q, p.s, p.s);
    }
    g.restore();
    // info lines
    const items = [
      [1.0, "TILES  |  MARBLE  |  QUALITY WORK", "34px NMSansB", 8, GOLD_L, 1330],
      [1.25, "WhatsApp  +92 316 4593747", "46px NMSansXB", 1, IVORY, 1440],
      [1.4, "nadeem-marble.vercel.app", "38px NMSansB", 1, "#e6dcc6", 1505],
      [1.55, "Find us on Google Maps: Nadeem Marbles", "30px NMSansM", 0, "#b8ad94", 1560],
    ];
    g.save();
    g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 16;
    for (const [t0, txt, font, tr, fill, y] of items) {
      const k = ease.outCubic(prog(t, t0, t0 + 0.5));
      if (k <= 0) continue;
      g.globalAlpha = k;
      drawText(g, txt, cx, y + (1 - k) * 24, { font, tracking: tr, fill });
    }
    const div = ease.outCubic(prog(t, 1.15, 1.6));
    g.globalAlpha = 1;
    g.fillStyle = GOLD; g.fillRect(cx - 80 * div, 1375, 160 * div, 2);
    if (sc.endTag) {
      g.globalAlpha = ease.outCubic(prog(t, 0.6, 1.2));
      drawText(g, sc.endTag, cx, 270, { font: "30px NMSansB", tracking: 8, fill: GOLD_L });
    }
    if (sc.jumma) {
      const j = ease.outCubic(prog(t, 0.6, 1.2));
      g.globalAlpha = j;
      g.font = "96px NMUrdu"; g.textAlign = "center"; g.direction = "rtl";
      g.fillStyle = goldGrad(g, 170, 300);
      g.fillText("جمعہ مبارک", cx, 300);
      g.direction = "ltr";
    }
    g.globalAlpha = 0.45 * ease.outCubic(prog(t, 1.8, 2.3));
    drawText(g, "Visuals are illustrative  ·  Map data © OpenStreetMap contributors", cx, H - 44, { font: "20px NMSansM", fill: IVORY });
    g.restore();
  },
};

export const SCENES = { photo, crack, polish, founder, counter, blueprint, swatches, map, website, whatsapp, logo, ...FRIDAY_SCENES, ...WEEKEND_SCENES, ...TUESDAY_SCENES, ...MVT_SCENES, ...WEEK1_SCENES, ...YOUNUS_SCENES, ...ALBUM_SCENES, ...DECO_SCENES, ...CLIP_SCENES, ...RECEIPT_SCENES, ...MYTH_SCENES, ...WEEKEND2_SCENES };

// Scene-specific sound design events (absolute times).
export function sceneSfx(sc) {
  const s = sc.start, d = sc.dur, ev = [...fridaySfx(sc), ...weekendSfx(sc), ...tuesdaySfx(sc), ...mvtSfx(sc), ...week1Sfx(sc), ...younusSfx(sc), ...albumSfx(sc), ...decoSfx(sc), ...receiptSfx(sc), ...mythSfx(sc), ...weekend2Sfx(sc), ...(sc.sfx || []).map((e) => ({ ...e, at: s + e.at }))];
  if (sc.tr === "zoom" || sc.tr === "whip" || sc.tr === "slide") ev.push({ type: "whoosh", at: s - 0.32, dur: 0.62, amp: sc.tr === "whip" ? 0.8 : 1 });
  if (sc.tr === "flash") ev.push({ type: "hit", at: s - 0.02, amp: 0.7 });
  if (sc.tr === "fade") ev.push({ type: "whoosh", at: s - 0.4, dur: 0.9, amp: 0.4 });
  switch (sc.type) {
    case "crack": ev.push({ type: "impact", at: s + 0.14, amp: 0.9 }, { type: "crack", at: s + 0.16, amp: 1 }); break;
    case "counter": for (const t of counterTimes()) ev.push({ type: "tick", at: s + t, amp: 0.8 }); ev.push({ type: "pop", at: s + 1.3, amp: 1 }); break;
    case "blueprint": ev.push({ type: "beep", at: s + d * 0.06 }, { type: "beep", at: s + d * 0.34 }, { type: "whoosh", at: s + d * 0.6, dur: d * 0.3, amp: 0.45 }); break;
    case "polish": ev.push({ type: "whoosh", at: s + d * 0.12, dur: d * 0.5, amp: 0.5 }, { type: "shimmer", at: s + d * 0.62, amp: 0.8 }); break;
    case "map": {
      for (let k = 0; k < 14; k++) ev.push({ type: "tick", at: s + 0.35 + (0.65 * k) / 14, amp: 0.55 });
      ev.push({ type: "pop", at: s + 1.35, amp: 1 });
      break;
    }
    case "website": ev.push({ type: "pop", at: s + 0.5 }); break;
    case "whatsapp": ev.push({ type: "ding", at: s + 0.4 }); break;
    case "logo": ev.push({ type: "riser", at: s - 1.5, dur: 1.5, amp: 0.8 }, { type: "impact", at: s + 0.02, amp: 1 }, { type: "shimmer", at: s + 0.95, amp: 1 }); break;
  }
  return ev;
}
