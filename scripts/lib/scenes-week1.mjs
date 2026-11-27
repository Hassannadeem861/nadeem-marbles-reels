// Week 1 scenes: coin tap test and spare tiles.
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, roundRect,
} from "./gfx.mjs";

const outA = (t, sc, d = 0.25) => clamp((sc.dur - t) / d);
const pop = (t, a, d = 0.3) => ease.outBack(prog(t, a, a + d));
const GREEN = "#2fbf71", RED = "#e5383b";
const shadowOn = (g, b = 24, a = 0.7) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetY = 4; };
const shadowOff = (g) => { g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0; };

const T = 300, J = 8, X0 = (W - (3 * T + 2 * J)) / 2, Y0 = 640;
const tileXY = (i, j) => [X0 + i * (T + J), Y0 + j * (T + J)];
export const TAPS = { tap: [[0.35, 0], [0.7, 0], [1.6, 1], [1.95, 1]], mark: [] };

function coin(g, x, y, lift = 0) {
  g.save();
  g.translate(x, y - lift);
  shadowOn(g, 16 + lift * 0.4, 0.55);
  g.beginPath(); g.ellipse(0, 0, 46, 40, 0, 0, Math.PI * 2);
  const rg = g.createLinearGradient(-46, -40, 46, 40);
  rg.addColorStop(0, "#f2f2f2"); rg.addColorStop(0.5, "#a9adb3"); rg.addColorStop(1, "#e3e5e8");
  g.fillStyle = rg; g.fill();
  shadowOff(g);
  g.strokeStyle = "#7d8187"; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.ellipse(0, 0, 34, 29, 0, 0, Math.PI * 2); g.strokeStyle = "rgba(90,95,100,0.6)"; g.lineWidth = 2; g.stroke();
  drawText(g, "Rs", 0, 9, { font: "24px NMSansXB", fill: "#6b6f75" });
  g.restore();
}

