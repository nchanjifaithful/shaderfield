<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Stream Reply

A small thinking pill opens into the answer, which arrives word by word.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.streamReply` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#stream-reply) |

## Signature

```js
Shaderfield.motion.streamReply(el, { label, pace, onDone })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `label`: The text while it waits. Default Thinking.
- `pace`: Seconds between two words. Default 0.045.
- `onDone`: Runs after the last word.

`stop.set(source)` takes a string or an async iterable, such as the text stream of a model. `stop.think()` goes back to waiting.

## Example

```js
const reply = Shaderfield.motion.streamReply(el);
reply.set(stream); // a string, or anything that yields text
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
