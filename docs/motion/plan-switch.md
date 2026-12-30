<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Cards</sub>

# Plan Switch

The marker slides between plans while the price counts to its new amount.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.planSwitch` |
| **Category** | Cards |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#plan-switch) |

## Signature

```js
Shaderfield.motion.planSwitch(el, { plans, index, currency, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `plans`: A list of `{ name, price, note }`.
- `index`: The plan to start with. Default 0.
- `currency`: Text before the price. Default `$`.
- `onChange`: Runs with the index and the plan.

The plans are radio buttons for the keyboard. `stop.set(index)` chooses one.

## Example

```js
Shaderfield.motion.planSwitch(el, {
  plans: [{ name: "Monthly", price: 12, note: "per month" },
          { name: "Yearly", price: 96, note: "per year" }]
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
