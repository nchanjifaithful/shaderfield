<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Quiet Pile

Notes keep piling up until quiet is switched on. Then they settle into one calm line.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.quietPile` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#quiet-pile) |

## Signature

```js
Shaderfield.motion.quietPile(el, { on, text, gap })
```

| Argument | Description |
|---|---|
| `el` | A box whose children are the notes. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `on`: Start quiet.
- `text`: The calm line. Default: how many notes are waiting.
- `gap`: Seconds between two notes landing. Default 0.14.

`stop.set(on)` switches quiet on or off and `stop.value()` reads it.

## Example

```js
const quiet = Shaderfield.motion.quietPile(pile);
toggle.onclick = () => quiet.set(!quiet.value());
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
