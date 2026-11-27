// Scenes for the Friday special reel: Jumma greeting, "5 common problems" countdown,
// engagement card, solution reveal, Muhammad Hassan intro, website demo and Google review guide.
import { readFileSync } from "node:fs";
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, img, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, fitSize, goldGrad, drawMark, roundRect,
} from "./gfx.mjs";

const camP = (t, sc) => ease.inOutSine(clamp(t / sc.dur));
const outA = (t, sc, d = 0.28) => clamp((sc.dur - t) / d);
const RED = "#e5383b";

function shadowOn(g, blur = 24, a = 0.7) { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = blur; g.shadowOffsetY = 4; }
function shadowOff(g) { g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0; }

// ---------- shared overlay for the five problem scenes ----------
export function problemOverlay(g, t, sc) {
  const { n, title } = sc.problem;
  const total = sc.problem.total ?? 5, kicker = sc.problem.kicker ?? "5 COMMON PROBLEMS", stamp = sc.problem.stamp ?? "PROBLEM";
  const out = outA(t, sc, 0.22);
  g.save();
  // progress dots
  for (let i = 1; i <= total; i++) {
    const x = W / 2 + (i - (total + 1) / 2) * 40, y = 214;
    g.globalAlpha = out;
    g.beginPath(); g.arc(x, y, i === n ? 9 : 6, 0, Math.PI * 2);
    if (i <= n) { g.fillStyle = i === n ? GOLD_L : GOLD; g.fill(); }
    else { g.strokeStyle = "rgba(242,214,142,0.6)"; g.lineWidth = 2; g.stroke(); }
  }
  shadowOn(g, 26);
  const k0 = ease.outCubic(prog(t, 0.0, 0.35));
  g.globalAlpha = k0 * out;
  drawText(g, kicker, W / 2, 278, { font: "30px NMSansB", tracking: 7, fill: GOLD_L });
  // number badge
  const b = ease.outBack(prog(t, 0.02, 0.4));
  g.save();
  g.globalAlpha = clamp(b) * out;
  g.translate(W / 2, 390); g.scale(b, b);
  g.beginPath(); g.arc(0, 0, 74, 0, Math.PI * 2); g.fillStyle = "rgba(10,12,15,0.88)"; g.fill();
  shadowOff(g);
  g.strokeStyle = GOLD_L; g.lineWidth = 4; g.stroke();
  drawText(g, String(n), 0, 40, { font: "118px NMSerif", fill: goldGrad(g, -60, 40) });
  g.restore();
  // title
  const k1 = ease.outCubic(prog(t, 0.12, 0.55));
  g.globalAlpha = k1 * out;
  const s = fitSize(g, title, "NMSerif", 124, 980, 2);
  drawText(g, title, W / 2, 590 + (1 - k1) * 40, { font: `${s}px NMSerif`, tracking: 2, fill: IVORY });
  // red stamp
  const st = prog(t, 0.45, 0.7);
  if (st > 0) {
    const sc2 = lerp(1.9, 1, ease.outBack(st));
    g.save();
    g.globalAlpha = clamp(st * 3) * out;
    g.translate(W / 2, 690); g.rotate(-0.07); g.scale(sc2, sc2);
    roundRect(g, -175, -40, 350, 80, 40); g.fillStyle = RED; g.fill();
    shadowOff(g);
    g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round";
    g.beginPath(); g.moveTo(-138, -14); g.lineTo(-110, 14); g.moveTo(-110, -14); g.lineTo(-138, 14); g.stroke();
    drawText(g, stamp, 30, 14, { font: "38px NMSansXB", tracking: 3, fill: "#fff" });
    g.restore();
  }
  g.restore();
}

// ---------- Jumma Mubarak ----------
function star8(g, cx, cy, r) {
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.62 : r;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.closePath();
}
const jumma = {
  async prep(sc) { sc.P = await prepPhoto("assets/photos/institutional-arches.webp", "warm", 1.14); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.14, 1.0], focus: [0.5, 0.45] });
    g.fillStyle = "rgba(6,7,9,0.45)"; g.fillRect(0, 0, W, H);
    const rg = g.createRadialGradient(W / 2, 900, 0, W / 2, 900, 700);
    rg.addColorStop(0, "rgba(255,210,130,0.22)"); rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    const out = outA(t, sc);
    g.save();
    g.globalAlpha = 0.45 * out * ease.outCubic(prog(t, 0, 0.6));
    g.translate(W / 2, 880); g.rotate(t * 0.15); g.translate(-W / 2, -880);
    g.strokeStyle = GOLD_L; g.lineWidth = 2.5;
    star8(g, W / 2, 880, 400); g.stroke();
    g.lineWidth = 1.5; star8(g, W / 2, 880, 330); g.stroke();
    g.restore();
    // Urdu calligraphy, revealed right to left
    const rv = ease.inOutSine(prog(t, 0.15, 1.0));
    g.save();
    g.globalAlpha = out;
    g.beginPath(); g.rect(W - (W + 40) * rv, 600, (W + 40) * rv, 420); g.clip();
    shadowOn(g, 30);
    g.font = "200px NMUrdu"; g.textAlign = "center"; g.direction = "rtl";
    g.fillStyle = goldGrad(g, 720, 980);
    g.fillText("جمعہ مبارک", W / 2, 960);
    g.restore();
    g.save();
    shadowOn(g, 20);
    const a = ease.outCubic(prog(t, 0.7, 1.2));
    g.globalAlpha = a * out;
    drawText(g, "JUMMA MUBARAK", W / 2, 1120 + (1 - a) * 20, { font: "42px NMSansB", tracking: 14, fill: IVORY });
    const b = ease.outCubic(prog(t, 0.9, 1.4));
    g.globalAlpha = b * out;
    drawText(g, "from Nadeem Marbles", W / 2, 1180, { font: "32px NMSansM", fill: GOLD_L });
    // hook teaser
    const c = ease.outBack(prog(t, 1.2, 1.6));
    if (c > 0) {
      g.globalAlpha = clamp(c) * out;
      g.translate(W / 2, 1300); g.scale(c * (1 + 0.03 * Math.sin(t * 8)), c * (1 + 0.03 * Math.sin(t * 8)));
      const label = "NEXT: 5 COMMON HOME PROBLEMS";
      const lw = textWidth(g, label, "32px NMSansXB", 3) + 80;
      roundRect(g, -lw / 2, -38, lw, 76, 38); g.fillStyle = "rgba(10,12,15,0.8)"; g.fill();
      g.strokeStyle = GOLD_L; g.lineWidth = 2; g.stroke();
      drawText(g, label, 0, 12, { font: "32px NMSansXB", tracking: 3, fill: GOLD_L });
    }
    g.restore();
  },
};

