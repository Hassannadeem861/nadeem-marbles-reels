// Weekend specials. Saturday: family drama "Shaadi Wala Ghar" (film look, letterbox, dialogue).
// Sunday: detective "Case File" (evidence board, WRONG/RIGHT cross-sections, verdict, checklist).
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, img, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, fitSize, goldGrad, roundRect, dotSprite,
} from "./gfx.mjs";

const camP = (t, sc) => ease.inOutSine(clamp(t / sc.dur));
const outA = (t, sc, d = 0.28) => clamp((sc.dur - t) / d);
const RED = "#e5383b", GREEN = "#2fbf71", NOIR_RED = "#d8423a";
const shadowOn = (g, b = 24, a = 0.7) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetY = 4; };
const shadowOff = (g) => { g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0; };

function pill(g, x, y, label, { fill = RED, color = "#fff", font = "32px NMSansXB", a = 1, scale = 1, rot = 0, track = 2 } = {}) {
  if (a <= 0) return;
  g.save();
  g.globalAlpha *= clamp(a);
  g.translate(x, y); g.rotate(rot); g.scale(scale, scale);
  const lw = textWidth(g, label, font, track) + 56;
  shadowOn(g, 18, 0.6);
  roundRect(g, -lw / 2, -34, lw, 68, 34); g.fillStyle = fill; g.fill();
  shadowOff(g);
  drawText(g, label, 0, 11, { font, tracking: track, fill: color });
  g.restore();
}

function checkMark(g, x, y, s, color = "#fff", lw = 6) {
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(x - s * 0.45, y); g.lineTo(x - s * 0.12, y + s * 0.32); g.lineTo(x + s * 0.48, y - s * 0.36); g.stroke();
}
function crossMark(g, x, y, s, color = "#fff", lw = 6) {
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = "round";
  g.beginPath(); g.moveTo(x - s / 2, y - s / 2); g.lineTo(x + s / 2, y + s / 2); g.moveTo(x + s / 2, y - s / 2); g.lineTo(x - s / 2, y + s / 2); g.stroke();
}

// Film chapter label (top-left), used by Saturday scenes.
function actLabel(g, t, sc) {
  if (!sc.label) return;
  const a = ease.outCubic(prog(t, 0.1, 0.6)) * outA(t, sc);
  g.save();
  g.globalAlpha = a;
  shadowOn(g, 16);
  g.fillStyle = GOLD; g.fillRect(70, 190, 4, 46);
  drawText(g, sc.label, 92, 226, { font: "30px NMSansB", tracking: 6, align: "left", fill: GOLD_L });
  g.restore();
}

// ================= SATURDAY =================
const filmOpen = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/house-porch-terrace.webp", "blurdark", 1.1);
    const r = rng(31);
    sc.bokeh = Array.from({ length: 26 }, () => ({ x: r() * W, y: 300 + r() * 1300, s: 40 + r() * 120, ph: r() * 6 }));
  },
  draw(g, t, sc) {
    g.fillStyle = "#050506"; g.fillRect(0, 0, W, H);
    g.globalAlpha = ease.outCubic(prog(t, 0, 1.2));
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    g.globalAlpha = 1;
    const dot = dotSprite();
    g.save();
    g.globalCompositeOperation = "lighter";
    for (const b of sc.bokeh) {
      g.globalAlpha = 0.22 * (0.6 + 0.4 * Math.sin(t * 1.5 + b.ph)) * ease.outCubic(prog(t, 0.3, 1.5));
      g.drawImage(dot, b.x - b.s / 2, b.y - b.s / 2 - t * 10, b.s, b.s);
    }
    g.restore();
    const out = outA(t, sc, 0.4);
    g.save();
    shadowOn(g, 30, 0.8);
    const a = ease.outCubic(prog(t, 0.2, 0.9));
    g.globalAlpha = a * out;
    drawText(g, "A NADEEM MARBLES STORY", W / 2, 640, { font: "30px NMSansB", tracking: 12, fill: GOLD_L });
    const b = ease.outCubic(prog(t, 0.8, 1.7));
    g.globalAlpha = b * out;
    g.font = "150px NMUrdu"; g.textAlign = "center"; g.direction = "rtl";
    g.fillStyle = goldGrad(g, 740, 960);
    g.fillText(sc.urTitle ?? "شادی والا گھر", W / 2, 930);
    g.direction = "ltr";
    const c = ease.outCubic(prog(t, 1.2, 2.0));
    g.globalAlpha = c * out;
    const en = sc.enTitle ?? "THE WEDDING HOUSE";
    drawText(g, en, W / 2, 1090 + (1 - c) * 20, { font: `${fitSize(g, en, "NMSerif", 96, 960, 4)}px NMSerif`, tracking: 4, fill: IVORY });
    g.fillStyle = GOLD; g.fillRect(W / 2 - 70 * c, 1130, 140 * c, 2);
    drawText(g, "SATURDAY SPECIAL", W / 2, 1190, { font: "30px NMSansB", tracking: 10, fill: GOLD_L });
    g.globalAlpha = 0.55 * c * out;
    drawText(g, "A dramatised story", W / 2, 1700, { font: "24px NMSansM", fill: IVORY });
    g.restore();
    // light flare across the title
    const fl = prog(t, 1.4, 2.6);
    if (fl > 0 && fl < 1) {
      const x = lerp(-200, W + 200, ease.inOutSine(fl));
      const rg = g.createRadialGradient(x, 900, 0, x, 900, 320);
      rg.addColorStop(0, "rgba(255,230,170,0.35)"); rg.addColorStop(1, "rgba(0,0,0,0)");
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = rg; g.fillRect(0, 500, W, 800); g.restore();
    }
  },
};

