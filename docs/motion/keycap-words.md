<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Keycap

One large key. Every press types the next word above it, and the last press locks it in.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.keycapWords` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#keycap-words) |

## Signature

```js
Shaderfield.motion.keycapWords(el, { words, label, done, color, ink, doneColor, onDone })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `words`: The words, one for each press.
- `label`: The text on the key. Default Send.
- `done`: The text after the last press. Default Sent.
- `color`: The key.
- `ink`: The text on the key.
- `doneColor`: The key when it is locked in.
- `onDone`: Runs after the last press.

`stop.set()` presses the key, `stop.reset()` starts again and `stop.value()` is the number of words so far.

## Example

```js
Shaderfield.motion.keycapWords(el, {
  words: ["Ready", "to", "send"],
  onDone: () => form.requestSubmit()
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
