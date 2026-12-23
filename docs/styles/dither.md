<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Dither

<img src="../../assets/style-previews/dither.png" width="320" height="200" alt="Dither preview">

Repaints an image, a video, text or another shader in a few flat colours on a visible pixel grid.

| | |
|---|---|
| **ID** | `dither` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The pixels near the cursor get finer |
| **Default palette** | `pixel` |
| **Default source** | The `halo` shader |
| **Live demo** | [Open in the library](../../components.html#dither) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="dither" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="dither" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="dither" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "dither",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 4 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Pixel size | `cell` | 1 – 16 | 4 |
| Colours | `levels` | 2 – 8 | 4 |
| Pattern | `pattern` | 0 – 3 | 0 |
| Dither | `spread` | 0 – 1 | 1 |
| Source colours | `keep` | 0 – 1 | 0 |
| Lens | `lens` | 0 – 0.8 | 0.35 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `pattern`: 0 ordered (Bayer), 1 noise, 2 diagonal lines, 3 dots.
- The palette is sorted from dark to light and mapped to brightness. A palette with no dark colour gets a near-black step.
- `keep` set to 1 reduces the source's own colours instead of using the palette.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
