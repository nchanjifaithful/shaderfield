<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Type effects</sub>

# Spill Limit

Letters past the limit fall out of the box, and the box shakes its head.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.spillLimit` |
| **Category** | Type effects |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#spill-limit) |

## Signature

```js
Shaderfield.motion.spillLimit(input, counter, { max, warn, always, color, onSpill })
```

| Argument | Description |
|---|---|
| `input` | A text field or textarea. |
| `counter` | An element for the number of letters left. Optional. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `max`: How many letters fit. Default 80.
- `warn`: Show the counter when this many are left. Default 20.
- `always`: Always show the counter.
- `color`: The colour of falling letters.
- `onSpill`: Runs with the number of letters that fell.

Pasted text spills too. Do not also set `maxlength`, or there is nothing left to fall.

## Example

```js
Shaderfield.motion.spillLimit(textarea, counter, { max: 80 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
