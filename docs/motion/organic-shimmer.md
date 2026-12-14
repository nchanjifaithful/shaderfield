<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Light</sub>

# Organic Shimmer

A loading surface where soft hues drift and light up the edges as a wide band passes corner to corner.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.organicShimmer` |
| **Category** | Light |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#organic-shimmer) |

## Signature

```js
Shaderfield.motion.organicShimmer(el, { colors, period, width, glow, wash })
```

| Argument | Description |
|---|---|
| `el` | The loading surface. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `colors`
- `period`
- `width`
- `glow`
- `wash`

`glow` is the depth of the edge light in pixels and `wash` is the strength of the colour across the middle.

## Example

```js
const stop = Shaderfield.motion.organicShimmer(card, { glow: 14 });
// when the content is ready
stop();
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
