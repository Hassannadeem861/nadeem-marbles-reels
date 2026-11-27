// Tuesday reel: 2026 trends + a calm, step-by-step guide to the website, WhatsApp and Google Maps.
import { readFileSync } from "node:fs";
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, img, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, fitSize, goldGrad, drawMark, roundRect,
} from "./gfx.mjs";

const camP = (t, sc) => ease.inOutSine(clamp(t / sc.dur));
const outA = (t, sc, d = 0.25) => clamp((sc.dur - t) / d);
const GREEN = "#2fbf71", WA = "#1f7a5c", RED = "#e5383b";
const shadowOn = (g, b = 24, a = 0.7) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetY = 4; };
const shadowOff = (g) => { g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0; };
const pop = (t, a, d = 0.3) => ease.outBack(prog(t, a, a + d));

function check(g, x, y, s, color = "#fff", lw = 5) {
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(x - s * 0.45, y); g.lineTo(x - s * 0.12, y + s * 0.32); g.lineTo(x + s * 0.48, y - s * 0.36); g.stroke();
}
function chip(g, x, y, label, { fill = "rgba(10,12,15,0.88)", stroke = GREEN, k = 1, icon = "check", font = "30px NMSansXB" } = {}) {
  if (k <= 0) return;
  g.save();
  g.globalAlpha *= clamp(k);
  g.translate(x, y); g.scale(k, k);
  const lw = textWidth(g, label, font, 2) + (icon ? 96 : 50);
  shadowOn(g, 18, 0.6);
  roundRect(g, -lw / 2, -34, lw, 68, 34); g.fillStyle = fill; g.fill();
  shadowOff(g);
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 3; g.stroke(); }
  if (icon === "check") { g.beginPath(); g.arc(-lw / 2 + 36, 0, 20, 0, Math.PI * 2); g.fillStyle = GREEN; g.fill(); check(g, -lw / 2 + 36, 0, 22, "#fff", 4); }
  drawText(g, label, icon ? 24 : 0, 11, { font, tracking: 2, fill: IVORY });
  g.restore();
}
function ticks(g, x, y) {
  g.strokeStyle = "#34b7f1"; g.lineWidth = 2.5; g.lineCap = "round"; g.lineJoin = "round";
  for (const o of [0, 8]) { g.beginPath(); g.moveTo(x + o - 6, y); g.lineTo(x + o - 2, y + 5); g.lineTo(x + o + 7, y - 6); g.stroke(); }
}
function tapRipple(g, x, y, t, at) {
  const q = prog(t, at, at + 0.45);
  if (q <= 0 || q >= 1) return;
  g.beginPath(); g.arc(x, y, 16 + 40 * q, 0, Math.PI * 2);
  g.fillStyle = `rgba(255,255,255,${0.55 * (1 - q)})`; g.fill();
  g.strokeStyle = `rgba(242,214,142,${1 - q})`; g.lineWidth = 3; g.stroke();
}
function finger(g, x, y, a = 1) {
  if (a <= 0) return;
  g.save();
  g.globalAlpha *= a;
  g.translate(x, y);
  shadowOn(g, 14, 0.5);
  g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.85)"; g.fill();
  shadowOff(g);
  g.strokeStyle = "rgba(20,20,20,0.5)"; g.lineWidth = 2; g.stroke();
  g.restore();
}

