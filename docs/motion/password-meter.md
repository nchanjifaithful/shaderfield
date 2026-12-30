<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Password Meter

Four bars fill and change colour as a password gets better, with one hint about what helps next.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.passwordMeter` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#password-meter) |

## Signature

```js
Shaderfield.motion.passwordMeter(input, el, { labels, colors, test, onChange })
```

| Argument | Description |
|---|---|
| `input` | The password field. |
| `el` | An empty element for the bars. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `labels`: Four words, from weak to strong.
- `colors`: Four colours, from weak to strong.
- `test`: Your own check. It takes the text and returns `[level, hint]`, level from 0 to 4.
- `onChange`: Runs with the level when it changes.

The check looks at length first and turns down the most guessed words. It is a guide for people, so check passwords on your server too.

## Example

```js
Shaderfield.motion.passwordMeter(input, meter, {
  onChange: (level) => { button.disabled = level < 2; }
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
