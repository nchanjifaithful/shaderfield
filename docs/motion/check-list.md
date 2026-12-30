<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Check List

The box fills, the tick draws itself and a line runs through the words.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.checkList` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#check-list) |

## Signature

```js
Shaderfield.motion.checkList(el, { color, onChange })
```

| Argument | Description |
|---|---|
| `el` | A list. Each child becomes a line with a real checkbox. `data-checked` starts it ticked. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `color`: The box when it is ticked.
- `onChange`: Runs with the index, true or false, and whether everything is ticked.

`stop.set(index, checked)` ticks a line and `stop.value()` is a list of true and false.

## Example

```js
<ul id="list"><li>Book the boat</li><li data-checked>Pack</li></ul>

Shaderfield.motion.checkList(list, {
  onChange: (index, checked, all) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
