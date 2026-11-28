<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Text</sub>

# Strike Through

A line draws across the text, straight through or as a diagonal cross-out.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.strike` |
| **Category** | Text |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#strike) |

## Signature

```js
Shaderfield.motion.strike(el, { color, angle, width, duration })
```

| Argument | Description |
|---|---|
| `el` | The element to animate. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `color`
- `angle`
- `width`
- `duration`

A line draws across the element. `angle: 45` crosses it out.

## Example

```js
Shaderfield.motion.strike(el, { color: "#0ea5e9" });
Shaderfield.motion.strike(card, { angle: 45 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
