<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Stagger Order

Delays by distance: from the middle, the edges, a corner or one cell of a grid. Any helper with a stagger option takes it.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.stagger` |
| **Category** | Interface |
| **Returns** | A function |
| **Live demo** | [Open in the library](../../components.html#stagger-order) |

## Signature

```js
Shaderfield.motion.stagger(seconds, { from, grid, start, ease, seed })
```

| Argument | Description |
|---|---|
| `seconds` | The time between two neighbours. Default 0.05. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `from`: `first`, `last`, `center`, `edges`, `random`, or the number of one item.
- `grid`: `[columns, rows]`, to measure distance in two directions.
- `start`: Wait before the first one.
- `ease`: Bends the delays: a name or a function.
- `seed`: Another random order.

It returns `(index, count) => seconds`, so you can also use it in your own loops.

## Example

```js
const { stagger, rise } = Shaderfield.motion;
rise(el, { by: "char", stagger: stagger(0.04, { from: "center" }) });
stagger(0.05, { grid: [8, 5], from: 12 });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
