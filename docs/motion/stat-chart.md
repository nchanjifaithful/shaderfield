<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Stat Chart

A number and its line. Another range reshapes the same line and counts the number over.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.statChart` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#stat-chart) |

## Signature

```js
Shaderfield.motion.statChart(el, { sets, index, color, format, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `sets`: A list of `{ name, value, points }`. The lists of points can have different lengths.
- `index`: The set to start with. Default 0.
- `color`: The line.
- `format`: Turns the number into text.
- `onChange`: Runs with the index.

`stop.set(index)` shows another set.

## Example

```js
Shaderfield.motion.statChart(el, {
  sets: [{ name: "Week", value: 1240, points: [4, 6, 5, 8, 7, 9, 12] },
         { name: "Month", value: 5320, points: [9, 7, 8, 5, 10, 13, 15] }]
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