// ---------- 2015 -> 2026 glow-up hook ----------
const glowup = {
  async prep(sc) {
    sc.A = await prepPhoto(sc.photoA, "grayscale(0.55) brightness(0.78) contrast(1.05)", 1.12);
    sc.B = await prepPhoto(sc.photoB, "warm", 1.12);
  },
  draw(g, t, sc) {
    const d = sc.dur, p = camP(t, sc);
    drawPhoto(g, sc.A, p, { zoom: [1.12, 1.02], focus: [0.5, 0.6] });
    const w = ease.inOutCubic(prog(t, d * 0.5, d * 0.78));
    const x = lerp(-600, W + 600, w);
    if (w > 0) {
      g.save();
      g.beginPath(); g.moveTo(-10, -10); g.lineTo(x + 300, -10); g.lineTo(x - 300, H + 10); g.lineTo(-10, H + 10); g.closePath(); g.clip();
      drawPhoto(g, sc.B, p, { zoom: [1.12, 1.02], focus: [0.5, 0.6] });
      g.restore();
      if (w < 1) {
        g.save(); g.shadowColor = GOLD_L; g.shadowBlur = 40; g.strokeStyle = "rgba(255,236,180,0.95)"; g.lineWidth = 6;
        g.beginPath(); g.moveTo(x + 300, -10); g.lineTo(x - 300, H + 10); g.stroke(); g.restore();
      }
    }
    shade(g, { top: 0.8, bottom: 0.6, topEnd: 760 });
    const out = outA(t, sc);
    // stamps
    const s1 = pop(t, 0.25) * (1 - prog(t, d * 0.5, d * 0.6));
    const s2 = pop(t, d * 0.72);
    g.save();
    g.globalAlpha = out;
    for (const [k, label, color, rot] of [[s1, "2015", RED, -0.1], [s2, "2026", GOLD_L, 0.06]]) {
      if (k <= 0) continue;
      g.save();
      g.translate(W / 2, 1000); g.rotate(rot); g.scale(k, k);
      g.globalAlpha = clamp(k) * out;
      g.strokeStyle = color; g.lineWidth = 10; roundRect(g, -230, -100, 460, 200, 22); g.stroke();
      drawText(g, label, 0, 52, { font: "150px NMSansXB", tracking: 6, fill: color });
      g.restore();
    }
    g.restore();
    const before = t < d * 0.66;
    textBlock(g, before
      ? { kicker: "QUICK CHECK", title: ["IS YOUR HOME", "STUCK IN 2015?"], y: 220, size: 112, color: "white", delay: 0.05 }
      : { kicker: "WELCOME TO", title: ["THE 2026 LOOK"], y: 220, size: 120, delay: d * 0.66 }, t, before ? d * 0.66 : d);
  },
};

