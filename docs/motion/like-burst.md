<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Like Burst

An outlined heart squeezes, pops back filled, and throws off a ring of scattered particles.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.likeBurst` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#like-burst) |

## Signature

```js
Shaderfield.motion.likeBurst(el, { on, color, muted, count, colors })
```

| Argument | Description |
|---|---|
| `el` | An empty element that becomes the heart. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `on`
- `color`
- `muted`
- `count`
- `colors`

Call it with `on: false` first to draw the empty heart, and again to unlike. It sets `aria-pressed` on the button around it.

## Example

```js
Shaderfield.motion.likeBurst(heart, { on: false });
button.onclick = () => Shaderfield.motion.likeBurst(heart, { on: true });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
