<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Card Fan

A tight pile of cards springs open into a fan on hover, overshoots a little, and gathers again.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.cardFan` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#card-fan) |

## Signature

```js
Shaderfield.motion.cardFan(el, { angle, spread, drop, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | A sized box whose children are the cards. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `angle`
- `spread`
- `drop`
- `frequency`
- `damping`

`spread` is the gap between cards as a share of the card width. Lower `damping` for more overshoot. `stop.set(true)` opens it from code.

## Example

```js
const fan = Shaderfield.motion.cardFan(pile, { angle: 11, spread: 0.62 });
fan.set(true); // open from code
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
