<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Picture swaps</sub>

# Peel Corner

Lift the lower corner of a picture, like a sticker, to see the one below.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.peelCorner` |
| **Category** | Picture swaps |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#peel-corner) |

## Signature

```js
Shaderfield.motion.peelCorner(el, { value, back, label })
```

| Argument | Description |
|---|---|
| `el` | A frame with two children of the same size: the top picture, then the one below it. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `value`: How far it is peeled at the start, from 0 to 1. Default 0.12.
- `back`: The colour of the back of the picture.
- `label`: Name for screen readers.

The arrow keys peel it too. `stop.set(amount)` peels from 0 to 1.

## Example

```js
<div id="frame"><img src="before.jpg" alt="Before"><img src="after.jpg" alt="After"></div>

Shaderfield.motion.peelCorner(frame);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
