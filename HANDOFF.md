# HANDOFF: Nadeem Marbles reel factory

Read this first if you are an AI coding agent or a developer picking up this project. It explains what the project is, the rules that must not be broken, how the code works, and how to make the next reel.

---

## 1. What this project is

Code that produces vertical (9:16, 1080x1920, 30 fps) social media reels for **Nadeem Marbles**, a tile, marble and house-finishing business in Karachi, Pakistan. The reels go to Facebook, Instagram and WhatsApp.

- Every frame is drawn in code (Node + `@napi-rs/canvas`): photos, real stock video clips, animated diagrams, captions and transitions.
- The voice-over is free Microsoft Edge neural TTS in Urdu (`msedge-tts`).
- Music and sound effects are synthesised in JS, so there are no copyright issues.
- `ffmpeg-static` encodes and mixes. Loudness is normalised to -14 LUFS, and a second WhatsApp copy is made under 16 MB.
- There is no video-generation AI in the pipeline. Moving people come from real stock clips (Pexels).

The user (the founder's son, the business owner's side) writes in Roman Urdu. Reply in simple Roman Urdu.

---

## 2. Verified business facts (use only these)

| Fact | Value | Source |
|---|---|---|
| Name | Nadeem Marbles | website |
| Founder | Muhammad Nadeem (real person) | website, user |
| City | Karachi; works across Karachi | website |
| WhatsApp | +92 316 4593747 (0316 4593747) | website |
| Phone (calls) | +92 315 1283438 | website |
| Email | marblesnadeem@gmail.com | user |
| Website | https://nadeem-marble.vercel.app/en | — |
| Google Maps | https://maps.app.goo.gl/sVjQrGdRx7nybseh7 (listing name "Nadeem Marbles") | verified |
| Address | Reta Plot, Shah Faisal Colony, Sector 23, Karachi 75230 | website |
| Claims on the website | "20+" years (say it about the **business**), "24/7", "120+ areas", "15 services" | website |
| Services | Tile & marble fixing, marble flooring, bathroom/kitchen tile & marble, wall cladding, polishing & restoration, staircases, 2D/3D modelling & site measurement, pattern/layout planning, tile & marble supply, brick masonry (chonai), wall plastering, house construction & finishing | website footer |

- The website does **not** show up in Google search for "Nadeem Marbles" (checked Nov 2026). Teach viewers to type the address or search Google **Maps**.
- +92 310 2571193 is **Younus & Sons**, a different client. Never put it on a Nadeem Marbles reel.

---

## 3. Rules (never break these)

1. **No invented facts:** no fake reviews, testimonials, project counts, prices, discounts or guarantees.
2. **Stock is labelled:** stock images and clips must never be presented as Nadeem Marbles' own work. Every reel shows a top-right tag such as `STOCK FOOTAGE · AI VOICE`, `INSPIRATION / DESIGN REFERENCE` or `DRAMATISED · AI VISUALS & VOICES` (reel field `demoTag`).
3. **Founder likeness:**
   - AI images of Muhammad Nadeem exist (`assets/story/imagine/kf-founder-*.jpg`). The user confirmed his consent on 2026-11-19.
   - Do not make an AI voice that claims to be him in first person without the user asking. Prefer his own recorded voice.
4. **Dramatised characters:** "Bilal" and "Faraz" in the story reel are fictional. Label them as dramatised.
5. **Technical claims stay honest:** keep tips simple and correct, for example:
   - curing: keep plaster and concrete wet for at least a week
   - leave an edge gap for tile expansion
   - lay tiles on a full mortar bed
   - do not re-temper dried mortar
   - check pipes with a plumber before re-tiling for seepage

   Tiles never "fix" hidden leaks or structural problems.
6. **No tragedy marketing:** do not use deaths or disasters (for example building collapses) as a promo hook.
7. **Ask before spending money:** paid tools (ImagineArt, Flow AI Video, Topview, Google Veo) need the user's approval before any credits are spent.
8. **Never print, commit or log API keys.** The Veo script reads `GEMINI_API_KEY` from the environment only.

---

## 4. Setup

```bash
npm install                      # Node 20+; ffmpeg/ffprobe come from npm (ffmpeg-static, ffprobe-static)
node scripts/fetch-clips.mjs     # only needed if assets/clips is missing a clip (the clips are in git)
node scripts/produce.mjs R14-MythVsFact --stills   # quick check: one still per scene -> work/<id>/stills
node scripts/produce.mjs R14-MythVsFact            # full render -> output/ + output/whatsapp/
```

