<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Simulations</sub>

# Fog Glass

A steamed window in the rain. Drops run down and leave clear trails, a finger wipes, and the steam comes back.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.fogGlass` |
| **Category** | Simulations |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#fog-glass) |

## Signature

```js
Shaderfield.motion.fogGlass(el, { drops, rain, clear, color, finger, touch })
```

| Argument | Description |
|---|---|
| `el` | A frame with a picture in it. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `drops`: How many drops. Default 60.
- `rain`: How fast they grow. Default 1.
- `clear`: How fast the steam comes back. Default 0.05.
- `color`: The steam.
- `finger`: Width of a wipe in pixels. Default 26.
- `touch`: The `touch-action` of the frame. Default `pan-y`, so the page still scrolls.

`stop.set(x, y)` wipes a spot, both from 0 to 1, and `stop.reset()` steams it up. With reduced motion the window is still and can be wiped.

## Example

```js
Shaderfield.motion.fogGlass(frame, { drops: 60, rain: 1 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
