<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Controls</sub>

# Follow

Your face slides out of the button into the row of followers, and the count goes up by one.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.followStack` |
| **Category** | Controls |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#follow-stack) |

## Signature

```js
Shaderfield.motion.followStack(el, { people, me, count, unit, label, done, arc, onChange })
```

| Argument | Description |
|---|---|
| `el` | An empty element. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `people`: Faces already in the row: names, or `{ name, image, color }`.
- `me`: Your own face.
- `count`: Followers before you. Default 128.
- `unit`: The word after the number. Default followers.
- `label`: Default Follow.
- `done`: Default Following.
- `arc`: How much the path curves. Default 0.3.
- `onChange`: Runs with true or false.

`stop.set(on)` follows or unfollows.

## Example

```js
Shaderfield.motion.followStack(el, {
  people: ["Ada Bell", "Ravi Shah", "Jun Ito"], count: 128,
  me: { name: "You", image: "me.jpg" }, onChange: (on) => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
