// Weekend formats:
// - stopwatch overlay (Saturday "60 second ghar check"): a ring timer + "CHECK n / total" on any scene with sc.stopwatch
// - chat scene (Sunday): a family chat on a phone; each message pops in when its voice line starts (sc.lineT)
// - transitions: "spin" (rotate + zoom swap) and "burn" (warm film-burn flare dissolve)
import { W, H, IVORY, clamp, prog, ease, drawText, roundRect } from "./gfx.mjs";

export function stopwatchOverlay(g, t, sc) {
  const S = sc.stopwatch, out = clamp((sc.dur - t) / 0.25), k = ease.outBack(prog(t, 0.05, 0.4));
  if (k <= 0) return;
  const cx = W - 150, cy = 1790, r = 70;
  // the 60s clock runs across the whole check sequence: this scene covers [from, to] of it
  const sec = S.from + (S.to - S.from) * clamp(t / sc.dur);
  g.save(); g.globalAlpha = out; g.translate(cx, cy); g.scale(k, k);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 24;
  g.beginPath(); g.arc(0, 0, r + 14, 0, Math.PI * 2); g.fillStyle = "rgba(12,12,14,0.82)"; g.fill(); g.shadowColor = "transparent";
  g.lineWidth = 10; g.strokeStyle = "rgba(255,255,255,0.15)"; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "#f2c14e"; g.lineCap = "round";
  g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * sec) / 60); g.stroke();
  drawText(g, String(Math.max(0, 60 - Math.round(sec))), 0, 18, { font: "56px NMSansXB", fill: IVORY });
  drawText(g, "SEC", 0, 50, { font: "18px NMSansXB", tracking: 4, fill: "#f2c14e" });
  g.restore();
  g.save(); g.globalAlpha = out * k;
  roundRect(g, 60, 1752, 300, 76, 38); g.fillStyle = "#f2c14e"; g.fill();
  drawText(g, `CHECK ${S.n} / ${S.total}`, 210, 1802, { font: "34px NMSansXB", tracking: 3, fill: "#16130c" });
  g.restore();
}

function wrap(g, text, font, maxW) {
  g.font = font;
  const words = text.split(" "), lines = [];
  let cur = "";
  for (const w of words) { const s = cur ? cur + " " + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; }
  if (cur) lines.push(cur);
  return lines;
}

