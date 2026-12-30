<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Spring

A number, or a list of them, that chases its goal and keeps its speed when the goal changes.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.spring` |
| **Category** | Interface |
| **Returns** | A spring |
| **Live demo** | [Open in the library](../../components.html#spring-value) |

## Signature

```js
Shaderfield.motion.spring(from, onChange, { visualDuration, bounce, frequency, damping })
```

| Argument | Description |
|---|---|
| `from` | A number or a list of numbers. |
| `onChange` | Runs with the value, or the list, while it moves. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `visualDuration`: How long it seems to take, in seconds.
- `bounce`: 0 has none, 0.3 is lively.
- `frequency`: The other way to set it: how stiff.
- `damping`: And how soon it rests. 1 does not bounce.

`to(value)` starts moving and gives a promise, `set(value)` jumps, `push(speed)` gives a kick, `value` is where it is now and `stop()` ends it. With reduced motion it jumps to the goal.

## Example

```js
const s = Shaderfield.motion.spring([0, 0], ([x, y]) => {
  ball.style.translate = `${x}px ${y}px`;
}, { visualDuration: 0.4, bounce: 0.35 });
addEventListener("pointermove", (e) => s.to([e.clientX, e.clientY]));
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
