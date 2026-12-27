<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Woodblock

<img src="../../assets/style-previews/woodblock.png" width="320" height="200" alt="Woodblock preview">

Prints an image, a video, text or another shader in flat colours with key lines and wood grain.

| | |
|---|---|
| **ID** | `woodblock` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor ripples the print |
| **Default palette** | `ukiyo` |
| **Works with** | `ukiyo`, `silk`, `pixel`, `ledger`, `heat` |
| **Default source** | The `thermal` shader |
| **Live demo** | [Open in the library](../../components.html#woodblock) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="woodblock" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="woodblock" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="woodblock" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "woodblock",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { levels: 6 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Blocks | `levels` | 2 – 8 | 6 |
| Simplify | `smooth` | 1 – 16 | 4 |
| Key line | `line` | 0 – 5 | 1.6 |
| Wood grain | `grain` | 0 – 1 | 0.5 |
| Gradation | `shade` | 0 – 1 | 0.35 |
| Misregister | `shift` | 0 – 6px | 1 |
| Ripple | `ripple` | 0 – 1 | 0.6 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `levels` sets how many colour blocks are printed, from the palette's darkest colour up to bare paper.
- `smooth` merges small detail into larger shapes. Raise it for busy photos.
- A palette with no dark colour gets a near-black block for the key lines.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