const coinTap = {
  async prep(sc) {
    sc.tex = await prepPhoto("assets/photos/marble-white-veined.webp", "warm", 1, 1100, 1500);
    sc.bg = await prepPhoto("assets/photos/white-tiles-grout-lines.webp", "brightness(0.5) grayscale(0.3)", 1.1);
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, clamp(t / sc.dur), { zoom: [1.1, 1.0] });
    g.fillStyle = "rgba(8,9,11,0.5)"; g.fillRect(0, 0, W, H);
    const out = outA(t, sc);
    const hot = [1, 1];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const [x, y] = tileXY(i, j);
      g.drawImage(sc.tex.c, (i * 330) % 800, (j * 360) % 1200, T, T, x, y, T, T);
    }
    const taps = TAPS[sc.variant] ?? [];
    const targets = [tileXY(0, 0), tileXY(...hot)].map(([x, y]) => [x + T / 2, y + T / 2]);
    if (sc.variant === "intro") {
      const b = Math.sin(t * 3) * 14, k = pop(t, 0.1, 0.4);
      g.save(); g.translate(W / 2, 1000 + b); g.scale(2.6 * k, 2.6 * k); coin(g, 0, 0, 0); g.restore();
      textBlock(g, { kicker: "10-SECOND TILE TEST", title: ["SIKKA TEST"], y: 260, size: 140, delay: 0.05 }, t, sc.dur);
    } else if (sc.variant === "tap") {
      // coin moves between taps, lifting and dropping
      let cx = targets[0][0], cy = targets[0][1], lift = 40;
      for (const [at, k] of taps) {
        const [tx, ty] = targets[k];
        if (t > at - 0.35) { const m = ease.inOutCubic(prog(t, at - 0.35, at - 0.15)); cx = lerp(cx, tx, m); cy = lerp(cy, ty, m); }
        if (t > at - 0.2 && t < at + 0.2) lift = 40 * Math.abs(t - at) / 0.2;
      }
      // ripples + sound words
      for (const [at, k] of taps) {
        const q = prog(t, at, at + 0.6);
        if (q <= 0 || q >= 1) continue;
        const [tx, ty] = targets[k];
        g.strokeStyle = k ? `rgba(229,56,59,${0.9 * (1 - q)})` : `rgba(47,191,113,${0.9 * (1 - q)})`;
        g.lineWidth = 5;
        g.beginPath(); g.arc(tx, ty, 50 + (k ? 220 : 120) * q, 0, Math.PI * 2); g.stroke();
      }
      const w1 = pop(t, 0.35), w2 = pop(t, 1.6);
      g.save(); g.globalAlpha = out;
      if (w1 > 0 && t < 1.5) { g.save(); g.translate(targets[0][0] + 40, targets[0][1] - 190); g.rotate(-0.08); g.scale(w1, w1); drawText(g, "TAK TAK", 0, 0, { font: "70px NMSansXB", fill: "#fff", stroke: GREEN, strokeW: 12 }); g.restore(); }
      if (w2 > 0) {
        g.save(); g.translate(targets[1][0] + 60, targets[1][1] - 200); g.rotate(0.06); g.scale(w2, w2);
        drawText(g, "DHAP!", 0, 0, { font: "96px NMSansXB", fill: "#fff", stroke: RED, strokeW: 14 }); g.restore();
        const [hx, hy] = tileXY(...hot);
        g.strokeStyle = RED; g.lineWidth = 7; g.strokeRect(hx + 4, hy + 4, T - 8, T - 8);
      }
      g.restore();
      coin(g, cx, cy, lift);
      // legend
      const lk = pop(t, 2.4);
      if (lk > 0) {
        g.save(); g.globalAlpha = clamp(lk) * out;
        for (const [i, label, col] of [[0, "TAK = THEEK", GREEN], [1, "DHAP = KHOKHLI", RED]]) {
          const x = i ? 770 : 310, y = 1640;
          g.save(); g.translate(x, y); g.scale(lk, lk);
          const lw = textWidth(g, label, "34px NMSansXB", 2) + 60;
          roundRect(g, -lw / 2, -36, lw, 72, 36); g.fillStyle = col; g.fill();
          drawText(g, label, 0, 12, { font: "34px NMSansXB", tracking: 2, fill: "#fff" });
          g.restore();
        }
        g.restore();
      }
      textBlock(g, { kicker: "SUNIYE", title: ["AWAAZ KA FARQ"], y: 230, size: 116, delay: 0.05 }, t, sc.dur);
    } else {
      // mark the hollow tile with tape, then a phone-camera flash
      const [hx, hy] = tileXY(...hot);
      const tp = ease.outCubic(prog(t, 0.4, 1.0));
      g.save();
      g.translate(hx + T / 2, hy + T / 2); g.rotate(-0.5);
      g.fillStyle = "rgba(60,140,230,0.85)";
      g.fillRect(-170 * tp, -24, 340 * tp, 48);
      g.rotate(1.0);
      const tp2 = ease.outCubic(prog(t, 0.8, 1.3));
      g.fillRect(-170 * tp2, -24, 340 * tp2, 48);
      g.restore();
      const fl = prog(t, 1.8, 2.2);
      if (fl > 0 && fl < 1) { g.fillStyle = `rgba(255,255,255,${0.85 * (1 - fl)})`; g.fillRect(0, 0, W, H); }
      // viewfinder corners
      const vk = ease.outCubic(prog(t, 1.3, 1.7));
      if (vk > 0) {
        g.strokeStyle = `rgba(255,255,255,${vk})`; g.lineWidth = 8;
        const pad = 60, x0 = hx - pad, y0 = hy - pad, s = T + pad * 2, c = 70;
        for (const [ax, ay, dx, dy] of [[x0, y0, 1, 1], [x0 + s, y0, -1, 1], [x0, y0 + s, 1, -1], [x0 + s, y0 + s, -1, -1]]) {
          g.beginPath(); g.moveTo(ax + dx * c, ay); g.lineTo(ax, ay); g.lineTo(ax, ay + dy * c); g.stroke();
        }
      }
      const ck = pop(t, 2.2);
      if (ck > 0) {
        g.save(); g.globalAlpha = clamp(ck) * out; g.translate(W / 2, 1640); g.scale(ck, ck);
        const label = "PHOTO TAYYAR";
        const lw = textWidth(g, label, "36px NMSansXB", 2) + 110;
        roundRect(g, -lw / 2, -38, lw, 76, 38); g.fillStyle = "rgba(10,12,15,0.9)"; g.fill();
        g.strokeStyle = GREEN; g.lineWidth = 3; g.stroke();
        g.beginPath(); g.arc(-lw / 2 + 40, 0, 22, 0, Math.PI * 2); g.fillStyle = GREEN; g.fill();
        g.strokeStyle = "#fff"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(-lw / 2 + 30, 0); g.lineTo(-lw / 2 + 37, 8); g.lineTo(-lw / 2 + 51, -8); g.stroke();
        drawText(g, label, 26, 13, { font: "36px NMSansXB", tracking: 2, fill: IVORY });
        g.restore();
      }
      textBlock(g, { kicker: "AGLA QADAM", title: ["NISHAAN LAGAYEIN"], y: 230, size: 108, delay: 0.05 }, t, sc.dur);
    }
  },
};