const dialogue = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, sc.grade ?? "warm", Math.max(...(sc.zoom ?? [1.12, 1])));
    if (sc.fx === "scratches") {
      const r = rng(23);
      sc.lines = Array.from({ length: 30 }, () => ({ x: r() * W, y: 950 + r() * 900, a: (r() - 0.5) * 1.4, l: 80 + r() * 300, w: 1 + r() * 1.6, d: r() * 0.9 }));
    }
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: sc.zoom ?? [1.12, 1.0], focus: sc.focus ?? [0.5, 0.5] });
    if (sc.lines) {
      for (const s of sc.lines) {
        const k = ease.outCubic(prog(t, 0.4 + s.d, 0.9 + s.d));
        if (k <= 0) continue;
        g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = s.w;
        g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x + Math.cos(s.a) * s.l * k, s.y + Math.sin(s.a) * s.l * k); g.stroke();
      }
    }
    shade(g, { top: 0.55, bottom: 0.75, topEnd: 600, bottomStart: 1000 });
    actLabel(g, t, sc);
    if (sc.tag) pill(g, W / 2, 420, sc.tag, { a: ease.outBack(prog(t, 0.6, 0.9)) * outA(t, sc), scale: ease.outBack(prog(t, 0.6, 0.9)), rot: -0.05 });
  },
};

const grout = {
  async prep(sc) { sc.tex = await prepPhoto("assets/photos/marble-white-veined.webp", "warm", 1, 1100, 1700); },
  draw(g, t, sc) {
    const T = 200, J = 10, x0 = -40, y0 = 120;
    const dirt = ease.inOutSine(prog(t, 0.2, 1.6));
    g.fillStyle = `rgb(${lerp(200, 40, dirt)},${lerp(196, 36, dirt)},${lerp(188, 30, dirt)})`;
    g.fillRect(0, 0, W, H);
    const z = 1 + 0.05 * clamp(t / sc.dur);
    g.save();
    g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
    for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) {
      g.drawImage(sc.tex.c, (i * 170) % 900, (j * 190) % 1500, T, T, x0 + i * (T + J), y0 + j * (T + J), T, T);
    }
    // mould specks along the joints
    const r = rng(41);
    g.fillStyle = `rgba(30,32,26,${0.75 * dirt})`;
    for (let k = 0; k < 160; k++) {
      const onV = r() < 0.5;
      const x = onV ? x0 + Math.floor(r() * 6) * (T + J) - J / 2 : x0 + r() * W;
      const y = onV ? y0 + r() * 1900 : y0 + Math.floor(r() * 9) * (T + J) - J / 2;
      g.beginPath(); g.arc(x, y, 3 + r() * 7 * dirt, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    // magnifier on a joint
    const m = ease.outBack(prog(t, 0.9, 1.4));
    if (m > 0) {
      const cx = 600, cy = 1020, R = 190 * m;
      g.save();
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
      g.fillStyle = "#e9e5dc"; g.fillRect(cx - R, cy - R, R * 2, R * 2);
      g.fillStyle = "#1d1f1a"; g.fillRect(cx - 18, cy - R, 36, R * 2); g.fillRect(cx - R, cy - 18, R * 2, 36);
      const rr = rng(5);
      for (let k = 0; k < 40; k++) { g.beginPath(); g.arc(cx + (rr() - 0.5) * 70, cy + (rr() - 0.5) * 2 * R, 4 + rr() * 9, 0, Math.PI * 2); g.fillStyle = "rgba(20,24,18,0.8)"; g.fill(); }
      g.restore();
      g.strokeStyle = "#111"; g.lineWidth = 16; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = GOLD_L; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R + 8, 0, Math.PI * 2); g.stroke();
      g.lineCap = "round"; g.strokeStyle = "#111"; g.lineWidth = 34;
      g.beginPath(); g.moveTo(cx + R * 0.72, cy + R * 0.72); g.lineTo(cx + R * 1.25, cy + R * 1.25); g.stroke();
    }
    shade(g, { top: 0.6, bottom: 0.75, topEnd: 600, bottomStart: 1150 });
    pill(g, W / 2, 420, "BLACK JOINTS", { a: ease.outBack(prog(t, 0.6, 0.9)) * outA(t, sc), scale: ease.outBack(prog(t, 0.6, 0.9)), rot: 0.04 });
  },
};

const finale = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, "brightness(0.5) saturate(1.15) sepia(0.35) contrast(1.1)", 1.14);
    const r = rng(77);
    sc.strings = [0, 1, 2].map((k) => ({ y0: 240 + k * 150, sag: 90 + r() * 60, n: 18, ph: r() * 6 }));
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.14, 1.0], focus: [0.45, 0.5] });
    const sky = g.createLinearGradient(0, 0, 0, 900);
    sky.addColorStop(0, "rgba(10,14,40,0.85)"); sky.addColorStop(1, "rgba(10,14,40,0)");
    g.fillStyle = sky; g.fillRect(0, 0, W, 900);
    // wedding string lights switching on left to right
    const on = prog(t, 0.2, 1.4);
    const dot = dotSprite();
    for (const s of sc.strings) {
      g.strokeStyle = "rgba(40,30,20,0.8)"; g.lineWidth = 2;
      g.beginPath();
      for (let i = 0; i <= 40; i++) { const x = (i / 40) * W, y = s.y0 + Math.sin((i / 40) * Math.PI) * s.sag; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
      g.save();
      g.globalCompositeOperation = "lighter";
      for (let i = 0; i < s.n; i++) {
        const f = (i + 0.5) / s.n;
        if (f > on) continue;
        const x = f * W, y = s.y0 + Math.sin(f * Math.PI) * s.sag + 10;
        const tw = 0.7 + 0.3 * Math.sin(t * 6 + i * 1.7 + s.ph);
        g.globalAlpha = tw;
        g.drawImage(dot, x - 34, y - 34, 68, 68);
        g.globalAlpha = 1;
        g.fillStyle = "#ffe7a8"; g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    }
    shade(g, { top: 0.2, bottom: 0.8, topEnd: 300, bottomStart: 1000 });
    actLabel(g, t, sc);
  },
};

