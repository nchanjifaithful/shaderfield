<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Input Dissolve

Clearing a field lifts each word off into a blur over a fading shadow, then the placeholder comes in.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.inputDissolve` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#input-dissolve) |

## Signature

```js
Shaderfield.motion.inputDissolve(input, { duration, stagger, rise, blur, shadow, placeholderColor })
```

| Argument | Description |
|---|---|
| `input` | The text input to clear. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`
- `stagger`
- `rise`
- `blur`
- `shadow`
- `placeholderColor`

The value is cleared straight away and an `input` event fires, so your own listeners stay in step and the user can type again at once.

## Example

```js
clearButton.onclick = () => Shaderfield.motion.inputDissolve(input);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
