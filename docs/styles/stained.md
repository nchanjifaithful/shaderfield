<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Stained Glass

<img src="../../assets/style-previews/stained.png" width="320" height="200" alt="Stained Glass preview">

Sets an image, a video, text or another shader in leaded panes of coloured glass.

| | |
|---|---|
| **ID** | `stained` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor is the light behind the glass |
| **Default palette** | `jewel` |
| **Default source** | The `thermal` shader |
| **Live demo** | [Open in the library](../../components.html#stained) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="stained" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="stained" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="stained" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "stained",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 28 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Pane size | `cell` | 10 – 160px | 28 |
| Irregular | `jitter` | 0 – 1 | 0.85 |
| Lead | `lead` | 0 – 14px | 3 |
| Palette glass | `tint` | 0 – 1 | 0.5 |
| Glass texture | `texture` | 0 – 1 | 0.6 |
| Light | `sun` | 0 – 1.5 | 0.7 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.5 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- Each pane takes one colour from the source. `tint` moves it to the nearest palette colour.
- Smaller panes keep more of the picture. Faces and text need a low `cell`.
- `sun` lights the panes near the cursor. With no cursor, the light drifts slowly from side to side.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
