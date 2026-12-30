<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Heat Dial

Turn the ring to a temperature. The marks light up from cold to warm and a word says how it feels.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.heatDial` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#heat-dial) |

## Signature

```js
Shaderfield.motion.heatDial(el, { value, min, max, step, size, cold, warm, words, label, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `value`: Where it starts. Default 21.
- `min`: Default 16.
- `max`: Default 30.
- `step`: Default 0.5.
- `size`: Width in pixels. Default 220.
- `cold`: Colour at the low end.
- `warm`: Colour at the high end.
- `words`: Three words for low, middle and high.
- `label`: Name for screen readers. Default Temperature.
- `onChange`: Runs with the new value.

Arrow keys, Page Up, Page Down, Home and End work when it has the focus. `stop.set(value)` turns it.

## Example

```js
Shaderfield.motion.heatDial(el, {
  value: 21, min: 16, max: 30,
  onChange: (degrees) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
