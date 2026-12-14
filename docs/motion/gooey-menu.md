<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Gooey Menu

A plus button splits into actions that stretch away like drops of liquid, then pull back in.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.gooeyMenu` |
| **Category** | Interface |
| **Returns** | A stop function. Call it to end the effect. |
| **Live demo** | [Open in the library](../../components.html#gooey-menu) |

## Signature

```js
Shaderfield.motion.gooeyMenu(el, items, { size, radius, from, to, color, ink, stagger, label, frequency, damping })
```

| Argument | Description |
|---|---|
| `el` | An empty element. The menu is built inside it. |
| `items` | A list of `{ icon, label, onSelect }`. `icon` is an HTML string. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `size`
- `radius`
- `from`
- `to`
- `color`
- `ink`
- `stagger`
- `label`
- `frequency`
- `damping`

`from` and `to` set the arc in degrees, where -90 is straight up. Escape closes it. `stop.set(true)` and `stop.toggle()` work from code.

## Example

```js
Shaderfield.motion.gooeyMenu(el, [
  { label: "New scene", icon: fileIcon, onSelect: newScene },
  { label: "Import image", icon: imageIcon, onSelect: importImage }
], { radius: 84, from: -180, to: 0 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