// Bottom-up green checks (e.g. bathroom "done right").
export function checksOverlay(g, t, sc) {
  sc.checks.forEach((label, i) => {
    const c0 = sc.checksAt ?? 0.6;
    const k = ease.outBack(prog(t, c0 + i * 0.35, c0 + 0.35 + i * 0.35));
    if (k <= 0) return;
    g.save();
    g.globalAlpha = clamp(k) * outA(t, sc);
    const y = 1000 + i * 96;
    g.translate(W / 2, y); g.scale(k, k);
    const lw = textWidth(g, label, "34px NMSansXB", 2) + 110;
    shadowOn(g, 20, 0.6);
    roundRect(g, -lw / 2, -38, lw, 76, 38); g.fillStyle = "rgba(10,12,15,0.85)"; g.fill();
    shadowOff(g);
    g.strokeStyle = GREEN; g.lineWidth = 3; g.stroke();
    g.beginPath(); g.arc(-lw / 2 + 40, 0, 22, 0, Math.PI * 2); g.fillStyle = GREEN; g.fill();
    checkMark(g, -lw / 2 + 40, 0, 24, "#fff", 5);
    drawText(g, label, 28, 12, { font: "34px NMSansXB", tracking: 2, fill: IVORY });
    g.restore();
  });
}

// ================= SUNDAY =================
function noirBg(g, t, sc) {
  g.fillStyle = "#0b0d10"; g.fillRect(0, 0, W, H);
  const rg = g.createRadialGradient(300, 260, 0, 300, 260, 1300);
  rg.addColorStop(0, "rgba(255,214,150,0.16)"); rg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = rg; g.fillRect(0, 0, W, H);
}

const caseOpen = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "brightness(0.35) grayscale(0.6)", 1.1);
    sc.photo = await prepPhoto("assets/photos/white-tiles-grout-lines.webp", "grayscale(0.7) contrast(1.2)", 1, 300, 360);
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    noirBg(g, t, sc);
    g.globalCompositeOperation = "source-over";
    const out = outA(t, sc);
    const a = ease.outCubic(prog(t, 0.1, 0.8));
    g.save();
    g.globalAlpha = out;
    g.translate(W / 2, 1000 + (1 - a) * 900); g.rotate(-0.04 + (1 - a) * 0.2);
    shadowOn(g, 50, 0.8);
    g.fillStyle = "#c7a568";
    roundRect(g, -400, -360, 230, 70, 16); g.fill();
    roundRect(g, -420, -310, 840, 620, 18); g.fill();
    shadowOff(g);
    g.fillStyle = "rgba(0,0,0,0.08)"; for (let i = 0; i < 12; i++) g.fillRect(-420, -300 + i * 52, 840, 1);
    drawText(g, "CASE FILE", -380, -230, { font: "54px NMSerif", tracking: 4, align: "left", fill: "#2a2116" });
    drawText(g, "No. 07  ·  KARACHI", -378, -180, { font: "26px NMSansB", tracking: 4, align: "left", fill: "#4a3b25" });
    const label = "THE TILES THAT KEPT BREAKING";
    const typed = label.slice(0, Math.round(label.length * prog(t, 1.0, 2.6)));
    roundRect(g, -380, -130, 760, 70, 6); g.fillStyle = "#efe6d2"; g.fill();
    drawText(g, typed, -360, -84, { font: "34px NMSansXB", tracking: 1, align: "left", fill: "#1b1712" });
    // pinned polaroid with crack
    g.save();
    g.translate(150, 90); g.rotate(0.06);
    g.fillStyle = "#f3efe6"; shadowOn(g, 20, 0.6); g.fillRect(-170, -150, 340, 400); shadowOff(g);
    g.drawImage(sc.photo.c, 0, 0, 300, 300, -150, -130, 300, 300);
    g.strokeStyle = "rgba(15,15,15,0.9)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-120, -90); g.lineTo(-40, -10); g.lineTo(10, 30); g.lineTo(90, 120); g.moveTo(-40, -10); g.lineTo(40, -60); g.stroke();
    drawText(g, "6 months old", 0, 220, { font: "30px NMSansB", fill: "#333" });
    g.restore();
    // stamp
    const st = prog(t, 2.6, 2.9);
    if (st > 0) {
      g.save();
      g.translate(-190, 170); g.rotate(-0.18); g.scale(lerp(2, 1, ease.outBack(st)), lerp(2, 1, ease.outBack(st)));
      g.globalAlpha = clamp(st * 3) * out;
      g.strokeStyle = NOIR_RED; g.lineWidth = 6; roundRect(g, -150, -46, 300, 92, 10); g.stroke();
      drawText(g, "UNSOLVED", 0, 16, { font: "48px NMSansXB", tracking: 4, fill: NOIR_RED });
      g.restore();
    }
    g.restore();
    g.save();
    g.globalAlpha = 0.5 * out * a;
    drawText(g, "A dramatised case", W / 2, 1700, { font: "24px NMSansM", fill: IVORY });
    g.restore();
    textBlock(g, { kicker: "SUNDAY SPECIAL", title: ["WHY DO TILES", "BREAK?"], y: 200, size: 112, delay: 0.1 }, t, sc.dur);
  },
};

