// Cinematic post pass (opt-in per reel with `cinematic: true`):
// handheld drift, teal/orange film grade, bloom on highlights, anamorphic horizontal streaks, light leaks at cuts.
import { W, H, canvas, clamp } from "./gfx.mjs";

const NO_SHAKE = new Set(["decoTitle", "logo", "phoneWeb", "phoneMaps", "phoneWA", "whatsapp", "ysEnd"]);
let copy, bloom, streak;

export function cinemaPass(g, T, sc) {
  copy ??= canvas(); bloom ??= canvas(270, 480); streak ??= canvas(36, 480);
  const cg = copy.getContext("2d");
  cg.putImageData(g.getImageData(0, 0, W, H), 0, 0);
  const lt = T - sc.start;

  // 1. handheld drift: slow, layered sines, never more than ~6px / 0.25deg
  if (!NO_SHAKE.has(sc.type)) {
    const dx = Math.sin(T * 0.9) * 4 + Math.sin(T * 2.3 + 1) * 2;
    const dy = Math.cos(T * 0.7) * 4 + Math.sin(T * 1.9 + 2) * 1.5;
    const rot = Math.sin(T * 0.5) * 0.0035;
    g.save();
    g.translate(W / 2 + dx, H / 2 + dy); g.rotate(rot); g.scale(1.025, 1.025);
    g.drawImage(copy, -W / 2, -H / 2);
    g.restore();
    cg.putImageData(g.getImageData(0, 0, W, H), 0, 0);
  }

  // 2. bloom: highlights only, blurred at quarter size, screened back
  const bg = bloom.getContext("2d");
  bg.clearRect(0, 0, 270, 480);
  bg.filter = "brightness(0.55) contrast(3.2) blur(6px)";
  bg.drawImage(copy, 0, 0, 270, 480);
  bg.filter = "none";
  g.save();
  g.globalCompositeOperation = "screen";
  g.globalAlpha = 0.42;
  g.drawImage(bloom, 0, 0, W, H);

  // 3. anamorphic streaks: squash horizontally, stretch back => horizontal smear, tinted cool
  const sg = streak.getContext("2d");
  sg.clearRect(0, 0, 36, 480);
  sg.filter = "brightness(0.5) contrast(4) blur(1px)";
  sg.drawImage(copy, 0, 0, 36, 480);
  sg.filter = "none";
  sg.globalCompositeOperation = "source-atop"; sg.fillStyle = "rgba(120,190,255,0.55)"; sg.fillRect(0, 0, 36, 480);
  sg.globalCompositeOperation = "source-over";
  g.globalAlpha = 0.22;
  g.drawImage(streak, 0, 0, W, H);

  // 4. light leak for the first moments of each scene (warm, drifting)
  if (lt < 1.1 && sc.index > 0) {
    const k = Math.sin(Math.PI * clamp(lt / 1.1));
    const x = W * (0.15 + 0.7 * clamp(lt / 1.1));
    const gr = g.createRadialGradient(x, H * 0.3, 0, x, H * 0.3, 900);
    gr.addColorStop(0, "rgba(255,150,60,0.55)"); gr.addColorStop(0.5, "rgba(255,90,40,0.18)"); gr.addColorStop(1, "rgba(255,80,40,0)");
    g.globalAlpha = 0.55 * k;
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  g.restore();

  // 5. film grade: warm highlights (soft-light), cool teal shadows (multiply), gentle contrast
  g.save();
  g.globalCompositeOperation = "soft-light";
  const warm = g.createLinearGradient(0, 0, 0, H);
  warm.addColorStop(0, "rgba(255,170,90,0.30)"); warm.addColorStop(1, "rgba(255,140,70,0.18)");
  g.fillStyle = warm; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "multiply";
  g.fillStyle = "rgb(226,240,242)"; g.fillRect(0, 0, W, H);
  g.restore();
}
