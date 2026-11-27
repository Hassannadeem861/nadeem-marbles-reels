// "Marble ya Tiles?" scenes: the family face-off and the room-by-room answer cards.
import {
  W, H, GOLD, GOLD_L, IVORY, clamp, lerp, prog, ease, rng, canvas, prepPhoto, drawPhoto, shade,
  textBlock, drawText, textWidth, fitSize, goldGrad, roundRect,
} from "./gfx.mjs";

const camP = (t, sc) => ease.inOutSine(clamp(t / sc.dur));
const outA = (t, sc, d = 0.25) => clamp((sc.dur - t) / d);
const GREEN = "#2fbf71", RED = "#e5383b";
const pop = (t, a, d = 0.3) => ease.outBack(prog(t, a, a + d));
const shadowOn = (g, b = 24, a = 0.7) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetY = 4; };
const shadowOff = (g) => { g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0; };
function mark(g, x, y, ok, r = 30) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = ok ? GREEN : RED; g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = r * 0.2; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath();
  if (ok) { g.moveTo(x - r * 0.45, y); g.lineTo(x - r * 0.12, y + r * 0.32); g.lineTo(x + r * 0.48, y - r * 0.36); }
  else { const k = r * 0.38; g.moveTo(x - k, y - k); g.lineTo(x + k, y + k); g.moveTo(x + k, y - k); g.lineTo(x - k, y + k); }
  g.stroke();
}
function bubble(g, x, y, who, text, k, tailLeft = true) {
  if (k <= 0) return;
  g.save();
  g.globalAlpha *= clamp(k);
  g.translate(x, y); g.rotate(tailLeft ? -0.05 : 0.05); g.scale(k, k);
  const lw = textWidth(g, text, "84px NMSansXB", 2) + 90;
  shadowOn(g, 30, 0.6);
  roundRect(g, -lw / 2, -80, lw, 160, 50); g.fillStyle = "#fff8e6"; g.fill();
  g.beginPath(); g.moveTo(tailLeft ? -lw / 2 + 60 : lw / 2 - 60, 70); g.lineTo(tailLeft ? -lw / 2 + 30 : lw / 2 - 30, 140); g.lineTo(tailLeft ? -lw / 2 + 120 : lw / 2 - 120, 76); g.closePath(); g.fill();
  shadowOff(g);
  drawText(g, text, 0, 30, { font: "84px NMSansXB", tracking: 2, fill: "#14171b" });
  const tw = textWidth(g, who, "26px NMSansXB", 4) + 36;
  roundRect(g, -tw / 2, -104, tw, 44, 22); g.fillStyle = GOLD; g.fill();
  drawText(g, who, 0, -73, { font: "26px NMSansXB", tracking: 4, fill: "#14171b" });
  g.restore();
}

// ---------- Abbu vs Ammi face-off ----------
const versus = {
  async prep(sc) {
    sc.A = await prepPhoto(sc.photoA, "warm", 1.12);
    sc.B = await prepPhoto(sc.photoB, "warm", 1.12);
  },
  draw(g, t, sc) {
    const p = camP(t, sc);
    const lt = sc.lineT ?? [0.4, 2.5];
    const shake = Math.exp(-Math.max(0, t - 0.15) * 8) * 14 * (t > 0.15 ? 1 : 0);
    g.save();
    g.translate(Math.sin(t * 80) * shake, 0);
    drawPhoto(g, sc.B, p, { zoom: [1.12, 1.02], focus: [0.5, 0.6] });
    g.save();
    g.beginPath(); g.moveTo(-20, -20); g.lineTo(640, -20); g.lineTo(440, H + 20); g.lineTo(-20, H + 20); g.closePath(); g.clip();
    drawPhoto(g, sc.A, p, { zoom: [1.12, 1.02], focus: [0.5, 0.55] });
    g.restore();
    g.restore();
    shade(g, { top: 0.8, bottom: 0.55, topEnd: 620 });
    // lightning divider
    g.save();
    g.shadowColor = GOLD_L; g.shadowBlur = 30; g.strokeStyle = "#fff1c4"; g.lineWidth = 7;
    const r = rng(Math.floor(t * 12));
    g.beginPath(); g.moveTo(640, -20);
    for (let i = 1; i <= 12; i++) { const y = (i / 12) * (H + 40) - 20; g.lineTo(lerp(640, 440, i / 12) + (r() - 0.5) * 30, y); }
    g.stroke();
    g.restore();
    const out = outA(t, sc);
    // VS
    const vs = pop(t, 0.1, 0.35);
    g.save();
    g.globalAlpha = out;
    g.translate(540, 980); g.rotate(-0.08); g.scale(vs * (1 + 0.04 * Math.sin(t * 9)), vs * (1 + 0.04 * Math.sin(t * 9)));
    shadowOn(g, 40, 0.8);
    drawText(g, "VS", 0, 70, { font: "220px NMSansXB", fill: goldGrad(g, -120, 70), stroke: "#14171b", strokeW: 14 });
    g.restore();
    g.save();
    g.globalAlpha = out;
    bubble(g, 300, 720, "ABBU", "MARBLE!", pop(t, lt[0], 0.3), true);
    bubble(g, 780, 1160, "AMMI", "TILES!", pop(t, lt[1] ?? lt[0] + 2, 0.3), false);
    g.restore();
    textBlock(g, { kicker: "GHAR KA JHAGRA  ·  ROUND 1", title: ["KAUN JEETEGA?"], y: 190, size: 110, color: "white", delay: 0.05 }, t, sc.dur);
  },
};

