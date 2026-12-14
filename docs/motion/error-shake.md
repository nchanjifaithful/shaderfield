<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Error Shake

A field shakes with each swing smaller than the last while its border and message turn red.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.errorShake` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#error-shake) |

## Signature

```js
Shaderfield.motion.errorShake(el, { message, color, distance, swings, duration, clear })
```

| Argument | Description |
|---|---|
| `el` | The field, or a bordered wrapper around it. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `message`
- `color`
- `distance`
- `swings`
- `duration`
- `clear`

The message opens under the field with `role="alert"`, and the input gets `aria-invalid`. Call it with `clear: true` once the value is valid.

## Example

```js
Shaderfield.motion.errorShake(field, { message: "Enter a valid email." });
Shaderfield.motion.errorShake(field, { clear: true });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
