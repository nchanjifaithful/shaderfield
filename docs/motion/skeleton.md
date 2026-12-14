<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Skeleton

Placeholder bones are measured from the real content, shimmer while it loads, then cross-fade into it through a blur.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.skeleton` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#skeleton) |

## Signature

```js
Shaderfield.motion.skeleton(el, { color, highlight, period, blur, duration })
```

| Argument | Description |
|---|---|
| `el` | The card. Its content must be inside child elements. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `color`
- `highlight`
- `period`
- `blur`
- `duration`

Text, images and SVGs each get a bone. Add `data-bone` to any other element to cover it with one. `stop.reveal()` runs the cross-fade and returns a `Promise`.

## Example

```js
const loading = Shaderfield.motion.skeleton(card);
await loadData();
await loading.reveal();
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
