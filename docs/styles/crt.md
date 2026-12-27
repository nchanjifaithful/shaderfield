<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# CRT

<img src="../../assets/style-previews/crt.png" width="320" height="200" alt="CRT preview">

Shows an image, a video, text or another shader on a curved tube with scanlines, a phosphor mask and bloom.

| | |
|---|---|
| **ID** | `crt` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor bends the beam · click to degauss |
| **Default palette** | `phosphor` |
| **Default source** | The `horizon` shader |
| **Live demo** | [Open in the library](../../components.html#crt) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="crt" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="crt" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="crt" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "crt",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { lines: 240 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Scanlines | `lines` | 80 – 600 | 240 |
| Scanline depth | `scan` | 0 – 1 | 0.75 |
| Phosphor mask | `mask` | 0 – 1 | 0.35 |
| Curve | `curve` | 0 – 1 | 0.45 |
| Bloom | `bloom` | 0 – 1.5 | 0.7 |
| Chroma split | `split` | 0 – 8 | 1.5 |
| One phosphor | `tint` | 0 – 1 | 1 |
| Roll bar | `roll` | 0 – 1 | 0.35 |
| Noise | `noise` | 0 – 0.5 | 0.1 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `tint` at 1 shows one phosphor colour from the palette. At 0 the source keeps its own colours.
- Small elements get fewer scanlines than `lines` asks for, so the lines never blur together.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
