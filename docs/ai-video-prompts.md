# Nadeem Marbles: "Chai Pe Charcha", AI video generation package

The screenplay, the research and the rules are in `docs/cinematic-story-reel.md`. This file contains the prompts, shot by shot, ready to paste into AI tools.

- **Full film:** about 2:05 with the current audio (the TTS lines run longer than actors would). 9:16, 1080x1920, 24 or 30 fps.
- **60s cut-down:** in section 8.
- **Dialogue audio (ready):** `output/story-audio/*.wav` plus `lines.csv` (file, character, seconds, text).

---

## 0. Two things that must stay true

1. **Founder likeness.** Muhammad Nadeem is a real person. Generate AI shots of him only with **his written consent**, using his real photo (`assets/brand/founder-portrait.webp`) as the reference.
   - The `*_NADEEM_TEMP-GUIDE.wav` files are a timing guide in a generic TTS voice. They are not his voice. Record his own lines on a phone (quiet room, 20 cm from the mouth) and use those for lip-sync.
   - If his voice is cloned (ElevenLabs etc.), that also needs his consent.
2. **Labels on screen.** Show these labels exactly where they apply:
   - 0–4s: `Dramatised story · AI-generated visuals · Characters are fictional`.
   - Scenes 5–7: `AI visualisation` on any generated office, team or before/after shot.
   - Do not present generated rooms as completed Nadeem Marbles projects, and do not present Bilal and Faraz as real customers.

---

## 1. Tool workflow

| Step | Use | Notes |
|---|---|---|
| 1. Character sheets | Midjourney / Flux / Ideogram / GPT image | Make Bilal and Faraz once (section 2). Save 3 angles each. |
| 2. Keyframes | Same image tool, with the character reference attached | One keyframe per shot (section 4). Generate at 9:16, 1080x1920 or higher. |
| 3. Image → video | Kling / Runway / Veo / Hailuo / Luma | Use the "I2V" prompt for each shot. Generate 5s clips (or 10s where noted) and trim in the edit. |
| 4. Lip-sync | Kling Lip Sync / Hedra / HeyGen / sync.so | Upload the clip plus the matching WAV from `output/story-audio`. Use a front or 3/4 face, mouth unblocked. |
| 5. Screens | Real screen recording on a phone | Google Maps search, website scroll, WhatsApp tap. Do not generate UI. |
| 6. Edit | CapCut / Premiere / DaVinci, or this project's pipeline | Timeline in section 5. Captions from section 6. |

**Style suffix:** add this to every image prompt.

```
cinematic still, photorealistic, shot on ARRI Alexa 35, 35mm anamorphic look, natural skin texture, subtle film grain, warm tungsten key light, soft gold highlights, deep rich blacks, shallow depth of field, Karachi Pakistan, 9:16 vertical composition
```

**Negative prompt:** use this where the tool allows.

```
cartoon, CGI look, plastic skin, distorted hands, extra fingers, warped face, text, watermark, logo artefacts, gibberish signage, oversaturated, HDR halo, blurry eyes, western hotel staff, alcohol, wine glasses
```

---

## 2. Character bible (keep identical in every shot)

### BILAL (Person A), dramatised

- **Image prompt (character sheet):**
  ```
  character reference sheet, Pakistani man age 32, warm brown skin, short neat black hair with a side part, trimmed short beard, friendly expressive eyes, wearing an off-white cotton kurta with rolled sleeves and a steel wristwatch, three views: front, three-quarter left, profile, plain warm grey studio background, even soft light, photorealistic
  ```
- **Lock:** off-white kurta, steel watch, short beard. Same in Scenes 1, 4, 5 and 7.
- **Voice file:** `S0x_*_BILAL.wav` (ur-PK-Asad, +6% rate, +4% pitch). Friendly, a little quick, expressive.
- **ElevenLabs voice design:**
  ```
  Pakistani Urdu-speaking man, early 30s, Karachi accent, warm friendly mid-pitch voice, casual conversational pace, slight smile in the voice, natural pauses, not theatrical
  ```

