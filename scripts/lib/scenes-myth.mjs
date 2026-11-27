// "Myth vs Fact" format: a card shows the MYTH (red) while the uncle says it, then flips to the FACT (green)
// when the expert answers (sc.split). Also the "blinds" transition (venetian strips opening in a stagger).
import { W, H, IVORY, clamp, prog, ease, prepPhoto, drawPhoto, shade, drawText, roundRect } from "./gfx.mjs";

const RED = "#d7443c", GREEN = "#2fae6a", CARD = "#fbf8f1", INK = "#17181b";

function wrap(g, text, font, maxW) {
  g.font = font;
  const words = text.split(" "), lines = [];
  let cur = "";
  for (const w of words) { const t = cur ? cur + " " + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  return lines;
}

const mythFact = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, sc.grade ?? "contrast(1.05) brightness(0.8) saturate(0.9)", 1.15); },
  draw(g, t, sc) {
    drawPhoto(g, sc.P, clamp(t / sc.dur), { zoom: [1.12, 1.0], focus: sc.focus ?? [0.5, 0.5] });
    g.fillStyle = "rgba(10,10,12,0.45)"; g.fillRect(0, 0, W, H);
    shade(g, { top: 0.7, bottom: 0.75 });
    const out = clamp((sc.dur - t) / 0.3), split = sc.split ?? sc.dur * 0.45;
    // counter on top: MYTH 1 / 3
    g.save(); g.globalAlpha = out * ease.outCubic(prog(t, 0, 0.4));
    drawText(g, `GHALAT FEHMI  ${sc.n} / ${sc.total}`, W / 2, 250, { font: "30px NMSansXB", tracking: 10, fill: "#e8c477" });
    g.restore();
    // card: slides up, flips (scaleX through 0) at split
    const inK = ease.outBack(prog(t, 0.05, 0.6));
    const fk = clamp((t - split) / 0.45), flipped = fk >= 0.5;
    const sx = Math.abs(Math.cos(Math.PI * ease.inOutCubic(fk)));
    const cw = 900, ch = 760, cx = W / 2, cy = 900 + (1 - inK) * 600;
    g.save(); g.globalAlpha = out * clamp(inK * 1.4);
    g.translate(cx, cy); g.rotate(flipped ? 0.015 : -0.02); g.scale(Math.max(0.02, sx), 1);
    g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 50; g.shadowOffsetY = 22;
    roundRect(g, -cw / 2, -ch / 2, cw, ch, 28); g.fillStyle = CARD; g.fill(); g.shadowColor = "transparent";
    const col = flipped ? GREEN : RED;
    roundRect(g, -cw / 2, -ch / 2, cw, 150, 28); g.fillStyle = col; g.fill(); g.fillRect(-cw / 2, -ch / 2 + 120, cw, 30);
    drawText(g, flipped ? "FACT" : "MYTH", 0, -ch / 2 + 102, { font: "84px NMSansXB", tracking: 14, fill: "#ffffff" });
    // icon: cross or tick
    g.lineWidth = 12; g.strokeStyle = col; g.lineCap = "round";
    g.beginPath();
    if (flipped) { g.moveTo(-50, -140); g.lineTo(-10, -100); g.lineTo(60, -180); } else { g.moveTo(-45, -185); g.lineTo(45, -95); g.moveTo(45, -185); g.lineTo(-45, -95); }
    g.stroke();
    const text = flipped ? sc.fact : sc.myth;
    const font = flipped ? "56px NMSansXB" : "60px NMSerif";
    const lines = wrap(g, flipped ? text : `"${text}"`, font, cw - 120);
    lines.forEach((ln, i) => drawText(g, ln, 0, -10 + i * 76, { font, fill: INK }));
    g.restore();
    // who says it
    g.save(); g.globalAlpha = out * ease.outCubic(prog(t, 0.4, 0.8));
    drawText(g, flipped ? "EXPERT KEHTE HAIN" : "MOHALLE KE UNCLE KEHTE HAIN", W / 2, cy - ch / 2 - 45, { font: "28px NMSansXB", tracking: 6, fill: flipped ? "#7fe0a8" : "#ff9a92" });
    g.restore();
  },
};

export const MYTH_SCENES = { mythFact };
export function mythSfx(sc) {
  const s = sc.start, ev = [];
  if (sc.tr === "blinds") ev.push({ type: "whoosh", at: s - 0.35, dur: 0.6, amp: 0.5 }, { type: "tick", at: s - 0.2, amp: 0.4 }, { type: "tick", at: s - 0.1, amp: 0.4 });
  if (sc.type === "mythFact") {
    ev.push({ type: "pop", at: s + 0.2, amp: 0.6 }, { type: "hit", at: s + 0.55, amp: 0.4 });
    const sp = s + (sc.split ?? sc.dur * 0.45);
    ev.push({ type: "whoosh", at: sp - 0.05, dur: 0.45, amp: 0.6 }, { type: "ding", at: sp + 0.25, amp: 0.7 });
  }
  return ev;
}

// blinds: 10 vertical strips of the incoming frame open in a left-to-right stagger
export function blindsComposite(g, k, A, B) {
  g.drawImage(A, 0, 0);
  const n = 10, sw = W / n;
  for (let i = 0; i < n; i++) {
    const p = ease.inOutCubic(clamp(k * 1.6 - i * 0.06));
    if (p <= 0) continue;
    const w = sw * p, x = i * sw + (sw - w) / 2;
    g.drawImage(B, x, 0, w, H, x, 0, w, H);
  }
  g.fillStyle = `rgba(255,255,255,${0.12 * Math.sin(Math.PI * k)})`; g.fillRect(0, 0, W, H);
}
