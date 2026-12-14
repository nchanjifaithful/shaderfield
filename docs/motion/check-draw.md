<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Check Draw

A checkbox squeezes, fills with colour and its check draws itself.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.checkDraw` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#check-draw) |

## Signature

```js
Shaderfield.motion.checkDraw(el, { on, color, ink, ring, duration })
```

| Argument | Description |
|---|---|
| `el` | An empty element that becomes the box. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `on`
- `color`
- `ink`
- `ring`
- `duration`

Call it again with `on: false` to clear the box. It keeps `aria-checked` in step on the nearest `role="checkbox"` element. Click and key handling stay in your code.

## Example

```js
Shaderfield.motion.checkDraw(box, { on: true, color: "#0ea5e9" });
Shaderfield.motion.checkDraw(box, { on: false });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
