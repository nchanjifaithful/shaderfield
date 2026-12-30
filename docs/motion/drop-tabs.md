<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Menus</sub>

# Drop Tabs

The marker is a drop of glass. Hold it and it swells, drag it and it stretches with your speed, let go and it lands on the nearest tab.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.dropTabs` |
| **Category** | Menus |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#drop-tabs) |

## Signature

```js
Shaderfield.motion.dropTabs(el, { index, onChange })
```

| Argument | Description |
|---|---|
| `el` | A bar with one child per tab. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `index`: The tab to start with. Default 0.
- `onChange`: Runs with the index.

Arrow keys move between tabs. `stop.set(index)` chooses one.

## Example

```js
Shaderfield.motion.dropTabs(bar, { onChange: (index) => {} });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
