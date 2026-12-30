<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Lock Save

The shackle drops and clicks shut when the save worked. When it did not, it hits the latch and rattles open.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.lockSave` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#lock-save) |

## Signature

```js
Shaderfield.motion.lockSave(button, { save, label, busy, saved, error })
```

| Argument | Description |
|---|---|
| `button` | The save button. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `save`: What a press does. It returns a promise; if that fails, the lock shows the error.
- `label`: The text at rest. Default: the text of the button.
- `busy`: Default Saving.
- `saved`: Default Saved.
- `error`: Default Not saved.

`stop.set(state)` moves to `idle`, `busy`, `saved` or `error`, and `stop.value()` is the state.

## Example

```js
Shaderfield.motion.lockSave(button, {
  save: () => fetch("/save", { method: "POST" })
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