// ---------- "5 common problems" title ----------
const listTitle = {
  async prep(sc) { sc.P = await prepPhoto("assets/photos/marble-black-nero.webp", "dark", 1.15); },
  draw(g, t, sc) {
    const slam = 0.28;
    const sh = t > slam ? Math.exp(-(t - slam) * 10) * 18 : 0;
    g.save();
    g.translate(Math.sin(t * 87) * sh, Math.cos(t * 71) * sh);
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.15, 1.02] });
    g.save();
    g.globalAlpha = 0.18;
    g.strokeStyle = GOLD_L; g.lineWidth = 2;
    const off = (t * 40) % 160;
    g.translate(W / 2, H / 2); g.rotate(Math.PI / 4); g.translate(-W, -H);
    for (let x = -off; x < W * 2; x += 160) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H * 2); g.stroke(); }
    for (let y = -off; y < H * 2; y += 160) { g.beginPath(); g.moveTo(0, y); g.lineTo(W * 2, y); g.stroke(); }
    g.restore();
    const out = outA(t, sc);
    g.save();
    shadowOn(g, 40, 0.8);
    const a = ease.outCubic(prog(t, 0.0, 0.3));
    g.globalAlpha = a * out;
    drawText(g, sc.kicker ?? "IN KARACHI HOMES", W / 2, 380, { font: "36px NMSansB", tracking: 10, fill: GOLD_L });
    const s = t < slam ? lerp(3, 1, ease.inCubic(prog(t, 0, slam))) : 1 + 0.06 * Math.exp(-(t - slam) * 8);
    g.globalAlpha = clamp(t / 0.1) * out;
    g.translate(W / 2, 760); g.scale(s, s);
    drawText(g, sc.big ?? "5", 0, 150, { font: "600px NMSerif", fill: goldGrad(g, -280, 200) });
    g.restore();
    g.save();
    shadowOn(g, 30, 0.8);
    const b = ease.outCubic(prog(t, 0.4, 0.85));
    g.globalAlpha = b * out;
    drawText(g, sc.line1 ?? "COMMON PROBLEMS", W / 2, 1180 + (1 - b) * 30, { font: `${fitSize(g, sc.line1 ?? "COMMON PROBLEMS", "NMSerif", 112, 980, 2)}px NMSerif`, tracking: 2, fill: IVORY });
    const c = ease.outCubic(prog(t, 0.6, 1.05));
    g.globalAlpha = c * out;
    drawText(g, sc.line2 ?? "Is one of them in your home?", W / 2, 1262, { font: "40px NMSansB", fill: GOLD_L });
    g.restore();
    if (t > slam) {
      const f = Math.exp(-(t - slam) * 9);
      g.fillStyle = `rgba(255,240,200,${0.5 * f})`; g.fillRect(0, 0, W, H);
    }
    g.restore();
  },
};

// ---------- problem 2: hollow tile ----------
const KNOCKS = [0.55, 0.95];
const hollow = {
  async prep(sc) {
    sc.tex = await prepPhoto("assets/photos/marble-white-veined.webp", "cold", 1, 1100, 1500);
    sc.bg = await prepPhoto("assets/photos/white-tiles-grout-lines.webp", "gritty", 1.1);
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    g.fillStyle = "rgba(8,9,11,0.55)"; g.fillRect(0, 0, W, H);
    const T = 320, J = 8, x0 = 52, y0 = 790;
    const lift = clamp(prog(t, KNOCKS[0], KNOCKS[0] + 0.15) * 0.5 + prog(t, KNOCKS[1], KNOCKS[1] + 0.2) * 0.5);
    const bump = KNOCKS.reduce((s, k) => s + (t > k ? Math.exp(-(t - k) * 10) : 0), 0);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
      const x = x0 + i * (T + J), y = y0 + j * (T + J);
      const hot = i === 1 && j === 1;
      g.save();
      if (hot) {
        const s = 1 + 0.05 * lift + 0.03 * bump;
        g.translate(x + T / 2, y + T / 2); g.rotate(-0.05 * lift); g.scale(s, s); g.translate(-(x + T / 2), -(y + T / 2));
        g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 20 + 30 * lift; g.shadowOffsetY = 6 + 22 * lift;
      }
      g.drawImage(sc.tex.c, (i * 350) % 700, (j * 330) % 1100, T, T, x, y, T, T);
      if (hot) {
        shadowOff(g);
        g.strokeStyle = `rgba(229,56,59,${0.9 * lift})`; g.lineWidth = 6;
        g.strokeRect(x + 3, y + 3, T - 6, T - 6);
      }
      g.restore();
    }
    const cx = x0 + T + J + T / 2, cy = y0 + T + J + T / 2;
    KNOCKS.forEach((k, idx) => {
      const q = prog(t, k, k + 0.6);
      if (q <= 0 || q >= 1) return;
      for (let r = 0; r < 3; r++) {
        const qq = clamp(q - r * 0.12);
        g.strokeStyle = `rgba(242,214,142,${0.8 * (1 - qq)})`; g.lineWidth = 4;
        g.beginPath(); g.arc(cx, cy, 60 + 260 * qq, 0, Math.PI * 2); g.stroke();
      }
      const p = ease.outBack(prog(t, k, k + 0.2));
      g.save();
      g.globalAlpha = clamp(1.6 - q * 1.6);
      g.translate(idx ? 300 : 790, idx ? 1000 : 1040); g.rotate(idx ? -0.15 : 0.12); g.scale(p, p);
      drawText(g, "THAK!", 0, 0, { font: "92px NMSansXB", fill: GOLD_L, stroke: "#111", strokeW: 12 });
      g.restore();
    });
    shade(g, { top: 0.85, bottom: 0.4, topEnd: 780 });
  },
};

