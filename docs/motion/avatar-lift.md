<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Avatar Lift

The hovered face in an overlapping row rises on a spring and its neighbours rise a little with it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.avatarLift` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#avatar-lift) |

## Signature

```js
Shaderfield.motion.avatarLift(el, { lift, falloff, scale, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | The row. Each child is one item. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `lift`
- `falloff`
- `scale`
- `frequency`
- `damping`

`falloff` is how much of the lift each neighbour gets. `stop.set(index)` lifts an item from code, and `stop.set(null)` lowers the row.

## Example

```js
const row = Shaderfield.motion.avatarLift(avatars, { lift: 10, falloff: 0.45 });
row.set(2);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
