<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Menus</sub>

# Tab Bar

The chosen tab opens to show its name. The others fold back to their icon.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.tabBar` |
| **Category** | Menus |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#tab-bar) |

## Signature

```js
Shaderfield.motion.tabBar(el, { index, color, onChange })
```

| Argument | Description |
|---|---|
| `el` | A bar of buttons, each with an icon and an `aria-label` (or `data-label`). |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `index`: The tab to start with. Default 0.
- `color`: The chosen tab.
- `onChange`: Runs with the index.

Arrow keys, Home and End move along the bar. `stop.set(index)` chooses a tab.

## Example

```js
<nav id="bar"><button aria-label="Home">…</button><button aria-label="Search">…</button></nav>

Shaderfield.motion.tabBar(bar, { onChange: (index) => {} });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
