<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Pinch Zoom

Zoom, turn and move a picture with two fingers, the wheel, a double tap or the keys. It settles straight and stays inside its frame.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.pinchZoom` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#pinch-zoom) |

## Signature

```js
Shaderfield.motion.pinchZoom(el, { target, min, max, rotate, snap, wheel, doubleTap, onChange })
```

| Argument | Description |
|---|---|
| `el` | The frame. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `target`: What moves. Default: the first child.
- `min`: Default 1.
- `max`: Default 6.
- `rotate`: `false` stops turning.
- `snap`: Settle on multiples of this angle. Default 90, 0 is free.
- `wheel`: `false` leaves the wheel to the page, `"ctrl"` needs Ctrl.
- `doubleTap`: Zoom of a double tap. Default 2.5, 0 turns it off.
- `onChange`: Runs with `{ x, y, scale, turn }`.

Keys: + and - zoom, 0 resets, R turns, arrows move. `stop.set({ x, y, scale, turn })` moves it, `stop.reset()` puts it back.

## Example

```js
const zoom = Shaderfield.motion.pinchZoom(frame, { max: 6 });
zoom.set({ scale: 2.5 });
zoom.reset();
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