### FARAZ (Person B), dramatised

- **Image prompt (character sheet):**
  ```
  character reference sheet, Pakistani man age 38, wheatish skin, short salt-and-pepper hair, clean-shaven with light stubble, rectangular black-frame glasses, navy blue button shirt under a charcoal waistcoat, calm thoughtful expression, three views: front, three-quarter right, profile, plain warm grey studio background, photorealistic
  ```
- **Lock:** glasses, navy shirt, charcoal waistcoat.
- **Voice file:** `S0x_*_FARAZ.wav` (ur-IN-Salman, -2% rate, -4% pitch). Slower, deeper, thoughtful.
- **ElevenLabs voice design:**
  ```
  Pakistani Urdu-speaking man, late 30s, calm thoughtful lower-pitch voice, measured pace, slight pause before key words, soft and sincere, natural conversation
  ```

### MUHAMMAD NADEEM (founder), real person, consent required

- **Reference:** `assets/brand/founder-portrait.webp`. Attach it as the character or face reference in every Nadeem shot. Do not describe a different face.
- **Prompt add-on:**
  ```
  the same man as the reference photo, Pakistani businessman in his 50s, full black beard, warm calm smile, cream blazer over black polo shirt, dignified humble posture
  ```
- **Voice:** his own recording (preferred), or the guide track `S0x_*_NADEEM_TEMP-GUIDE.wav` for timing only.
- **ElevenLabs voice design** (only if he does not record himself; no cloning without consent):
  ```
  mature Pakistani Urdu-speaking man, 50s, warm deep respectful voice, slow confident pace, gentle and humble tone, clear pronunciation
  ```

### TEAM

```
Pakistani tile and marble craftsmen, 25–45, plain work shirts in grey and navy, knee pads, dust on forearms, focused calm expressions, realistic work site
```

---

## 3. Location bible

- **HOTEL LOUNGE:** `elegant Karachi hotel lounge at evening, warm brass table lamps, cream marble floor with reflections, dark walnut panels, tall windows with city lights bokeh, small round table with two cups of doodh patti chai in white porcelain and a plate of biscuits`
- **PODCAST STUDIO:** `intimate podcast studio, matte black acoustic walls, single warm gold rim light from behind, soft key light from front-left, black studio microphone on a boom arm, two leather chairs, polished black marble side table`
- **OFFICE (AI visualisation):** `refined marble showroom office, black marble feature wall with veining, warm gold accent strips, walnut desk, large tile and marble samples displayed on a slatted wall, glass window with daylight, minimal and humble, not ostentatious`. Leave the wall blank and add the real logo in the edit.
- **WORK SITE:** `Karachi house under finishing, bare plaster walls, cement bags, natural daylight from window openings, dust in the light beams`
- **FINISHED HOME (AI visualisation):** `bright modern Karachi lounge, large-format ivory marble-look floor with clean thin joints, beige walls, warm cove lighting, a few plants, realistic and liveable`

---

## 4. Shot list with prompts

Format for each shot:
- **IMG:** keyframe prompt (plus the style suffix).
- **I2V:** animation prompt.
- **Audio:** WAV file or SFX.
- **Edit:** duration, transition and on-screen text.

### SCENE 01: Hotel chai (0:00–0:21)

**1A, establishing (0:00–0:03)**
- **IMG:** `HOTEL LOUNGE, wide establishing shot from low angle across the marble floor, the two-person table in the mid-ground with chai steam rising, lamps glowing, evening city bokeh through windows, no people in focus`
- **I2V:** `slow dolly forward toward the table, gentle steam rising from cups, lamp light flicker subtle, 3 seconds, no camera shake`
- **Audio:** room tone, a cup on a saucer at 1.2s, music pad fades in.
- **Edit:** fade from black 0.5s. Label: "Dramatised story · AI-generated visuals · Characters are fictional".

