<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Dot Sphere

A sphere of dots breathes while something thinks. Then the dots fly apart and write a word.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.dotSphere` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#dot-sphere) |

## Signature

```js
Shaderfield.motion.dotSphere(el, { dots, color, label })
```

| Argument | Description |
|---|---|
| `el` | An empty element with a height. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `dots`: How many. Default 1400.
- `color`: Default: the text colour.
- `label`: What a screen reader hears while it waits. Default Thinking.

`stop.set(word)` writes a word and `stop.set(null)` makes it a sphere again.

## Example

```js
const orb = Shaderfield.motion.dotSphere(el, { dots: 1400 });
orb.set("Ready"); // orb.set(null) goes back
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
