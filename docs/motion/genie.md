<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Transitions</sub>

# Genie

A picture is poured through a funnel into a button, and out again.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.genie` |
| **Category** | Transitions |
| **Returns** | A `Promise` |
| **Live demo** | [Open in the library](../../components.html#genie) |

## Signature

```js
Shaderfield.motion.genie(el, target, { duration, slices, out, host })
```

| Argument | Description |
|---|---|
| `el` | The picture or card. |
| `target` | The button it goes into, above or below. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`: Default 0.8.
- `slices`: How many strips bend. More is smoother. Default 72.
- `out`: Pour it back out.
- `host`: The element the moving copy is drawn in. Default: the parent. Give a larger one if the parent cuts things off.

The element is hidden with `visibility` when it is in, so it keeps its place.

## Example

```js
const { genie } = Shaderfield.motion;
await genie(photo, button);              // into the button
await genie(photo, button, { out: true }); // and back
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
