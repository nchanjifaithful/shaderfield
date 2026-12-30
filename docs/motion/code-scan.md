<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Code Scan

Corner brackets chase a drifting code, lock on, and the code folds into a link.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.codeScan` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#code-scan) |

## Signature

```js
Shaderfield.motion.codeScan(el, { text, href, color, onFound })
```

| Argument | Description |
|---|---|
| `el` | An empty element with a height. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `text`: The link that appears.
- `href`: Where it goes.
- `color`: The brackets and the link.
- `onFound`: Runs when it locks on.

This is the picture of a scan: connect `stop.set()` to your own reader. The code drawn here is only a pattern and cannot be read. `stop.reset()` looks again.

## Example

```js
const scan = Shaderfield.motion.codeScan(el, {
  text: "shaderfield.pages.dev", href: "https://shaderfield.pages.dev"
});
scan.set(); // found it
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
