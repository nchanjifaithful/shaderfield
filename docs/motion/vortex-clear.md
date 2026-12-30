<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Type effects</sub>

# Vortex Clear

The text curls into the clear button. Press again and it is thrown back out.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.vortexClear` |
| **Category** | Type effects |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#vortex-clear) |

## Signature

```js
Shaderfield.motion.vortexClear(input, button, { duration, label, undo, onState })
```

| Argument | Description |
|---|---|
| `input` | The text field. |
| `button` | The clear button. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`: Default 0.75.
- `label`: Name of the button while there is text. Default Clear.
- `undo`: Its name while the text can come back. Default Undo.
- `onState`: Runs with `clear`, `undo` or `empty`, for example to change the icon.

`stop.set()` does what the button does. Typing something new gives up the old text.

## Example

```js
Shaderfield.motion.vortexClear(input, button);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