// ---------- problem 3: uneven levels (cross-section + spirit level) ----------
const OFFS = [0, -16, 10, -22, 6, 14];
const level = {
  async prep(sc) {
    sc.tex = await prepPhoto("assets/photos/marble-grey-veined.webp", "warm", 1, 1000, 200);
    sc.bg = await prepPhoto("assets/photos/install-large-format-tiles.webp", "dark", 1.1);
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    g.fillStyle = "rgba(8,9,11,0.6)"; g.fillRect(0, 0, W, H);
    const base = 1250, tw = 150, gap = 6, xs = (W - (6 * tw + 5 * gap)) / 2;
    const k = ease.outCubic(prog(t, 0.05, 0.5));
    // slab
    g.fillStyle = "#5a5853"; g.fillRect(40, base, W - 80, 90);
    g.fillStyle = "rgba(255,255,255,0.06)";
    for (let i = 0; i < 40; i++) g.fillRect(50 + ((i * 137) % (W - 100)), base + 10 + ((i * 53) % 70), 6, 4);
    const tops = OFFS.map((o) => base - 60 + o * k * 1.6);
    tops.forEach((top, i) => {
      const x = xs + i * (tw + gap);
      g.fillStyle = "#8d877b"; g.fillRect(x - 2, top + 40, tw + 4, base - top - 40);
      g.drawImage(sc.tex.c, i * 150, 0, tw, 40, x, top, tw, 40);
      g.fillStyle = "rgba(242,214,142,0.8)"; g.fillRect(x, top, tw, 2);
    });
    // spirit level resting on the highest tiles
    const la = ease.outCubic(prog(t, 0.35, 0.7));
    if (la > 0) {
      const ang = -0.045 + 0.025 * Math.sin(t * 9) * Math.exp(-(t - 0.5) * 3);
      const ly = Math.min(...tops) - 70 - (1 - la) * 300;
      g.save();
      g.globalAlpha = la;
      g.translate(W / 2, ly + 30); g.rotate(ang);
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
      roundRect(g, -380, -30, 760, 60, 12); g.fillStyle = goldGrad(g, -30, 30); g.fill();
      shadowOff(g);
      roundRect(g, -90, -18, 180, 36, 18); g.fillStyle = "#c9f2b4"; g.fill();
      g.strokeStyle = "#2b3a24"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#2b3a24"; g.fillRect(-26, -18, 3, 36); g.fillRect(23, -18, 3, 36);
      const bx = clamp(-ang * 1800, -68, 68);
      g.beginPath(); g.ellipse(bx, 0, 18, 12, 0, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.95)"; g.fill();
      g.restore();
    }
    // red annotations
    const ra = ease.outCubic(prog(t, 0.95, 1.3));
    if (ra > 0) {
      const hi = Math.min(...tops), lo = Math.max(...tops);
      g.save();
      g.globalAlpha = ra;
      g.strokeStyle = RED; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.beginPath(); g.moveTo(80, hi); g.lineTo(W - 80, hi); g.moveTo(80, lo); g.lineTo(W - 80, lo); g.stroke();
      g.setLineDash([]);
      roundRect(g, W - 300, hi - 120, 220, 64, 32); g.fillStyle = RED; g.fill();
      drawText(g, "NOT LEVEL", W - 190, hi - 76, { font: "32px NMSansXB", fill: "#fff" });
      g.restore();
    }
    shade(g, { top: 0.85, bottom: 0.4, topEnd: 780 });
  },
};

// ---------- problem 4: water pooling ----------
const DROPS = [0.35, 0.85, 1.35, 1.85];
const water = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, "cold", 1.12); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.12, 1.0], focus: [0.45, 0.7] });
    g.fillStyle = "rgba(8,9,11,0.3)"; g.fillRect(0, 0, W, H);
    const px = 470, py = 1150, grow = ease.outCubic(prog(t, 0.1, 1.0));
    g.save();
    const rg = g.createRadialGradient(px, py, 0, px, py, 360 * grow + 1);
    rg.addColorStop(0, "rgba(170,210,235,0.55)"); rg.addColorStop(0.8, "rgba(140,190,225,0.35)"); rg.addColorStop(1, "rgba(140,190,225,0)");
    g.fillStyle = rg;
    g.beginPath(); g.ellipse(px, py, 360 * grow + 1, 120 * grow + 1, 0, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = "lighter";
    g.fillStyle = "rgba(255,255,255,0.18)";
    g.beginPath(); g.ellipse(px - 80, py - 30, 120 * grow + 1, 18 * grow + 1, -0.1, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = "source-over";
    for (const d of DROPS) {
      const q = prog(t, d, d + 0.9);
      if (q <= 0 || q >= 1) continue;
      g.strokeStyle = `rgba(230,245,255,${0.75 * (1 - q)})`; g.lineWidth = 3;
      g.beginPath(); g.ellipse(px + (d * 97) % 120 - 60, py, 20 + 220 * q, (20 + 220 * q) * 0.33, 0, 0, Math.PI * 2); g.stroke();
    }
    // drain the water never reaches
    const dx = 860, dy = 1300;
    g.beginPath(); g.ellipse(dx, dy, 60, 22, 0, 0, Math.PI * 2); g.fillStyle = "#9aa0a6"; g.fill();
    g.strokeStyle = "#555"; g.lineWidth = 3;
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(dx + i * 18, dy - 16); g.lineTo(dx + i * 18, dy + 16); g.stroke(); }
    const aa = ease.outCubic(prog(t, 0.9, 1.3));
    if (aa > 0) {
      g.globalAlpha = aa;
      g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([16, 12]);
      g.beginPath(); g.moveTo(px + 200, py + 30); g.quadraticCurveTo(760, py + 120, dx - 70, dy - 10); g.stroke();
      g.setLineDash([]);
      roundRect(g, 600, 1010, 380, 64, 32); g.fillStyle = RED; g.fill();
      drawText(g, "WRONG SLOPE", 790, 1054, { font: "32px NMSansXB", tracking: 2, fill: "#fff" });
    }
    g.restore();
    shade(g, { top: 0.88, bottom: 0.4, topEnd: 800 });
  },
};

