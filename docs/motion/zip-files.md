<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Zip Files

Fanned files rush together, squash and become one parcel. Press it to let them out.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.zipFiles` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#zip-files) |

## Signature

```js
Shaderfield.motion.zipFiles(el, { name, color, onChange })
```

| Argument | Description |
|---|---|
| `el` | A box with a height. Its children are the files. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `name`: The name on the parcel. Default files.zip.
- `color`: The parcel.
- `onChange`: Runs with true when it is packed.

Enter and Space work too. `stop.set(packed)` packs or opens it.

## Example

```js
Shaderfield.motion.zipFiles(el, { name: "photos.zip" });
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