const BOARD = [
  ["white-tiles-grout-lines", "CRACKED", 230, 640, -0.06], ["marble-white-veined", "HOLLOW", 760, 620, 0.05],
  ["install-large-format-tiles", "UNEVEN", 250, 1130, 0.04], ["sample-bathroom-plain", "WATER", 790, 1120, -0.05],
];
const board = {
  async prep(sc) {
    sc.pics = [];
    for (const [f] of BOARD) sc.pics.push(await prepPhoto(`assets/photos/${f}.webp`, "grayscale(0.75) contrast(1.15)", 1, 260, 260));
    const c = canvas(), cg = c.getContext("2d");
    cg.fillStyle = "#2b2119"; cg.fillRect(0, 0, W, H);
    const r = rng(8);
    for (let i = 0; i < 9000; i++) { cg.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,220,170"},${r() * 0.08})`; cg.fillRect(r() * W, r() * H, 3, 3); }
    sc.cork = c;
  },
  draw(g, t, sc) {
    const z = 1.06 - 0.06 * ease.outCubic(clamp(t / sc.dur));
    g.save();
    g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
    g.drawImage(sc.cork, 0, 0);
    const cx = W / 2, cy = 900;
    // red strings
    const sp = ease.inOutSine(prog(t, 0.5, 1.6));
    g.strokeStyle = NOIR_RED; g.lineWidth = 3;
    for (const [, , x, y] of BOARD) {
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(lerp(cx, x, sp), lerp(cy, y - 130, sp)); g.stroke();
    }
    BOARD.forEach(([, label, x, y, rot], i) => {
      const k = ease.outBack(prog(t, 0.05 + i * 0.12, 0.4 + i * 0.12));
      if (k <= 0) return;
      g.save();
      g.translate(x, y); g.rotate(rot); g.scale(k, k);
      shadowOn(g, 20, 0.7);
      g.fillStyle = "#f2eee4"; g.fillRect(-150, -150, 300, 350);
      shadowOff(g);
      g.drawImage(sc.pics[i].c, 0, 0, 260, 260, -130, -130, 260, 260);
      drawText(g, label, 0, 175, { font: "34px NMSansXB", tracking: 3, fill: "#222" });
      g.beginPath(); g.arc(0, -130, 14, 0, Math.PI * 2); g.fillStyle = NOIR_RED; g.fill();
      g.restore();
    });
    const q = ease.outBack(prog(t, 1.0, 1.4));
    if (q > 0) {
      g.save();
      g.translate(cx, cy); g.rotate(-0.04); g.scale(q, q);
      shadowOn(g, 24, 0.7);
      g.fillStyle = "#f6e27a"; g.fillRect(-130, -90, 260, 180);
      shadowOff(g);
      drawText(g, "WHY?", 0, 30, { font: "92px NMSansXB", fill: NOIR_RED });
      g.restore();
    }
    g.restore();
    shade(g, { top: 0.6, bottom: 0.6, topEnd: 420 });
    textBlock(g, { kicker: "THE INVESTIGATION", title: ["THE EVIDENCE"], y: 190, size: 104, delay: 0.05 }, t, sc.dur);
  },
};

// ---------- cross-sections: WRONG then RIGHT ----------
function grid(g) {
  for (let x = 0; x <= W; x += 60) { g.fillStyle = "rgba(197,160,82,0.05)"; g.fillRect(x, 0, 1, H); }
  for (let y = 0; y <= H; y += 60) { g.fillStyle = "rgba(197,160,82,0.05)"; g.fillRect(0, y, W, 1); }
}
function slab(g, x0, x1, top, h = 90, wave = null) {
  g.beginPath();
  g.moveTo(x0, top + h);
  for (let x = x0; x <= x1; x += 10) g.lineTo(x, top + (wave ? wave(x) : 0));
  g.lineTo(x1, top + h); g.closePath();
  g.fillStyle = "#57554f"; g.fill();
  g.fillStyle = "rgba(255,255,255,0.05)";
  for (let i = 0; i < 50; i++) g.fillRect(x0 + ((i * 131) % (x1 - x0)), top + 30 + ((i * 47) % (h - 36)), 6, 4);
}
function tileBar(g, tex, x, y, w, h = 40, rot = 0, i = 0) {
  g.save();
  g.translate(x + w / 2, y + h / 2); g.rotate(rot);
  g.drawImage(tex.c, (i * 160) % 800, 0, w, h, -w / 2, -h / 2, w, h);
  g.fillStyle = "rgba(242,214,142,0.85)"; g.fillRect(-w / 2, -h / 2, w, 2);
  g.restore();
}

const DIAGRAMS = {
  airgap(g, t, sc, ph, k, tex) {
    const base = 1180, x0 = 140, x1 = 940;
    slab(g, 80, 1000, base);
    if (ph === 0) {
      const dabs = [190, 400, 620, 860];
      for (const d of dabs) { g.fillStyle = "#a59b88"; g.beginPath(); g.ellipse(d, base - 26, 60, 28, 0, Math.PI, 0); g.fill(); g.fillRect(d - 60, base - 26, 120, 26); }
      // air gaps
      g.fillStyle = "rgba(229,56,59,0.28)";
      [[250, 340], [460, 560], [680, 800]].forEach(([a, b]) => g.fillRect(a, base - 52, b - a, 52));
      tileBar(g, tex, x0, base - 92, x1 - x0);
      // pressure on a gap -> crack
      const pk = prog(k, 0.35, 0.6);
      const ax = 510, ay = base - 260 + 60 * ease.inCubic(pk);
      g.fillStyle = "#e9e5dc";
      g.beginPath(); g.moveTo(ax - 26, ay - 60); g.lineTo(ax + 26, ay - 60); g.lineTo(ax + 26, ay); g.lineTo(ax + 50, ay); g.lineTo(ax, ay + 50); g.lineTo(ax - 50, ay); g.lineTo(ax - 26, ay); g.closePath(); g.fill();
      if (k > 0.6) {
        g.strokeStyle = "#111"; g.lineWidth = 4;
        g.beginPath(); g.moveTo(ax - 10, base - 92); g.lineTo(ax + 6, base - 72); g.lineTo(ax - 4, base - 52); g.stroke();
      }
      pill(g, 760, base - 190, "AIR GAPS", { fill: RED, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.1, 0.3)), scale: ease.outBack(prog(k, 0.1, 0.3)) });
    } else {
      const fill = ease.outCubic(prog(k, 0.0, 0.4));
      g.fillStyle = "#a59b88";
      g.beginPath(); g.moveTo(x0, base);
      for (let x = x0; x <= x0 + (x1 - x0) * fill; x += 20) g.lineTo(x, base - 44 + ((x / 20) % 2 ? 0 : 8));
      g.lineTo(x0 + (x1 - x0) * fill, base); g.closePath(); g.fill();
      const drop = ease.outCubic(prog(k, 0.4, 0.7));
      tileBar(g, tex, x0, base - 84 - (1 - drop) * 200, x1 - x0);
      pill(g, W / 2, base - 210, "FULL ADHESIVE BED", { fill: GREEN, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.65, 0.85)), scale: ease.outBack(prog(k, 0.65, 0.85)) });
    }
  },
  expansion(g, t, sc, ph, k, tex) {
    const base = 1180;
    slab(g, 60, 1020, base);
    g.fillStyle = "#3b3f46"; g.fillRect(60, base - 300, 60, 300); g.fillRect(960, base - 300, 60, 300);
    // thermometer + sun
    const heat = ease.inOutSine(prog(k, 0, 0.5));
    g.save();
    g.translate(860, 770);
    roundRect(g, -16, -120, 32, 200, 16); g.fillStyle = "#e9e5dc"; g.fill();
    g.fillStyle = RED; g.fillRect(-8, 60 - 160 * (0.3 + 0.7 * heat), 16, 160 * (0.3 + 0.7 * heat));
    g.beginPath(); g.arc(0, 90, 28, 0, Math.PI * 2); g.fill();
    drawText(g, `${Math.round(30 + 12 * heat)}°C`, -70, -60, { font: "40px NMSansXB", fill: "#ffb25a" });
    g.restore();
    const n = 5, inner = 840;
    if (ph === 0) {
      const grow = 1 + 0.06 * heat;
      const tw = inner / n;
      const tent = ease.outBack(prog(k, 0.45, 0.75));
      for (let i = 0; i < n; i++) {
        let x = 120 + i * tw, y = base - 40, rot = 0;
        if (i === 2) { y -= 70 * tent; rot = 0; }
        if (i === 1) { rot = -0.18 * tent; y -= 30 * tent; }
        if (i === 3) { rot = 0.18 * tent; y -= 30 * tent; }
        tileBar(g, tex, x + (tw - tw * grow) / 2 + 2, y, tw * grow - 4, 40, rot, i);
      }
      g.strokeStyle = RED; g.lineWidth = 5;
      for (const [xa, dir] of [[180, 1], [900, -1]]) {
        g.beginPath(); g.moveTo(xa, base - 120); g.lineTo(xa + dir * 120, base - 120); g.stroke();
        g.beginPath(); g.moveTo(xa + dir * 120, base - 120); g.lineTo(xa + dir * 100, base - 134); g.lineTo(xa + dir * 100, base - 106); g.closePath(); g.fillStyle = RED; g.fill();
      }
      pill(g, W / 2, base - 260, "NO GAP AT WALLS", { fill: RED, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.55, 0.75)), scale: ease.outBack(prog(k, 0.55, 0.75)) });
    } else {
      const gap = 22, tw = (inner - gap * 2) / n;
      const sq = 0.5 + 0.5 * Math.sin(t * 3);
      for (let i = 0; i < n; i++) tileBar(g, tex, 120 + gap + i * tw + 2, base - 40, tw - 4, 40, 0, i);
      g.fillStyle = GREEN;
      g.fillRect(120 + 2, base - 40, gap - 6 + sq * 3, 40);
      g.fillRect(960 - gap + 4 - sq * 3, base - 40, gap - 6 + sq * 3, 40);
      pill(g, W / 2, base - 220, "MOVEMENT JOINT", { fill: GREEN, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.3, 0.55)), scale: ease.outBack(prog(k, 0.3, 0.55)) });
    }
  },
  base(g, t, sc, ph, k, tex) {
    const base = 1180, n = 6, tw = 140, x0 = 120;
    const wave = (x) => Math.sin(x / 70) * 22 + Math.sin(x / 31) * 8;
    if (ph === 0) {
      slab(g, 60, 1020, base, 100, wave);
      for (let i = 0; i < n; i++) {
        const x = x0 + i * (tw + 4), y = base + wave(x + tw / 2) - 70;
        const rot = Math.atan2(wave(x + tw) - wave(x), tw);
        g.fillStyle = "#a59b88"; g.fillRect(x, y + 40, tw, 30);
        tileBar(g, tex, x, y, tw, 40, rot, i);
      }
      g.strokeStyle = RED; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.beginPath(); g.moveTo(80, base - 110); g.lineTo(1000, base - 110); g.stroke(); g.setLineDash([]);
      pill(g, W / 2, base - 220, "CROOKED BASE", { fill: RED, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.2, 0.4)), scale: ease.outBack(prog(k, 0.2, 0.4)) });
    } else {
      const flat = ease.inOutCubic(prog(k, 0.0, 0.4));
      slab(g, 60, 1020, base, 100, (x) => wave(x) * (1 - flat) - 10 * flat);
      const drop = ease.outCubic(prog(k, 0.35, 0.6));
      for (let i = 0; i < n; i++) {
        const x = x0 + i * (tw + 4);
        g.fillStyle = "#a59b88"; g.fillRect(x, base - 40 - 10, tw, 30 * drop);
        tileBar(g, tex, x, base - 90 - (1 - drop) * 160, tw, 40, 0, i);
      }
      // level with centred bubble
      const la = ease.outCubic(prog(k, 0.6, 0.8));
      if (la > 0) {
        g.save(); g.globalAlpha = la;
        roundRect(g, 190, base - 160, 700, 52, 12); g.fillStyle = goldGrad(g, base - 160, base - 108); g.fill();
        roundRect(g, 460, base - 150, 160, 32, 16); g.fillStyle = "#c9f2b4"; g.fill();
        g.beginPath(); g.ellipse(540, base - 134, 16, 11, 0, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill();
        g.restore();
      }
      pill(g, W / 2, base - 250, "BASE CHECK + LEVEL", { fill: GREEN, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.7, 0.9)), scale: ease.outBack(prog(k, 0.7, 0.9)) });
    }
  },
  slope(g, t, sc, ph, k, tex) {
    const yL = 1150, n = 6, x0 = 110, x1 = 870, drainX = 930;
    const dir = ph === 0 ? 1 : -1; // wrong: rises toward the drain
    const tilt = ease.inOutSine(prog(k, 0, 0.3)) * 0.045 * dir;
    const yAt = (x) => yL - (x - x0) * tilt;
    g.fillStyle = "#57554f";
    g.beginPath(); g.moveTo(x0 - 50, 1300); g.lineTo(x0 - 50, yAt(x0 - 50) + 40); g.lineTo(x1, yAt(x1) + 40); g.lineTo(x1, 1300); g.closePath(); g.fill();
    g.fillRect(drainX + 50, yL - 20, 80, 340);
    const tw = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * tw;
      tileBar(g, tex, x + 2, yAt(x + tw / 2) - 20, tw - 4, 40, -tilt, i);
    }
    // drain
    g.fillStyle = "#1a1c20"; g.fillRect(x1 + 4, yL - 10, drainX + 50 - x1 - 4, 300);
    g.strokeStyle = "#9aa0a6"; g.lineWidth = 3;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x1 + 12 + i * 16, yL - 10); g.lineTo(x1 + 12 + i * 16, yL + 6); g.stroke(); }
    const w = ease.outCubic(prog(k, 0.3, 0.8));
    if (ph === 0) {
      g.fillStyle = "rgba(120,180,230,0.6)";
      g.beginPath(); g.ellipse(x0 + 80, yAt(x0 + 80) - 22, 160 * w + 1, 16 * w + 1, -tilt, 0, Math.PI * 2); g.fill();
      pill(g, W / 2, yL - 260, "WATER STAYS", { fill: RED, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.5, 0.7)), scale: ease.outBack(prog(k, 0.5, 0.7)) });
    } else {
      for (let d = 0; d < 14; d++) {
        const q = ((t * 0.7 + d / 14) % 1);
        const x = lerp(x0 + 20, x1 + 40, q), y = q < 0.93 ? yAt(x) - 24 : yL + (q - 0.93) * 2400;
        g.fillStyle = "rgba(140,200,245,0.85)"; g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2); g.fill();
      }
      pill(g, W / 2, yL - 260, sc.fixLabel ?? "FALL TO THE DRAIN", { fill: GREEN, font: "28px NMSansXB", a: ease.outBack(prog(k, 0.35, 0.55)), scale: ease.outBack(prog(k, 0.35, 0.55)) });
    }
  },
};

