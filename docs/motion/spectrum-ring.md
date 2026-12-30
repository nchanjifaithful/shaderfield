<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Light</sub>

# Spectrum Ring

A soft arc of colour travels around a border over a faint line, with a quiet glow behind it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.spectrumRing` |
| **Category** | Light |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#spectrum-ring) |

## Signature

```js
Shaderfield.motion.spectrumRing(el, { hues, arc, width, glow, speed, base, radius })
```

| Argument | Description |
|---|---|
| `el` | A card or button. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `hues`: The colours of the arc.
- `arc`: How much of the border it covers, from 0 to 1. Default 0.55.
- `width`: The line, in pixels. Default 1.5.
- `glow`: Strength of the glow. Default 0.45.
- `speed`: Degrees a second. Default 45.
- `base`: The faint line under it.
- `radius`: Corner radius. Default: the element's own.

The glow also tints the card. To keep it outside, put the background on a child that fills the card.

## Example

```js
Shaderfield.motion.spectrumRing(card, { hues: ["#a78bfa", "#60a5fa", "#34d399"] });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
