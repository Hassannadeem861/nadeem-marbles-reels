# Nadeem Marbles: promotional reels

Two vertical (1080x1920, 30 fps, H.264 + AAC) reels for Instagram Reels, Facebook Reels and YouTube Shorts.

## Outputs (`output/`)

| File | What |
|---|---|
| `Nadeem-Marbles-30s-Reel.mp4` | 30-second hook-driven reel |
| `Nadeem-Marbles-60s-Reel.mp4` | 60-second storytelling and services reel |
| `*-captions-roman-urdu.srt` | Caption files, in case a platform prefers its own caption styling (captions are already burned into the videos) |

Docs: [docs/voiceover-script.md](docs/voiceover-script.md) and [docs/scene-prompts.md](docs/scene-prompts.md).

## Rebuild

```
npm install
node scripts/produce.mjs all        # or 30s / 60s
node scripts/produce.mjs 30s --stills   # quick QA frames in work/30s/stills
```

Edit copy, timing or scenes in `scripts/reels.config.mjs`. Voice lines are cached in `work/voice/`, and changing a line re-synthesizes only that line.

## Pipeline

1. **Voiceover**: free Microsoft Edge neural TTS (`ur-PK-AsadNeural`), fed Urdu script for correct pronunciation. ffmpeg trims silence and applies EQ and compression.
2. **Timeline**: scene lengths come from the measured voice lines, so each reel ends at exactly 30.00s or 60.00s.
3. **Music and sound design**: synthesized locally (pads, bass, drums, arpeggio, reverb; whooshes, impacts, crack, riser, shimmer, ticks). It's original, so there are no licensing or copyright-claim risks. Music ducks under the voice, and the mix is normalized to -14 LUFS.
4. **Visuals**: `@napi-rs/canvas` composites every frame (Ken Burns camera moves, grading, animated typography, word-highlight captions, transitions, film grain, vignette, gold dust) and pipes them to ffmpeg/x264.

## Tools installed (all free, project-local in `node_modules`)

| Package | Purpose |
|---|---|
| `ffmpeg-static` | Video encoding (x264), audio processing, loudness normalization, muxing |
| `ffprobe-static` | Verifying output duration, resolution and codecs |
| `@napi-rs/canvas` | Frame rendering and compositing (prebuilt binary, nothing to compile) |
| `msedge-tts` | Urdu neural voiceover via Microsoft Edge's read-aloud service (no key or account) |

Also used without installing anything: Microsoft Edge (already on Windows) in headless mode to screenshot the live website. Fonts are Cormorant Garamond and Manrope (SIL Open Font License, the website's own brand fonts), in `assets/fonts`.

## Asset sources

- Logo, founder portrait and stock photos are copied from `../Nadeem-Marble/public/images` (the originals are untouched). Photo licences and credits are listed in `assets/photos/_credits-source-images.js` (Unsplash and Pexels licences, which allow commercial use without attribution).
- Map tiles: © OpenStreetMap contributors (credited on screen).

> **New here (human or AI agent)? Read [HANDOFF.md](HANDOFF.md) first.**
