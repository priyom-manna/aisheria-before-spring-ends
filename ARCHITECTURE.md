# Architecture

The browser game is a standalone HTML application, with embedded JavaScript, CSS, images and audio. The single-file structure is a deliberate choice for this first release: it preserves the existing playable artifact and simplifies offline use and static hosting.

## Main components

| Component | Responsibility |
| --- | --- |
| HTML/CSS | Title screen, HUD, dialogue, controls and illustrated adventure |
| Three.js and WebGL | 3D scene graph, character and environmental rendering, cameras and animation |
| Game logic | Region initialization, story state, movement, combat, puzzles and gliding |
| Input | Touch joystick, contextual action buttons, keyboard input and camera control |
| Web Audio | Embedded music/ambience loops, effects, spirit cues and mix settings |
| localStorage | Local checkpoints and sound preferences; no backend required |
| Illustrated fallback | Story panels and answer/retry navigation without 3D rendering |

## Execution flow

1. Display the illustrated title screen.
2. Initialize the bundled 3D engine and resources when supported.
3. Offer the interactive 3D mode; keep the illustrated mode available if rendering is unavailable.
4. Process controls and update simulation state and animation during gameplay.
5. Advance dialogue, puzzle and combat states and save local progress at game-controlled checkpoints.
6. Unlock audio after a user interaction, apply preference settings and suspend audio as appropriate.

Browser rendering and audio capabilities vary by device. The fallback mode is not a full simulation of the 3D gameplay.

## Future improvements

If development continues, extract engine, game state, input and audio modules from the monolithic HTML while retaining the playable release. Add reproducible integration tests, browser compatibility tests and performance measurements before optimization.