// ---------- trend card overlay (drawn over a photo scene) ----------
const SW = [["CREAM", "#efe4d0"], ["BEIGE", "#d9c4a3"], ["SAND", "#c8ab84"], ["WARM BROWN", "#9a7350"]];
export function trendOverlay(g, t, sc) {
  const { n, title, extra } = sc.trend;
  const out = outA(t, sc, 0.22);
  g.save();
  g.globalAlpha = out;
  for (let i = 1; i <= 3; i++) {
    g.beginPath(); g.arc(W / 2 + (i - 2) * 40, 214, i === n ? 9 : 6, 0, Math.PI * 2);
    if (i <= n) { g.fillStyle = i === n ? GOLD_L : GOLD; g.fill(); } else { g.strokeStyle = "rgba(242,214,142,0.6)"; g.lineWidth = 2; g.stroke(); }
  }
  shadowOn(g, 26);
  g.globalAlpha = ease.outCubic(prog(t, 0, 0.35)) * out;
  drawText(g, "2026 TREND", W / 2, 278, { font: "30px NMSansB", tracking: 8, fill: GOLD_L });
  const b = pop(t, 0.02, 0.38);
  g.save();
  g.globalAlpha = clamp(b) * out;
  g.translate(W / 2, 390); g.scale(b, b);
  g.beginPath(); g.arc(0, 0, 74, 0, Math.PI * 2); g.fillStyle = "rgba(10,12,15,0.88)"; g.fill();
  shadowOff(g);
  g.strokeStyle = GOLD_L; g.lineWidth = 4; g.stroke();
  drawText(g, String(n), 0, 40, { font: "118px NMSerif", fill: goldGrad(g, -60, 40) });
  g.restore();
  const k1 = ease.outCubic(prog(t, 0.12, 0.55));
  g.globalAlpha = k1 * out;
  const s = fitSize(g, title, "NMSerif", 116, 980, 2);
  drawText(g, title, W / 2, 590 + (1 - k1) * 40, { font: `${s}px NMSerif`, tracking: 2, fill: IVORY });
  shadowOff(g);
  g.globalAlpha = out;
  if (extra === "gloss") {
    const items = [[300, "GLOSSY", "shows marks", false, 0.8], [780, "MATTE", "hides marks", true, 1.2]];
    for (const [cx, label, sub, good, at] of items) {
      const k = pop(t, at, 0.35);
      if (k <= 0) continue;
      g.save();
      g.translate(cx, 1000); g.scale(k, k);
      shadowOn(g, 30, 0.7);
      roundRect(g, -160, -160, 320, 320, 20);
      const lg = g.createLinearGradient(-160, -160, 160, 160);
      if (good) { lg.addColorStop(0, "#d8d0c2"); lg.addColorStop(1, "#cbc2b2"); }
      else { lg.addColorStop(0, "#f4f4f4"); lg.addColorStop(0.45, "#cfd2d6"); lg.addColorStop(0.5, "#ffffff"); lg.addColorStop(0.56, "#c9ccd1"); lg.addColorStop(1, "#e6e7ea"); }
      g.fillStyle = lg; g.fill();
      shadowOff(g);
      if (!good) {
        const r = rng(4);
        for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((r() - 0.5) * 240, (r() - 0.5) * 240, 10 + r() * 16, 6 + r() * 10, r() * 3, 0, Math.PI * 2); g.strokeStyle = "rgba(120,130,140,0.55)"; g.lineWidth = 2; g.stroke(); }
      }
      roundRect(g, -160, -160, 320, 320, 20); g.strokeStyle = good ? GREEN : "rgba(255,255,255,0.6)"; g.lineWidth = good ? 6 : 2; g.stroke();
      drawText(g, label, 0, 215, { font: "40px NMSansXB", tracking: 3, fill: good ? GOLD_L : IVORY });
      drawText(g, sub, 0, 260, { font: "30px NMSansB", fill: "#e6dcc6" });
      if (good) { g.beginPath(); g.arc(130, -130, 30, 0, Math.PI * 2); g.fillStyle = GREEN; g.fill(); check(g, 130, -130, 32); }
      g.restore();
    }
  } else if (extra === "grid") {
    const k = ease.outCubic(prog(t, 0.6, 1.0));
    const m = ease.inOutCubic(prog(t, 1.2, 2.6));
    if (k > 0) {
      g.save();
      g.globalAlpha = k * out;
      roundRect(g, 120, 780, 840, 520, 24); g.clip();
      g.fillStyle = "rgba(10,12,15,0.35)"; g.fillRect(120, 780, 840, 520);
      const step = lerp(70, 260, m);
      g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 4;
      for (let x = 120; x <= 960; x += step) { g.beginPath(); g.moveTo(x, 780); g.lineTo(x, 1300); g.stroke(); }
      for (let y = 780; y <= 1300; y += step * 0.62) { g.beginPath(); g.moveTo(120, y); g.lineTo(960, y); g.stroke(); }
      g.restore();
      g.save();
      g.globalAlpha = k * out;
      roundRect(g, 120, 780, 840, 520, 24); g.strokeStyle = GOLD_L; g.lineWidth = 3; g.stroke();
      g.restore();
      chip(g, W / 2, 780, m < 0.5 ? "SMALL TILES: MANY JOINTS" : "BIG TILES: FEWER JOINTS", { k: k * out, icon: m < 0.5 ? null : "check", stroke: m < 0.5 ? "rgba(255,255,255,0.5)" : GREEN, font: "28px NMSansXB" });
    }
  } else if (extra === "swatches") {
    const gk = pop(t, 0.6);
    if (gk > 0) {
      g.save();
      g.globalAlpha = clamp(gk) * out * (1 - 0.5 * prog(t, 1.2, 1.5));
      g.translate(W / 2, 830); g.scale(gk, gk);
      roundRect(g, -150, -60, 300, 120, 18); g.fillStyle = "#8f959b"; g.fill();
      drawText(g, "COLD GREY", 0, 12, { font: "32px NMSansXB", tracking: 2, fill: "#fff" });
      const sk = prog(t, 1.0, 1.25);
      g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = "round";
      g.beginPath(); g.moveTo(-170, 40); g.lineTo(-170 + 340 * sk, 40 - 80 * sk); g.stroke();
      g.restore();
    }
    SW.forEach(([label, col], i) => {
      const k = pop(t, 1.3 + i * 0.15);
      if (k <= 0) return;
      const cx = 250 + (i % 2) * 580 - (i % 2) * 0, cy = 1000 + Math.floor(i / 2) * 210;
      const x = i % 2 ? 790 : 290;
      g.save();
      g.globalAlpha = clamp(k) * out;
      g.translate(x, cy); g.scale(k, k);
      shadowOn(g, 20, 0.6);
      roundRect(g, -220, -80, 440, 160, 20); g.fillStyle = col; g.fill();
      shadowOff(g);
      roundRect(g, -220, -80, 440, 160, 20); g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 2; g.stroke();
      drawText(g, label, 0, 14, { font: "38px NMSansXB", tracking: 3, fill: i === 3 ? "#fff" : "#2a2116" });
      g.restore();
    });
  }
  g.restore();
}

