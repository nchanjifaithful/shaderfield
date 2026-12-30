<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Transitions</sub>

# Pixel Relay

A picture breaks into tiles that hop over to another place and build it again there.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.pixelRelay` |
| **Category** | Transitions |
| **Returns** | A `Promise` |
| **Live demo** | [Open in the library](../../components.html#pixel-relay) |

## Signature

```js
Shaderfield.motion.pixelRelay(el, target, { duration, columns, host, onDone })
```

| Argument | Description |
|---|---|
| `el` | An image, canvas or video, or an element with one in it. |
| `target` | Where it goes. Its size sets the size at the end. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`: Default 1.2.
- `columns`: Tiles across. Default 16.
- `host`: The element the tiles are drawn in. Default: the parent.
- `onDone`: Runs when the last tile lands.

The first element stays hidden at the end. Show the picture in its new place when the promise is done.

## Example

```js
await Shaderfield.motion.pixelRelay(photo, folder, { columns: 16 });
folder.append(photo);
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
