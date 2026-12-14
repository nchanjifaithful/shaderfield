<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# State Swap

A status label blurs up and away, the next one sharpens in from below, and the width eases between them.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.stateSwap` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#state-swap) |

## Signature

```js
Shaderfield.motion.stateSwap(el, text, { duration, blur, shift })
```

| Argument | Description |
|---|---|
| `el` | The element that holds the label. |
| `text` | The next label. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`
- `blur`
- `shift`

The element becomes an `aria-live` region, so screen readers announce each new state.

## Example

```js
await Shaderfield.motion.stateSwap(label, "Encoding video…");
await Shaderfield.motion.stateSwap(label, "Ready");
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