const xsection = {
  async prep(sc) {
    sc.tex = await prepPhoto("assets/photos/marble-white-veined.webp", "warm", 1, 1000, 200);
  },
  draw(g, t, sc) {
    noirBg(g, t, sc);
    grid(g);
    const out = outA(t, sc);
    const split = sc.split ?? sc.dur * 0.5;
    const ph = t < split ? 0 : 1;
    const k = ph === 0 ? clamp(t / split) : clamp((t - split) / Math.max(0.1, sc.dur - split));
    // header
    g.save();
    g.globalAlpha = out;
    for (let i = 1; i <= (sc.clue ? 4 : 0); i++) {
      g.beginPath(); g.arc(W / 2 + (i - 2.5) * 44, 200, i === sc.clue ? 10 : 7, 0, Math.PI * 2);
      if (i <= sc.clue) { g.fillStyle = i === sc.clue ? NOIR_RED : "#8a2e2a"; g.fill(); } else { g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 2; g.stroke(); }
    }
    const a = ease.outCubic(prog(t, 0, 0.4));
    g.globalAlpha = a * out;
    shadowOn(g, 20);
    drawText(g, sc.headKicker ?? `EVIDENCE  ${String(sc.clue).padStart(2, "0")}`, W / 2, 290, { font: "32px NMSansXB", tracking: 10, fill: NOIR_RED });
    const s = fitSize(g, sc.title, "NMSerif", 116, 980, 2);
    drawText(g, sc.title, W / 2, 410 + (1 - a) * 30, { font: `${s}px NMSerif`, tracking: 2, fill: IVORY });
    g.restore();
    // diagram (flip transition between phases)
    const flip = ph === 1 ? ease.outCubic(prog(t, split, split + 0.3)) : 1;
    g.save();
    g.globalAlpha = out;
    g.translate(W / 2, 960); g.scale(1.3, 1.3 * (ph === 1 ? Math.max(0.05, flip) : 1)); g.translate(-W / 2, -1080);
    DIAGRAMS[sc.variant](g, t, sc, ph, k, sc.tex);
    g.restore();
    // comic analogy bubble (the everyday comparison)
    if (sc.bubble && sc.bubbleT != null && t > sc.bubbleT) {
      const bk = ease.outBack(prog(t, sc.bubbleT, sc.bubbleT + 0.3)) * (1 - prog(t, split - 0.05, split + 0.2));
      if (bk > 0) {
        g.save();
        g.globalAlpha = clamp(bk) * out;
        g.translate(W / 2, 540); g.rotate(-0.03); g.scale(bk, bk);
        const lw = Math.min(980, textWidth(g, sc.bubble, "44px NMSansXB", 1) + 90);
        shadowOn(g, 24, 0.6);
        roundRect(g, -lw / 2, -58, lw, 116, 58); g.fillStyle = "#fff8e6"; g.fill();
        g.beginPath(); g.moveTo(-60, 52); g.lineTo(-110, 110); g.lineTo(-10, 56); g.closePath(); g.fill();
        shadowOff(g);
        const fs = fitSize(g, sc.bubble, "NMSansXB", 44, lw - 70, 1);
        drawText(g, sc.bubble, 0, 15, { font: `${fs}px NMSansXB`, tracking: 1, fill: "#14171b" });
        g.restore();
      }
    }
    // verdict chip
    const chipK = ease.outBack(ph === 0 ? prog(t, 0.15, 0.45) : prog(t, split, split + 0.35));
    g.save();
    g.globalAlpha = out;
    const cy = 1262;
    g.translate(W / 2, cy); g.scale(chipK, chipK);
    const label = ph === 0 ? "WRONG" : "RIGHT";
    const fill = ph === 0 ? RED : GREEN;
    roundRect(g, -170, -44, 340, 88, 44); g.fillStyle = fill; g.fill();
    if (ph === 0) crossMark(g, -110, 0, 30); else checkMark(g, -110, 0, 40);
    drawText(g, label, 30, 16, { font: "46px NMSansXB", tracking: 4, fill: "#fff" });
    g.restore();
  },
};