// ---------- problem 5: dull, scratched marble ----------
const scratch = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, "dull", 1.12);
    const r = rng(17);
    sc.lines = Array.from({ length: 34 }, () => {
      const x = r() * W, y = 820 + r() * 1000, a = (r() - 0.5) * 1.2 + (r() < 0.5 ? 0 : Math.PI), l = 80 + r() * 320;
      return { x, y, a, l, w: 1 + r() * 1.8, d: r() * 0.8, bend: (r() - 0.5) * 60 };
    });
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.12, 1.0], focus: [0.5, 0.6] });
    g.fillStyle = "rgba(190,185,175,0.1)"; g.fillRect(0, 0, W, H);
    for (const s of sc.lines) {
      const k = ease.outCubic(prog(t, 0.15 + s.d, 0.55 + s.d));
      if (k <= 0) continue;
      const ex = s.x + Math.cos(s.a) * s.l * k, ey = s.y + Math.sin(s.a) * s.l * k;
      g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = s.w;
      g.beginPath(); g.moveTo(s.x, s.y); g.quadraticCurveTo((s.x + ex) / 2 + s.bend * k, (s.y + ey) / 2, ex, ey); g.stroke();
    }
    shade(g, { top: 0.88, bottom: 0.4, topEnd: 800 });
  },
};

// ---------- engagement: which problem is yours? ----------
const CARDS = [
  ["white-tiles-grout-lines", "CRACKED"], ["marble-white-veined", "HOLLOW"], ["install-large-format-tiles", "UNEVEN"],
  ["sample-bathroom-plain", "WATER"], ["floor-polished-marble", "DULL"],
];
const CS = 300, CPOS = [[60, 560], [390, 560], [720, 560], [225, 900], [555, 900]];
const engage = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "blurdark", 1.1);
    sc.cards = [];
    for (const [i, [f, label]] of CARDS.entries()) {
      const P = await prepPhoto(`assets/photos/${f}.webp`, i === 4 ? "dull" : "cold", 1, CS, CS);
      const c = canvas(CS, CS), cg = c.getContext("2d");
      roundRect(cg, 0, 0, CS, CS, 26); cg.clip();
      cg.drawImage(P.c, (CS - P.pw) / 2, (CS - P.ph) / 2);
      const lg = cg.createLinearGradient(0, CS * 0.45, 0, CS);
      lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.85)");
      cg.fillStyle = lg; cg.fillRect(0, 0, CS, CS);
      drawText(cg, label, CS / 2, CS - 30, { font: "32px NMSansXB", tracking: 4, fill: IVORY });
      cg.beginPath(); cg.arc(46, 46, 30, 0, Math.PI * 2); cg.fillStyle = "rgba(10,12,15,0.85)"; cg.fill();
      cg.strokeStyle = GOLD_L; cg.lineWidth = 3; cg.stroke();
      drawText(cg, String(i + 1), 46, 62, { font: "46px NMSerif", fill: GOLD_L });
      sc.cards.push(c);
    }
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.0, 1.1] });
    const out = outA(t, sc);
    const hl = t > 1.0 ? Math.floor((t - 1.0) / 0.35) % 5 : -1;
    sc.cards.forEach((c, i) => {
      const a = ease.outBack(prog(t, 0.15 + i * 0.1, 0.5 + i * 0.1));
      if (a <= 0) return;
      const [x, y] = CPOS[i];
      g.save();
      g.globalAlpha = clamp(a) * out;
      const s = a * (hl === i ? 1.06 : 1);
      g.translate(x + CS / 2, y + CS / 2); g.scale(s, s); g.translate(-(x + CS / 2), -(y + CS / 2));
      g.shadowColor = hl === i ? GOLD : "rgba(0,0,0,0.7)"; g.shadowBlur = hl === i ? 40 : 30;
      g.drawImage(c, x, y);
      shadowOff(g);
      roundRect(g, x, y, CS, CS, 26);
      g.strokeStyle = hl === i ? GOLD_L : "rgba(242,214,142,0.5)"; g.lineWidth = hl === i ? 5 : 2; g.stroke();
      g.restore();
    });
    // comment pill
    const p = ease.outBack(prog(t, 0.8, 1.2));
    if (p > 0) {
      g.save();
      g.globalAlpha = clamp(p) * out;
      const pul = 1 + 0.035 * Math.sin(t * 7);
      g.translate(W / 2, 1300); g.scale(p * pul, p * pul);
      const label = "Comment 1, 2, 3, 4 or 5";
      const lw = textWidth(g, label, "42px NMSansXB") + 150;
      shadowOn(g, 30);
      roundRect(g, -lw / 2, -52, lw, 104, 52); g.fillStyle = "#f7f3ea"; g.fill();
      shadowOff(g);
      const bx = -lw / 2 + 62;
      roundRect(g, bx - 26, -22, 52, 38, 10); g.fillStyle = "#14171b"; g.fill();
      g.beginPath(); g.moveTo(bx - 10, 14); g.lineTo(bx - 18, 30); g.lineTo(bx + 4, 14); g.fill();
      drawText(g, label, bx + 50, 15, { font: "42px NMSansXB", align: "left", fill: "#14171b" });
      g.restore();
    }
    textBlock(g, { kicker: "YOUR TURN", title: ["WHICH ONE IS", "YOURS?"], y: 220, size: 104, delay: 0.05 }, t, sc.dur);
  },
};

