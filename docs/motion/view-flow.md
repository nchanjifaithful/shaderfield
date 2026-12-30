<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Transitions</sub>

# View Flow

Change the page and let its parts flow from the old place to the new one. A card grows into a page, a thumbnail into a player.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.view` |
| **Category** | Transitions |
| **Returns** | A view, which can be awaited |
| **Live demo** | [Open in the library](../../components.html#view-flow) |

## Signature

```js
Shaderfield.motion.view(change, { duration, visualDuration, bounce, ease, enter, exit, arc, stagger, page })
```

| Argument | Description |
|---|---|
| `change` | A function that changes the page. It can return a promise. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `duration`: Seconds. Default: what the spring needs.
- `visualDuration`: How long the spring seems to take.
- `bounce`: 0 has none, 0.3 is lively.
- `ease`: A CSS easing, in place of the spring.
- `enter`: How new parts arrive: `fade`, `scale`, `rise`, `drop`, `blur`, `circle`, `none`, or your own keyframes.
- `exit`: How old parts leave. The same names.
- `arc`: Lets parts travel along a curve.
- `stagger`: Seconds between parts of a list, or `motion.stagger(...)`.
- `page`: Also fade the rest of the page.

`.add(from, to, options)` names a part before and after; leave out `to` for a part that keeps its element. Its options are `enter`, `exit`, `arc`, `delay`, `stagger`, `crop` and `z`. The result can be awaited, and has `pause()`, `play()`, `skip()` and `speed`. It uses the browser's view transitions. Where there are none, or with reduced motion, the change simply happens.

## Example

```js
Shaderfield.motion.view(() => {
  list.hidden = true; page.hidden = false;
}).add(card, page).add(".title", ".page-title");
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
