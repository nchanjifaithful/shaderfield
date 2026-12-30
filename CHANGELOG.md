# Changelog

## Unreleased

### Added

- **Playback controls.** Every motion effect can be paused, sped up and scrubbed. One-time effects can also run backwards, be cancelled, or follow the scroll position or any other signal.
- **`Shaderfield.scope`** starts and stops a group of effects together and puts the elements back. It can follow the screen size.
- **`motion.view`** changes the page and lets its parts flow from their old place to the new one.
- **Building blocks:** `motion.spring`, `motion.stagger` and `motion.move`. Springs can be set with `visualDuration` and `bounce`.
- **Gestures:** `press`, `pinchZoom` and `sortBoard`.
- **39 hands-on helpers**, such as `plugConnect`, `heatDial`, `tearSplit`, `peelCorner`, `genie`, `fogGlass`, `mentionField` and `streamReply`.
- **`field.link`** and `link-*` attributes tie a shader parameter to scroll, the pointer, sound or any number.
- **A build** with a 21 KB start that fetches effects when they are needed, a script with just the parts you name, modules and TypeScript types.
- **A motion playground** in `examples/`, to try springs, delays and arcs and copy the code.

### Changed

- Many looping effects now follow reduced motion when it is turned on or off while they run.
- `shaderfield.js` can be imported on a server, where it does nothing.