// ---------- solution: logo tiles assemble ----------
const TILEDEF = [[50, 26, true, -1, -1], [26, 50, false, -1, 1], [74, 50, true, 1, -1], [50, 74, true, 1, 1]];
const solution = {
  async prep(sc) { sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "dark", 1.1); },
  draw(g, t, sc) {
    g.fillStyle = "#060708"; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.6; drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] }); g.globalAlpha = 1;
    const out = outA(t, sc);
    const cx = W / 2, cy = 800, size = 360, k = size / 100;
    g.save();
    g.globalAlpha = out;
    TILEDEF.forEach(([x, y, solid, sx, sy], i) => {
      const a = ease.outCubic(prog(t, 0.05 + i * 0.07, 0.55 + i * 0.07));
      const ox = (1 - a) * sx * 700, oy = (1 - a) * sy * 900, rot = (1 - a) * sx * 2.2;
      const px = cx + (x - 50) * k + ox, py = cy + (y - 50) * k + oy;
      g.save();
      g.translate(px, py); g.rotate(rot);
      g.beginPath(); g.moveTo(0, -22 * k); g.lineTo(22 * k, 0); g.lineTo(0, 22 * k); g.lineTo(-22 * k, 0); g.closePath();
      g.shadowColor = GOLD; g.shadowBlur = 30 * a;
      if (solid) { g.fillStyle = goldGrad(g, -22 * k, 22 * k); g.fill(); }
      else { g.strokeStyle = GOLD_L; g.lineWidth = 2.5 * k; g.stroke(); }
      g.restore();
    });
    const fl = prog(t, 0.75, 1.3);
    if (fl > 0 && fl < 1) {
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, 600 * fl + 1);
      rg.addColorStop(0, `rgba(255,230,170,${0.5 * (1 - fl)})`); rg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = rg; g.fillRect(0, 0, W, H);
    }
    shadowOn(g, 24);
    const a = ease.outCubic(prog(t, 0.7, 1.1));
    g.globalAlpha = a * out;
    drawText(g, "THE SOLUTION", cx, 1110 + (1 - a) * 24, { font: "34px NMSansB", tracking: 12, fill: GOLD_L });
    const b = ease.outCubic(prog(t, 0.85, 1.25));
    g.globalAlpha = b * out;
    drawText(g, "NADEEM MARBLES", cx, 1230 + (1 - b) * 30, { font: `${fitSize(g, "NADEEM MARBLES", "NMSerif", 120, 980, 3)}px NMSerif`, tracking: 3, fill: goldGrad(g, 1130, 1240) });
    g.restore();
  },
};

// ---------- Muhammad Hassan intro ----------
const CARD = 820, CX0 = (W - CARD) / 2, CY0 = 240;
async function hassanBg(sc) { sc.bg = await prepPhoto(sc.photo, "blurdark", 1.1); }
function drawHassanCrop(g, im, x, y, w, h, zoom = 1) {
  // source crop excludes the bottom-right watermark of the supplied photo
  const sw = 860 / zoom, sh = 860 / zoom, sx = 20 + (860 - sw) * 0.5, sy = (860 - sh) * 0.35;
  g.drawImage(im, sx, sy, sw, sh, x, y, w, h);
}
const hassan = {
  async prep(sc) { await hassanBg(sc); sc.im = await img(sc.photo); },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    const out = outA(t, sc);
    const a = ease.outCubic(prog(t, 0.0, 0.6));
    g.save();
    g.globalAlpha = a * out;
    const y = CY0 + (1 - a) * 80;
    shadowOn(g, 60, 0.8);
    roundRect(g, CX0, y, CARD, CARD, 40); g.fillStyle = "#000"; g.fill();
    shadowOff(g);
    g.save();
    roundRect(g, CX0, y, CARD, CARD, 40); g.clip();
    drawHassanCrop(g, sc.im, CX0, y, CARD, CARD, 1 + 0.08 * clamp(t / sc.dur));
    const lg = g.createLinearGradient(0, y + CARD * 0.6, 0, y + CARD);
    lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,0.55)");
    g.fillStyle = lg; g.fillRect(CX0, y, CARD, CARD);
    g.restore();
    roundRect(g, CX0, y, CARD, CARD, 40); g.strokeStyle = goldGrad(g, y, y + CARD); g.lineWidth = 4; g.stroke();
    // "built the website" chip
    const c = ease.outBack(prog(t, 1.0, 1.4));
    if (c > 0) {
      g.save();
      g.globalAlpha = clamp(c) * out;
      g.translate(CX0 + CARD - 40, y + CARD - 50); g.scale(c, c);
      const label = "</>  BUILT OUR WEBSITE";
      const lw = textWidth(g, label, "30px NMSansXB", 2) + 60;
      roundRect(g, -lw, -34, lw, 68, 34); g.fillStyle = goldGrad(g, -34, 34); g.fill();
      drawText(g, label, -lw / 2, 11, { font: "30px NMSansXB", tracking: 2, fill: "#14171b" });
      g.restore();
    }
    g.restore();
    g.save();
    shadowOn(g, 24);
    const k1 = ease.outCubic(prog(t, 0.35, 0.8)), k2 = ease.outCubic(prog(t, 0.5, 0.95)), k3 = ease.outCubic(prog(t, 0.7, 1.15));
    g.globalAlpha = k1 * out;
    drawText(g, "MEET THE DEVELOPER", W / 2, 1140, { font: "30px NMSansB", tracking: 8, fill: GOLD_L });
    g.globalAlpha = k2 * out;
    drawText(g, "MUHAMMAD HASSAN", W / 2, 1240 + (1 - k2) * 30, { font: `${fitSize(g, "MUHAMMAD HASSAN", "NMSerif", 104, 960, 3)}px NMSerif`, tracking: 3, fill: IVORY });
    g.globalAlpha = k3 * out;
    drawText(g, "Full Stack Developer  ·  Son of the founder", W / 2, 1302, { font: `${fitSize(g, "Full Stack Developer  ·  Son of the founder", "NMSansB", 36, 960)}px NMSansB`, fill: "#e8dcc4" });
    g.restore();
  },
};

