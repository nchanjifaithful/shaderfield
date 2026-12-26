<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Fluted Glass

<img src="../../assets/style-previews/fluted.png" width="320" height="200" alt="Fluted Glass preview">

Shows an image, a video, text or another shader through ribbed glass that bends and splits its light.

| | |
|---|---|
| **ID** | `fluted` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor presses the glass clear |
| **Default palette** | `sky` |
| **Default source** | The `thermal` shader |
| **Live demo** | [Open in the library](../../components.html#fluted) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="fluted" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="fluted" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="fluted" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "fluted",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 44 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Rib width | `cell` | 8 – 200px | 44 |
| Angle | `angle` | -90 – 90Â° | 0 |
| Rib shape | `shape` | 0 – 2 | 0 |
| Bend | `bend` | 0 – 2 | 1 |
| Frost | `frost` | 0 – 1 | 0.12 |
| Chroma split | `split` | 0 – 20 | 5 |
| Rim light | `rim` | 0 – 1 | 0.6 |
| Tint | `tint` | 0 – 1 | 0.15 |
| Clear spot | `clear` | 0 – 1 | 0.9 |
| Contrast | `contrast` | 0.4 – 2.5 | 1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `shape`: 0 round ribs, 1 flat prisms, 2 wavy ribs that drift slowly.
- `tint` moves from the source's own colours to the palette.
- Keep `cell` small and `bend` under 1 when text has to stay readable.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