// ---------- phone helpers ----------
const PX = 300, PY = 360, PW = 480, PH = 980, SX = PX + 14, SY = PY + 14, SWD = PW - 28, SHT = PH - 28;
async function phoneBg(sc) { sc.bg = await prepPhoto("assets/photos-new/pexels-1458283.jpg", "blurdark", 1.1); }
function phone(g, t, sc, drawScreen) {
  drawPhoto(g, sc.bg, camP(t, sc), { zoom: [1.1, 1.0] });
  const glow = g.createRadialGradient(W / 2, 860, 0, W / 2, 860, 700);
  glow.addColorStop(0, "rgba(197,160,82,0.22)"); glow.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = glow; g.fillRect(0, 0, W, H);
  const out = outA(t, sc);
  const a = ease.outCubic(prog(t, 0, 0.45));
  g.save();
  g.globalAlpha = a * out;
  g.translate(0, (1 - a) * 160);
  shadowOn(g, 60, 0.8);
  roundRect(g, PX, PY, PW, PH, 62); g.fillStyle = "#08090b"; g.fill();
  shadowOff(g);
  g.strokeStyle = goldGrad(g, PY, PY + PH); g.lineWidth = 3; g.stroke();
  g.save();
  roundRect(g, SX, SY, SWD, SHT, 50); g.clip();
  g.fillStyle = "#f7f5f0"; g.fillRect(SX, SY, SWD, SHT);
  drawScreen(g);
  // status bar
  g.fillStyle = "rgba(0,0,0,0.0)";
  drawText(g, "10:30", SX + 40, SY + 34, { font: "22px NMSansXB", align: "left", fill: "#1b1d20" });
  g.restore();
  roundRect(g, W / 2 - 55, SY + 12, 110, 30, 15); g.fillStyle = "#08090b"; g.fill();
  g.restore();
  return out;
}
function stepHeader(g, t, sc, n, title) {
  textBlock(g, { kicker: sc.stepKicker ?? `STEP ${n} OF 3`, title: [title], y: 150, size: 84, delay: 0.05 }, t, sc.dur);
}

