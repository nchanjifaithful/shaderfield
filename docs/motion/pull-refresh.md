<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Pull to Refresh

A drop stretches out of the top edge as you pull, snaps off and spins while new things load.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.pullRefresh` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#pull-refresh) |

## Signature

```js
Shaderfield.motion.pullRefresh(el, { list, onRefresh, need, color, ink, loading, done })
```

| Argument | Description |
|---|---|
| `el` | A frame around the list. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `list`: The part that scrolls. Default: the first child.
- `onRefresh`: Loads the new things and returns a promise.
- `need`: How far to pull, in pixels. Default 84.
- `color`: The drop.
- `ink`: The turning mark in it.
- `loading`: What a screen reader hears while it loads. Default Refreshing.
- `done`: And after. Default Up to date.

It works with a finger or a mouse, and only from the top of the list. `stop.set()` refreshes from code, which is what a button for the keyboard should call.

## Example

```js
Shaderfield.motion.pullRefresh(frame, {
  onRefresh: () => loadNewMessages()
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
