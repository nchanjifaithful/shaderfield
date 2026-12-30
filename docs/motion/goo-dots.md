<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Goo Dots

Three drops hop while something thinks, then run together into the answer.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.gooDots` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#goo-dots) |

## Signature

```js
Shaderfield.motion.gooDots(el, { color, ink, label })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `color`: The drops and the answer.
- `ink`: The text of the answer. Default white.
- `label`: What a screen reader hears while it waits. Default Thinking.

`stop.set(text)` shows the answer and `stop.set(null)` goes back to waiting.

## Example

```js
const dots = Shaderfield.motion.gooDots(el);
dots.set("It rains until four, then it clears.");
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
