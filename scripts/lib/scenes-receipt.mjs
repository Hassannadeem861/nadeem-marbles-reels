// "Bill" format: a paper receipt slides up on a dark desk; lines print one by one, waste lines get a red strike,
// then a stamped total. Also the "iris" transition (circle opening from the centre with a gold ring).
import { W, H, IVORY, clamp, prog, ease, drawText, fitSize, rng, roundRect } from "./gfx.mjs";

const INK = "#1d1a16", RED = "#c8322b", PAPER = "#f4efe3";

const receipt = {
  async prep(sc) {
    const r = rng(5);
    sc.fibres = Array.from({ length: 160 }, () => [r() * 700, r() * 1100, r() * 0.06]);
  },
  draw(g, t, sc) {
    const R = sc.receipt, out = clamp((sc.dur - t) / 0.3);
    // dark walnut desk with a soft lamp pool
    g.fillStyle = "#15100b"; g.fillRect(0, 0, W, H);
    const lamp = g.createRadialGradient(W / 2, 760, 50, W / 2, 760, 1100);
    lamp.addColorStop(0, "rgba(255,196,120,0.28)"); lamp.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lamp; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(90,60,30,${0.05 + (i % 3) * 0.02})`; g.fillRect(0, i * 76, W, 3); }
    // slip slides up with a slight tilt
    const k = ease.outCubic(prog(t, 0.05, 0.7));
    const pw = 700, ph = 1060, px = (W - pw) / 2, py = 430 + (1 - k) * 900;
    g.save(); g.globalAlpha = out;
    g.translate(W / 2, py + ph / 2); g.rotate(-0.025 + 0.01 * Math.sin(t * 0.8)); g.translate(-W / 2, -(py + ph / 2));
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 24;
    // zig-zag torn bottom edge
    g.beginPath(); g.moveTo(px, py); g.lineTo(px + pw, py); g.lineTo(px + pw, py + ph);
    for (let x = pw; x >= 0; x -= 28) g.lineTo(px + x - 14, py + ph + ((x / 28) % 2 ? 14 : 0));
    g.closePath(); g.fillStyle = PAPER; g.fill();
    g.shadowColor = "transparent";
    for (const [fx, fy, a] of sc.fibres) { g.fillStyle = `rgba(120,100,70,${a})`; g.fillRect(px + fx, py + fy, 2, 2); }
    // header
    drawText(g, "NADEEM MARBLES", W / 2, py + 90, { font: "30px NMSansXB", tracking: 8, fill: INK });
    drawText(g, R.title, W / 2, py + 150, { font: "42px NMSansXB", tracking: 2, fill: INK });
    g.setLineDash([10, 8]); g.strokeStyle = "rgba(29,26,22,0.5)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(px + 40, py + 190); g.lineTo(px + pw - 40, py + 190); g.stroke();
    // lines print in counted order
    const t0 = 0.8, step = sc.lineStep ?? 0.75;
    R.lines.forEach(([label, value, kind], i) => {
      const lt = t - (t0 + i * step);
      if (lt < 0) return;
      const y = py + 270 + i * 110, a = ease.outCubic(clamp(lt / 0.25));
      g.globalAlpha = out * a;
      drawText(g, label, px + 50, y, { font: "38px NMSansB", align: "left", fill: INK });
      drawText(g, value, px + pw - 50, y, { font: "34px NMSansXB", align: "right", fill: kind === "waste" ? RED : INK });
      if (kind === "waste") {
        const s = ease.inOutCubic(clamp((lt - 0.35) / 0.3));
        g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([]);
        g.beginPath(); g.moveTo(px + 40, y - 12); g.lineTo(px + 40 + (pw - 80) * s, y - 12); g.stroke();
      }
      g.globalAlpha = out;
    });
    g.setLineDash([10, 8]); g.strokeStyle = "rgba(29,26,22,0.5)"; g.lineWidth = 2;
    const ty = py + 270 + R.lines.length * 110;
    g.beginPath(); g.moveTo(px + 40, ty - 40); g.lineTo(px + pw - 40, ty - 40); g.stroke(); g.setLineDash([]);
    // stamped total
    const st = t0 + R.lines.length * step + 0.2;
    const sk = ease.outBack(prog(t, st, st + 0.35));
    if (sk > 0 && R.total) {
      g.save(); g.translate(W / 2, ty + 60); g.rotate(-0.08); g.scale(sk * 1.0 + (1 - sk) * 1.8, sk * 1.0 + (1 - sk) * 1.8);
      g.globalAlpha = out * clamp(sk);
      const fs = fitSize(g, R.total, "NMSansXB", 54, 560, 3);
      g.strokeStyle = RED; g.lineWidth = 6; roundRect(g, -310, -62, 620, 112, 14); g.stroke();
      drawText(g, R.total, 0, 18, { font: `${fs}px NMSansXB`, tracking: 3, fill: RED });
      g.restore();
    }
    g.restore();
    // kicker above the slip
    g.globalAlpha = out * ease.outCubic(prog(t, 0.2, 0.6));
    drawText(g, sc.kicker ?? "", W / 2, 300, { font: "30px NMSansXB", tracking: 10, fill: "#e8c477" });
    g.globalAlpha = 1;
  },
};

export const RECEIPT_SCENES = { receipt };
export function receiptSfx(sc) {
  const s = sc.start, ev = [];
  if (sc.tr === "iris") ev.push({ type: "whoosh", at: s - 0.4, dur: 0.7, amp: 0.55 }, { type: "pop", at: s - 0.05, amp: 0.5 });
  if (sc.type === "receipt") {
    const step = sc.lineStep ?? 0.75;
    ev.push({ type: "whoosh", at: s + 0.05, dur: 0.6, amp: 0.4 });
    sc.receipt.lines.forEach(([, , kind], i) => { ev.push({ type: "tick", at: s + 0.8 + i * step, amp: 0.6 }); if (kind === "waste") ev.push({ type: "hit", at: s + 0.8 + i * step + 0.4, amp: 0.35 }); });
    ev.push({ type: "impact", at: s + 0.8 + sc.receipt.lines.length * step + 0.25, amp: 0.7 });
  }
  return ev;
}

// iris: incoming scene opens as a growing circle from the centre, with a thin gold ring on the edge
export function irisComposite(g, k, A, B) {
  g.drawImage(A, 0, 0);
  const e = ease.inOutCubic(k), r = e * Math.hypot(W, H) * 0.55;
  if (r <= 0) return;
  g.save(); g.beginPath(); g.arc(W / 2, H / 2, r, 0, Math.PI * 2); g.clip(); g.drawImage(B, 0, 0); g.restore();
  g.strokeStyle = `rgba(232,196,119,${0.9 * Math.sin(Math.PI * k)})`; g.lineWidth = 6;
  g.beginPath(); g.arc(W / 2, H / 2, r, 0, Math.PI * 2); g.stroke();
}
