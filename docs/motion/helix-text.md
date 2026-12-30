<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Text</sub>

# Helix Text

Letters wind around an upright spiral that turns. Drag it to spin it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.helixText` |
| **Category** | Text |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#helix-text) |

## Signature

```js
Shaderfield.motion.helixText(el, { text, letters, radius, rise, perTurn, speed })
```

| Argument | Description |
|---|---|
| `el` | An empty element with a height. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `text`: Repeated until the spiral is full.
- `letters`: How many letters. Default 84.
- `radius`: In pixels. Default 110.
- `rise`: Pixels between two letters, upwards. Default 2.8.
- `perTurn`: Letters in one turn. Default 25.
- `speed`: Degrees a second. Default 32.

The text is read out once, as one sentence.

## Example

```js
Shaderfield.motion.helixText(el, {
  text: "Turning words around and around ", radius: 110
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
