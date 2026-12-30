<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Cards</sub>

# Tear to Split

Pull a bill apart and each half shows its share. Press it to join it again.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.tearSplit` |
| **Category** | Cards |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#tear-split) |

## Signature

```js
Shaderfield.motion.tearSplit(el, { total, label, names, currency, color, ink, gap, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `total`: The amount. An odd cent goes to the first name. Default 84.
- `label`: What it was for. Default Dinner.
- `names`: The two people.
- `currency`: Text before amounts. Default `$`.
- `color`: The paper.
- `ink`: The text on it.
- `gap`: How far the halves move, in pixels. Default 26.
- `onChange`: Runs with true when it is torn.

Enter and Space tear and join it. `stop.set(torn)` does it from code.

## Example

```js
Shaderfield.motion.tearSplit(el, {
  total: 84, label: "Dinner", names: ["You", "Sam"]
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
