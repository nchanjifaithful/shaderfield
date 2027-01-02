<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Colour grades</sub>

# Colour grades

Colour looks for any image, video, text or shader. Move the cursor across the picture to compare it with the original; set `compare` to 0 to turn that off.

## Usage

```html
<script src="shaderfield.js"></script>
<shader-field effect="gradeTealOrange" src="photo.jpg"></shader-field>
```

```js
Shaderfield.mount(el, { effect: "gradeTealOrange", source: "photo.jpg" });
```

The source can also be `text` or `over` (another shader), as for every [style](../../README.md#styles).

## All 9

| Name | ID | Description | Own parameters and defaults |
|---|---|---|---|
| Teal and Orange | `gradeTealOrange` | Cool shadows against warm skin and light. |  |
| Bleach Bypass | `gradeBleach` | Silver left in the film: harsh contrast and little colour. | `grain` 0.08 |
| Day for Night | `gradeNight` | Daylight turned into moonlit night. | `vignette` 0.6 |
| Warm Amber | `gradeWarm` | Low sun: golden lights and brown shadows. | `vignette` 0, `glow` 0.5 |
| Split Tone | `gradeSplit` | One colour in the shadows and another in the lights. | `vignette` 0 |
| Sepia | `gradeSepia` | Brown and cream, like a portrait from 1900. | `grain` 0.06, `vignette` 0.4 |
| Infrared | `gradeInfrared` | Greens turn pink and skies go dark. | `vignette` 0, `glow` 0.6 |
| Thermal Camera | `gradeThermal` | Brightness read as heat, from violet to white. | `vignette` 0 |
| Solarise | `gradeSolar` | Midtones flip, as if the print saw light too early. | `vignette` 0 |

## Shared parameters

| Parameter | Label | Range |
|---|---|---|
| `mix` | Strength | 0 to 1 |
| `grain` | Grain | 0 to 0.5 |
| `vignette` | Vignette | 0 to 1.5 |
| `glow` | Highlight glow | 0 to 3 |
| `leak` | Light leak | 0 to 1 |
| `compare` | Compare at cursor | 0 to 1 |
| `contrast` | Contrast | 0.4 to 2.5 |
| `bright` | Brightness | -0.5 to 0.5 |
| `invert` | Invert source | 0 to 1 |
| `fit` | Fit whole source | 0 to 1 |
| `focus` | Focus height | 0 to 1 |
