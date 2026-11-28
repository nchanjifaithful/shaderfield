<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Photo Flicker

A frame opens and flicks through photos, then tints, collapses into a pill and turns.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.photoFlicker` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#photo-flicker) |

## Signature

```js
Shaderfield.motion.photoFlicker(el, faces, { interval, tint })
```

| Argument | Description |
|---|---|
| `el` | The element to animate. |
| `faces` | The list of values to show. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `interval`
- `tint`

A frame flicks through photos, then collapses into a pill and turns.

## Example

```js
Shaderfield.motion.photoFlicker(frame, ["a.jpg", "b.jpg", "c.jpg", "d.jpg"], { tint: "#0ea5e9" });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