If `npm install` blocks the ffmpeg-static install script, run `npm install-scripts approve ffmpeg-static` and install again.

A full 45–60 s render takes about 5–10 min. `cinematic: true` costs about 120 ms per frame. The first render of a reel with clips also decodes them into `work/_clips/*.rgba`, which needs about 8 MB per frame on disk.

---

## 5. Code map

| File | Job |
|---|---|
| `scripts/produce.mjs` | Orchestrator for one reel: voice → timeline → SRT → prep → music + SFX + mix + loudnorm → render → mux → WhatsApp copy |
| `scripts/reels.config.mjs` | **Everything editable.** `lines` (each voice line: Urdu-script `ur` for TTS, Roman Urdu `ro` for captions, optional `voice`/`rate`/`pitch`/`who`), and one object per reel. The `reels` map at the bottom registers them. |
| `scripts/lib/voice.mjs` | Edge TTS with retry and a cache (`work/_voicecache`) |
| `scripts/lib/timeline.mjs` | Turns scenes + voice lengths into exact times. Transition durations live in `TRANSITION`. |
| `scripts/lib/audio.mjs` | Music synth (`bpm`, `key: "major"`, `seed`, levels via scene `mus: 0/1/2` **only 0–2**), SFX, mix, loudnorm |
| `scripts/lib/render.mjs` | Frame renderer: scene draw → transition composite → cinematic pass → captions → overlays (letterbox, demoTag, progress bar) |
| `scripts/lib/gfx.mjs` | Fonts, photo prep/grade, text blocks, captions, brand helpers |
| `scripts/lib/cinema.mjs` | `cinematic: true`: handheld drift, bloom, anamorphic streaks, light leaks, warm/teal grade |
| `scripts/lib/scenes*.mjs` | Scene types (below) |
| `scripts/story-voices.mjs` | Exports dialogue WAVs for lip-sync tools (`output/story-audio`) |
| `scripts/veo.mjs` | Google Veo image-to-video via the official Gemini API (needs `GEMINI_API_KEY` and billing) |
| `scripts/fetch-clips.mjs` | Re-downloads the stock clips |

### Scene types (`type:` in a scene)

- **Basic:** `photo`, `clip` (real video; `clip`, `clipStart`, `speed`, `grade` as an ffmpeg filter), `founder`, `logo`, `whatsapp`, `polish` (before/after split)
- **Explainers:** `crack`, `counter`, `blueprint`, `swatches`, `map`, `website`, `xsection` (`variant`: airgap/expansion/base/slope; `fixLabel`), `checklist`, `listTitle`
- **Phone UI (real captures):** `phoneWeb`, `phoneMaps`, `phoneWA` (`stepKicker`)
- **Story:** `dialogue`, `filmOpen`, `album` (gold photo frames)
- **Brand cards:** `decoTitle` (Art Deco opener), `ysIntro`/`ysBrand`/`ysEnd` (Younus & Sons)
- **Data and quiz:** `receipt` (bill format), `chat` (family chat; `msgs`), `mythFact` (MYTH→FACT flip card; `vo: [myth, fact]`, `splitAt: 1`), `fbLike`, `room`, `versus`, `coinTap`, `spare`, and more

Common scene fields:
- `vo`: a line id, or an array for dialogue
- timing: `min`, `lead`, `tail`, `fill` (the last scene takes the leftover time)
- `cont: true` + `w`: a scene that continues the previous voice group
- `in`: the transition (below)
- `text: {kicker, title:[...], y, size}`
- `checks: [...]` + `checksAt`
- `problem: {n,title,kicker,total,stamp}`
- `sfx: [{type, at, amp}]`
- `mus`: music level
- `stopwatch: {n, total, from, to}`: 60-second timer overlay
- `bug: false`: hides the brand bug

### Transitions (`in:`)

`zoom, whip, flash, fade, slide, deco (Art Deco doors), iris (circle), blinds, spin, burn, cut`

### Reel fields

`id, total` (seconds; the build fails if the content is longer), `voice, rate, bpm, key, seed, cinematic, letterbox, progressBar, demoTag, prefix` (output file prefix for other brands).

### Voices (Edge TTS, free)

