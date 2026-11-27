// Original music + sound design, synthesised locally (no samples, no licensing issues),
// then mixed with the voiceover (music ducks under speech).
import { writeFileSync } from "node:fs";
import { ffmpeg, run } from "./ff.mjs";

export const SR = 44100;
const TAU = Math.PI * 2;
const midi = (m) => 440 * 2 ** ((m - 69) / 12);

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Bus {
  constructor(seconds) {
    this.n = Math.ceil(seconds * SR);
    this.L = new Float32Array(this.n);
    this.R = new Float32Array(this.n);
  }
  add(i, l, r = l) {
    if (i >= 0 && i < this.n) {
      this.L[i] += l;
      this.R[i] += r;
    }
  }
}

// Band-limited saw wavetable.
const TBL = 4096;
const SAW = new Float32Array(TBL);
for (let k = 1; k <= 36; k++) for (let i = 0; i < TBL; i++) SAW[i] += (Math.sin((TAU * k * i) / TBL) / k) * 0.55;
const sawAt = (ph) => SAW[((ph % 1) * TBL) | 0];

// ---------- Freeverb-style reverb ----------
function reverb(inL, inR, { room = 0.84, damp = 0.25, wet = 1 } = {}) {
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const alls = [556, 441, 341, 225];
  const n = inL.length;
  const outL = new Float32Array(n), outR = new Float32Array(n);
  for (const [src, dst, spread] of [[inL, outL, 0], [inR, outR, 23]]) {
    const cb = combs.map((d) => ({ buf: new Float32Array(d + spread), i: 0, f: 0 }));
    const ab = alls.map((d) => ({ buf: new Float32Array(d + spread), i: 0 }));
    for (let s = 0; s < n; s++) {
      const x = src[s] * 0.015;
      let acc = 0;
      for (const c of cb) {
        const y = c.buf[c.i];
        c.f = y * (1 - damp) + c.f * damp;
        c.buf[c.i] = x + c.f * room;
        c.i = (c.i + 1) % c.buf.length;
        acc += y;
      }
      for (const a of ab) {
        const b = a.buf[a.i];
        a.buf[a.i] = acc + b * 0.5;
        a.i = (a.i + 1) % a.buf.length;
        acc = b - acc;
      }
      dst[s] = acc * wet;
    }
  }
  return [outL, outR];
}

// ---------- instruments ----------
function kick(bus, at, amp = 1) {
  const s0 = Math.round(at * SR), len = Math.round(0.5 * SR);
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const f = 44 + 120 * Math.exp(-t * 32);
    ph += f / SR;
    let v = Math.sin(TAU * ph) * Math.exp(-t * 6.5);
    if (t < 0.004) v += (1 - t / 0.004) * 0.35 * (Math.random() * 2 - 1);
    v = Math.tanh(v * 1.6) * amp * 0.75;
    bus.add(s0 + i, v);
  }
}

function snare(bus, send, at, amp = 1, r) {
  const s0 = Math.round(at * SR), len = Math.round(0.3 * SR);
  let lp = 0, hp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const nz = r() * 2 - 1;
    lp += 0.35 * (nz - lp);
    hp = nz - lp;
    const v = (hp * 0.8 * Math.exp(-t * 17) + Math.sin(TAU * 185 * t) * 0.35 * Math.exp(-t * 28)) * amp * 0.22;
    bus.add(s0 + i, v);
    send.add(s0 + i, v * 0.9);
  }
}

function hat(bus, at, amp = 1, pan = 0, r) {
  const s0 = Math.round(at * SR), len = Math.round(0.07 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const nz = r() * 2 - 1;
    lp += 0.6 * (nz - lp);
    const v = (nz - lp) * Math.exp(-t * 70) * amp * 0.07;
    bus.add(s0 + i, v * (1 - pan), v * (1 + pan));
  }
}

function pluck(bus, send, at, note, amp = 1, pan = 0) {
  const f = midi(note), s0 = Math.round(at * SR), len = Math.round(0.9 * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 7);
    const v = (Math.sin(TAU * f * t) + 0.32 * Math.sin(TAU * 2 * f * t) + 0.1 * Math.sin(TAU * 3 * f * t)) * env * amp * 0.05;
    bus.add(s0 + i, v * (1 - pan), v * (1 + pan));
    send.add(s0 + i, v * 0.8 * (1 - pan), v * 0.8 * (1 + pan));
  }
}

