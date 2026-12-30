<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Number Stepper

Plus and minus with digits that roll the way the number went. Hold a button to go faster; at the limit it nudges back.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.numberStepper` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#number-stepper) |

## Signature

```js
Shaderfield.motion.numberStepper(el, { value, min, max, step, label, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `value`: Default 1.
- `min`: Default 0.
- `max`: Default 99.
- `step`: Default 1.
- `label`: Name for screen readers. Default Amount.
- `onChange`: Runs with the new number.

The number takes the focus and the arrow keys. `stop.set(n)` changes it and `stop.value()` reads it.

## Example

```js
Shaderfield.motion.numberStepper(el, {
  value: 2, min: 1, max: 12,
  onChange: (n) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
