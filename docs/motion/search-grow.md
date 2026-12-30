<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Search Button

A round button opens into a search field and folds back when you leave it empty.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.searchGrow` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#search-grow) |

## Signature

```js
Shaderfield.motion.searchGrow(el, { width, placeholder, label, shortcut, onSearch })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `width`: Open width in pixels, never wider than the parent. Default 280.
- `placeholder`: Default Search.
- `label`: Name of the button. Default Search.
- `shortcut`: The key that opens it from anywhere on the page. Default `/`. `false` turns it off.
- `onSearch`: Runs with the text on Enter.

Escape closes it and gives the focus back to the button. `stop.set(open)` opens or closes it.

## Example

```js
Shaderfield.motion.searchGrow(el, {
  onSearch: (text) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
