<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Transitions</sub>

# Arc Move

An element travels by x and y, straight or along an arc.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.move` |
| **Category** | Transitions |
| **Returns** | A `Promise` |
| **Live demo** | [Open in the library](../../components.html#arc-move) |

## Signature

```js
Shaderfield.motion.move(el, { x, y }, { arc, duration, delay, ease })
```

| Argument | Description |
|---|---|
| `el` | The element. |
| `{ x, y }` | Where to, in pixels from its own place. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `arc`: How far the path bows, as a part of its length. Negative bows the other way. Default 0.
- `duration`: Default 0.8.
- `delay`: Default 0.
- `ease`: A name or a function. Default inOut.

It uses the CSS `translate` property, so transforms you have set stay.

## Example

```js
await Shaderfield.motion.move(el, { x: 240, y: -60 }, { arc: 0.5 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
