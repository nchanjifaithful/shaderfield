<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Press

Double presses, long presses and presses that repeat while held, by pointer or keyboard.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.press` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#press-hold) |

## Signature

```js
Shaderfield.motion.press(el, { count, within, hold, repeat, slop, onStart, onHold, onPress, onRepeat, onEnd })
```

| Argument | Description |
|---|---|
| `el` | The button. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `count`: Presses needed, for example 2 for a double press. Default 1.
- `within`: Seconds allowed between them. Default 0.3.
- `hold`: Seconds to hold. Default 0.
- `repeat`: Seconds between repeats while held.
- `slop`: How far a finger may drift, in pixels. Default 12.
- `onStart`: Runs when the first press begins.
- `onHold`: Runs with the progress of the hold, from 0 to 1.
- `onPress`: Runs when it counts.
- `onRepeat`: Runs with the number of the repeat.
- `onEnd`: Runs on release, with true if it counted.

Enter and Space do the same as a pointer.

## Example

```js
Shaderfield.motion.press(button, {
  hold: 0.9,                          // or count: 2, or repeat: 0.1
  onHold: (p) => ring.style.setProperty("--p", p),
  onPress: () => remove()
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