**1B, two-shot (0:03–0:06)**
- **IMG:** `HOTEL LOUNGE, medium two-shot, BILAL (left) and FARAZ (right) seated across the small table, BILAL stirring his chai with a spoon looking down, FARAZ leaning back holding his cup, warm lamp between them`
- **I2V:** `BILAL slowly stirs tea and exhales, FARAZ takes a small sip, subtle natural movement, very slow push-in, 5 seconds`
- **Audio:** spoon clink, start of `S01_A_BILAL.wav` at 0:04.

**1C, Bilal close-up, lip-sync (0:06–0:12.5)**
- **IMG:** `HOTEL LOUNGE, close-up of BILAL, three-quarter face toward camera-left, looking at FARAZ with a frustrated half-smile, lamp bokeh behind, 85mm`
- **I2V:** `BILAL talks naturally with small hand gesture and head shakes, blinks naturally, slight frown then rueful smile, locked-off camera, 10 seconds`
- **Lip-sync:** `S01_A_BILAL.wav` (8.5s; it starts in 1B, so its tail plays here).
- **Edit:** subtitle with the speaker name "BILAL".

**1D, Faraz close-up, lip-sync (0:12.5–0:21)**
- **IMG:** `HOTEL LOUNGE, close-up of FARAZ, three-quarter face toward camera-right, glasses catching lamp light, slight knowing smile, cup in hand, 85mm`
- **I2V:** `FARAZ nods slowly, sets cup down, speaks calmly with a small sigh at the end, natural blink, locked-off, 10 seconds`
- **Lip-sync:** `S01_B_FARAZ.wav` (9.4s).

### SCENE 02: Discovery (0:21–0:35)

**2A, founder passes (0:21–0:24)**
- **IMG:** `HOTEL LOUNGE lobby in background, over-the-shoulder from behind BILAL (soft focus), across the lobby the FOUNDER (reference photo) walks holding a folder, smiling and nodding to a waiter`
- **I2V:** `rack focus from BILAL's shoulder to the founder walking left to right, founder gives a polite nod, 4 seconds`
- **Lip-sync:** none. Play `S02_A_BILAL.wav` as voice-over from behind.

**2B, phone (0:24–0:29.5)**
- **IMG:** `HOTEL LOUNGE, close-up of FARAZ's hands holding a modern smartphone above the table, screen glowing (keep screen blank for replacement), chai cup soft in background`
- **I2V:** `thumbs tapping and scrolling, gentle handheld micro-movement, 5 seconds`
- **Audio:** `S02_B_FARAZ.wav` plus tap sounds.
- **Edit:** composite the real Google Maps screen recording into the screen (search "Nadeem Marbles" → open the listing).

**2C, website (0:29.5–0:35)**
- **Real screen recording:**
  1. Type `nadeem-marble.vercel.app/en` in Chrome.
  2. Show the hero ("Tile and marble fixing in Karachi, measured and planned before work starts.").
  3. Scroll to "What we do", then the four steps, then Services.
  4. Tap About.
- **Audio:** `S02_C_FARAZ.wav`, soft whoosh, and taps.
- **Edit:** full-screen phone recording with a gentle 1.05x zoom, ending on the About page.

### SCENE 03: Founder interview (0:35–0:54), real footage preferred

**3A, match cut (0:35–0:36)**
- **VFX:** the About page scales up and dissolves into the dark studio, with a gold light leak and a whoosh.

**3B, founder medium shot, lip-sync (0:36–0:46.5)**
- **IMG:** `PODCAST STUDIO, medium shot of the FOUNDER (reference photo) seated in a leather chair, microphone on boom in front, gold rim light outlining shoulders, warm calm smile, looking slightly off-camera to an interviewer, 50mm`
- **I2V:** `founder speaks warmly and calmly, small open-palm gesture, natural blinks, slow 2% push-in, 10 seconds`
- **Lip-sync:** his own recording of the S03_A line (the guide is 10.5s).
- **Edit:** lower-third "MUHAMMAD NADEEM · FOUNDER, NADEEM MARBLES" in gold, sliding in from the left at 0:37.

