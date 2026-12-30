<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Text</sub>

# Sand Text

A question crumbles grain by grain as the time runs out. Answer, and every grain flies back into its letter.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.sandText` |
| **Category** | Text |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#sand-text) |

## Signature

```js
Shaderfield.motion.sandText(el, { text, seconds, onEnd })
```

| Argument | Description |
|---|---|
| `el` | A heading. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `text`: Default: the text of the element.
- `seconds`: How long it lasts. Default 10.
- `onEnd`: Runs when the last grain is down.

`stop.set()` puts it back together and starts the time again. `stop.value()` is the part of the time that is left. With reduced motion the text stays whole, so show the time in another way too.

## Example

```js
const sand = Shaderfield.motion.sandText(el, {
  seconds: 30, onEnd: () => signOut()
});
stay.onclick = () => sand.set();
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
