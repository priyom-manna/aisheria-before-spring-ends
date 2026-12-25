# Aisheria — Before Spring Ends

**[🎮 Play Aisheria in your browser](https://aisheria-play-pm-26.viridkangaroo16.chatgpt.site)**

A small, story-driven browser adventure about Aster and Ray, a wandering cat companion, exploring a magical winter world. Follow the story through seven regions, solve environmental puzzles, face spirits, and discover what awaits before spring ends.

**Portfolio project 001 · Public Edition · v0.1.2**

## Play

Use the play link above or open `index.html` locally in a modern browser. Choose **Explore in 3D** for the interactive WebGL experience or **Illustrated adventure** for the lightweight story and seven puzzles.

No package installation, build command, account or server is required. Landscape orientation is recommended for 3D, particularly on mobile.

### Graphics

The game starts in Light mode. On the 3D title screen, tap **Graphics · Light** once to switch to **Graphics · High** for full scenery density, increased resolution on high-density screens and soft shadows. Switch back if your phone struggles.

### Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Move | WASD | Touch joystick |
| Look | Arrow keys / drag | Drag |
| Jump | Space | Jump button |
| Dash | Left Shift | Dash button |
| Attack | F | Slash button |
| Special abilities | Q / R | On-screen ability buttons |
| Interact | E | Contextual action button |
| Dialogue | Enter or on-screen button | On-screen button |

Available actions change during puzzles, combat and gliding. Audio settings allow independent control of music, ambience and spirit cues, as well as mute.

## What I explored

- Interactive 3D scenes, third-person navigation and contextual controls
- Narrative progression, puzzles, combat and gliding
- Mobile-oriented UI and an illustrated fallback for devices without usable WebGL
- Browser-local checkpoint and audio preference storage
- Embedded audio, restrained feedback effects and magical ambience
- Packaging a dependency-bundled browser game for static hosting

## Technology

HTML, CSS, JavaScript, bundled Three.js, WebGL, Web Audio and browser localStorage. The game is intentionally packaged in a self-contained HTML file.

## Development and verification

This is my first game portfolio project. I directed the concept, game design, creative decisions and iterative feedback while working with AI-assisted development tools on implementation, debugging and assets. It is a learning project, not a claim of a production-grade game engine or independently authored code.

Static story-path checks, script syntax checks and mocked game/audio initialization checks were performed. The final audio build still needs end-to-end testing on real browsers and devices; see [TESTING.md](TESTING.md).

See [ARCHITECTURE.md](ARCHITECTURE.md) for a technical overview and [ASSET-NOTICES.md](ASSET-NOTICES.md) for third-party and release considerations.

## Release status

Pre-release portfolio build. Public distribution should follow final device testing and asset provenance review. No general project-wide redistribution license is asserted at this stage; the bundled Three.js license notice is retained in the HTML.
