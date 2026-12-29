<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Styles</sub>

# Ink Wash

<img src="../../assets/style-previews/sumi.png" width="320" height="200" alt="Ink Wash preview">

Paints an image, a video, text or another shader in layered ink that pools and bleeds on paper.

| | |
|---|---|
| **ID** | `sumi` |
| **Renderer** | GLSL · WebGL 2 |
| **Interaction** | The cursor wets the paper |
| **Default palette** | `sumi` |
| **Works with** | `sumi`, `ukiyo`, `dusk`, `silk`, `mono` |
| **Default source** | The `swirl` shader |
| **Live demo** | [Open in the library](../../components.html#sumi) |

## Usage

### HTML

```html
<script src="shaderfield.js"></script>

<!-- an image or video -->
<shader-field effect="sumi" src="photo.jpg" interactive
  style="position:absolute; inset:0"></shader-field>

<!-- another Shaderfield shader, with an optional palette -->
<shader-field effect="sumi" over="aurora:ember"
  style="position:absolute; inset:0"></shader-field>

<!-- text; | starts a new line -->
<shader-field effect="sumi" text="Hello|world"
  style="position:absolute; inset:0"></shader-field>
```

### JavaScript

```js
const field = Shaderfield.mount(element, {
  effect: "sumi",
  source: "photo.jpg",   // or an image, video, canvas or another field
  params: { bleed: 0.5 }
});
```

See [Choosing a source](../../README.md#styles) for how sources work.

## Parameters

Every parameter is also an HTML attribute. Attributes are live: change one and the style updates on the next frame.

| Parameter | Attribute | Range | Default |
|---|---|---|---|
| Bleed | `bleed` | 0 – 2 | 0.5 |
| Washes | `layers` | 2 – 8 | 4 |
| Edge pooling | `pool` | 0 – 1 | 0.6 |
| Dry brush | `dry` | 0 – 1 | 0.35 |
| Paper texture | `texture` | 0 – 1 | 0.6 |
| Keep reds | `seal` | 0 – 1 | 0.8 |
| Wet spot | `wet` | 0 – 1 | 0.7 |
| Contrast | `contrast` | 0.4 – 2.5 | 1.1 |
| Brightness | `bright` | -0.5 – 0.5 | 0 |
| Invert source | `invert` | 0 – 1 | 0 |
| Fit whole source | `fit` | 0 – 1 | 0 |
| Focus height | `focus` | 0 – 1 | 0.5 |
| Speed | `speed` | 0 – 3 | 1 |

- `layers` sets how many ink washes build up the shadows, and `pool` darkens the rim of each one.
- `seal` keeps strong reds in the source as red ink. Set 0 for ink only.
- The built-in default source is painted as a negative. Your own source is not. Use `invert` for a dark picture or shader.

## Export

- **PNG:** `field.png()` returns a data URL of the current frame.
- **Video:** `field.record({ seconds, width, height, fps })` returns a `Promise<Blob>`.
- **Frame by frame:** mount with `autoplay: false` and call `field.render(seconds)`. The same time always draws the same frame. A video source plays on its own clock, so seek it yourself before each frame.

See the [JavaScript API](../../README.md#javascript-api) for every method.