const verdict = {
  async prep() {},
  draw(g, t, sc) {
    noirBg(g, t, sc);
    const out = outA(t, sc);
    const st = prog(t, 0.15, 0.4);
    g.save();
    g.globalAlpha = out;
    if (st > 0) {
      const s = lerp(2.4, 1, ease.outBack(st));
      g.save();
      g.translate(W / 2, 760); g.rotate(-0.12); g.scale(s, s);
      g.globalAlpha = clamp(st * 3) * out;
      g.strokeStyle = NOIR_RED; g.lineWidth = 10; roundRect(g, -380, -110, 760, 220, 18); g.stroke();
      g.lineWidth = 3; roundRect(g, -360, -90, 720, 180, 12); g.stroke();
      drawText(g, "CASE SOLVED", 0, 36, { font: `${fitSize(g, "CASE SOLVED", "NMSansXB", 110, 680, 6)}px NMSansXB`, tracking: 6, fill: NOIR_RED });
      g.restore();
    }
    shadowOn(g, 24);
    const a = ease.outCubic(prog(t, 0.7, 1.2)), b = ease.outCubic(prog(t, 1.2, 1.7));
    g.globalAlpha = a * out;
    drawText(g, "IT WASN'T THE TILES.", W / 2, 1060, { font: `${fitSize(g, "IT WASN'T THE TILES.", "NMSerif", 92, 960, 2)}px NMSerif`, tracking: 2, fill: IVORY });
    g.globalAlpha = b * out;
    drawText(g, "IT WAS THE METHOD.", W / 2, 1170, { font: `${fitSize(g, "IT WAS THE METHOD.", "NMSerif", 100, 960, 2)}px NMSerif`, tracking: 2, fill: goldGrad(g, 1090, 1180) });
    g.restore();
    if (st > 0 && st < 1) { g.fillStyle = `rgba(255,255,255,${0.25 * (1 - st)})`; g.fillRect(0, 0, W, H); }
  },
};

