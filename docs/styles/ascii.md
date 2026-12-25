<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# ASCII

<img src="../../assets/style-previews/ascii.png" width="320" height="200" alt="ASCII preview">

Types out an image, a video, text or another shader in characters, with strokes that follow its edges.

| | |
|---|---|
| **ID** | `ascii` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor scrambles the characters |
| **Default palette** | `phosphor` |
| **Default source** | The `swirl` shader |
| **Live demo** | [Open in the library](../../components.html#ascii) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="ascii" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="ascii" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="ascii" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "ascii",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { cell: 12 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Character size | `cell` | 6 – 40 | 12 |
| Character set | `chars` | 0 – 3 | 0 |
| Edge strokes | `edges` | 0 – 1 | 0.6 |
| Source colours | `keep` | 0 – 1 | 0 |
| Glow | `glow` | 0 – 1 | 0.3 |
| Flicker | `flick` | 0 – 1 | 0.15 |
| Scramble | `stir` | 0 – 1 | 0.8 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.4 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `chars`: 0 classic symbols, 1 letters and symbols, 2 code, 3 digits. Characters are sorted by how heavy they look in the font that draws them.
- `edges` swaps in `|`, `/`, `-` and `\` where the picture has an outline. Set 0 to use brightness only.
- `keep` moves from the palette to the source's own colours.
- The characters use the system's monospace font, so they differ slightly between devices.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