function pip(g, im, x, y, r, a, label) {
  if (a <= 0) return;
  g.save();
  g.globalAlpha = a;
  shadowOn(g, 30, 0.7);
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = "#000"; g.fill();
  shadowOff(g);
  g.save();
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  drawHassanCrop(g, im, x - r * 1.25, y - r * 1.05, r * 2.5, r * 2.5, 1.35);
  g.restore();
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.strokeStyle = GOLD_L; g.lineWidth = 5; g.stroke();
  if (label) {
    const lw = textWidth(g, label, "24px NMSansXB", 2) + 36;
    roundRect(g, x - lw / 2, y + r - 18, lw, 44, 22); g.fillStyle = goldGrad(g, y + r - 18, y + r + 26); g.fill();
    drawText(g, label, x, y + r + 12, { font: "24px NMSansXB", tracking: 2, fill: "#14171b" });
  }
  g.restore();
}

function cursorAt(g, x, y, click) {
  if (click > 0 && click < 1) {
    g.strokeStyle = `rgba(242,214,142,${1 - click})`; g.lineWidth = 4;
    g.beginPath(); g.arc(x, y, 14 + 50 * click, 0, Math.PI * 2); g.stroke();
  }
  g.save();
  g.translate(x, y);
  shadowOn(g, 10, 0.6);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 44); g.lineTo(11, 33); g.lineTo(20, 52); g.lineTo(28, 48); g.lineTo(19, 30); g.lineTo(34, 30); g.closePath();
  g.fillStyle = "#fff"; g.fill(); shadowOff(g);
  g.strokeStyle = "#111"; g.lineWidth = 2.5; g.stroke();
  g.restore();
}

function callout(g, x, y, label, a) {
  if (a <= 0) return;
  g.save();
  g.globalAlpha = clamp(a);
  g.translate(x, y); g.scale(a, a);
  const lw = textWidth(g, label, "30px NMSansXB", 2) + 48;
  shadowOn(g, 20, 0.7);
  roundRect(g, -lw / 2, -30, lw, 60, 30); g.fillStyle = goldGrad(g, -30, 30); g.fill();
  shadowOff(g);
  drawText(g, label, 0, 11, { font: "30px NMSansXB", tracking: 2, fill: "#14171b" });
  g.restore();
}

// ---------- website demo on a computer ----------
const SX = 60, SY = 470, SWD = 960, SHT = 640, CH = 40, SCALE = SWD / 2160;
const WEB_TARGETS = [
  { at: 0.46, x: 770, y: 54, label: "SERVICES", lx: 0, ly: 80 },
  { at: 0.62, x: 1895, y: 54, label: "GET A QUOTE", lx: -60, ly: 80 },
  { at: 0.79, x: 2082, y: 1272, label: "WHATSAPP", lx: -190, ly: -20 },
];
const web = {
  async prep(sc) { await hassanBg(sc); sc.im = await img(sc.photo); sc.shot = await img("assets/captures/website-desktop.png"); },
  draw(g, t, sc) {
    const d = sc.dur, f = t / d;
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    const out = outA(t, sc);
    const a = ease.outCubic(prog(t, 0, 0.5));
    g.save();
    g.globalAlpha = a * out;
    g.translate(0, (1 - a) * 120);
    // monitor
    shadowOn(g, 60, 0.8);
    roundRect(g, SX - 22, SY - 22, SWD + 44, SHT + 44, 26); g.fillStyle = "#0b0c0e"; g.fill();
    shadowOff(g);
    g.strokeStyle = "rgba(242,214,142,0.55)"; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#1a1c20";
    g.beginPath(); g.moveTo(W / 2 - 70, SY + SHT + 22); g.lineTo(W / 2 + 70, SY + SHT + 22); g.lineTo(W / 2 + 100, SY + SHT + 110); g.lineTo(W / 2 - 100, SY + SHT + 110); g.closePath(); g.fill();
    roundRect(g, W / 2 - 220, SY + SHT + 104, 440, 22, 11); g.fill();
    // browser chrome
    g.save();
    g.beginPath(); g.rect(SX, SY, SWD, SHT); g.clip();
    g.fillStyle = "#26282c"; g.fillRect(SX, SY, SWD, CH);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => { g.beginPath(); g.arc(SX + 22 + i * 22, SY + 20, 7, 0, Math.PI * 2); g.fillStyle = c; g.fill(); });
    roundRect(g, SX + 100, SY + 7, SWD - 130, 26, 13); g.fillStyle = "#3a3d42"; g.fill();
    const url = "nadeem-marble.vercel.app";
    const typed = url.slice(0, Math.round(url.length * prog(f, 0.04, 0.26)));
    const tw = drawText(g, typed, SX + 128, SY + 27, { font: "19px NMSansB", align: "left", fill: "#f1f1f1" });
    if (f < 0.32 && Math.floor(t * 4) % 2 === 0) { g.fillStyle = "#fff"; g.fillRect(SX + 131 + tw, SY + 11, 2, 18); }
    g.fillStyle = "#9aa0a6"; g.beginPath(); g.arc(SX + 114, SY + 20, 5, 0, Math.PI * 2); g.fill();
    // page
    const lp = prog(f, 0.28, 0.38);
    g.fillStyle = "#f7f5f0"; g.fillRect(SX, SY + CH, SWD, SHT - CH);
    if (lp > 0) { g.fillStyle = GOLD; g.fillRect(SX, SY + CH, SWD * lp, 4); }
    const pa = prog(f, 0.34, 0.42);
    if (pa > 0) {
      g.globalAlpha = pa * a * out;
      g.drawImage(sc.shot, SX, SY + CH, SWD, sc.shot.height * SCALE);
      g.globalAlpha = a * out;
    }
    g.restore();
    // cursor path + callouts
    const pts = [{ at: 0.3, x: 700, y: 900 }, ...WEB_TARGETS.map((p) => ({ at: p.at, x: SX + p.x * SCALE, y: SY + CH + p.y * SCALE }))];
    let cx = pts[0].x, cy = pts[0].y, click = 0;
    for (let i = 1; i < pts.length; i++) {
      const m = ease.inOutCubic(prog(f, pts[i].at - 0.1, pts[i].at));
      cx = lerp(cx, pts[i].x, m); cy = lerp(cy, pts[i].y, m);
      if (f > pts[i].at) click = prog(f, pts[i].at, pts[i].at + 0.08);
    }
    WEB_TARGETS.forEach((p) => {
      const ca = ease.outBack(prog(f, p.at, p.at + 0.07));
      callout(g, SX + p.x * SCALE + p.lx, SY + CH + p.y * SCALE + p.ly, p.label, ca);
    });
    if (f > 0.3) cursorAt(g, cx, cy, click);
    g.restore();
    pip(g, sc.im, 160, 1300, 96, ease.outBack(prog(t, 0.2, 0.6)) * out, "HASSAN");
    textBlock(g, { kicker: "STEP 1  ·  WEBSITE", title: ["OPEN THE WEBSITE"], y: 200, size: 88, delay: 0.05 }, t, d);
  },
};