function padNote(bus, send, t0, t1, note, amp, att = 0.35, rel = 0.9) {
  const f = midi(note), s0 = Math.round(t0 * SR), s1 = Math.round((t1 + rel) * SR);
  const detune = [-0.0045, 0, 0.0045];
  const ph = detune.map(() => Math.random());
  for (let i = s0; i < s1; i++) {
    const t = (i - s0) / SR, tt = i / SR;
    let env = Math.min(1, t / att);
    if (tt > t1) env *= Math.max(0, 1 - (tt - t1) / rel);
    if (env <= 0) continue;
    let l = 0, r = 0;
    detune.forEach((d, k) => {
      ph[k] += (f * (1 + d)) / SR;
      const v = sawAt(ph[k]);
      if (k === 0) l += v; else if (k === 2) r += v; else { l += v * 0.7; r += v * 0.7; }
    });
    bus.add(i, l * env * amp, r * env * amp);
    send.add(i, l * env * amp * 0.6, r * env * amp * 0.6);
  }
}

// ---------- music ----------
// sections: [{t, level}] level 0 = tension, 1 = build, 2 = full groove. endAt = logo hit.
export function synthMusic({ total, bpm, sections, endAt, seed = 7, key }) {
  const r = rng(seed);
  const beat = 60 / bpm, bar = beat * 4;
  const dry = new Bus(total + 2), send = new Bus(total + 2), pads = new Bus(total + 2), bass = new Bus(total + 2);
  const levelAt = (t) => {
    let l = 0;
    for (const s of sections) if (t >= s.t - 1e-6) l = s.level;
    return l;
  };
  // Align the bar grid so the full groove (level 2) drops exactly on a bar line.
  const drop = sections.find((s) => s.level === 2)?.t ?? 0;
  const offset = drop - Math.ceil(drop / bar) * bar; // <= 0

  const MAJOR = [
    { pad: [48, 55, 60, 64], bass: 36, arp: [72, 76, 79, 84] },
    { pad: [47, 55, 59, 62], bass: 35, arp: [71, 74, 79, 83] },
    { pad: [45, 52, 57, 60], bass: 33, arp: [69, 72, 76, 81] },
    { pad: [41, 48, 53, 57], bass: 41, arp: [69, 72, 77, 81] },
  ];
  const CH = key === "major" ? MAJOR : [
    { pad: [50, 57, 62, 65], bass: 38, arp: [74, 77, 81, 86] }, // Dm
    { pad: [46, 53, 58, 62], bass: 34, arp: [70, 74, 77, 82] }, // Bb
    { pad: [53, 57, 60, 65], bass: 41, arp: [72, 77, 81, 84] }, // F
    { pad: [48, 55, 60, 64], bass: 36, arp: [72, 76, 79, 84] }, // C
  ];

  for (let b = 0; ; b++) {
    const t0 = offset + b * bar;
    if (t0 >= endAt) break;
    const t1 = Math.min(t0 + bar, endAt);
    const ch = CH[((b % 4) + 4) % 4];
    const lvl = levelAt(Math.max(0, t0 + 0.01));
    const padAmp = [0.03, 0.036, 0.04][lvl];
    for (const n of ch.pad) padNote(pads, send, Math.max(0, t0), t1, n, padAmp, 0.3, 0.7);
    for (let k = 0; k < 4; k++) {
      const bt = t0 + k * beat;
      if (bt < 0 || bt >= endAt) continue;
      const l = levelAt(bt);
      if (l === 0 && k === 0) { kick(dry, bt, 0.55); kick(dry, bt + 0.2, 0.35); }
      if (l === 1 && (k === 0 || k === 2)) kick(dry, bt, 0.8);
      if (l === 2) {
        kick(dry, bt, 0.95);
        if (k === 1 || k === 3) snare(dry, send, bt, 1, r);
        hat(dry, bt + beat / 2, 1, k % 2 ? 0.3 : -0.3, r);
        hat(dry, bt + beat / 4, 0.4, 0.2, r);
        hat(dry, bt + (3 * beat) / 4, 0.4, -0.2, r);
      }
      // arpeggio
      if (l >= 1) {
        const steps = l === 2 ? 4 : 2;
        for (let s = 0; s < steps; s++) {
          const at = bt + (s * beat) / steps;
          if (at >= endAt) continue;
          const note = ch.arp[(k * steps + s) % 4] + (l === 2 && s === 3 ? 0 : 0);
          pluck(dry, send, at, note, l === 2 ? 0.9 : 0.75, s % 2 ? 0.35 : -0.35);
        }
      }
    }
    // bass: sustained root with sidechain pump in groove
    const f = midi(ch.bass);
    for (let i = Math.max(0, Math.round(t0 * SR)); i < Math.round(t1 * SR); i++) {
      const t = i / SR;
      const l = levelAt(t);
      if (l === 0) continue;
      const tb = (t - offset) % beat;
      const pump = l === 2 ? Math.min(1, tb / 0.18) : 1;
      const env = Math.min(1, (t - t0) / 0.02) * Math.min(1, (t1 - t) / 0.03);
      const v = Math.tanh((Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 2 * f * t)) * 1.4) * 0.17 * pump * env * (l === 2 ? 1 : 0.75);
      bass.add(i, v);
    }
  }
  // Tension drone + final chord (the logo hit).
  for (let i = 0; i < Math.round(endAt * SR); i++) {
    const t = i / SR;
    if (levelAt(t) !== 0) continue;
    const v = Math.sin(TAU * 36.7 * t) * 0.09 * Math.min(1, t / 0.4);
    bass.add(i, v);
  }
  for (const n of [38, 50, 57, 62, 65, 69, 74]) padNote(pads, send, endAt, total + 0.3, n, 0.032, 0.05, 1.5);

  // Pad filter: darker in tension, opens up in the groove; pump with the kick.
  let yl = 0, yr = 0, yl2 = 0, yr2 = 0;
  for (let i = 0; i < pads.n; i++) {
    const t = i / SR;
    const l = t >= endAt ? 2 : levelAt(t);
    const fc = [650, 1300, 2400][l];
    const a = 1 - Math.exp((-TAU * fc) / SR);
    yl += a * (pads.L[i] - yl); yr += a * (pads.R[i] - yr);
    yl2 += a * (yl - yl2); yr2 += a * (yr - yr2);
    const tb = (t - offset) % beat;
    const pump = l === 2 && t < endAt ? 0.55 + 0.45 * Math.min(1, tb / 0.22) : 1;
    dry.L[i] += yl2 * pump + bass.L[i];
    dry.R[i] += yr2 * pump + bass.R[i];
  }
  // Ping-pong delay on the send, then reverb.
  const dly = Math.round(beat * 0.75 * SR);
  for (let i = dly; i < send.n; i++) {
    send.L[i] += send.R[i - dly] * 0.33;
    send.R[i] += send.L[i - dly] * 0.33;
  }
  const [wl, wr] = reverb(send.L, send.R, { room: 0.86, damp: 0.3 });
  const out = new Bus(total);
  for (let i = 0; i < out.n; i++) {
    out.L[i] = Math.tanh((dry.L[i] + wl[i] * 0.55) * 1.1);
    out.R[i] = Math.tanh((dry.R[i] + wr[i] * 0.55) * 1.1);
  }
  normalize(out, 0.8);
  return out;
}

