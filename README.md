[![Aisheria — Before Spring Ends, a snowy mountain village lit by a Christmas tree](media/banner.jpg)](https://aisheria-play-pm-26.viridkangaroo16.chatgpt.site)

# Aisheria — Before Spring Ends

**[🎮 Play Aisheria in your browser](https://aisheria-play-pm-26.viridkangaroo16.chatgpt.site)** · Public Edition v0.1.2

On Christmas Eve, a star shatters into seven lights and the roads go dark. Join Aster and Ray, a white cat with a bell, on a journey to bring the lights home.

## Choose how to play

- **Explore in 3D** to glide through seven regions, face spirits and solve environmental puzzles. Use a WebGL-capable browser and turn your phone sideways.
- **Illustrated adventure** to follow the story and solve seven puzzles in either orientation. This mode also works when 3D is unavailable.

The game starts in **Light** mode. Tap **Graphics · Light** on the 3D title screen to enable **High** for soft shadows, denser scenery and higher resolution on supported screens. Tap again if movement becomes choppy.

## Inside Lunaria

Two frames from an earlier mobile playtest. On the way to the frozen cave, Aster follows the voice through the snow.

![Aster among wildflowers in the snowy valley](media/explore.jpg)

![Aster dashing toward the cave with a trail of petals](media/dash.jpg)

## 3D controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | WASD | Left joystick |
| Look | Arrow keys | Drag on the right |
| Jump / glide | Space, then Space in midair | Jump, then Glide |
| Dash | Left Shift | Dash |
| Slash | F | Slash |
| Petals / shield | Q / R | Ability buttons |
| Interact | E | Contextual action button |
| Advance dialogue | Enter | Dialogue button |

**Progress** saves at checkpoints in the current browser when local storage is available. Changing browsers, clearing site data or switching to a local copy can make a previous checkpoint unavailable. Sound settings let you adjust music, wind and spirit cues separately.

## Run locally

Download the repository and open `index.html` in a browser. Three.js, images and audio are embedded in the file. No package installation or build step is needed to play. If your phone opens the file as text, use the play link above.

## Development

This is my first game portfolio project. I directed the concept and playtesting, and used AI assistance for implementation, artwork, audio and debugging.

One bug surfaced when switching graphics modes. Light reduced a group of 555 scenery objects to 199. High then skipped the group because its reduced count fell below the optimization threshold. The fix uses the original count, and a regression test checks repeated switches.

Run the offline checks with Node.js from the repository root.

```sh
node tests/check.cjs
```

[Architecture](ARCHITECTURE.md) · [Testing and limitations](TESTING.md) · [Assets and credits](ASSET-NOTICES.md)
