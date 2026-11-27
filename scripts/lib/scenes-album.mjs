// "Shaadi album" look: maroon + gold mandala background, tilted gold photo frames, Facebook like/comment card.
import { W, H, IVORY, clamp, prog, ease, img, prepPhoto, drawText, goldGrad, roundRect, textBlock } from "./gfx.mjs";

const MAROON = "#4a0f1c", MAROON_D = "#14040a", GOLD_T = "#e8c477";
const outA = (t, sc, d = 0.3) => clamp((sc.dur - t) / d);

export function maroonBg(g, t) {
  const gr = g.createRadialGradient(W / 2, 760, 60, W / 2, 760, 1300);
  gr.addColorStop(0, "#6b1828"); gr.addColorStop(0.5, MAROON); gr.addColorStop(1, MAROON_D);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // slow rotating gold mandala
  g.save(); g.translate(W / 2, 760); g.strokeStyle = "rgba(232,196,119,0.2)"; g.fillStyle = "rgba(232,196,119,0.16)";
  for (let ring = 0; ring < 4; ring++) {
    const r = 260 + ring * 170, n = 12 + ring * 6;
    g.save(); g.rotate((ring % 2 ? -1 : 1) * t * 0.05 + ring * 0.2);
    g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < n; i++) {
      g.rotate((Math.PI * 2) / n);
      g.beginPath(); g.ellipse(0, -r, 10 + ring * 2, 34 + ring * 6, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(0, -r - 50 - ring * 8, 4, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }
  g.restore();
}

// photo inside a tilted gold-edged frame, cover-cropped with slow push
function frame(g, P, t, { cx, cy, fw, fh, tilt, from, t0 = 0, focus = [0.5, 0.5], zoom = [1.0, 1.08], dur = 4 }) {
  const k = ease.outBack(prog(t, t0, t0 + 0.75));
  if (k <= 0) return;
  const dx = from === "left" ? -900 : from === "right" ? 900 : 0, dy = from === "bottom" ? 1100 : 0;
  const float = Math.sin((t + t0) * 1.3) * 6;
  g.save();
  g.translate(cx + dx * (1 - k), cy + dy * (1 - k) + float);
  g.rotate(((tilt + (1 - k) * (from === "left" ? -14 : 14)) * Math.PI) / 180);
  g.shadowColor = "rgba(0,0,0,0.65)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  g.fillStyle = "#fbf6ea"; g.fillRect(-fw / 2 - 22, -fh / 2 - 22, fw + 44, fh + 44);
  g.shadowColor = "transparent";
  g.strokeStyle = goldGrad(g, -fh / 2, fh / 2); g.lineWidth = 5; g.strokeRect(-fw / 2 - 10, -fh / 2 - 10, fw + 20, fh + 20);
  // photo
  const z = zoom[0] + (zoom[1] - zoom[0]) * ease.inOutSine(clamp((t - t0) / dur));
  const sw = fw / z, sh = fh / z;
  const sx = (P.pw - sw) * focus[0], sy = (P.ph - sh) * focus[1];
  g.save(); g.beginPath(); g.rect(-fw / 2, -fh / 2, fw, fh); g.clip();
  g.drawImage(P.c, sx, sy, sw, sh, -fw / 2, -fh / 2, fw, fh);
  g.restore();
  g.restore();
}

function ribbon(g, t, t0, cx, y, text, color = GOLD_T, ink = "#2a0810") {
  const k = ease.outBack(prog(t, t0, t0 + 0.4));
  if (k <= 0) return;
  g.save(); g.translate(cx, y); g.scale(k, k);
  g.font = "34px NMSansXB"; g.letterSpacing = "4px";
  const w = g.measureText(text).width + 64;
  roundRect(g, -w / 2, -36, w, 72, 36); g.fillStyle = color; g.fill();
  g.letterSpacing = "0px";
  drawText(g, text, 0, 12, { font: "34px NMSansXB", tracking: 4, fill: ink });
  g.restore();
}

const album = {
  async prep(sc) {
    sc.P = await prepPhoto(sc.photo, sc.grade ?? "warm", 1.25, 660, 800);
    if (sc.photo2) sc.P2 = await prepPhoto(sc.photo2, sc.grade2 ?? "warm", 1.25, 430, 600);
    if (sc.photo2) sc.P1s = await prepPhoto(sc.photo, sc.grade ?? "warm", 1.25, 430, 600);
  },
  draw(g, t, sc) {
    maroonBg(g, t);
    g.save(); g.globalAlpha = outA(t, sc);
    if (sc.photo2) {
      // before / after pair
      const t2 = sc.at2 ?? sc.dur * 0.42;
      frame(g, sc.P1s, t, { cx: 300, cy: 880, fw: 430, fh: 600, tilt: -6, from: "left", t0: 0.05, focus: sc.focus, dur: sc.dur });
      frame(g, sc.P2, t, { cx: 780, cy: 920, fw: 430, fh: 600, tilt: 5, from: "right", t0: t2, focus: sc.focus2 ?? sc.focus, dur: sc.dur });
      ribbon(g, t, 0.5, 300, 1210, "PEHLE", "#b9b2a6");
      ribbon(g, t, t2 + 0.5, 780, 1250, "BAAD");
    } else {
      frame(g, sc.P, t, { cx: W / 2, cy: 880, fw: 660, fh: 800, tilt: sc.tilt ?? -3, from: sc.from ?? "bottom", t0: 0.02, focus: sc.focus, zoom: sc.zoom, dur: sc.dur });
      if (sc.name) {
        ribbon(g, t, 0.7, W / 2, 1300, sc.name);
        if (sc.role) { const a = clamp(prog(t, 1.0, 1.4)); g.globalAlpha *= a; drawText(g, sc.role, W / 2, 1372, { font: "30px NMSansB", tracking: 8, fill: IVORY }); }
      } else if (sc.tag) ribbon(g, t, 0.8, W / 2, 1300, sc.tag);
    }
    g.restore();
    textBlock(g, sc.text, t, sc.dur);
  },
};

// Facebook-style post card: page like, post like, comment prompt
const fbLike = {
  async prep(sc) { sc.P = await prepPhoto(sc.photo, "warm", 1.1, 800, 470); sc.L = await img("assets/brand/logo-nadeem-marbles.webp"); },
  draw(g, t, sc) {
    maroonBg(g, t);
    const k = ease.outCubic(prog(t, 0.0, 0.6));
    g.save(); g.globalAlpha = outA(t, sc) * k; g.translate(0, (1 - k) * 80);
    const x = 120, y = 380, w = 840, h = 760;
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
    roundRect(g, x, y, w, h, 28); g.fillStyle = "#ffffff"; g.fill(); g.shadowColor = "transparent";
    // header
    g.save(); g.beginPath(); g.arc(x + 70, y + 70, 42, 0, Math.PI * 2); g.clip(); g.fillStyle = "#111"; g.fillRect(x + 28, y + 28, 84, 84);
    const ls = 84 / Math.max(sc.L.width, sc.L.height); g.drawImage(sc.L, x + 70 - (sc.L.width * ls) / 2, y + 70 - (sc.L.height * ls) / 2, sc.L.width * ls, sc.L.height * ls); g.restore();
    drawText(g, "Nadeem Marbles", x + 130, y + 66, { font: "36px NMSansXB", align: "left", fill: "#1c1e21" });
    drawText(g, "Karachi", x + 130, y + 106, { font: "26px NMSansM", align: "left", fill: "#65676b" });
    // page-like button flips at tPage
    const tPage = 0.9, liked = t > tPage;
    const pb = 1 + 0.12 * Math.sin(Math.PI * clamp((t - tPage) / 0.3));
    g.save(); g.translate(x + w - 130, y + 70); g.scale(pb, pb);
    roundRect(g, -100, -32, 200, 64, 14); g.fillStyle = liked ? "#1877f2" : "#e4e6eb"; g.fill();
    drawText(g, liked ? "LIKED" : "LIKE PAGE", 0, 11, { font: "28px NMSansXB", fill: liked ? "#fff" : "#1c1e21" });
    g.restore();
    // photo
    g.drawImage(sc.P.c, (sc.P.pw - 800) / 2, (sc.P.ph - 470) / 2, 800, 470, x + 20, y + 140, 800, 470);
    // action row
    const ry = y + 680, tLike = 1.7, pl = t > tLike;
    g.fillStyle = "#e4e6eb"; g.fillRect(x + 30, ry - 50, w - 60, 2);
    const pp = 1 + 0.25 * Math.sin(Math.PI * clamp((t - tLike) / 0.35));
    g.save(); g.translate(x + 210, ry); g.scale(pp, pp);
    drawText(g, "LIKE", 0, 12, { font: "36px NMSansXB", fill: pl ? "#1877f2" : "#65676b" }); g.restore();
    drawText(g, "COMMENT", x + w - 230, ry + 12, { font: "36px NMSansXB", fill: t > 2.6 ? "#1877f2" : "#65676b" });
    // tap ripples
    for (const [tt, tx, ty] of [[tPage, x + w - 130, y + 70], [tLike, x + 210, ry], [2.6, x + w - 230, ry]]) {
      const r = prog(t, tt - 0.05, tt + 0.45);
      if (r > 0 && r < 1) { g.strokeStyle = `rgba(24,119,242,${1 - r})`; g.lineWidth = 6; g.beginPath(); g.arc(tx, ty, 30 + r * 70, 0, Math.PI * 2); g.stroke(); }
    }
    g.restore();
    // comment bubble
    const cb = ease.outBack(prog(t, 2.8, 3.3));
    if (cb > 0) {
      g.save(); g.globalAlpha = outA(t, sc); g.translate(W / 2, 1250); g.scale(cb, cb);
      roundRect(g, -400, -62, 800, 124, 62); g.fillStyle = "#f0f2f5"; g.fill();
      drawText(g, "Aap ke ghar shaadi kab hai?", 0, 14, { font: "40px NMSansB", fill: "#1c1e21" });
      g.restore();
    }
    textBlock(g, sc.text, t, sc.dur);
  },
};

export const ALBUM_SCENES = { album, fbLike };
export function albumSfx(sc) {
  const s = sc.start;
  if (sc.type === "album") {
    const ev = [{ type: "whoosh", at: s - 0.05, dur: 0.5, amp: 0.6 }, { type: "tak", at: s + 0.62, amp: 0.45 }];
    if (sc.photo2) ev.push({ type: "whoosh", at: s + (sc.at2 ?? sc.dur * 0.42) - 0.05, dur: 0.5, amp: 0.6 }, { type: "shimmer", at: s + (sc.at2 ?? sc.dur * 0.42) + 0.6, amp: 0.8 });
    if (sc.name || sc.tag) ev.push({ type: "pop", at: s + 0.75, amp: 0.7 });
    return ev;
  }
  if (sc.type === "fbLike") return [{ type: "pop", at: s + 0.9, amp: 0.9 }, { type: "pop", at: s + 1.7, amp: 0.9 }, { type: "pop", at: s + 2.6, amp: 0.8 }, { type: "ding", at: s + 2.9, amp: 0.6 }];
  return [];
}