- `ur-PK-AsadNeural` (male, PK)
- `ur-PK-UzmaNeural` (female, PK)
- `ur-IN-SalmanNeural` (male)
- `ur-IN-GulNeural` (female)

Use pitch/rate to make characters.

**Pronunciation:**
- Write `ur` in Urdu script, never Roman.
- Avoid words the TTS mangles ("taake" was a problem, so use "is liye").
- Keep English words short.

---

## 6. How to make the next reel (the user asks for this almost daily)

The user's standing brief: *"search Google for today's Karachi topic, new topic, both construction and tiles/marble, high-quality graphics, different images, different voice, different transitions, different format."*

1. **Research:** search the latest Karachi news (weather, water, prices, construction rules).
   - Pick a home/finishing angle that is true and useful.
   - Skip politics and tragedies.
   - Keep the source links for the reply.
2. **Make it different from the previous reel:** change the format, narrator voice, transition style and footage. Recent history:

   | Reel | Topic | Format | Voice | Transition |
   |---|---|---|---|---|
   | R11 | Construction season | Tips + real clips | Salman | Deco |
   | R12 | Paani ki kami | "3 nishaniyan" + diagrams | Uzma | Slide/whip |
   | R13 | Mehngai | Receipt/bill | Gul | Iris |
   | R14 | Myth vs Fact | Flip cards, 2 voices | Asad + Salman | Blinds |
| R15 | Saturday ghar check | 60-second stopwatch, 5 checks | Salman (young host, fast) | Spin |
| R16 | Sunday ki safai | Family chat on a phone | Uzma (Ammi) + Gul (Sana) | Burn |

3. **Footage:** Pexels only.
   - Videos: `https://www.pexels.com/download/video/<id>/`
   - Photos: `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1600`
   - Check every frame with a contact sheet (`ffmpeg ... tile=`) before using it. Reject clips with foreign text, US dollars or wrong content.
   - Prefer South Asian sites.
4. **Write lines** in `reels.config.mjs` with a **new unique id prefix**. Old ids exist: check for a clash before `Object.assign(lines, …)`. Then add the reel and register it in `reels`.
5. **Render stills** (`--stills`), look at them, and fix overlaps:
   - Captions sit near y≈1430.
   - The serif title font has no digits, so put numbers in the kicker.
6. Set `total` to the real length (the timeline print shows the logo filling extra time), then do the full render.
7. **Check:** pull a contact sheet of the final MP4 every 3 s.
   - The WhatsApp copy must be under 16 MB.
   - Loudness should be about -14 LUFS.
8. **Deliver:**
   - A private share page (video + copyable Facebook post).
   - Facebook post: keywords in the first 2 lines, links in the first comment, a numbered comment question.
   - WhatsApp Status and a WhatsApp broadcast text.
   - Append everything to `docs/social-posts.md`.
   - Say plainly that you cannot hear audio.

---

## 7. Connected tools (outside this repo)

| Tool | Status (Nov 2026) |
|---|---|
| ImagineArt MCP | Used for character sheets and keyframes (`assets/story/imagine`). Video needs a paid subscription. |
| Flow AI Video MCP (flowaivideo.org, PixelForge, **not Google**) | 0 credits |
| Topview MCP | Connected. Video needs a subscription (code 4301). 3.63 credits. |
| Google Veo | `scripts/veo.mjs` ready. Needs `GEMINI_API_KEY` + billing. |

Characters that really move (lip-sync, gestures) need one of these paid tools. Prompts are in `docs/ai-video-prompts.md`.

---

## 8. Docs

| File | What it holds |
|---|---|
| `output/` | Finished reels (`Nadeem-Marbles-<id>-Reel.mp4`), WhatsApp copies (`output/whatsapp/`, under 16 MB), Roman Urdu captions (`.srt`), dialogue WAVs (`output/story-audio/`), older versions (`output/old-v1/`). Files over 100 MB are stored as compressed copies. |
| `docs/social-posts.md` | Every post, comment, status and WhatsApp text, per reel |
| `docs/reel-series-02.md` | Strategy and older packages |
| `docs/cinematic-story-reel.md` | The story-reel screenplay and rules |
| `docs/ai-video-prompts.md` | Shot-by-shot AI image/video prompts |
| `docs/b2b-outreach.md`, `docs/b2b-list-2.md` | Designer/builder outreach lists (personalised, 5–10 a day, no bulk messaging) |
| `assets/photos-new/CREDITS.md` | Licence and source of every photo |
