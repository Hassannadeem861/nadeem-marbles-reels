// Art Deco grammar (after the lemo-opuscar "art-deco" style guide): warm lacquer black, gold keylines that draw
// themselves, a sunburst, a stepped arch on one centre axis, and bulbs switching on in counted order.
import { W, H, IVORY, clamp, prog, ease, drawText, fitSize } from "./gfx.mjs";

const BLACK = "#120d08";
// banded metal gold (dark - light - hot - light - dark), sheen = offset of the hot band
function bandGold(g, x0, y0, x1, y1, sheen = 0.5) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  const s = clamp(sheen, 0.08, 0.92);
  gr.addColorStop(0, "#6b4f1d"); gr.addColorStop(s - 0.08, "#d8b56a"); gr.addColorStop(s, "#fff3cf");
  gr.addColorStop(s + 0.08, "#d8b56a"); gr.addColorStop(1, "#6b4f1d");
  return gr;
}
// engraved gold keyline: dark underline, gold line, hairline highlight; drawn up to fraction p of its length
function gline(g, pts, p, w = 3) {
  if (p <= 0) return;
  const seg = [];
  let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let left = L * clamp(p);
  const path = [pts[0]];
  for (let i = 1; i < pts.length && left > 0; i++) {
    const d = seg[i - 1], k = Math.min(1, left / d);
    path.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]);
    left -= d;
  }
  const stroke = (style, lw) => { g.strokeStyle = style; g.lineWidth = lw; g.lineJoin = "miter"; g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  stroke("rgba(20,12,4,0.9)", w + 1.6);
  stroke(bandGold(g, 0, 300, 0, 1600, 0.5), w);
  stroke("rgba(255,244,214,0.55)", 0.8);
}
// stepped arch (ziggurat) frame on the centre axis
function archPts(cx, top, bottom, half) {
  const s = 46;
  return [[cx - half, bottom], [cx - half, top + 3 * s], [cx - half + s, top + 3 * s], [cx - half + s, top + 2 * s], [cx - half + 2 * s, top + 2 * s], [cx - half + 2 * s, top + s],
    [cx - half + 3 * s, top + s], [cx - half + 3 * s, top], [cx + half - 3 * s, top], [cx + half - 3 * s, top + s], [cx + half - 2 * s, top + s], [cx + half - 2 * s, top + 2 * s],
    [cx + half - s, top + 2 * s], [cx + half - s, top + 3 * s], [cx + half, top + 3 * s], [cx + half, bottom]];
}

const decoTitle = {
  async prep() {},
  draw(g, t, sc) {
    const out = clamp((sc.dur - t) / 0.35);
    g.fillStyle = BLACK; g.fillRect(0, 0, W, H);
    // sunburst from below the frame, slow turn
    g.save(); g.translate(W / 2, 1500); g.rotate(t * 0.03);
    for (let i = 0; i < 36; i++) {
      g.rotate((Math.PI * 2) / 36);
      g.fillStyle = i % 2 ? "rgba(197,160,82,0.07)" : "rgba(197,160,82,0.025)";
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-70, -1700); g.lineTo(70, -1700); g.closePath(); g.fill();
    }
    g.restore();
    g.save(); g.globalAlpha = out;
    // stepped arch drawing itself, then a twin line
    const A = archPts(W / 2, 360, 1500, 400);
    gline(g, A, ease.inOutCubic(prog(t, 0.1, 1.5)), 3);
    gline(g, archPts(W / 2, 384, 1500, 376), ease.inOutCubic(prog(t, 0.35, 1.75)), 1.4);
    // fan above the arch
    const fan = ease.outCubic(prog(t, 1.2, 1.9));
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (Math.PI * (i + 1)) / 10;
      gline(g, [[W / 2, 360], [W / 2 + Math.cos(a) * 120, 360 + Math.sin(a) * 120]], fan, 2);
    }
    // kicker, title with sheen sweep, subtitle
    const a1 = ease.outCubic(prog(t, 0.9, 1.5));
    g.globalAlpha = out * a1;
    drawText(g, sc.kicker ?? "", W / 2, 640, { font: "26px NMSansXB", tracking: 7, fill: "#d8b56a" });
    const a2 = ease.outCubic(prog(t, 1.2, 1.9));
    g.globalAlpha = out * a2;
    const lines = sc.title ?? [];
    lines.forEach((ln, i) => {
      const size = fitSize(g, ln, "NMSerifSB", 132, 720);
      const y = 820 + i * (size + 12);
      drawText(g, ln, W / 2, y, { font: `${size}px NMSerifSB`, tracking: 6, fill: bandGold(g, 160, 0, 920, 0, prog(t, 1.6, 3.2)) });
    });
    g.globalAlpha = out * ease.outCubic(prog(t, 1.8, 2.4));
    drawText(g, sc.sub ?? "", W / 2, 1110, { font: "40px NMSerif", fill: IVORY });
    g.globalAlpha = out;
    // bulbs switching on in counted order
    const n = 11;
    for (let i = 0; i < n; i++) {
      const on = t > 1.0 + i * 0.12;
      const x = W / 2 - 300 + (600 * i) / (n - 1), y = 1260;
      if (on) { const gr = g.createRadialGradient(x, y, 0, x, y, 26); gr.addColorStop(0, "rgba(255,236,180,0.9)"); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 26, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = on ? "#fff3cf" : "#3a2c16"; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  },
};

export const DECO_SCENES = { decoTitle };
export function decoSfx(sc) {
  const s = sc.start, ev = [];
  if (sc.tr === "deco") ev.push({ type: "whoosh", at: s - 0.45, dur: 0.8, amp: 0.6 }, { type: "shimmer", at: s - 0.05, amp: 0.55 });
  if (sc.type === "decoTitle") {
    for (let i = 0; i < 11; i++) ev.push({ type: "tick", at: s + 1.0 + i * 0.12, amp: 0.35 });
    ev.push({ type: "shimmer", at: s + 1.6, amp: 0.8 });
  }
  return ev;
}

// "deco" transition: the outgoing frame splits on the centre seam like two doors, a gold seam line glowing
export function decoComposite(g, k, A, B) {
  g.drawImage(B, 0, 0);
  const e = ease.inOutCubic(k), off = e * (W / 2 + 40);
  g.drawImage(A, 0, 0, W / 2, H, -off, 0, W / 2, H);
  g.drawImage(A, W / 2, 0, W / 2, H, W / 2 + off, 0, W / 2, H);
  const glow = Math.sin(Math.PI * k);
  for (const x of [W / 2 - off, W / 2 + off]) {
    g.fillStyle = bandGold(g, 0, 0, 0, H, k);
    g.globalAlpha = 0.9 * glow; g.fillRect(x - 2, 0, 4, H);
    const gr = g.createLinearGradient(x - 40, 0, x + 40, 0);
    gr.addColorStop(0, "rgba(255,220,150,0)"); gr.addColorStop(0.5, "rgba(255,220,150,0.35)"); gr.addColorStop(1, "rgba(255,220,150,0)");
    g.fillStyle = gr; g.fillRect(x - 40, 0, 80, H);
  }
  g.globalAlpha = 1;
}
