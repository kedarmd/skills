---
name: video-studio
description: Agent-agnostic video production workflow using OBS, EffectCraft, SoundCraft, FilmCraft, and Python/FFmpeg. Handles talking-head videos, product demos, and technical explainers with PiP, reusable templates, toggleable review checkpoints, and visual verification.
---

# video-studio

Produce polished 1080p60 / 4K videos using the shared toolkit at `/home/kedarmd/dev/video-studio/`.

The workflow uses OBS Studio, Python/FFmpeg, and three [ArtCraft](https://getartcraft.com/) apps:
- **EffectCraft** — clean-room implementation of Adobe After Effects (motion graphics & compositing)
- **SoundCraft** — clean-room implementation of Avid Pro Tools (multi-track audio & SFX mixing)
- **FilmCraft** — clean-room implementation of Adobe Premiere Pro (non-linear timeline assembly & export)

## Core Rules
1. **Strict Project Isolation**: Every project is 100% self-contained inside its own `~/Videos/studio-projects/<slug>/` (`scenes/`, `graphics/`, `audio/`, `verify/`, `export/`). Enforced by `lib/pipeline.py`. **NEVER** reuse, copy, or reference media from other projects or `/home/kedarmd/Videos/momentum-intro*` unless the user explicitly passes that path as `media_path`.
2. **Always start at Stage 0 (Intake & Template Selection)** unless the user explicitly specifies a template and all inputs.
3. **Respect `review` checkpoints** in `/home/kedarmd/dev/video-studio/studio.config.json` (or `<project>/studio.config.json`):
   - `mode: "all"` → pause and ask the user to review after every stage.
   - `mode: "none"` → run end-to-end without pausing.
   - `mode: "custom"` → pause only on stages where `checkpoints.<stage>` is `true`.
4. **Never record one blind long take for UI demos.** Record isolated per-scene clips (`scenes/*.mp4`), log exact event timestamps to `manifest.json`, extract post-click verification frames (`lib/verify.py`), and **visually inspect** them to prove every click/scroll landed before editing.
5. **Lock audio SFX to `manifest.json`**, never guessed offsets.
6. **Mandatory Stage-Exit Quality Gates**: Never mark a stage done with `pipeline.set_stage(...)` until `lib/verify.py --stage <stage> --project <project_dir>` (or `pipeline.py validate-storyboard` for `storyboard`) exits `0`.

---

## Stage 0 · Intake & Clarification
1. Identify the **template** from `/home/kedarmd/dev/video-studio/templates/`:
   - `tech-explainer`: Motion-graphics explainer (EffectCraft per-element animated layers + PyCairo diagrams + SoundCraft SFX/ambient bed, optional voiceover/PiP, no OBS capture). Never bake entire slides into flat opaque PNGs or add bottom progress bars.
   - `talking-head`: Camera clip(s) + EffectCraft intro/outro + lower-thirds + SoundCraft vocal chain (`eq_7band`, `compressor`, `de_esser`, ducked ambient bed).
   - `product-demo`: Live app/browser OBS (`x264_lowcpu`) per-scene capture + zooms + privacy blur + callouts + synced SFX.
   - `tech-explainer-pip`: Animated EffectCraft/Cairo concept diagrams + code/terminal + rounded PiP talking head (`V3`) + vocal/SFX mix.
2. Check `<project_dir>/inputs/` for user-uploaded documents, images, audio, or video assets and incorporate them.
2. Clarify only what is missing:
   - Source media (existing camera/screen files vs. live capture target).
   - Audio mode (talking head, voiceover, or SFX + music only).
   - Target length, resolution/fps, and whether to toggle any `review` checkpoints.
3. Initialize the project directory:
   ```bash
   python3 /home/kedarmd/dev/video-studio/lib/pipeline.py init <project_dir> <template> "<Title>"
   ```

## Stage 1 · Storyboard (`storyboard`)
- Write `<project_dir>/storyboard.json` using the canonical schema (`title`, `template`, `target: {resolution, fps, duration_seconds}`, and `chapters[]` with `id`, `title`, `duration_seconds`, `callouts[]` as `{start, end, badge, title, body, anchor}`, and `actions[]`).
- Validate before updating `state.json`:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/pipeline.py validate-storyboard <project_dir>
  ```
- Update `state.json` via `pipeline.set_stage(...)` (or `pipeline.py set-stage <project_dir> storyboard done`). If `should_review(cfg, "storyboard")`, present the storyboard and wait for approval.

## Stage 2 · Capture (`capture`) — *for `product-demo` / `tech-explainer-pip`*
- **Ensure OBS is running**: If `127.0.0.1:4455` is not listening, clear any crash sentinel and launch OBS minimized in the background, then wait for port `4455`:
  ```bash
  rm -rf ~/.config/obs-studio/.sentinel
  nohup obs --minimize-to-tray --disable-shutdown-check >/tmp/obs_studio.log 2>&1 &
  for i in $(seq 1 25); do ss -tln | grep -q ':4455 ' && break; sleep 0.3; done
  ```
- **OBS WebSocket password**: Read `OBS_WS_PASSWORD` from env, or fall back to `server_password` in `~/.config/obs-studio/plugin_config/obs-websocket/config.json`.
- **Encoder**: Verify `RecEncoder=x264_lowcpu` (`Mode=Simple`) in `~/.config/obs-studio/basic/profiles/*/basic.ini` (`0%` encoding lag at `1080p60`).
- **Hyprland Workspace Switching**: Use Lua `hyprctl eval` syntax (not legacy `hyprctl dispatch`):
  ```bash
  hyprctl eval 'hl.dispatch(hl.dsp.focus({ workspace = 2 }))'
  ```
  Always switch back to `workspace = 1` when scouting or recording finishes.
- **Scout & Pointer Control**: Scout exact UI coordinates on the target monitor (`grim -o HDMI-A-1 ...` or `obs_ws` screenshot) + pixel grid before recording. Always instantiate `UInputMouse(workspace=2)` (from `/home/kedarmd/dev/video-studio/lib/uinput_mouse.py`) so relative pointer deltas + `hyprctl cursorpos` calibration target the target workspace's monitor accurately even on multi-monitor setups.
- Record each scene separately using `lib/obs_ws.py` and `UInputMouse(workspace=2)` (or `wtype`), writing `<project_dir>/scenes/manifest.json`.
- Run `lib/verify.py` (`verify_manifest`) to extract post-click frames and **visually inspect** them. Re-record any scene where a click missed.
- Run the `capture` quality gate before calling `pipeline.set_stage(..., "capture", ...)`:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/verify.py --stage capture --project <project_dir>
  ```
- If `should_review(cfg, "capture")`, show the verified scene frames and wait for approval.

## Stage 3 · Motion Graphics (`graphics`)
- Use `effectcraft-cli` (`/home/kedarmd/.local/bin/effectcraft-cli`) for keyframed `Intro` (`graphics/intro.mp4`) and `Outro` (`graphics/outro.mp4`) at target resolution/fps (`1920x1080 @ 60fps`).
- Use the shared `pycairo` overlay builder for per-chapter callout cards and concept diagrams declared in `storyboard.json` (avoid ad-hoc per-project overlay scripts):
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/overlays.py --project <project_dir>
  ```
- Run `effectcraft-cli <proj.ecproj> render-frame --comp ... --time ... --out ...` and inspect `verify/graphics/` previews.
- Run the `graphics` quality gate before calling `pipeline.set_stage(..., "graphics", ...)`:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/verify.py --stage graphics --project <project_dir>
  ```
- If `should_review(cfg, "graphics")`, present the preview frames and wait for approval.

## Stage 4 · Audio & SFX (`audio`)
- Use the shared multi-track SoundCraft builder (48kHz 24-bit `Ambient Bed`, `Transitions`, `UI Clicks`, `Chimes`, `Master`, locked to `scenes/manifest.json` and `storyboard.json`):
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/audio_mix.py --project <project_dir>
  ```
- For talking-head/VO tracks, apply `eq_7band` → `compressor` → `de_esser` and duck the ambient bed.
- Run the `audio` quality gate before calling `pipeline.set_stage(..., "audio", ...)`:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/verify.py --stage audio --project <project_dir>
  ```
- If `should_review(cfg, "audio")`, share `<project_dir>/audio/master.wav` for review.

## Stage 5 · Assembly & Export (`assemble` / `pre_export`)
- Preprocess raw screen clips with `ffmpeg` into `scenes/processed/<id>.mp4` as needed (window crop/pad, `zoompan`, `boxblur` for credentials/IPs, rounded PiP crop).
- Assemble `V1`, `V2` (callouts/diagrams), and `A1` (`master.wav`) with `Cross Dissolve` transitions and render chapter spot-check frames using the shared FilmCraft builder:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/assemble.py --project <project_dir>
  ```
- Inspect frames in `verify/export_checks/`. If `should_review(cfg, "pre_export")`, present spot-check frames before exporting.
- Export final video and run the `assemble` quality gate before calling `pipeline.set_stage(..., "assemble", ...)`:
  ```bash
  python3 /home/kedarmd/dev/video-studio/lib/assemble.py --project <project_dir> --export
  python3 /home/kedarmd/dev/video-studio/lib/verify.py --stage assemble --project <project_dir>
  ```