// ---------- step 1: open the website ----------
const URL = "nadeem-marble.vercel.app";
const phoneWeb = {
  async prep(sc) { await phoneBg(sc); sc.shot = await img("assets/captures/website-mobile.png"); },
  draw(g, t, sc) {
    const d = sc.dur, split = sc.split ?? d * 0.6;
    const typeA = 1.7, typeB = 3.6, load = 3.75;
    const out = phone(g, t, sc, (g) => {
      const pa = prog(t, load + 0.2, load + 0.6);
      if (pa > 0) {
        g.globalAlpha *= 1;
        const s = SWD / sc.shot.width;
        const scroll = ease.inOutSine(prog(t, load + 1.2, split)) * 60;
        g.save(); g.globalAlpha = pa;
        g.drawImage(sc.shot, SX, SY + 110 - scroll, SWD, sc.shot.height * s);
        g.restore();
      }
      // browser bar
      g.fillStyle = "#eceae4"; g.fillRect(SX, SY, SWD, 110);
      roundRect(g, SX + 24, SY + 52, SWD - 48, 46, 23); g.fillStyle = "#ffffff"; g.fill();
      g.strokeStyle = t > 1.3 && t < typeB + 0.2 ? GOLD : "#d6d2c8"; g.lineWidth = 2.5; g.stroke();
      const typed = t < typeA ? "" : URL.slice(0, Math.round(URL.length * prog(t, typeA, typeB)));
      if (!typed && t < typeA) drawText(g, "Search or type web address", SX + 48, SY + 83, { font: "20px NMSansM", align: "left", fill: "#8a8f98" });
      const tw = drawText(g, typed, SX + 48, SY + 84, { font: "22px NMSansB", align: "left", fill: "#1b1d20" });
      if (t > typeA - 0.3 && t < typeB + 0.3 && Math.floor(t * 4) % 2 === 0) { g.fillStyle = "#1b1d20"; g.fillRect(SX + 50 + tw, SY + 62, 2, 26); }
      const lp = prog(t, load, load + 0.5);
      if (lp > 0 && lp < 1) { g.fillStyle = GOLD; g.fillRect(SX, SY + 108, SWD * lp, 4); }
      tapRipple(g, SX + SWD / 2, SY + 75, t, 1.3);
    });
    // reassurance chips after "na login, na password, na payment"
    (sc.chips ?? ["NO LOGIN", "NO PASSWORD", "NO PAYMENT"]).forEach((label, i) => {
      chip(g, W / 2, 900 + i * 100, label, { k: pop(t, split + 0.35 + i * 0.5) * out });
    });
    const uk = pop(t, typeB, 0.35);
    if (uk > 0 && t < split + 0.2) chip(g, W / 2, 1300, URL, { k: uk * out * (1 - prog(t, split, split + 0.2)), fill: "#e8c477", stroke: null, icon: null, font: "36px NMSansXB" });
    stepHeader(g, t, sc, 1, "OPEN THE WEBSITE");
  },
};

