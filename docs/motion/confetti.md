<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Confetti Burst

A burst goes up from a button. Some of it falls back and settles along the button's top edge.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.confetti` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#confetti) |

## Signature

```js
Shaderfield.motion.confetti(stage, target, { count, colors, size, land, hold, gravity, height })
```

| Argument | Description |
|---|---|
| `stage` | The area the confetti can fill. |
| `target` | The element it bursts from and lands on. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `count`
- `colors`
- `size`
- `land`
- `hold`
- `gravity`
- `height`

`land` is the share of pieces that settle on the target. It follows rounded corners. Nothing is drawn when the visitor prefers reduced motion.

## Example

```js
button.onclick = () =>
  Shaderfield.motion.confetti(document.body, button, { count: 80, land: 0.4 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