**3C, B-roll over his voice (0:46.5–0:54)**
- Three shots, 2.5s each. Use real site footage if available, otherwise these (label "AI visualisation"):
  - **IMG 1:** `close-up of a measuring tape stretched across a bare concrete floor, craftsman's hand, daylight dust`. **I2V:** `tape extends slowly, 3s`.
  - **IMG 2:** `red laser level line across a plastered wall, dim room`. **I2V:** `laser line sweeps steadily, 3s`.
  - **IMG 3:** `laptop on a site table showing a 2D floor tile layout grid, ivory and gold tones`. **I2V:** `slow push toward the screen, 3s`.
- **Audio:** S03_B line (7.3s), with beeps on the laser.

### SCENE 04: Friends decide (0:54–1:04)

**4A, two-shot watching the phone (0:54–0:58.5)**
- **IMG:** `HOTEL LOUNGE, two-shot, BILAL and FARAZ leaning in together looking at FARAZ's phone, faces lit softly by the screen and lamp, impressed expressions`
- **I2V:** `both nod slightly, BILAL points at the screen and speaks, 5 seconds`
- **Lip-sync:** `S04_A_BILAL.wav` (4.1s).

**4B, WhatsApp (0:58.5–1:04)**
- **IMG:** `close-up of FARAZ smiling, thumb hovering over the phone, warm light`
- **I2V:** `FARAZ smiles and speaks, then taps the screen decisively, 5 seconds`
- **Lip-sync:** `S04_B_FARAZ.wav` (4.8s).
- **Insert:** a 1s real screen recording of the green WhatsApp button and the sent tick.

### SCENE 05: Meeting (1:04–1:27)

**5A, entry (1:04–1:06)**
- **IMG:** `OFFICE, wide shot, glass door opening, BILAL and FARAZ entering, the FOUNDER standing up from behind the walnut desk with a welcoming smile, marble samples on the wall`
- **I2V:** `door swings open, two men step in, founder rises and walks forward, smooth gimbal follow, 5 seconds`
- **Edit:** label "AI visualisation". Composite the real logo on the black marble wall. Door SFX.

