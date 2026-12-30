<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Face Row

Each person you add pops in as a face in a stacked row. Press a face to take it out again.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.inviteRow` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#invite-row) |

## Signature

```js
Shaderfield.motion.inviteRow(el, { people, max, placeholder, action, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `people`: Who is there already: names, or `{ name, image, color }`.
- `max`: How many faces to show before a number. Default 5.
- `placeholder`: The text in the field.
- `action`: The button. Default Add.
- `onChange`: Runs with the list of names.

`stop.set(person)` adds someone and `stop.value()` is the list of names. The same name is not added twice.

## Example

```js
Shaderfield.motion.inviteRow(el, {
  people: ["Ada Bell", "Ravi Shah"],
  onChange: (names) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
