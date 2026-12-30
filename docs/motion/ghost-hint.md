<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Type effects</sub>

# Ghost Hint

The rest of the sentence waits in a faint colour. Tab takes it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.ghostHint` |
| **Category** | Type effects |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#ghost-hint) |

## Signature

```js
Shaderfield.motion.ghostHint(input, { list, suggest, onTake })
```

| Argument | Description |
|---|---|
| `input` | A text field or textarea. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `list`: Whole sentences to complete from.
- `suggest`: Your own source. It takes the text and returns the rest, or a promise of it.
- `onTake`: Runs with the full text when the hint is taken.

Tab or the right arrow takes the hint, Escape drops it. Without a hint Tab moves on as usual. `stop.take()` takes it from code.

## Example

```js
Shaderfield.motion.ghostHint(input, {
  suggest: async (text) => " and the rest of it"
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
