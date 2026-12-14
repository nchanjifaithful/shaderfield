<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Icon Swap

The outgoing icon shrinks into a blur while the next one grows out of it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.iconSwap` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#icon-swap) |

## Signature

```js
Shaderfield.motion.iconSwap(el, { index, duration, blur, scale })
```

| Argument | Description |
|---|---|
| `el` | A wrapper whose children are the icons. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `index`
- `duration`
- `blur`
- `scale`

`stop.set(index)` and `stop.next()` change the icon and return a `Promise`. Update the button's `aria-label` when the icon changes.

## Example

```js
const icon = Shaderfield.motion.iconSwap(wrapper); // children: play, pause
button.onclick = () => icon.next();
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
