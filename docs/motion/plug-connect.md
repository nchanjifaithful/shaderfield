<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Plug and Socket

Drag the plug along its cord into the socket, or press it. It snaps in with a few sparks and the light comes on.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.plugConnect` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#plug-connect) |

## Signature

```js
Shaderfield.motion.plugConnect(el, { on, width, color, label, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `on`: Start connected.
- `width`: Width in pixels. Default 300.
- `color`: The colour when it is connected.
- `label`: What it switches, for screen readers. Default Connect.
- `onChange`: Runs with true or false.

`stop.set(on)` connects or disconnects. It is a switch for the keyboard: Space or Enter toggles it.

## Example

```js
Shaderfield.motion.plugConnect(el, {
  label: "Connect the printer",
  onChange: (on) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