// ---------- Google Maps review guide ----------
const PX = 300, PY = 430, PWD = 480, PHT = 900;
const STEPS = [["OPEN MAPS", 0.0], ["REVIEWS", 0.22], ["STARS", 0.45], ["POST", 0.76]];
const review = {
  async prep(sc) {
    await hassanBg(sc);
    sc.im = await img(sc.photo);
    const meta = JSON.parse(readFileSync("assets/captures/map/meta.json", "utf8"));
    const m = canvas(PWD, 260), mg = m.getContext("2d");
    mg.filter = "grayscale(1) invert(1) brightness(0.85) contrast(1.2)";
    const px = (meta.fx - meta.x0) * 256, py = (meta.fy - meta.y0) * 256;
    for (let j = 0; j < meta.rows; j++) for (let i = 0; i < meta.cols; i++) {
      mg.drawImage(await img(`assets/captures/map/${meta.z}_${meta.x0 + i}_${meta.y0 + j}.png`), i * 256 - px + PWD / 2, j * 256 - py + 130);
    }
    mg.filter = "none";
    mg.globalCompositeOperation = "multiply"; mg.fillStyle = "#d9b56a"; mg.fillRect(0, 0, PWD, 260);
    sc.map = m;
  },
  draw(g, t, sc) {
    const d = sc.dur, f = t / d;
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.0, 1.1] });
    const out = outA(t, sc);
    const a = ease.outCubic(prog(t, 0, 0.5));
    const sx = PX + 14, sy = PY + 14, sw = PWD - 28, sh = PHT - 28;
    g.save();
    g.globalAlpha = a * out;
    g.translate(0, (1 - a) * 140);
    shadowOn(g, 60, 0.8);
    roundRect(g, PX, PY, PWD, PHT, 60); g.fillStyle = "#08090b"; g.fill();
    shadowOff(g);
    g.strokeStyle = goldGrad(g, PY, PY + PHT); g.lineWidth = 3; g.stroke();
    g.save();
    roundRect(g, sx, sy, sw, sh, 48); g.clip();
    g.fillStyle = "#15171b"; g.fillRect(sx, sy, sw, sh);
    g.drawImage(sc.map, sx - 14, sy);
    drawMark(g, sx + sw / 2, sy + 120, 40);
    g.beginPath(); g.arc(sx + sw / 2, sy + 120, 30, 0, Math.PI * 2); g.strokeStyle = GOLD_L; g.lineWidth = 3; g.stroke();
    drawText(g, "Nadeem Marbles", sx + 28, sy + 318, { font: "44px NMSerif", align: "left", fill: IVORY });
    drawText(g, "Karachi  ·  Open 24/7", sx + 28, sy + 358, { font: "24px NMSansB", align: "left", fill: GOLD_L });
    // tabs
    const onReviews = f > 0.2;
    const tabs = [["Overview", 28], ["Reviews", 178], ["About", 320]];
    tabs.forEach(([lbl, x]) => drawText(g, lbl, sx + x, sy + 420, { font: "26px NMSansB", align: "left", fill: (lbl === "Reviews") === onReviews ? GOLD_L : "#9a9ea6" }));
    const ux = onReviews ? 178 : 28, uw = onReviews ? 104 : 118;
    g.fillStyle = GOLD_L; g.fillRect(sx + ux, sy + 434, uw, 4);
    g.fillStyle = "#2a2d33"; g.fillRect(sx, sy + 440, sw, 2);
    if (!onReviews) {
      ["Directions", "Call", "Share"].forEach((lbl, i) => {
        const bx = sx + 70 + i * 150, by = sy + 520;
        g.beginPath(); g.arc(bx, by, 34, 0, Math.PI * 2); g.fillStyle = "#23262c"; g.fill();
        g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke();
        drawText(g, lbl, bx, by + 70, { font: "20px NMSansB", fill: "#c9c3b5" });
      });
    } else {
      roundRect(g, sx + 28, sy + 480, sw - 56, 70, 35);
      g.strokeStyle = GOLD_L; g.lineWidth = 2.5; g.stroke();
      if (f > 0.36 && f < 0.42) { g.fillStyle = "rgba(242,214,142,0.2)"; g.fill(); }
      drawText(g, "Write a review", sx + sw / 2, sy + 525, { font: "28px NMSansXB", fill: GOLD_L });
    }
    // review sheet
    const sheet = ease.outCubic(prog(f, 0.42, 0.5));
    if (sheet > 0) {
      const top = sy + sh - (sh - 300) * sheet;
      roundRect(g, sx, top, sw, sh, 30); g.fillStyle = "#1c1f24"; g.fill();
      g.fillStyle = "#444"; roundRect(g, sx + sw / 2 - 30, top + 12, 60, 6, 3); g.fill();
      drawText(g, "Rate and review", sx + sw / 2, top + 76, { font: "34px NMSansXB", fill: IVORY });
      const filled = Math.round(5 * prog(f, 0.5, 0.68));
      for (let i = 0; i < 5; i++) {
        const cx = sx + sw / 2 + (i - 2) * 76, cy = top + 160;
        g.beginPath();
        for (let k = 0; k < 10; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 14 : 32;
          const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
          k ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.closePath();
        if (i < filled) { g.fillStyle = "#f5c242"; g.fill(); } else { g.strokeStyle = "#8a8f98"; g.lineWidth = 2.5; g.stroke(); }
      }
      roundRect(g, sx + 28, top + 220, sw - 56, 170, 18); g.strokeStyle = "#4a4e56"; g.lineWidth = 2; g.stroke();
      drawText(g, "Share details of your", sx + 48, top + 268, { font: "24px NMSansM", align: "left", fill: "#8a8f98" });
      drawText(g, "own experience...", sx + 48, top + 302, { font: "24px NMSansM", align: "left", fill: "#8a8f98" });
      const posted = f > 0.84;
      roundRect(g, sx + sw - 170, top + 420, 142, 64, 32); g.fillStyle = goldGrad(g, top + 420, top + 484); g.fill();
      drawText(g, "Post", sx + sw - 99, top + 462, { font: "28px NMSansXB", fill: "#14171b" });
      if (posted) {
        const pk = ease.outBack(prog(f, 0.84, 0.92));
        g.save();
        g.fillStyle = "rgba(20,22,26,0.94)"; g.fillRect(sx, top, sw, sh);
        g.translate(sx + sw / 2, top + 200); g.scale(pk, pk);
        g.beginPath(); g.arc(0, 0, 64, 0, Math.PI * 2); g.fillStyle = "#2fbf71"; g.fill();
        g.strokeStyle = "#fff"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath(); g.moveTo(-26, 2); g.lineTo(-6, 22); g.lineTo(28, -18); g.stroke();
        drawText(g, "Thank you!", 0, 130, { font: "38px NMSansXB", fill: IVORY });
        g.restore();
      }
    }
    g.restore();
    // finger taps
    const taps = [[0.2, sx + 230, sy + 412], [0.38, sx + sw / 2, sy + 515], ...[0, 1, 2, 3, 4].map((i) => [0.52 + i * 0.035, sx + sw / 2 + (i - 2) * 76, sy + 300 + 160]), [0.82, sx + sw - 99, sy + 300 + 452]];
    for (const [at, x, y] of taps) {
      const q = prog(f, at, at + 0.07);
      if (q <= 0 || q >= 1) continue;
      g.beginPath(); g.arc(x, y, 18 + 26 * q, 0, Math.PI * 2);
      g.fillStyle = `rgba(255,255,255,${0.45 * (1 - q)})`; g.fill();
    }
    g.restore();
    // step list (right of the phone)
    g.save();
    STEPS.forEach(([lbl, at], i) => {
      const active = f >= at && (i === 3 || f < STEPS[i + 1][1]);
      const done = i < 3 && f >= STEPS[i + 1][1];
      const k = ease.outCubic(prog(t, 0.2 + i * 0.1, 0.6 + i * 0.1));
      const y = 640 + i * 150;
      g.globalAlpha = k * out;
      g.beginPath(); g.arc(860, y, 34, 0, Math.PI * 2);
      g.fillStyle = active ? GOLD_L : done ? GOLD : "rgba(10,12,15,0.8)"; g.fill();
      g.strokeStyle = GOLD_L; g.lineWidth = 2.5; g.stroke();
      drawText(g, String(i + 1), 860, y + 15, { font: "40px NMSerif", fill: active || done ? "#14171b" : GOLD_L });
      drawText(g, lbl, 860, y + 74, { font: `${active ? 24 : 21}px NMSansXB`, tracking: 1, fill: active ? GOLD_L : "#d8d0bd" });
    });
    g.restore();
    if (!sc.noPip) pip(g, sc.im, 150, 700, 104, ease.outBack(prog(t, 0.2, 0.6)) * out, "HASSAN");
    textBlock(g, { kicker: sc.noPip ? "GOOGLE MAPS" : "STEP 2  ·  GOOGLE MAPS", title: ["LEAVE A REVIEW"], y: 200, size: 96, delay: 0.05 }, t, d);
  },
};

