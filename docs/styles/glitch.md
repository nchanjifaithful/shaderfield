<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Glitch

<img src="../../assets/style-previews/glitch.png" width="320" height="200" alt="Glitch preview">

Breaks up an image, a video, text or another shader with torn slices, split channels and stray blocks.

| | |
|---|---|
| **ID** | `glitch` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor tears its row · click to break the signal |
| **Default palette** | `acid` |
| **Default source** | The `horizon` shader |
| **Live demo** | [Open in the library](../../components.html#glitch) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="glitch" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="glitch" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="glitch" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "glitch",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { amount: 0.35 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Tearing | `amount` | 0 – 1 | 0.35 |
| Channel split | `split` | 0 – 24px | 4 |
| Slice height | `cell` | 2 – 40px | 10 |
| Stray blocks | `blocks` | 0 – 1 | 0.4 |
| Rate | `rate` | 0 – 15/s | 7 |
| Scanlines | `scan` | 0 – 1 | 0.3 |
| Neon | `tint` | 0 – 1 | 0.4 |
| Cursor tear | `tear` | 0 – 1 | 0.7 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `rate` is how many times a second the damage changes. Set 0 to hold one frame of it.
- `tint` moves from the source's own colours to the palette.
- It never flashes the whole screen, but it does flicker. Use a low `rate` and `amount` behind text.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
