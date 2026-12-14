<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Tilt Glare

A card leans away from the pointer on a spring while a soft glare tracks it and the shadow slides the other way.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.tiltGlare` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#tilt-glare) |

## Signature

```js
Shaderfield.motion.tiltGlare(el, { max, lift, glare, color, perspective, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | The element to animate. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `max`
- `lift`
- `glare`
- `color`
- `perspective`
- `frequency`
- `damping`

`max` is the largest tilt in degrees. `stop.set(x, y)` aims it from code with values from 0 to 1, and `stop.set(null)` returns it to rest.

## Example

```js
const stop = Shaderfield.motion.tiltGlare(card, { max: 12, glare: 0.32 });
stop.set(0.9, 0.1); // aim from code
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
