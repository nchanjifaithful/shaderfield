<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Tape Deck

Two reels wind from one to the other. Turn a reel or drag the wave to move through the sound.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.tapeDeck` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#tape-deck) |

## Signature

```js
Shaderfield.motion.tapeDeck(el, { audio, duration, color, label, onSeek })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `audio`: An `<audio>` or `<video>` element to play. Without one it only shows the motion.
- `duration`: Length in seconds when there is no audio. Default 60.
- `color`: The part already played.
- `label`: Name of the position for screen readers.
- `onSeek`: Runs with the time in seconds.

`stop.play()`, `stop.pause()` and `stop.set(seconds)` control it. The arrow keys move the position by a second.

## Example

```js
Shaderfield.motion.tapeDeck(el, { audio: document.querySelector("audio") });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
