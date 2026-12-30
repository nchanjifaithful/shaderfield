<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Status</sub>

# Storage Bar

Parts of a whole in one bar. Clear one and the others slide together, while the numbers count.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.storageBar` |
| **Category** | Status |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#storage-bar) |

## Signature

```js
Shaderfield.motion.storageBar(el, { total, unit, parts, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `total`: How much fits. Default 128.
- `unit`: Default GB.
- `parts`: A list of `{ name, size, color }`.
- `onChange`: Runs with the name and the new size.

Pressing a name clears that part, and pressing it again brings it back. `stop.set(name, size)` changes a part.

## Example

```js
Shaderfield.motion.storageBar(el, {
  total: 128, unit: "GB",
  parts: [{ name: "Photos", size: 46 }, { name: "Apps", size: 28 }]
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
