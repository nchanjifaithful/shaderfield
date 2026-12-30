<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Mention Field

@ opens a list of people. A pick drops into the sentence as a chip.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.mentionField` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#mention-field) |

## Signature

```js
Shaderfield.motion.mentionField(el, { people, placeholder, color, label, onPick, onInput })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `people`: Names, or `{ name, image, color }`.
- `placeholder`: The text of an empty field.
- `color`: The chip.
- `label`: Name for screen readers. Default Message.
- `onPick`: Runs with the person.
- `onInput`: Runs with the text.

Arrow keys move in the list, Enter or Tab picks, Escape closes. `stop.value()` is the text with the names in it.

## Example

```js
Shaderfield.motion.mentionField(el, {
  people: [{ name: "Ada Bell" }, { name: "Ravi Shah", image: "ravi.jpg" }],
  onPick: (person) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
