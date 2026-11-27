// Turns the scene list + measured voiceover durations into an exact timeline.
const GAP = 0.2; // pause between lines of a dialogue
const lineIds = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const voTotal = (v, vo) => lineIds(v).reduce((s, id, i) => s + vo[id].dur + (i ? GAP : 0), 0);
export const TRANSITION = { zoom: 0.5, whip: 0.42, flash: 0.32, fade: 0.6, slide: 0.45, deco: 0.8, iris: 0.7, blinds: 0.6, spin: 0.55, burn: 0.8, cut: 0 };

export function buildTimeline(reel, vo) {
  // Group scenes: a scene with `vo` opens a group; following `cont` scenes join it.
  const groups = [];
  for (const sc of reel.scenes) {
    if (sc.cont && groups.length) groups[groups.length - 1].scenes.push(sc);
    else groups.push({ scenes: [sc], vo: sc.vo ?? null, lead: sc.lead ?? 0.2, tail: sc.tail ?? 0.3, fill: !!sc.fill });
  }
  const fixed = groups.filter((g) => !g.fill);
  for (const g of groups) {
    const minSum = g.scenes.reduce((s, sc) => s + (sc.min ?? 1), 0);
    const voDur = voTotal(g.vo, vo);
    g.dur = Math.max(minSum, g.vo ? g.lead + voDur + g.tail : 0);
  }
  const used = fixed.reduce((s, g) => s + g.dur, 0);
  const fillGroup = groups.find((g) => g.fill);
  const fillNeed = fillGroup ? Math.max(fillGroup.dur, fillGroup.scenes[0].min ?? 3) : 0;
  if (used + fillNeed > reel.total + 1e-6) {
    throw new Error(`Reel ${reel.id}: content needs ${(used + fillNeed).toFixed(2)}s but total is ${reel.total}s. Speed up the voice (rate) or shorten lines.`);
  }
  if (fillGroup) fillGroup.dur = reel.total - used;
  else groups[groups.length - 1].dur += reel.total - used;

  const scenes = [];
  const voice = [];
  let t = 0;
  let mus = 0;
  for (const g of groups) {
    let vt = t + g.lead;
    for (const id of lineIds(g.vo)) { voice.push({ id, start: vt, dur: vo[id].dur, scene: scenes.length }); vt += vo[id].dur + GAP; }
    const wsum = g.scenes.reduce((s, sc) => s + (sc.w ?? sc.min ?? 1), 0);
    let gt = t;
    g.scenes.forEach((sc, i) => {
      const dur = i === g.scenes.length - 1 ? t + g.dur - gt : (g.dur * (sc.w ?? sc.min ?? 1)) / wsum;
      if (sc.mus !== undefined) mus = sc.mus;
      scenes.push({ ...sc, index: scenes.length, start: gt, dur, end: gt + dur, mus, tr: scenes.length ? (sc.in ?? "zoom") : "cut", trDur: scenes.length ? TRANSITION[sc.in ?? "zoom"] : 0 });
      gt += dur;
    });
    t += g.dur;
  }
  return { id: reel.id, total: reel.total, scenes, voice };
}
