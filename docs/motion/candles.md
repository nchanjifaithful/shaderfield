<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Candles

A candlestick chart wipes in from the left.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.candles` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#candles) |

## Signature

```js
Shaderfield.motion.candles(el, { count, up, down, duration })
```

| Argument | Description |
|---|---|
| `el` | The element to animate. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `count`
- `up`
- `down`
- `duration`

A candlestick chart wipes in.

## Example

```js
Shaderfield.motion.candles(chart, { count: 30, duration: 1.3 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
