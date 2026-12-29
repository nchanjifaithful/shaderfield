<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Risograph

<img src="../../assets/style-previews/riso.png" width="320" height="200" alt="Risograph preview">

Prints an image, a video, text or another shader in spot inks, with grain and plates slightly out of register.

| | |
|---|---|
| **ID** | `riso` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor pulls the plates apart |
| **Default palette** | `riso` |
| **Works with** | `riso`, `pop`, `ember`, `idea`, `silk` |
| **Default source** | The `thermal` shader |
| **Live demo** | [Open in the library](../../components.html#riso) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="riso" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="riso" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="riso" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "riso",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { plates: 3 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Inks | `plates` | 1 – 4 | 3 |
| Misregister | `shift` | 0 – 12px | 2.2 |
| Grain | `grain` | 0 – 1 | 0.85 |
| Dot screen | `dots` | 0 – 1 | 0 |
| Dot size | `cell` | 3 – 24 | 6 |
| Ink wear | `wear` | 0 – 1 | 0.35 |
| Printed | `print` | 0 – 1 | 1 |
| Re-ink | `boil` | 0 – 12/s | 4 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- The palette's colours are the inks, in order. `plates` sets how many are used.
- `print` runs from bare paper (0) to every ink printed (1), one ink after another. Animate it to print the picture live.
- `boil` re-inks the print that many times a second. Set 0 for a still print.
- The built-in default source is printed as a negative because it is dark. Your own source is not. Use `invert` for a dark picture or shader.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