const CHECKS = ["Base checked & level", "Full adhesive bed", "Every tile set level", "Movement joints at walls", "Slope to the drain", "Clean grout lines"];
const checklist = {
  async prep(sc) { sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "blurdark", 1.1); },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
    const out = outA(t, sc);
    const a = ease.outCubic(prog(t, 0, 0.45));
    g.save();
    g.globalAlpha = a * out;
    g.translate(0, (1 - a) * 120);
    shadowOn(g, 50, 0.8);
    roundRect(g, 90, 520, 900, 820, 30); g.fillStyle = "#f4efe4"; g.fill();
    shadowOff(g);
    g.fillStyle = GOLD; g.fillRect(90, 520, 900, 12);
    drawText(g, sc.cardTitle ?? "BEFORE YOU TILE", W / 2, 620, { font: `${fitSize(g, sc.cardTitle ?? "BEFORE YOU TILE", "NMSerif", 54, 800, 3)}px NMSerif`, tracking: 3, fill: "#1b1712" });
    drawText(g, sc.cardSub ?? "NADEEM MARBLES CHECKLIST", W / 2, 670, { font: "24px NMSansB", tracking: 6, fill: "#8a6a2c" });
    (sc.items ?? CHECKS).forEach((label, i) => {
      const y = 760 + i * 96;
      const k = ease.outBack(prog(t, 0.5 + i * 0.32, 0.75 + i * 0.32));
      roundRect(g, 150, y - 30, 56, 56, 12); g.strokeStyle = "#1b1712"; g.lineWidth = 3; g.stroke();
      if (k > 0) {
        g.save(); g.translate(178, y - 2); g.scale(k, k);
        checkMark(g, 0, 0, 44, GREEN, 8);
        g.restore();
      }
      drawText(g, label, 240, y + 12, { font: "40px NMSansB", align: "left", fill: k > 0 ? "#1b1712" : "#8b857a" });
    });
    g.restore();
    const p = ease.outBack(prog(t, 0.3, 0.7));
    pill(g, W / 2, 420, sc.pill ?? "SCREENSHOT THIS", { fill: goldGrad(g, 386, 454), color: "#14171b", a: p * out, scale: p * (1 + 0.03 * Math.sin(t * 7)), font: "36px NMSansXB", track: 4 });
    textBlock(g, { kicker: sc.kicker ?? "SAVE FOR LATER", title: [], y: 230, delay: 0.05 }, t, sc.dur);
  },
};