// ---------- room answer cards ----------
const CW = 410, CH = 440, CY = 760, CX = [80, 590];
const room = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, "warm", 1.12);
    sc.marbleSw = await prepPhoto("assets/photos/marble-white-veined.webp", "warm", 1, CW, 260);
    // tile swatch: drawn porcelain tiles (plain, or "khurdari" with grip texture)
    const mk = (rough) => {
      const c = canvas(CW, 260), cg = c.getContext("2d");
      cg.fillStyle = rough ? "#cbbfa9" : "#ddd3c3"; cg.fillRect(0, 0, CW, 260);
      const r = rng(rough ? 3 : 9);
      for (let i = 0; i < (rough ? 2600 : 500); i++) { cg.fillStyle = `rgba(${r() < 0.5 ? "90,80,60" : "255,255,255"},${rough ? 0.22 : 0.08})`; cg.fillRect(r() * CW, r() * 260, rough ? 2.5 : 2, rough ? 2.5 : 2); }
      cg.strokeStyle = "rgba(255,255,255,0.85)"; cg.lineWidth = 4;
      for (let x = 0; x <= CW; x += 136) { cg.beginPath(); cg.moveTo(x, 0); cg.lineTo(x, 260); cg.stroke(); }
      cg.beginPath(); cg.moveTo(0, 130); cg.lineTo(CW, 130); cg.stroke();
      return c;
    };
    sc.tileSw = mk(false);
    sc.roughSw = mk(true);
  },
  draw(g, t, sc) {
    const R = sc.room, d = sc.dur;
    drawPhoto(g, sc.P, camP(t, sc), { zoom: [1.12, 1.0], focus: [0.5, 0.55] });
    g.fillStyle = "rgba(8,9,11,0.35)"; g.fillRect(0, 0, W, H);
    shade(g, { top: 0.85, bottom: 0.6, topEnd: 720 });
    const out = outA(t, sc);
    // header
    g.save();
    g.globalAlpha = out;
    for (let i = 1; i <= 3; i++) {
      g.beginPath(); g.arc(W / 2 + (i - 2) * 40, 214, i === R.n ? 9 : 6, 0, Math.PI * 2);
      if (i <= R.n) { g.fillStyle = i === R.n ? GOLD_L : GOLD; g.fill(); } else { g.strokeStyle = "rgba(242,214,142,0.6)"; g.lineWidth = 2; g.stroke(); }
    }
    g.restore();
    textBlock(g, { kicker: `KAMRA ${R.n}`, title: [R.name], y: 250, size: 120, delay: 0.02 }, t, d);
    const badgeAt = Math.min(1.8, d * 0.42), winAt = badgeAt + 0.45;
    [["marble", 0], ["tiles", 1]].forEach(([key, i]) => {
      const [label, reason, ok] = R[key];
      const k = pop(t, 0.15 + i * 0.15, 0.35);
      if (k <= 0) return;
      const x = CX[i];
      const win = ok && t > (i ? winAt : badgeAt) && !(R.marble[2] && R.tiles[2] && i === 1);
      g.save();
      g.globalAlpha = clamp(k) * out;
      const s = k * (win ? 1 + 0.04 * ease.outBack(prog(t, i ? winAt : badgeAt, (i ? winAt : badgeAt) + 0.3)) : 1);
      g.translate(x + CW / 2, CY + CH / 2); g.scale(s, s); g.translate(-(x + CW / 2), -(CY + CH / 2));
      shadowOn(g, 30, 0.7);
      roundRect(g, x, CY, CW, CH, 26); g.fillStyle = "rgba(14,16,20,0.92)"; g.fill();
      shadowOff(g);
      g.save();
      roundRect(g, x, CY, CW, 260, 26); g.clip();
      const sw = i === 0 ? sc.marbleSw.c : R.anim === "slip" ? sc.roughSw : sc.tileSw;
      g.drawImage(sw, x, CY, CW, 260);
      if (i === 0 && R.anim === "slip") {
        const lg = g.createLinearGradient(x, CY, x + CW, CY + 260);
        lg.addColorStop(0.35, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,255,255,0.55)"); lg.addColorStop(0.65, "rgba(255,255,255,0)");
        g.fillStyle = lg; g.fillRect(x, CY, CW, 260);
        g.fillStyle = "rgba(150,200,240,0.35)"; g.beginPath(); g.ellipse(x + CW / 2, CY + 200, 150, 30, 0, 0, Math.PI * 2); g.fill();
      }
      if (i === 0) ANIMS[R.anim]?.(g, t, x, CY);
      g.restore();
      const showMark = t > (i ? winAt : badgeAt);
      roundRect(g, x, CY, CW, CH, 26);
      g.strokeStyle = showMark ? (ok ? GREEN : RED) : "rgba(242,214,142,0.5)"; g.lineWidth = showMark ? 5 : 2; g.stroke();
      drawText(g, label, x + CW / 2, CY + 325, { font: `${fitSize(g, label, "NMSansXB", 40, CW - 40, 2)}px NMSansXB`, tracking: 2, fill: GOLD_L });
      drawText(g, reason, x + CW / 2, CY + 385, { font: "36px NMSansB", fill: IVORY });
      if (showMark) {
        const mk = pop(t, i ? winAt : badgeAt, 0.3);
        g.save(); g.translate(x + CW - 30, CY + 30); g.scale(mk, mk); mark(g, 0, 0, ok, 34); g.restore();
      }
      g.restore();
    });
  },
};

