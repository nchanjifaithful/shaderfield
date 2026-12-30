<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Sort Board

Cards move within a grid and between lists, by dragging or with the arrow keys. The others make room.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.sortBoard` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#sort-board) |

## Signature

```js
Shaderfield.motion.sortBoard(el, { lists, handle, accept, tilt, travel, onSort })
```

| Argument | Description |
|---|---|
| `el` | The board, or one list or grid. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `lists`: A selector for the lists. Default: the element itself.
- `handle`: A selector for the part that can be dragged. Default: the whole card.
- `accept`: Takes the card and the list number, returns false to refuse.
- `tilt`: Degrees a lifted card leans. Default 1.5.
- `travel`: Seconds for `stop.set`. Default 0.6.
- `onSort`: Runs with the card and its old and new place.

With the keyboard: Space picks a card up, arrows move it, Space drops it and Escape puts it back. Children with `data-fixed` stay where they are. `stop.set([list, index], [list, index])` moves a card.

## Example

```js
Shaderfield.motion.sortBoard(board, {
  lists: ".column",
  onSort: ({ item, from, to }) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
