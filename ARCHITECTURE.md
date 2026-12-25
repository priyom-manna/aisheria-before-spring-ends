# How Aisheria runs

The game ships as one HTML file so a local copy can run offline. The tradeoff is a larger initial download and harder code reviews. The browser receives the bundled engine and media even if the player chooses the illustrated story.

## Startup and fallback

1. HTML and CSS display the story selector. Radio inputs and labels link the 26 illustrated screens.
2. The two scripts marked `gameSource` stay inert until the player selects **Explore in 3D**. The startup script then runs Three.js r160 followed by the game script.
3. The renderer requests WebGL 2, then WebGL 1. If initialization fails, the selector offers the illustrated adventure. The fallback has its own puzzle path.
4. After initialization, the animation loop updates the scene, movement, camera and interface. Keyboard and touch controls share the gameplay actions.

## Where to look in index.html

| Search for | Responsibility |
| --- | --- |
| `id="read0"` | Illustrated opening and branching story |
| `function quality(` | Pixel ratio, shadows and scenery density |
| `function save(` and `function load(` | Checkpoints keyed by the page path in browser storage |
| `AUDIO_ASSETS` | Embedded music, wind and spirit cue |
| `unlockAudio` | Web Audio startup after user interaction |
| `window.readyForPlay` | Handoff from selector to the 3D game |

## Graphics

Light limits pixel ratio to 0.82 and the longest drawing dimension to about 960 pixels. It disables shadows and keeps 36% of instances in groups originally larger than 340. High restores full groups, enables soft shadows and caps pixel ratio at 1.25. The cap limits GPU work on high-density screens.

## Persistence and deployment

Checkpoints use `aisheria-public-v1` plus the page path. Audio preferences use `aisheria-audio-v1`. Storage is browser-local. The game has no account or cloud-save backend.

The public play link points to a separately hosted static copy. After a game change, run the checks and deploy the same tested HTML to the game host. A documentation commit alone does not update the hosted game.