export const WEEKEND_SCENES = { filmOpen, dialogue, grout, finale, caseOpen, board, xsection, verdict, checklist };

export function weekendSfx(sc) {
  const s = sc.start, d = sc.dur, ev = [];
  if (sc.hitT != null) ev.push({ type: "sting", at: s + sc.hitT, amp: 0.9 });
  if (sc.bubbleT != null) ev.push({ type: "pop", at: s + sc.bubbleT, amp: 1 });
  if (sc.ring) for (const o of [0.05, 0.45]) ev.push({ type: "ding", at: s + o, amp: 0.9 });
  switch (sc.type) {
    case "filmOpen": ev.push({ type: "impact", at: s + 0.8, amp: 0.7 }, { type: "shimmer", at: s + 1.4, amp: 0.9 }); break;
    case "dialogue": if (sc.tag) ev.push({ type: "hit", at: s + 0.6, amp: 0.4 }); break;
    case "grout": ev.push({ type: "hit", at: s + 0.6, amp: 0.4 }, { type: "whoosh", at: s + 0.85, dur: 0.5, amp: 0.5 }); break;
    case "finale": for (let i = 0; i < 6; i++) ev.push({ type: "tick", at: s + 0.2 + i * 0.2, amp: 0.5 }); ev.push({ type: "shimmer", at: s + 0.3, amp: 1 }); break;
    case "caseOpen":
      ev.push({ type: "whoosh", at: s + 0.05, dur: 0.7, amp: 0.7 });
      for (let i = 0; i < 26; i++) ev.push({ type: "tick", at: s + 1.0 + i * 0.06, amp: 0.9 });
      ev.push({ type: "hit", at: s + 2.62, amp: 0.9 });
      break;
    case "board": for (let i = 0; i < 4; i++) ev.push({ type: "pop", at: s + 0.08 + i * 0.12, amp: 0.7 }); ev.push({ type: "hit", at: s + 1.05, amp: 0.6 }); break;
    case "xsection": {
      const split = sc.split ?? d * 0.5;
      ev.push({ type: "hit", at: s + 0.2, amp: 0.4 });
      if (sc.variant === "airgap") ev.push({ type: "crack", at: s + split * 0.6, amp: 0.8 });
      if (sc.variant === "expansion") ev.push({ type: "crack", at: s + split * 0.5, amp: 0.6 });
      if (sc.variant === "slope") ev.push({ type: "drip", at: s + split * 0.4 }, { type: "drip", at: s + split * 0.7 });
      ev.push({ type: "whoosh", at: s + split - 0.15, dur: 0.4, amp: 0.4 }, { type: "ding", at: s + split + 0.1, amp: 0.8 });
      break;
    }
    case "verdict": ev.push({ type: "impact", at: s + 0.2, amp: 1 }); break;
    case "checklist": for (let i = 0; i < (sc.items ?? CHECKS).length; i++) ev.push({ type: "tick", at: s + 0.55 + i * 0.32, amp: 1.2 }, { type: "pop", at: s + 0.56 + i * 0.32, amp: 0.5 }); break;
  }
  return ev;
}