export const ANIMS = {
  lemon(g, t, x, y) {
    const cx = x + CW / 2, cy = y + 140;
    const fall = ease.inCubic(prog(t, 0.55, 0.85));
    if (t < 1.3) {
      g.save();
      g.globalAlpha = 1 - prog(t, 1.0, 1.3);
      g.translate(cx, lerp(y - 80, cy, fall)); g.rotate(fall * 1.2);
      g.beginPath(); g.ellipse(0, 0, 46, 36, 0, 0, Math.PI * 2); g.fillStyle = "#f4d03f"; g.fill();
      g.strokeStyle = "#c9a227"; g.lineWidth = 3; g.stroke();
      g.beginPath(); g.ellipse(44, -6, 9, 7, 0, 0, Math.PI * 2); g.fillStyle = "#e1b92c"; g.fill();
      g.beginPath(); g.ellipse(-30, -38, 18, 8, -0.6, 0, Math.PI * 2); g.fillStyle = "#5c9b3c"; g.fill();
      g.restore();
    }
    const sp = prog(t, 0.85, 1.25);
    if (sp > 0 && sp < 1) for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2, r = 30 + 90 * sp;
      g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.5, 7 * (1 - sp), 0, Math.PI * 2); g.fillStyle = "rgba(250,225,90,0.9)"; g.fill();
    }
    const st = ease.outCubic(prog(t, 1.0, 1.6));
    if (st > 0) {
      g.fillStyle = `rgba(150,140,120,${0.45 * st})`;
      g.beginPath(); g.ellipse(cx, cy + 10, 85, 50, 0.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = `rgba(110,100,85,${0.7 * st})`; g.lineWidth = 4;
      g.beginPath(); g.ellipse(cx, cy + 10, 85, 50, 0.2, 0, Math.PI * 2); g.stroke();
    }
  },
  slip(g, t, x, y) {
    const walk = prog(t, 0.3, 0.8), slip = ease.outCubic(prog(t, 0.8, 1.25));
    const fx = x + 90 + walk * 160, fy = y + 205;
    g.save();
    g.translate(fx, fy); g.rotate(-slip * 1.25);
    g.strokeStyle = "#14171b"; g.lineWidth = 9; g.lineCap = "round";
    const sw = Math.sin(walk * 18) * 0.5 * (1 - slip);
    g.beginPath(); g.moveTo(0, -60); g.lineTo(Math.sin(sw) * 30 + slip * 50, 0); g.moveTo(0, -60); g.lineTo(-Math.sin(sw) * 30 + slip * 70, -slip * 20); g.stroke();
    g.beginPath(); g.moveTo(0, -60); g.lineTo(0, -130); g.stroke();
    g.beginPath(); g.moveTo(0, -115); g.lineTo(-35 - slip * 20, -85 - slip * 40); g.moveTo(0, -115); g.lineTo(35 + slip * 10, -90 - slip * 50); g.stroke();
    g.beginPath(); g.arc(0, -160, 24, 0, Math.PI * 2); g.fillStyle = "#14171b"; g.fill();
    g.restore();
    const k = ease.outBack(prog(t, 1.0, 1.3));
    if (k > 0) {
      g.save(); g.translate(x + CW / 2 - 20, y + 80); g.rotate(-0.08); g.scale(k, k);
      drawText(g, "PHISAL GAYE!", 0, 0, { font: "36px NMSansXB", fill: "#fff", stroke: RED, strokeW: 10 });
      g.restore();
    }
  },
  shine(g, t, x, y) {
    for (let i = 0; i < 5; i++) {
      const tw = Math.max(0, Math.sin(t * 4 + i * 1.7));
      const sx = x + 60 + ((i * 97) % (CW - 120)), sy = y + 50 + ((i * 61) % 160), r = 10 + 14 * tw;
      g.save(); g.translate(sx, sy); g.globalAlpha = tw;
      g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.25, -r * 0.25); g.lineTo(r, 0); g.lineTo(r * 0.25, r * 0.25); g.lineTo(0, r); g.lineTo(-r * 0.25, r * 0.25); g.lineTo(-r, 0); g.lineTo(-r * 0.25, -r * 0.25); g.closePath(); g.fill();
      g.restore();
    }
    const gp = (t * 0.5) % 1, gx = lerp(x - 150, x + CW + 150, gp);
    const lg = g.createLinearGradient(gx - 70, 0, gx + 70, 0);
    lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,250,235,0.45)"); lg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = lg; g.fillRect(x, y, CW, 260);
  },
};

