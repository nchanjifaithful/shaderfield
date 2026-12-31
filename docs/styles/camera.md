<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Camera moves</sub>

# Camera moves

Moves a virtual camera over any image, video, text or shader. Every move has motion blur, and every frame depends only on time, so it renders the same way in video.

## Usage

```html
<script src="shaderfield.js"></script>
<shader-field effect="camPushIn" src="photo.jpg"></shader-field>
```

```js
Shaderfield.mount(el, { effect: "camPushIn", source: "photo.jpg" });
```

The source can also be `text` or `over` (another shader), as for every [style](../../README.md#styles).

## All 13

| Name | ID | Description | Own parameters and defaults |
|---|---|---|---|
| Push In | `camPushIn` | The camera moves slowly towards the middle of the picture. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Pull Out | `camPullOut` | Starts close and draws back to show the whole picture. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Truck | `camTruck` | Slides sideways while the background moves less than the subject. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Jib | `camJib` | Swings up on an arc and settles level. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Orbit | `camOrbit` | Circles the subject without stopping. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Dutch Angle | `camDutch` | Tips the horizon and holds it, for unease. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Crash Zoom | `camCrashZoom` | A sudden hard zoom that overshoots a little. | `amount` 1, `secs` 4, `ping` 0, `blur` 2, `subject` 0.25 |
| Yo-yo Zoom | `camYoyoZoom` | Zooms in and springs back again and again. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Whip Pan | `camWhipPan` | A pan so fast that the picture smears, then stops dead. | `amount` 1, `secs` 4, `ping` 0, `blur` 3, `subject` 0.25 |
| Whip Tilt | `camWhipTilt` | A tilt so fast that the picture smears upwards, then stops dead. | `amount` 1, `secs` 4, `ping` 0, `blur` 3, `subject` 0.25 |
| Earth Zoom | `camEarthZoom` | Falls from very far away, turning, until the picture fills the frame. | `amount` 1, `secs` 4, `ping` 0, `blur` 1.5, `subject` 0.25 |
| Wiggle | `camWiggle` | Steps between two viewpoints, like a lenticular print. | `amount` 1, `secs` 6, `blur` 0, `subject` 0.25 |
| Float | `camFloat` | A slow, weightless drift in every direction. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |

## Shared parameters

| Parameter | Label | Range |
|---|---|---|
| `amount` | Amount | -2 to 2 |
| `secs` | Length | 0.5 to 20s |
| `blur` | Motion blur | 0 to 4 |
| `subject` | Subject size | 0 to 1 |
| `contrast` | Contrast | 0.4 to 2.5 |
| `bright` | Brightness | -0.5 to 0.5 |
| `invert` | Invert source | 0 to 1 |
| `fit` | Fit whole source | 0 to 1 |
| `focus` | Focus height | 0 to 1 |

A negative `amount` runs the move the other way. Picture edges are mirrored, so no gap shows, except in Earth Zoom, which starts from black.