export const FRIDAY_SCENES = { jumma, listTitle, hollow, level, water, scratch, engage, solution, hassan, web, review };

export function fridaySfx(sc) {
  const s = sc.start, d = sc.dur, ev = [];
  if (sc.problem) ev.push({ type: "hit", at: s + 0.45, amp: 0.45 });
  switch (sc.type) {
    case "jumma": ev.push({ type: "shimmer", at: s + 0.15, amp: 0.9 }); break;
    case "listTitle": ev.push({ type: "riser", at: s - 0.2, dur: 0.48, amp: 0.6 }, { type: "impact", at: s + 0.28, amp: 1 }); break;
    case "hollow": for (const k of KNOCKS) ev.push({ type: "knock", at: s + k }, { type: "knock", at: s + k + 0.14, amp: 0.8 }); break;
    case "level": ev.push({ type: "pop", at: s + 0.65, amp: 0.8 }); break;
    case "water": for (const k of DROPS) ev.push({ type: "drip", at: s + k }); break;
    case "scratch": ev.push({ type: "whoosh", at: s + 0.2, dur: 0.8, amp: 0.35 }); break;
    case "engage": for (let i = 0; i < 5; i++) ev.push({ type: "pop", at: s + 0.2 + i * 0.1, amp: 0.7 }); ev.push({ type: "ding", at: s + 0.85, amp: 0.8 }); break;
    case "solution": ev.push({ type: "impact", at: s + 0.72, amp: 1 }, { type: "shimmer", at: s + 0.8, amp: 0.8 }); break;
    case "hassan": ev.push({ type: "pop", at: s + 1.05, amp: 0.8 }); break;
    case "web":
      for (let k = 0; k < 16; k++) ev.push({ type: "tick", at: s + d * (0.04 + (0.22 * k) / 16), amp: 0.6 });
      for (const p of WEB_TARGETS) ev.push({ type: "tick", at: s + d * p.at, amp: 1.2 }, { type: "pop", at: s + d * p.at + 0.03, amp: 0.7 });
      break;
    case "review":
      for (const at of [0.2, 0.38, 0.52, 0.555, 0.59, 0.625, 0.66, 0.82]) ev.push({ type: "tick", at: s + d * at, amp: 1.1 });
      ev.push({ type: "ding", at: s + d * 0.85, amp: 1 });
      break;
  }
  return ev;
}
