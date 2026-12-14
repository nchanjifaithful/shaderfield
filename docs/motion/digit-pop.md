<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Digit Pop

Only the digits that changed leave through a blur, and the new ones pop in one after another.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.digitPop` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#digit-pop) |

## Signature

```js
Shaderfield.motion.digitPop(el, { value, format, duration, stagger, blur, travel })
```

| Argument | Description |
|---|---|
| `el` | The element that shows the number. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `value`
- `format`
- `duration`
- `stagger`
- `blur`
- `travel`

`stop.set(value)` changes the number and returns a `Promise`. Digits move up for a higher value and down for a lower one. `format` turns the value into text.

## Example

```js
const price = Shaderfield.motion.digitPop(el, {
  value: 58.24, format: v => v.toFixed(2)
});
price.set(59.87);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