// ---------- step 2: tap the green WhatsApp button ----------
const phoneWA = {
  async prep(sc) {
    await phoneBg(sc);
    sc.shot = await img("assets/captures/website-mobile.png");
    sc.room = await prepPhoto("assets/photos/residential-living-room.webp", "dull", 1, 260, 200);
  },
  draw(g, t, sc) {
    const tap = 1.7, chatIn = 2.0, typeA = 2.5, typeB = 3.5, sent = 3.6, photo = 4.2;
    const s = SWD / sc.shot.width;
    const fab = [SX + 912 * s, SY + 48 + 1912 * s * (SHT - 48) / (sc.shot.height * s)];
    const out = phone(g, t, sc, (g) => {
      g.drawImage(sc.shot, SX, SY + 48, SWD, SHT - 48);
      const ci = ease.inOutCubic(prog(t, chatIn, chatIn + 0.4));
      if (ci <= 0) {
        // pulse on the WhatsApp button
        const q = (t * 1.6) % 1;
        g.strokeStyle = `rgba(47,191,113,${1 - q})`; g.lineWidth = 5;
        g.beginPath(); g.arc(fab[0], fab[1], 30 + 40 * q, 0, Math.PI * 2); g.stroke();
        tapRipple(g, fab[0], fab[1], t, tap);
        return;
      }
      const x0 = SX + SWD * (1 - ci);
      g.save();
      g.beginPath(); g.rect(x0, SY, SWD, SHT); g.clip();
      g.fillStyle = "#ece5dd"; g.fillRect(x0, SY, SWD, SHT);
      g.fillStyle = WA; g.fillRect(x0, SY, SWD, 130);
      g.beginPath(); g.arc(x0 + 70, SY + 90, 28, 0, Math.PI * 2); g.fillStyle = "#101318"; g.fill();
      drawMark(g, x0 + 70, SY + 90, 36);
      drawText(g, "Nadeem Marbles", x0 + 112, SY + 100, { font: "28px NMSansXB", align: "left", fill: "#fff" });
      // input bar
      roundRect(g, x0 + 18, SY + SHT - 86, SWD - 110, 60, 30); g.fillStyle = "#fff"; g.fill();
      g.beginPath(); g.arc(x0 + SWD - 54, SY + SHT - 56, 30, 0, Math.PI * 2); g.fillStyle = WA; g.fill();
      const msg = "Assalam o Alaikum! Lounge ka farsh theek karwana hai.";
      const typed = t < sent ? msg.slice(0, Math.round(msg.length * prog(t, typeA, typeB))) : "";
      const shown = typed.length > 26 ? "…" + typed.slice(-25) : typed;
      drawText(g, shown || (t < sent ? "Message" : "Message"), x0 + 40, SY + SHT - 47, { font: "20px NMSansM", align: "left", fill: shown ? "#1b1d20" : "#9aa0a6" });
      if (t > sent) {
        const k = ease.outBack(prog(t, sent, sent + 0.25));
        g.save();
        g.translate(x0 + SWD - 30, SY + 300); g.scale(k, k);
        roundRect(g, -340, -70, 320, 120, 16); g.fillStyle = "#d9fdd3"; g.fill();
        drawText(g, "Assalam o Alaikum! Lounge", -322, -28, { font: "21px NMSansB", align: "left", fill: "#1b1d20" });
        drawText(g, "ka farsh theek karwana hai.", -322, 4, { font: "21px NMSansB", align: "left", fill: "#1b1d20" });
        ticks(g, -64, 30);
        g.restore();
      }
      if (t > photo) {
        const k = ease.outBack(prog(t, photo, photo + 0.25));
        g.save();
        g.translate(x0 + SWD - 30, SY + 540); g.scale(k, k);
        roundRect(g, -300, -110, 280, 220, 16); g.fillStyle = "#d9fdd3"; g.fill();
        g.save(); roundRect(g, -290, -100, 260, 180, 12); g.clip(); g.drawImage(sc.room.c, -290 - (sc.room.pw - 260) / 2, -100 - (sc.room.ph - 200) / 2); g.restore();
        ticks(g, -54, 92);
        g.restore();
      }
      g.restore();
    });
    if (t < chatIn) {
      const ak = pop(t, 0.5, 0.35);
      chip(g, fab[0] - 230, fab[1] - 90, "TAP HERE", { k: ak * out, fill: GREEN, stroke: null, icon: null, font: "30px NMSansXB" });
      finger(g, lerp(700, fab[0], ease.inOutCubic(prog(t, 0.9, tap))), lerp(1400, fab[1], ease.inOutCubic(prog(t, 0.9, tap))), clamp(prog(t, 0.8, 1.0)) * out);
    }
    chip(g, W / 2, 1300, "PHOTO SENT", { k: pop(t, photo + 0.4) * out });
    stepHeader(g, t, sc, 2, "TAP THE GREEN BUTTON");
  },
};

