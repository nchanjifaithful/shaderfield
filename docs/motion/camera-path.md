<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Transitions</sub>

# Camera Path

The camera glides and zooms through a list of stops, holding on each, then pulls back.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.cameraPath` |
| **Category** | Transitions |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#camera-path) |

## Signature

```js
Shaderfield.motion.cameraPath(world, keys, { duration, hold, back })
```

| Argument | Description |
|---|---|
| `world` | The positioned container the effect draws into. |
| `keys` | The list of values to show. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`
- `hold`
- `back`

The camera glides and zooms through `{ at, scale, hold }` stops.

## Example

```js
await Shaderfield.motion.cameraPath(world, [
  { at: composer, scale: 1.3 },
  { at: sendButton, scale: 1.6, hold: 0.6 }
], { back: true });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
