<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Type effects</sub>

# Springy Typing

Every letter you type into a field lands with a bounce.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.bounceType` |
| **Category** | Type effects |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#bounce-type) |

## Signature

```js
Shaderfield.motion.bounceType(input, { height })
```

| Argument | Description |
|---|---|
| `input` | A text field or textarea. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `height`: How high a letter jumps, in ems. Default 0.9.

Password fields are left alone. `stop.set(text)` types for the reader.

## Example

```js
Shaderfield.motion.bounceType(input);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
