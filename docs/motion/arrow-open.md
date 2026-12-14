<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Arrow Open

A resting chevron slides forward and a shaft draws in behind it, so it becomes an arrow on hover.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.arrowOpen` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#arrow-open) |

## Signature

```js
Shaderfield.motion.arrowOpen(el, { size, color, width, slot, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | The button or link. The icon is added at its end. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `size`
- `color`
- `width`
- `slot`
- `frequency`
- `damping`

Runs on hover and on keyboard focus. Pass `slot` to put the icon inside another element. `stop.set(true)` opens it from code.

## Example

```js
Shaderfield.motion.arrowOpen(button);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
