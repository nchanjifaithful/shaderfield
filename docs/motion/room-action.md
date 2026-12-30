<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Make Room

Follow shrinks so that Message fits next to it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.roomAction` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#room-action) |

## Signature

```js
Shaderfield.motion.roomAction(el, { label, done, second, onChange, onSecond })
```

| Argument | Description |
|---|---|
| `el` | An empty element. Give it a width. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `label`: Default Follow.
- `done`: Default Following.
- `second`: The button that joins it. Default Message.
- `onChange`: Runs with true or false.
- `onSecond`: Runs when the second button is pressed.

The second button cannot be reached by keyboard until it is there.

## Example

```js
Shaderfield.motion.roomAction(el, {
  label: "Follow", done: "Following", second: "Message",
  onChange: (on) => {}, onSecond: () => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
