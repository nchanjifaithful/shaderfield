<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Pointer</sub>

# Magnet

A button leans towards the pointer and lets go with a wobble. Its label leans a little further.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.magnet` |
| **Category** | Pointer |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#magnet) |

## Signature

```js
Shaderfield.motion.magnet(el, { radius, strength })
```

| Argument | Description |
|---|---|
| `el` | The button or card that leans. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `radius`: How far outside the element the pull starts, in pixels. Default 90.
- `strength`: How far it follows, from 0 to 1. Default 0.35.

`stop.set(x, y)` leans it by hand. A finger does not pull it: there is no pointer to follow before the press.

## Example

```js
const lean = Shaderfield.motion.magnet(button, { radius: 90, strength: 0.35 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