// ---------- sound effects ----------
export function synthSfx(total, events, seed = 11) {
  const r = rng(seed);
  const bus = new Bus(total + 3), send = new Bus(total + 3);
  const add = (i, l, rr, wet = 0) => { bus.add(i, l, rr); if (wet) send.add(i, l * wet, rr * wet); };
  for (const e of events) {
    const s0 = Math.round(e.at * SR);
    const amp = e.amp ?? 1;
    if (e.type === "whoosh") {
      const dur = e.dur ?? 0.6, len = Math.round(dur * SR);
      let low = 0, band = 0;
      for (let i = 0; i < len; i++) {
        const x = i / len;
        const fc = 300 + 3400 * Math.sin(Math.PI * Math.min(1, x * 1.15)) ** 2;
        const f = 2 * Math.sin((Math.PI * fc) / SR);
        const nz = r() * 2 - 1;
        const high = nz - low - 0.9 * band;
        band += f * high;
        low += f * band;
        const env = Math.sin(Math.PI * x) ** 2;
        const v = band * env * 0.55 * amp;
        const pan = -0.7 + 1.4 * x;
        add(s0 + i, v * (1 - pan), v * (1 + pan), 0.3);
      }
    } else if (e.type === "impact" || e.type === "hit") {
      const big = e.type === "impact";
      const len = Math.round((big ? 2.2 : 0.9) * SR);
      let ph = 0, lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        ph += (32 + 40 * Math.exp(-t * 5)) / SR;
        const sub = Math.sin(TAU * ph) * Math.exp(-t * (big ? 2.2 : 5)) * (big ? 0.9 : 0.5);
        lp += 0.12 * (r() * 2 - 1 - lp);
        const nz = lp * Math.exp(-t * (big ? 9 : 16)) * (big ? 1.6 : 1.1);
        const v = Math.tanh((sub + nz) * 1.3) * amp;
        add(s0 + i, v, v, 0.5);
      }
    } else if (e.type === "crack") {
      const hits = [0, 0.03, 0.07, 0.12, 0.16, 0.22, 0.3, 0.37];
      hits.forEach((o, k) => {
        const a = (k === 0 ? 1 : 0.65 * Math.exp(-k * 0.25)) * amp;
        const st = s0 + Math.round(o * SR), len = Math.round(0.05 * SR);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / SR;
          const nz = r() * 2 - 1;
          lp += 0.25 * (nz - lp);
          const v = (nz - lp) * Math.exp(-t * 140) * a * 0.9;
          const pan = (r() - 0.5) * 0.6;
          add(st + i, v * (1 - pan), v * (1 + pan), 0.25);
        }
      });
      for (let i = 0; i < 0.35 * SR; i++) {
        const t = i / SR;
        const v = Math.sin(TAU * 95 * t) * Math.exp(-t * 14) * 0.5 * amp;
        add(s0 + i, v, v, 0.2);
      }
    } else if (e.type === "riser") {
      const dur = e.dur ?? 1.5, len = Math.round(dur * SR);
      let low = 0, band = 0, ph = 0;
      for (let i = 0; i < len; i++) {
        const x = i / len;
        const fc = 300 * 20 ** x;
        const f = 2 * Math.sin((Math.PI * Math.min(fc, 9000)) / SR);
        const nz = r() * 2 - 1;
        const high = nz - low - 0.7 * band;
        band += f * high;
        low += f * band;
        ph += (180 * 6 ** x) / SR;
        const env = x ** 2.2;
        const v = (band * 0.35 + Math.sin(TAU * ph) * 0.12) * env * amp;
        add(s0 + i, v, v, 0.4);
      }
    } else if (e.type === "shimmer") {
      [86, 93, 98, 101, 105].forEach((n, k) => {
        const f = midi(n), st = s0 + Math.round(k * 0.07 * SR), len = Math.round(2.2 * SR);
        const pan = k % 2 ? 0.4 : -0.4;
        for (let i = 0; i < len; i++) {
          const t = i / SR;
          const v = Math.sin(TAU * f * t + 0.3 * Math.sin(TAU * 5 * t)) * Math.min(1, t / 0.004) * Math.exp(-t * 2.4) * 0.07 * amp;
          add(st + i, v * (1 - pan), v * (1 + pan), 0.8);
        }
      });
    } else if (e.type === "ding") {
      [[81, 0], [86, 0.11]].forEach(([n, o]) => {
        const f = midi(n), st = s0 + Math.round(o * SR), len = Math.round(0.8 * SR);
        for (let i = 0; i < len; i++) {
          const t = i / SR;
          const v = (Math.sin(TAU * f * t) + 0.25 * Math.sin(TAU * 2 * f * t)) * Math.min(1, t / 0.003) * Math.exp(-t * 6) * 0.16 * amp;
          add(st + i, v, v, 0.4);
        }
      });
    } else if (e.type === "sting") {
      [0, 0.16, 0.32].forEach((o, k) => {
        const st = s0 + Math.round(o * SR), len = Math.round((k === 2 ? 1.2 : 0.18) * SR);
        const notes = [45, 46, 52].map((n) => 440 * 2 ** ((n - 69 - k) / 12));
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / SR;
          let v = 0;
          for (const f of notes) v += ((((f * t) % 1) * 2 - 1)) * 0.2;
          lp += 0.08 * (v - lp);
          const env = Math.min(1, t / 0.004) * Math.exp(-t * (k === 2 ? 2.5 : 14));
          const boom = Math.sin(TAU * (50 - 15 * t) * t) * Math.exp(-t * 6) * 0.6;
          const out = Math.tanh((lp * 2.2 + boom) * env) * amp * 0.8;
          add(st + i, out, out, 0.45);
        }
      });
    } else if (e.type === "tak") {
      const len = Math.round(0.09 * SR);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const nz = r() * 2 - 1; lp += 0.5 * (nz - lp);
        const v = (Math.sin(TAU * 2600 * t) * 0.6 + Math.sin(TAU * 4100 * t) * 0.3 + (nz - lp) * 0.6) * Math.exp(-t * 70) * amp * 0.7;
        add(s0 + i, v, v, 0.15);
      }
    } else if (e.type === "knock") {
      const len = Math.round(0.25 * SR);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        lp += 0.2 * (r() * 2 - 1 - lp);
        const v = (Math.sin(TAU * 165 * t) * Math.exp(-t * 28) * 0.8 + Math.sin(TAU * 420 * t) * Math.exp(-t * 60) * 0.3 + lp * Math.exp(-t * 90) * 1.2) * amp * 0.8;
        add(s0 + i, v, v, 0.25);
      }
    } else if (e.type === "drip") {
      const len = Math.round(0.18 * SR);
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        ph += (700 + 1400 * Math.min(1, t / 0.05)) / SR;
        const v = Math.sin(TAU * ph) * Math.exp(-t * 30) * 0.22 * amp;
        add(s0 + i, v, v, 0.6);
      }
    } else if (e.type === "tick" || e.type === "beep" || e.type === "pop") {
      const cfg = { tick: [2200, 0.012, 300, 0.1], beep: [1700, 0.09, 30, 0.08], pop: [700, 0.07, 45, 0.16] }[e.type];
      const [f0, dur, dec, a0] = cfg, len = Math.round(dur * SR);
      let ph = 0;
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const f = e.type === "pop" ? f0 * (1 + 0.8 * (t / dur)) : f0;
        ph += f / SR;
        const v = Math.sin(TAU * ph) * Math.exp(-t * dec) * Math.min(1, (dur - t) / 0.004) * a0 * amp;
        add(s0 + i, v, v, 0.2);
      }
    }
  }
  const [wl, wr] = reverb(send.L, send.R, { room: 0.8, damp: 0.35 });
  const out = new Bus(total);
  for (let i = 0; i < out.n; i++) {
    out.L[i] = bus.L[i] + wl[i] * 0.4;
    out.R[i] = bus.R[i] + wr[i] * 0.4;
  }
  return out;
}

