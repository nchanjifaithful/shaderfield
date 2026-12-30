<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Text</sub>

# Fly Copy

Copy a quote and its letters fly into the button.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.flyCopy` |
| **Category** | Text |
| **Returns** | A `Promise` |
| **Live demo** | [Open in the library](../../components.html#fly-copy) |

## Signature

```js
Shaderfield.motion.flyCopy(el, button, { copy, duration, stagger, order, arc, host, onDone })
```

| Argument | Description |
|---|---|
| `el` | The text. |
| `button` | Where the letters go. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `copy`: Copies the text to the clipboard. `false` only plays the effect.
- `duration`: Default 1.
- `stagger`: Seconds between two letters.
- `order`: `start`, `end`, `center`, `edges` or `random`.
- `arc`: How much the path curves. Default 0.25.
- `host`: The element the letters are drawn in. Default: the parent.
- `onDone`: Runs when the last letter lands.

The text itself stays on the page and dims. Browsers only allow copying after a press.

## Example

```js
button.onclick = async () => {
  await Shaderfield.motion.flyCopy(quote, button);
  button.textContent = "Copied";
};
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
