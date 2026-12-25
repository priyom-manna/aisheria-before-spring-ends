# Verification and playtesting

## Repeatable checks

Run `node tests/check.cjs` from the repository root with Node.js 18 or newer. No external packages are needed. A failed assertion stops the run.

The suite parses all three scripts, checks the bundled license notice, follows every illustrated choice and retry, inspects WebP containers and MP3 headers, and runs the graphics regression test. Media header checks do not decode the files. The scene and audio simulations below were separate development checks.

## Short review after changes

1. Open the play link and choose **Illustrated adventure**. Follow the bell, try a wrong answer and retry.
2. Reload and select **Explore in 3D**. Switch Light → High → Light → High and check that foliage returns.
3. Check movement, camera, jump and sound on the opening ridge. Avoid starting over if you want to keep a checkpoint.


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

## v0.1.2 graphics regression check

Run `node tests/graphics.cjs` from the project root. The test runs the graphics switch from index.html with simulated renderer objects. Previously, batches that fell below 341 instances in Light mode were skipped when returning to High.

- Verified the restored v0.1.0 game against the original private deployment archive. The only game code change since that build is the instance threshold check. All nine images and three audio clips remain byte-identical.
- In the scene simulation, seven adjusted groups returned to 8,942 total instances in High and 3,216 in Light through repeated switches. These totals describe scene data, not objects visible at once.
- Checked High settings and finite scene transforms across seven region resets. Decoded music, wind and spirit audio successfully. Rechecked illustrated navigation and the audio controller.
- Real-device WebGL rendering, frame rate and complete 3D traversal remain unverified for this patch.

## Remaining device and release checks

- [ ] Open on Android Chrome in landscape; verify controls and responsive layout.
- [ ] Open on desktop Chrome/Firefox; verify keyboard and camera controls.
- [ ] Complete all seven regions in 3D, including combat, puzzles, gliding and ending.
- [ ] Complete the illustrated adventure and retry paths.
- [ ] Check checkpoints after reload and audio preferences.
- [ ] Check volume on headphones and speakers, including dash, dialogue cues and ambient loops.
- [x] Confirm the illustrated story opens after 3D startup fails in the test browser.
- [ ] Review embedded asset provenance and distribution permissions.
- [ ] Check the live URL on a signed-out browser.

Performance and cross-browser compatibility have not been benchmarked. Do not report them as fully validated.