function normalize(bus, peak) {
  let m = 1e-9;
  for (let i = 0; i < bus.n; i++) m = Math.max(m, Math.abs(bus.L[i]), Math.abs(bus.R[i]));
  const g = peak / m;
  for (let i = 0; i < bus.n; i++) { bus.L[i] *= g; bus.R[i] *= g; }
}

// ---------- final mix ----------
export function mix({ total, music, sfx, voice, vo }) {
  const out = new Bus(total);
  const voBus = new Float32Array(out.n);
  const duckTarget = new Float32Array(out.n);
  for (const v of voice) {
    const s = vo[v.id].samples, s0 = Math.round(v.start * SR);
    for (let i = 0; i < s.length && s0 + i < out.n; i++) voBus[s0 + i] += s[i];
    const a = Math.max(0, s0 - Math.round(0.12 * SR)), b = Math.min(out.n, s0 + s.length + Math.round(0.1 * SR));
    for (let i = a; i < b; i++) duckTarget[i] = 1;
  }
  let duck = 0;
  const att = 1 - Math.exp(-1 / (0.07 * SR)), rel = 1 - Math.exp(-1 / (0.4 * SR));
  for (let i = 0; i < out.n; i++) {
    const tg = duckTarget[i];
    duck += (tg > duck ? att : rel) * (tg - duck);
    const mg = 1 - 0.68 * duck;
    // fade the very end so the reel closes cleanly
    const tail = Math.min(1, (out.n - i) / (0.35 * SR));
    const l = voBus[i] * 0.95 + music.L[i] * 0.5 * mg + sfx.L[i] * 0.6;
    const r = voBus[i] * 0.95 + music.R[i] * 0.5 * mg + sfx.R[i] * 0.6;
    out.L[i] = Math.tanh(l * 0.95) * tail;
    out.R[i] = Math.tanh(r * 0.95) * tail;
  }
  return out;
}

export function writeWav(path, bus) {
  const n = bus.n, data = Buffer.alloc(n * 8);
  for (let i = 0; i < n; i++) {
    data.writeFloatLE(bus.L[i], i * 8);
    data.writeFloatLE(bus.R[i], i * 8 + 4);
  }
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(3, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 8, 28); h.writeUInt16LE(8, 32); h.writeUInt16LE(32, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  writeFileSync(path, Buffer.concat([h, data]));
}

// Two-pass EBU R128 loudness normalisation to -14 LUFS (Instagram/YouTube/Facebook target).
export async function loudnorm(inWav, outWav) {
  const target = "I=-14:TP=-1.5:LRA=11";
  const log = await run(ffmpeg, ["-hide_banner", "-i", inWav, "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"], { capture: true });
  const m = JSON.parse(log.slice(log.lastIndexOf("{"), log.lastIndexOf("}") + 1));
  const f = `loudnorm=${target}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  await run(ffmpeg, ["-y", "-v", "error", "-i", inWav, "-af", f, "-ar", String(SR), "-c:a", "pcm_s16le", outWav]);
  return m;
}