// ---------- step 3: Google Maps -> Directions ----------
const phoneMaps = {
  async prep(sc) {
    await phoneBg(sc);
    const meta = JSON.parse(readFileSync("assets/captures/map/meta.json", "utf8"));
    const m = canvas(SWD, SHT), mg = m.getContext("2d");
    mg.filter = "saturate(0.7) brightness(1.02)";
    const px = (meta.fx - meta.x0) * 256, py = (meta.fy - meta.y0) * 256;
    const sc2 = 1.25;
    for (let j = 0; j < meta.rows; j++) for (let i = 0; i < meta.cols; i++) {
      mg.drawImage(await img(`assets/captures/map/${meta.z}_${meta.x0 + i}_${meta.y0 + j}.png`), (i * 256 - px) * sc2 + SWD / 2, (j * 256 - py) * sc2 + SHT * 0.42, 256 * sc2 + 1, 256 * sc2 + 1);
    }
    sc.map = m;
  },
  draw(g, t, sc) {
    const typeA = 0.9, typeB = 2.2, pinAt = 2.3, cardAt = 2.5, dirTap = 3.3, route = 3.5;
    const pin = [SX + SWD / 2, SY + SHT * 0.42], me = [SX + 90, SY + SHT * 0.66];
    const out = phone(g, t, sc, (g) => {
      g.drawImage(sc.map, SX, SY);
      // route
      const rp = ease.inOutSine(prog(t, route, route + 1.0));
      if (rp > 0) {
        const pts = [me, [me[0] + 60, me[1] - 90], [pin[0] - 40, me[1] - 110], pin];
        g.strokeStyle = "#1a73e8"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath(); g.moveTo(...pts[0]);
        const segs = pts.length - 1, upto = rp * segs;
        for (let i = 1; i <= segs; i++) {
          const f = clamp(upto - (i - 1));
          if (f <= 0) break;
          g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
        }
        g.stroke();
      }
      g.beginPath(); g.arc(me[0], me[1], 14, 0, Math.PI * 2); g.fillStyle = "#1a73e8"; g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke();
      // pin
      const dk = ease.outBack(prog(t, pinAt, pinAt + 0.35));
      if (dk > 0) {
        g.save();
        g.translate(pin[0], pin[1] - (1 - dk) * 120);
        shadowOn(g, 12, 0.5);
        g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-10, -20, -30, -34, -30, -58); g.arc(0, -58, 30, Math.PI, 0); g.bezierCurveTo(30, -34, 10, -20, 0, 0);
        g.fillStyle = goldGrad(g, -90, 0); g.fill();
        shadowOff(g);
        g.beginPath(); g.arc(0, -58, 16, 0, Math.PI * 2); g.fillStyle = "#101318"; g.fill();
        drawMark(g, 0, -58, 22);
        g.restore();
      }
      // search bar
      roundRect(g, SX + 22, SY + 56, SWD - 44, 62, 31); g.fillStyle = "#fff"; g.fill();
      g.strokeStyle = "#d6d2c8"; g.lineWidth = 2; g.stroke();
      g.strokeStyle = "#5f6368"; g.lineWidth = 3.5;
      g.beginPath(); g.arc(SX + 62, SY + 85, 11, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(SX + 70, SY + 93); g.lineTo(SX + 80, SY + 103); g.stroke();
      const q = "Nadeem Marbles";
      const typed = q.slice(0, Math.round(q.length * prog(t, typeA, typeB)));
      drawText(g, typed || "Search here", SX + 96, SY + 96, { font: "24px NMSansB", align: "left", fill: typed ? "#1b1d20" : "#8a8f98" });
      tapRipple(g, SX + SWD / 2, SY + 87, t, 0.6);
      // result card
      const ck = ease.outCubic(prog(t, cardAt, cardAt + 0.35));
      if (ck > 0) {
        const cy = SY + SHT - 250 * ck;
        roundRect(g, SX, cy, SWD, 300, 26); g.fillStyle = "#fff"; g.fill();
        drawText(g, "Nadeem Marbles", SX + 30, cy + 58, { font: "34px NMSansXB", align: "left", fill: "#1b1d20" });
        drawText(g, "Karachi  ·  Open 24 hours", SX + 30, cy + 98, { font: "22px NMSansB", align: "left", fill: "#5f6368" });
        roundRect(g, SX + 30, cy + 130, 200, 60, 30); g.fillStyle = "#1a73e8"; g.fill();
        drawText(g, "Directions", SX + 130, cy + 169, { font: "24px NMSansXB", fill: "#fff" });
        roundRect(g, SX + 246, cy + 130, 130, 60, 30); g.strokeStyle = "#1a73e8"; g.lineWidth = 2.5; g.stroke();
        drawText(g, "Call", SX + 311, cy + 169, { font: "24px NMSansXB", fill: "#1a73e8" });
        tapRipple(g, SX + 130, cy + 160, t, dirTap);
      }
    });
    chip(g, W / 2, 1300, "ROUTE READY", { k: pop(t, route + 1.0) * out });
    stepHeader(g, t, sc, 3, "GOOGLE MAPS");
  },
};

