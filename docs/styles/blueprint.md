<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Blueprint

<img src="../../assets/style-previews/blueprint.png" width="320" height="200" alt="Blueprint preview">

Drafts an image, a video, text or another shader in white outlines and hatching on a blue grid.

| | |
|---|---|
| **ID** | `blueprint` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor is a pair of measured guides |
| **Default palette** | `blueprint` |
| **Works with** | `blueprint`, `cobalt`, `sky`, `phosphor`, `mint` |
| **Default source** | The `horizon` shader |
| **Live demo** | [Open in the library](../../components.html#blueprint) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="blueprint" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="blueprint" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="blueprint" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "blueprint",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { line: 1.2 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Line width | `line` | 0.5 – 4 | 1.2 |
| Edges | `edges` | 0 – 1 | 0.6 |
| Detail | `detail` | 0 – 1 | 0.6 |
| Hatching | `hatch` | 0 – 1 | 0.5 |
| Grid size | `cell` | 8 – 80px | 20 |
| Paper wear | `wear` | 0 – 1 | 0.4 |
| Drawn | `draw` | 0 – 1 | 1 |
| Guides | `guide` | 0 – 1 | 0.8 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `edges` sets how faint an outline can be and still be drawn. Weaker outlines are dashed.
- `draw` runs from an empty sheet (0) to the finished drawing (1). Animate it to draft the picture live.
- The palette is sorted by brightness: the lightest colour draws the lines and the two darkest make the paper.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
