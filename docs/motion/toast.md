<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Toast

A notice floats up out of a blur, holds, then leaves faster than it arrived.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.toast` |
| **Category** | Interface |
| **Returns** | A `Promise` that resolves when the effect finishes. |
| **Live demo** | [Open in the library](../../components.html#toast) |

## Signature

```js
Shaderfield.motion.toast(el, { in, exit, hold, distance, blur, out })
```

| Argument | Description |
|---|---|
| `el` | The element to animate. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `in`
- `exit`
- `hold`
- `distance`
- `blur`
- `out`

`hold` is how long it stays. Use `hold: false` to keep it open, then call again with `out: true` to close it.

## Example

```js
Shaderfield.motion.toast(notice, { hold: 2.4 });
// close early: Shaderfield.motion.toast(notice, { out: true });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
