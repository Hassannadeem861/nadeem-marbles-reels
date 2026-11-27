// Younus & Sons scenes: navy + gold logo intro, brand message, contact end card.
import { W, H, IVORY, clamp, prog, ease, img, drawText, goldGrad, roundRect, fitSize } from "./gfx.mjs";

const NAVY = "#0b1d3f", NAVY_D = "#040a18";
const outA = (t, sc, d = 0.3) => clamp((sc.dur - t) / d);

function navyBg(g, t, cy = 820) {
  const gr = g.createRadialGradient(W / 2, cy, 40, W / 2, cy, 1250);
  gr.addColorStop(0, "#16336b"); gr.addColorStop(0.45, NAVY); gr.addColorStop(1, NAVY_D);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // slow rotating gold light rays behind the logo
  g.save(); g.translate(W / 2, cy); g.rotate(t * 0.06); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 12; i++) {
    g.rotate(Math.PI / 6);
    const rg = g.createLinearGradient(0, 0, 0, -1100);
    rg.addColorStop(0, "rgba(232,196,119,0.10)"); rg.addColorStop(1, "rgba(232,196,119,0)");
    g.fillStyle = rg; g.beginPath(); g.moveTo(0, 0); g.lineTo(-60, -1100); g.lineTo(60, -1100); g.closePath(); g.fill();
  }
  g.restore();
}

// logo with gold ring sweep and a diagonal glint
function logo(g, L, t, cx, cy, size, t0 = 0) {
  const k = ease.outBack(prog(t, t0, t0 + 0.9));
  if (k <= 0) return;
  const s = size * (0.7 + 0.3 * k);
  g.save();
  g.globalAlpha = clamp(prog(t, t0, t0 + 0.4));
  g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 50; g.shadowOffsetY = 12;
  g.drawImage(L, cx - s / 2, cy - s / 2, s, s);
  g.shadowColor = "transparent";
  // ring sweep
  const a = ease.inOutCubic(prog(t, t0 + 0.2, t0 + 1.4));
  g.strokeStyle = goldGrad(g, cy - s / 2, cy + s / 2); g.lineWidth = 6; g.lineCap = "round";
  g.beginPath(); g.arc(cx, cy, s / 2 + 22, -Math.PI / 2, -Math.PI / 2 + a * Math.PI * 2); g.stroke();
  // glint
  const gp = prog(t, t0 + 1.2, t0 + 2.0);
  if (gp > 0 && gp < 1) {
    g.save(); g.beginPath(); g.arc(cx, cy, s / 2, 0, Math.PI * 2); g.clip();
    const x = cx - s + gp * s * 2;
    const gl = g.createLinearGradient(x - 120, 0, x + 120, 0);
    gl.addColorStop(0, "rgba(255,255,255,0)"); gl.addColorStop(0.5, "rgba(255,248,220,0.55)"); gl.addColorStop(1, "rgba(255,255,255,0)");
    g.globalCompositeOperation = "lighter"; g.fillStyle = gl; g.fillRect(cx - s, cy - s, s * 2, s * 2);
    g.restore();
  }
  g.restore();
}

const fadeUp = (g, t, t0, fn) => {
  const a = ease.outCubic(prog(t, t0, t0 + 0.5));
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a; g.translate(0, (1 - a) * 30); fn(); g.restore();
};

const ysIntro = {
  async prep(sc) { sc.L = await img("assets/brand/younus-logo.png"); },
  draw(g, t, sc) {
    navyBg(g, t, 820);
    g.save(); g.globalAlpha = outA(t, sc);
    fadeUp(g, t, 0.05, () => drawText(g, "KARACHI", W / 2, 330, { font: "28px NMSansXB", tracking: 14, fill: "#e8c477" }));
    logo(g, sc.L, t, W / 2, 820, 660, 0.1);
    g.restore();
  },
};

const ysBrand = {
  async prep(sc) { sc.L = await img("assets/brand/younus-logo.png"); },
  draw(g, t, sc) {
    navyBg(g, t, 640);
    g.save(); g.globalAlpha = outA(t, sc);
    logo(g, sc.L, t, W / 2, 620, 440, 0.05);
    fadeUp(g, t, 0.6, () => drawText(g, "QUALITY  ·  MEHNAT  ·  BHAROSA", W / 2, 990, { font: "34px NMSansXB", tracking: 6, fill: "#e8c477" }));
    fadeUp(g, t, 0.85, () => drawText(g, "Construction  ·  Tiles  ·  Marble", W / 2, 1060, { font: "46px NMSerifSB", fill: IVORY }));
    g.restore();
  },
};

const ysEnd = {
  async prep(sc) { sc.L = await img("assets/brand/younus-logo.png"); },
  draw(g, t, sc) {
    navyBg(g, t, 520);
    logo(g, sc.L, t, W / 2, 500, 400, 0);
    fadeUp(g, t, 0.3, () => {
      const f = fitSize(g, "YOUNUS & SONS", "NMSerifSB", 112, W - 120);
      g.fillStyle = goldGrad(g, 830, 930);
      drawText(g, "YOUNUS & SONS", W / 2, 920, { font: `${f}px NMSerifSB`, tracking: 4, fill: goldGrad(g, 830, 930) });
    });
    fadeUp(g, t, 0.45, () => drawText(g, "CONSTRUCTION & TILES WORK", W / 2, 990, { font: "34px NMSansXB", tracking: 8, fill: IVORY }));
    fadeUp(g, t, 0.6, () => {
      g.strokeStyle = "rgba(232,196,119,0.6)"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(W / 2 - 200, 1050); g.lineTo(W / 2 + 200, 1050); g.stroke();
      drawText(g, "CALL / WHATSAPP", W / 2, 1120, { font: "30px NMSansB", tracking: 10, fill: "#e8c477" });
      drawText(g, "+92 310 2571193", W / 2, 1220, { font: "92px NMSansXB", tracking: 2, fill: IVORY });
    });
    // WhatsApp button, gentle pulse
    const k = ease.outBack(prog(t, 0.8, 1.2));
    if (k > 0) {
      const p = 1 + 0.03 * Math.sin(t * 6);
      g.save(); g.translate(W / 2, 1370); g.scale(k * p, k * p);
      roundRect(g, -300, -55, 600, 110, 55); g.fillStyle = "#25d366"; g.fill();
      drawText(g, "ABHI WHATSAPP KAREIN", 0, 14, { font: "40px NMSansXB", tracking: 2, fill: "#ffffff" });
      g.restore();
    }
  },
};

export const YOUNUS_SCENES = { ysIntro, ysBrand, ysEnd };
export function younusSfx(sc) {
  const s = sc.start;
  if (sc.type === "ysIntro") return [{ type: "impact", at: s + 0.15, amp: 0.9 }, { type: "riser", at: s - 0.1, dur: 0.3, amp: 0.4 }, { type: "shimmer", at: s + 1.25, amp: 0.8 }];
  if (sc.type === "ysBrand") return [{ type: "shimmer", at: s + 1.1, amp: 0.7 }];
  if (sc.type === "ysEnd") return [{ type: "ding", at: s + 0.85, amp: 0.7 }];
  return [];
}