export const TUESDAY_SCENES = { glowup, phoneWeb, phoneWA, phoneMaps };

export function tuesdaySfx(sc) {
  const s = sc.start, d = sc.dur, ev = [];
  if (sc.trend) {
    ev.push({ type: "pop", at: s + 0.05, amp: 0.8 });
    const ex = sc.trend.extra;
    if (ex === "gloss") ev.push({ type: "pop", at: s + 0.8 }, { type: "ding", at: s + 1.2, amp: 0.7 });
    if (ex === "grid") ev.push({ type: "whoosh", at: s + 1.2, dur: 1.4, amp: 0.4 }, { type: "ding", at: s + 2.6, amp: 0.6 });
    if (ex === "swatches") { ev.push({ type: "hit", at: s + 1.0, amp: 0.4 }); for (let i = 0; i < 4; i++) ev.push({ type: "pop", at: s + 1.3 + i * 0.15, amp: 0.7 }); }
  }
  switch (sc.type) {
    case "glowup": ev.push({ type: "hit", at: s + 0.25, amp: 0.6 }, { type: "whoosh", at: s + d * 0.48, dur: d * 0.32, amp: 0.8 }, { type: "shimmer", at: s + d * 0.75, amp: 0.9 }); break;
    case "phoneWeb": {
      ev.push({ type: "tick", at: s + 1.3, amp: 1.2 });
      for (let k = 0; k < 24; k++) ev.push({ type: "tick", at: s + 1.7 + (1.9 * k) / 24, amp: 0.55 });
      const sp = sc.split ?? d * 0.6;
      for (let i = 0; i < 3; i++) ev.push({ type: "pop", at: s + sp + 0.35 + i * 0.5, amp: 0.8 });
      break;
    }
    case "phoneWA":
      ev.push({ type: "tick", at: s + 1.7, amp: 1.3 }, { type: "whoosh", at: s + 1.9, dur: 0.5, amp: 0.4 });
      for (let k = 0; k < 14; k++) ev.push({ type: "tick", at: s + 2.5 + k / 14, amp: 0.5 });
      ev.push({ type: "pop", at: s + 3.6 }, { type: "pop", at: s + 4.2 }, { type: "ding", at: s + 4.6, amp: 0.7 });
      break;
    case "phoneMaps":
      ev.push({ type: "tick", at: s + 0.6, amp: 1.2 });
      for (let k = 0; k < 12; k++) ev.push({ type: "tick", at: s + 0.9 + (1.3 * k) / 12, amp: 0.5 });
      ev.push({ type: "pop", at: s + 2.3 }, { type: "tick", at: s + 3.3, amp: 1.3 }, { type: "whoosh", at: s + 3.5, dur: 1.0, amp: 0.4 }, { type: "ding", at: s + 4.5, amp: 0.8 });
      break;
  }
  return ev;
}
