# Verification and release checklist

## Checks performed during development

- JavaScript syntax checks of the extracted script blocks.
- Static verification of 26 illustrated story screens, seven correct puzzle paths, seven wrong-answer/retry paths, finale and restart.
- Game initialization, title/character viewer, prologue, seven region resets, animation and finale initialization using the actual Three.js scene graph with a mocked DOM/renderer.
- Embedded MP3 decoding and audio level checks.
- Mocked Web Audio checks of decoding, single-instance music and ambience loops, independent toggles, non-overlapping spirit cues, mute and fallback suspension.
- Privacy cleanup checks for known personal identifiers and preservation of the bundled library's license notice.

These checks are limited: mocks do not exercise a real GPU, hardware audio output, camera gestures or full gameplay. This package preserves the tested standalone file without rewriting it.

## Private playtest · 25 December 2026

The project owner opened the hosted Public Edition on a phone and reported no remaining issues. The test browser reached the first illustrated scene after reporting 3D unavailable. Full completion and individual device checks below were not separately documented.

## Before public launch

- [ ] Open on Android Chrome in landscape; verify controls and responsive layout.
- [ ] Open on desktop Chrome/Firefox; verify keyboard and camera controls.
- [ ] Complete all seven regions in 3D, including combat, puzzles, gliding and ending.
- [ ] Complete the illustrated adventure and retry paths.
- [ ] Check checkpoints after reload and audio preferences.
- [ ] Check volume on headphones and speakers, including dash, dialogue cues and ambient loops.
- [ ] Confirm recovery on a device without working WebGL.
- [ ] Review embedded asset provenance and distribution permissions.
- [ ] Once hosted, check the live URL on a signed-out browser.

Performance and cross-browser compatibility have not been benchmarked. Do not report them as fully validated.

## Texture update v0.1.1

Static puzzle checks, simulated scene initialization and mocked audio tests passed again. The illustrated story opened in the browser. The browser lacked WebGL, so the new textures need a visual check on a 3D-capable device.
