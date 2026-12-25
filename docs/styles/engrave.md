<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Engraving

<img src="../../assets/style-previews/engrave.png" width="320" height="200" alt="Engraving preview">

Cuts an image, a video, text or another shader into fine ink lines that swell in the shadows.

| | |
|---|---|
| **ID** | `engrave` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor lifts the plate and bends the lines |
| **Default palette** | `ledger` |
| **Works with** | `ledger`, `pixel`, `silk`, `heat` |
| **Default source** | The `halo` shader |
| **Live demo** | [Open in the library](../../components.html#engrave) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="engrave" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="engrave" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="engrave" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "engrave",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 6 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Line spacing | `cell` | 3 – 24 | 6 |
| Angle | `angle` | -90 – 90Â° | 20 |
| Line weight | `weight` | 0.3 – 1.6 | 1 |
| Relief | `relief` | 0 – 2 | 0.7 |
| Wave | `wave` | 0 – 2 | 0.4 |
| Cross-hatch | `cross` | 0 – 1 | 0.8 |
| Second ink | `wash` | 0 – 1 | 0.35 |
| Ink wear | `wear` | 0 – 1 | 0.2 |
| Lift | `lift` | 0 – 1 | 0.6 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- The palette's darkest colour is the ink. Its first colour is the pale second ink that `wash` lays under the shadows.
- `relief` bends the lines around light and dark shapes. `cross` adds two more sets of lines in the shadows.
- The built-in default source is printed as a negative because it is dark. Your own source is not. Use `invert` for a dark picture or shader.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
