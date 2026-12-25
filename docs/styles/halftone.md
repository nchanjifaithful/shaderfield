<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Halftone

<img src="../../assets/style-previews/halftone.png" width="320" height="200" alt="Halftone preview">

Prints an image, a video, text or another shader as dots from four rotated ink screens.

| | |
|---|---|
| **ID** | `halftone` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor is a print loupe |
| **Default palette** | `cmyk` |
| **Works with** | `cmyk`, `pop`, `riso`, `silk` |
| **Default source** | The `swirl` shader |
| **Live demo** | [Open in the library](../../components.html#halftone) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="halftone" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="halftone" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="halftone" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "halftone",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 7 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Dot size | `cell` | 3 – 40 | 7 |
| Angle | `angle` | 0 – 90Â° | 45 |
| Detail | `detail` | 0 – 1 | 0.4 |
| Softness | `soft` | 0 – 1 | 0.05 |
| One ink | `spot` | 0 – 1 | 0 |
| Loupe | `loupe` | 0 – 1 | 0.7 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- The palette's four colours are the cyan, magenta, yellow and black inks, in that order.
- `spot` set to 1 prints with the fourth ink only.
- `detail` lets the picture show inside each dot. At 0 every dot is round.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