// ---------- spare tiles: keep a few from the same batch ----------
const spare = {
  async prep(sc) {
    sc.bg = await prepPhoto("assets/photos/black-marble-veins.webp", "blurdark", 1.1);
    sc.tex = await prepPhoto("assets/photos/marble-grey-veined.webp", "warm", 1, 420, 120);
  },
  draw(g, t, sc) {
    drawPhoto(g, sc.bg, clamp(t / sc.dur), { zoom: [1.1, 1.0] });
    const out = outA(t, sc);
    g.save();
    g.globalAlpha = out;
    // three boxes dropping onto a stack
    for (let i = 0; i < 3; i++) {
      const k = ease.outBack(prog(t, 0.3 + i * 0.3, 0.75 + i * 0.3));
      if (k <= 0) continue;
      const y = 1180 - i * 150 - (1 - k) * 500;
      g.save();
      g.translate(W / 2, y); g.rotate((i - 1) * 0.03);
      shadowOn(g, 24, 0.6);
      roundRect(g, -260, -70, 520, 140, 10); g.fillStyle = "#c79a5a"; g.fill();
      shadowOff(g);
      g.strokeStyle = "#8a6232"; g.lineWidth = 3; g.stroke();
      g.drawImage(sc.tex.c, -200, -50, 400, 100);
      g.strokeStyle = "#fff"; g.lineWidth = 2; g.strokeRect(-200, -50, 400, 100);
      g.restore();
    }
    const lk = pop(t, 1.4);
    if (lk > 0) {
      g.save(); g.translate(W / 2 + 230, 820); g.rotate(0.12); g.scale(lk, lk);
      roundRect(g, -150, -50, 300, 100, 12); g.fillStyle = "#fff8e6"; g.fill();
      drawText(g, "EXTRA", 0, -2, { font: "40px NMSansXB", tracking: 3, fill: "#14171b" });
      drawText(g, "same batch", 0, 34, { font: "24px NMSansB", fill: "#6b5a3a" });
      g.restore();
    }
    const ck = pop(t, 2.2);
    if (ck > 0) {
      g.save(); g.translate(W / 2, 1300); g.scale(ck, ck);
      const label = "SAMBHAAL KAR RAKHEIN";
      const lw = textWidth(g, label, "36px NMSansXB", 2) + 60;
      roundRect(g, -lw / 2, -38, lw, 76, 38); g.fillStyle = GREEN; g.fill();
      drawText(g, label, 0, 13, { font: "36px NMSansXB", tracking: 2, fill: "#fff" });
      g.restore();
    }
    g.restore();
    textBlock(g, { kicker: "SAWAL 3", title: ["EXTRA TILES?"], y: 220, size: 120, delay: 0.05 }, t, sc.dur);
  },
};

export const WEEK1_SCENES = { coinTap, spare };

export function week1Sfx(sc) {
  const s = sc.start, ev = [];
  if (sc.type === "coinTap" && sc.variant === "tap") {
    for (const [at, k] of TAPS.tap) ev.push(k ? { type: "knock", at: s + at, amp: 1.2 } : { type: "tak", at: s + at, amp: 1 });
    ev.push({ type: "pop", at: s + 2.4, amp: 0.7 });
  }
  if (sc.type === "coinTap" && sc.variant === "mark") ev.push({ type: "whoosh", at: s + 0.4, dur: 0.6, amp: 0.4 }, { type: "tick", at: s + 1.8, amp: 1.6 }, { type: "pop", at: s + 2.2 });
  if (sc.type === "spare") { for (let i = 0; i < 3; i++) ev.push({ type: "knock", at: s + 0.75 + i * 0.3, amp: 0.6 }); ev.push({ type: "pop", at: s + 1.4 }, { type: "ding", at: s + 2.2, amp: 0.7 }); }
  if (sc.half) ev.push({ type: "whoosh", at: s + 0.2, dur: 0.6, amp: 0.6 }, { type: "shimmer", at: s + 0.9, amp: 0.7 });
  if (sc.problem && sc.problem.stamp === "DUSHMAN") ev.push({ type: "sting", at: s + 0.45, amp: 0.6 });
  if (sc.anim === "lemon") ev.push({ type: "drip", at: s + 0.85, amp: 1.4 });
  return ev;
}
