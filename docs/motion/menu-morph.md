<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Menu Morph

A round button grows into its own menu from the corner it sits in.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.menuMorph` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#menu-morph) |

## Signature

```js
Shaderfield.motion.menuMorph(el, { anchor, radius, background, shadow, zIndex, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | A wrapper with two children: the button, then the panel. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `anchor`
- `radius`
- `background`
- `shadow`
- `zIndex`
- `frequency`
- `damping`

`anchor` is the fixed corner, such as `"bottom right"`. Escape, an outside press or choosing an item closes it. `stop.set(true)` and `stop.toggle()` work from code.

## Example

```html
<div id="add">
  <button aria-label="Add">+</button>
  <div><button>New scene</button><button>Import image</button></div>
</div>

Shaderfield.motion.menuMorph(add, { anchor: "bottom right" });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