export const MVT_SCENES = { versus, room };

export function mvtSfx(sc) {
  const s = sc.start, d = sc.dur, ev = [];
  if (sc.type === "versus") {
    ev.push({ type: "ding", at: s + 0.05, amp: 1 }, { type: "impact", at: s + 0.15, amp: 0.8 });
    for (const lt of sc.lineT ?? []) ev.push({ type: "pop", at: s + lt, amp: 1 });
  }
  if (sc.type === "room") {
    const badgeAt = Math.min(1.8, d * 0.42);
    ev.push({ type: "pop", at: s + 0.15, amp: 0.6 }, { type: "pop", at: s + 0.3, amp: 0.6 });
    if (sc.room.anim === "lemon") ev.push({ type: "drip", at: s + 0.85, amp: 1.4 }, { type: "hit", at: s + 0.9, amp: 0.35 });
    if (sc.room.anim === "slip") ev.push({ type: "whoosh", at: s + 0.8, dur: 0.45, amp: 0.7 }, { type: "hit", at: s + 1.2, amp: 0.6 });
    if (sc.room.anim === "shine") ev.push({ type: "shimmer", at: s + 0.4, amp: 0.8 });
    ev.push({ type: sc.room.marble[2] ? "ding" : "hit", at: s + badgeAt, amp: 0.6 }, { type: "ding", at: s + badgeAt + 0.45, amp: 0.8 });
  }
  return ev;
}