const chat = {
  async prep() {},
  draw(g, t, sc) {
    const out = clamp((sc.dur - t) / 0.3);
    // warm Sunday-morning background
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#f3d9b8"); bg.addColorStop(1, "#c98f62");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,255,255,${0.04 + (i % 3) * 0.015})`; g.beginPath(); g.arc((i * 173) % W, (i * 311) % H, 60 + (i % 4) * 40, 0, Math.PI * 2); g.fill(); }
    const k = ease.outCubic(prog(t, 0, 0.5));
    const px = 110, pw = W - 220, py = 230 + (1 - k) * 300, ph = 1250;
    g.save(); g.globalAlpha = out * k;
    g.shadowColor = "rgba(60,30,10,0.45)"; g.shadowBlur = 60; g.shadowOffsetY = 30;
    roundRect(g, px, py, pw, ph, 64); g.fillStyle = "#101214"; g.fill(); g.shadowColor = "transparent";
    roundRect(g, px + 18, py + 18, pw - 36, ph - 36, 50); g.fillStyle = "#ece5dd"; g.fill();
    // header
    g.save(); roundRect(g, px + 18, py + 18, pw - 36, 150, 50); g.clip();
    g.fillStyle = "#1f5f55"; g.fillRect(px + 18, py + 18, pw - 36, 150); g.restore();
    g.beginPath(); g.arc(px + 100, py + 98, 38, 0, Math.PI * 2); g.fillStyle = "#f2c14e"; g.fill();
    drawText(g, "G", px + 100, py + 112, { font: "40px NMSansXB", fill: "#1f5f55" });
    drawText(g, sc.chatTitle ?? "Ghar Wale", px + 160, py + 92, { font: "40px NMSansXB", align: "left", fill: "#ffffff" });
    drawText(g, "Ammi, Sana", px + 160, py + 132, { font: "26px NMSansM", align: "left", fill: "rgba(255,255,255,0.8)" });
    // messages: appear at their line start; older ones scroll up
    const msgs = sc.msgs, lt = sc.lineT ?? msgs.map((_, i) => 0.4 + i * 2);
    let y = py + 230;
    const shown = msgs.map((m, i) => ({ ...m, at: lt[i] ?? 99 })).filter((m) => t > m.at - 0.6);
    const blocks = shown.map((m) => {
      const font = "38px NMSansB", lines = wrap(g, m.text, font, pw - 260);
      return { ...m, font, lines, h: 60 + lines.length * 50 };
    });
    const total = blocks.reduce((s, b) => s + b.h + 26, 0), maxH = ph - 300;
    y -= Math.max(0, total - maxH);
    g.save(); g.beginPath(); g.rect(px + 18, py + 170, pw - 36, ph - 190); g.clip();
    for (const b of blocks) {
      const me = b.from === "beti", typing = t < b.at;
      const a = ease.outBack(clamp((t - (b.at - 0.6)) / 0.35));
      const bw = typing ? 150 : Math.min(pw - 200, Math.max(...b.lines.map((l) => g.measureText(l).width)) + 70);
      const bx = me ? px + pw - 60 - bw : px + 60, bh = typing ? 80 : b.h;
      g.save(); g.globalAlpha *= clamp(a);
      roundRect(g, bx, y, bw, bh, 26); g.fillStyle = me ? "#d9fdd3" : "#ffffff"; g.fill();
      if (typing) {
        for (let d = 0; d < 3; d++) { g.beginPath(); g.arc(bx + 45 + d * 30, y + 40 + Math.sin(t * 10 + d) * 5, 9, 0, Math.PI * 2); g.fillStyle = "#8a9095"; g.fill(); }
      } else {
        drawText(g, me ? "Sana" : "Ammi", bx + 30, y + 40, { font: "24px NMSansXB", align: "left", fill: me ? "#1f8a5b" : "#b5523b" });
        b.lines.forEach((l, i) => drawText(g, l, bx + 30, y + 88 + i * 50, { font: b.font, align: "left", fill: "#111b21" }));
      }
      g.restore();
      y += bh + 26;
    }
    g.restore();
    g.restore();
  },
};

export const WEEKEND2_SCENES = { chat };
export function weekend2Sfx(sc) {
  const s = sc.start, ev = [];
  if (sc.tr === "spin") ev.push({ type: "whoosh", at: s - 0.35, dur: 0.6, amp: 0.7 });
  if (sc.tr === "burn") ev.push({ type: "shimmer", at: s - 0.3, amp: 0.5 }, { type: "whoosh", at: s - 0.4, dur: 0.9, amp: 0.35 });
  if (sc.stopwatch) ev.push({ type: "tick", at: s + 0.1, amp: 0.5 }, { type: "beep", at: s + 0.25, amp: 0.4 });
  if (sc.type === "chat") for (const t of sc.lineT ?? []) ev.push({ type: "pop", at: s + t - 0.1, amp: 0.6 });
  return ev;
}

// spin: outgoing frame rotates and zooms out while the incoming one rotates in from the other side
export function spinComposite(g, k, A, B) {
  const e = ease.inOutCubic(k);
  const draw = (img, rot, sc, a) => { g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2); g.rotate(rot); g.scale(sc, sc); g.drawImage(img, -W / 2, -H / 2); g.restore(); };
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  if (e < 0.5) draw(A, e * 0.5, 1 + e * 0.8, 1);
  else draw(B, -(1 - e) * 0.5, 1 + (1 - e) * 0.8, 1);
  g.fillStyle = `rgba(255,255,255,${0.25 * Math.sin(Math.PI * k)})`; g.fillRect(0, 0, W, H);
}

// burn: warm overexposed flare rises from the bottom while the frames cross-fade
export function burnComposite(g, k, A, B) {
  g.drawImage(A, 0, 0);
  g.globalAlpha = ease.inOutSine(k); g.drawImage(B, 0, 0); g.globalAlpha = 1;
  const f = Math.sin(Math.PI * k);
  const gr = g.createRadialGradient(W * 0.3, H * (1 - k), 0, W * 0.3, H * (1 - k), 1400);
  gr.addColorStop(0, `rgba(255,236,190,${0.95 * f})`); gr.addColorStop(0.35, `rgba(255,150,60,${0.6 * f})`); gr.addColorStop(1, "rgba(120,30,0,0)");
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
}
