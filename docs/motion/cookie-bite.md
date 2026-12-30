<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Motion / Interface</sub>

# Cookie Bite

A consent banner. Accept eats the cookie in three bites, no thanks flicks it away.

| | |
|---|---|
| **Helper** | `Shaderfield.motion.cookieBite` |
| **Category** | Interface |
| **Returns** | A stop function |
| **Live demo** | [Open in the library](../../components.html#cookie-bite) |

## Signature

```js
Shaderfield.motion.cookieBite(el, { text, yes, no, onAccept, onDecline })
```

| Argument | Description |
|---|---|
| `el` | An empty element for the banner. |
| `options` | Optional settings. See below. |

## Options

All options are optional. Durations and delays are in seconds.

- `text`: What the banner says.
- `yes`: Default Accept.
- `no`: Default No thanks.
- `onAccept`: Runs at once when someone accepts.
- `onDecline`: Runs at once when someone declines.

Both answers are one press away and look like buttons. `stop.set(accept)` answers from code, `stop.reset()` brings the banner back.

## Example

```js
Shaderfield.motion.cookieBite(banner, {
  onAccept: () => {}, onDecline: () => {}
});
```

Load `shaderfield.js` once on the page. Helpers respect `prefers-reduced-motion`.