**5B, handshake plus founder line (1:06–1:11.5)**
- **IMG:** `OFFICE, medium shot, FOUNDER (reference photo) shaking hands with BILAL, FARAZ beside smiling, warm daylight`
- **I2V:** `firm friendly handshake, founder gestures toward the chairs while speaking, natural smiles, 5 seconds`
- **Lip-sync:** S05_A (founder's own recording, about 5.4s).

**5C, Bilal explains (1:11.5–1:17)**
- **IMG:** `OFFICE, over-the-shoulder from behind the FOUNDER, BILAL seated across the desk explaining with hand gestures, marble sample tiles on the desk`
- **I2V:** `BILAL explains, counting on his fingers, founder nods in the foreground soft focus, 5 seconds`
- **Lip-sync:** `S05_B_BILAL.wav` (5.35s).

**5D, Faraz adds (1:17–1:19.5)**
- **IMG:** `OFFICE, close-up of FARAZ seated, glasses, sincere expression`
- **I2V:** `FARAZ speaks one short sentence and nods, 3 seconds`
- **Lip-sync:** `S05_C_FARAZ.wav` (2.3s).

**5E, founder plans (1:19.5–1:27)**
- **IMG:** `OFFICE, medium close-up of the FOUNDER sliding a polished marble sample across the desk, laptop beside him showing a floor layout, attentive kind expression`
- **I2V:** `founder slides the sample forward, turns the laptop toward the clients, speaks calmly, slow arc around the desk, 10 seconds`
- **Lip-sync:** S05_D (founder recording, about 6.4s).

### SCENE 06: Team at work (1:27–1:43), real footage first

Cut every 2 beats at 100 BPM (1.2s), and every 4 beats (2.4s) on hero shots. Label any generated clip "AI visualisation".

| # | Dur | IMG | I2V | SFX | Text |
|---|---|---|---|---|---|
| 6.1 | 1.2 | `WORK SITE, close-up of a craftsman's trowel buttering mortar on a red brick, laying it on a wall course` | `brick pressed into place, trowel taps twice, 3s` | tak tak | CHONAI |
| 6.2 | 1.2 | `WORK SITE, wide float sweeping fresh plaster across a wall, side light showing smooth surface` | `float sweeps left to right, 3s` | scrape | PLASTER |
| 6.3 | 2.4 | `macro of a spirit level on a large ivory floor tile, bubble moving to the centre, tile spacers visible` | `bubble settles to centre, rubber mallet taps tile, 5s` | knock | TILES |
| 6.4 | 2.4 | `wet marble cutting with an angle grinder, water spray and slurry, sparks of light, slow motion` | `slow motion water spray as blade cuts, 5s` | cutter (low) | MARBLE |
| 6.5 | 1.2 | `two craftsmen lowering a white marble slab onto a mortar bed, careful hands` | `slab set down gently, 3s` | thud | |
| 6.6 | 2.4 | `floor polishing machine gliding over a marble floor, reflection appearing behind it` | `machine glides forward revealing a mirror shine, 5s` | polisher hum | POLISH |
| 6.7 | 1.2 | `bathroom wall tiles with perfectly aligned thin joints, craftsman wiping grout` | `sponge wipe reveals clean joint, 3s` | wipe | |
| 6.8 | 1.2 | `FOUNDER (reference photo) crouching, running fingers along a marble joint, inspecting` | `hand slides along joint, slight nod, 3s` |  | |
| 6.9 | 2.6 | **Before/after wipe.** BEFORE: `dull scratched old marble floor in a Karachi lounge, flat light`. AFTER: same angle, `polished marble floor reflecting the window, warm light` | `left-to-right gold light wipe transition, 3s` | shimmer | PEHLE → BAAD |

### SCENE 07: Handover (1:43–1:55), dramatised

**7A, reveal (1:43–1:47.5)**
- **IMG:** `FINISHED HOME, low angle across the shining floor, BILAL and FARAZ entering and looking around, delighted, reflections on the floor`
- **I2V:** `slow crane up from floor level as the men walk in and look around smiling, 5 seconds`
- **Lip-sync:** `S07_A_BILAL.wav` (4.1s). BILAL looks toward the camera-right, where the founder stands off-screen.

**7B, Faraz (1:47.5–1:49.5)**
- **IMG:** `FINISHED HOME, medium close-up FARAZ smiling, hand on chest`
- **I2V:** `FARAZ says one line warmly with hand on chest, 3 seconds`
- **Lip-sync:** `S07_B_FARAZ.wav` (1.6s).

**7C, founder reply plus handshake (1:49.5–1:55)**
- **IMG:** `FINISHED HOME, medium two-shot, FOUNDER (reference photo) and BILAL shaking hands, FARAZ smiling beside, warm evening light`
- **I2V:** `founder speaks humbly with a slight bow of the head, then a warm handshake, 5 seconds`
- **Lip-sync:** S07_C (founder recording, about 4.6s).
- **Edit:** keep the "Dramatised" caption.

### SCENE 08: Brand outro (1:55–2:05)

**8A, black marble (1:55–2:00)**
- **IMG:** `macro of polished black marble with fine gold veins, dark, luxurious, a soft gold light band entering from the left`
- **I2V:** `camera glides slowly right over the marble surface, gold light sweep passes across, 5 seconds, seamless`
- **Audio:** S08_A line (founder recording or narrator), low hit, shimmer.

**8B, logo and contact (2:00–2:05)**
- Built in the edit, not generated. Use the real logo `assets/brand/logo-nadeem-marbles.webp` and the layout from the screenplay, section 3, Scene 8. Contact details:
  - WhatsApp +92 316 4593747
  - nadeem-marble.vercel.app
  - Google Maps: Nadeem Marbles
  - "Aapke Ghar Ki Behtareen Finishing, Hamari Zimmedari."
- **Audio:** music resolves, final shimmer.

---

## 5. Assembly timeline

| In | Out | Shot | Audio |
|---|---|---|---|
| 0:00.0 | 0:03.0 | 1A | room tone, pad |
| 0:03.0 | 0:06.0 | 1B | S01_A_BILAL starts 0:04.0 |
| 0:06.0 | 0:12.5 | 1C | (S01_A cont.) |
| 0:12.5 | 0:21.0 | 1D | S01_B_FARAZ at 0:12.8 |
| 0:21.0 | 0:24.0 | 2A | S02_A_BILAL at 0:21.2 |
| 0:24.0 | 0:29.5 | 2B | S02_B_FARAZ at 0:24.3 |
| 0:29.5 | 0:35.0 | 2C | S02_C_FARAZ at 0:30.0 |
| 0:35.0 | 0:36.0 | 3A | whoosh |
| 0:36.0 | 0:46.5 | 3B | S03_A_NADEEM at 0:36.0 |
| 0:46.5 | 0:54.0 | 3C | S03_B_NADEEM at 0:46.6 |
| 0:54.0 | 0:58.5 | 4A | S04_A_BILAL at 0:54.2 |
| 0:58.5 | 1:04.0 | 4B | S04_B_FARAZ at 0:58.7 |
| 1:04.0 | 1:06.0 | 5A | door |
| 1:06.0 | 1:11.5 | 5B | S05_A_NADEEM at 1:06.0 |
| 1:11.5 | 1:17.0 | 5C | S05_B_BILAL at 1:11.6 |
| 1:17.0 | 1:19.5 | 5D | S05_C_FARAZ at 1:17.1 |
| 1:19.5 | 1:27.0 | 5E | S05_D_NADEEM at 1:19.7 |
| 1:27.0 | 1:43.0 | 6.1–6.9 | music at full, site SFX |
| 1:43.0 | 1:47.5 | 7A | S07_A_BILAL at 1:43.2 |
| 1:47.5 | 1:49.5 | 7B | S07_B_FARAZ at 1:47.7 |
| 1:49.5 | 1:55.0 | 7C | S07_C_NADEEM at 1:49.7 |
| 1:55.0 | 2:05.0 | 8A–8B | S08_A_NADEEM at 1:55.3, logo hit at 2:00 |

- **Music:** soft piano and strings pad for Scenes 1–5 at -24 dB under dialogue. Beat-driven at 100 BPM for Scene 6. A warm major resolve for Scenes 7–8.
- **Mix:** dialogue at -14 LUFS. Music ducks 8–10 dB under speech.

---

## 6. Captions (Roman Urdu, speaker label on the first line)

Take the text from `output/story-audio/lines.csv` and time each caption to the WAV start time in section 5. Use a maximum of 2 lines and 32 characters per line, in white with a gold speaker label.

---

## 7. Transitions and VFX

| Where | Effect |
|---|---|
| 1A in | Fade from black |
| 1 → 2 | Rack focus (in the shot) |
| 2B | Real UI composited into the phone screen (track 4 corners) |
| 2C → 3 | Website About page scales up to full frame and dissolves into the studio, with a gold light leak (0.6s) |
| 3 → 4 | Hard cut on a breath |
| 4 → 5 | Match cut: tea cup in the hotel to a marble sample on the desk (0.4s) |
| 6 | Beat cuts, 1–2 speed ramps (100% → 40% → 100%) on the cutter and the polisher |
| 6.9 | Gold light wipe for the before/after |
| 7 → 8 | Floor reflection dissolves into black marble |
| 8B | Logo builds with a gold shimmer, contact lines fade up one at a time (0.15s stagger) |

---

## 8. 60-second cut-down

| In | Out | Use |
|---|---|---|
| 0:00 | 0:10 | 1A (1s) + 1C (S01_A_BILAL, trimmed to "…seelan bhi shuru ho gayi hai") |
| 0:10 | 0:14 | 2A + S02_A_BILAL |
| 0:14 | 0:18 | 2C (website, fast scroll) |
| 0:18 | 0:29 | 3B (S03_A_NADEEM) |
| 0:29 | 0:45 | Scene 6 (best 8 cuts) |
| 0:45 | 0:50 | 7A (S07_A_BILAL) |
| 0:50 | 0:60 | 8A + 8B |
