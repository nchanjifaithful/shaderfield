<sub><a href="../../README.md">Shaderfield</a> / <a href="../README.md">Components</a> / Camera moves</sub>

# Camera moves

Moves a virtual camera over any image, video, text or shader. Every move has motion blur, and every frame depends only on time, so it renders the same way in video.

<img src="../../assets/style-previews/camera.webp" width="100%" alt="All 25 camera moves applied to one photo">

## Usage

```html
<script src="shaderfield.js"></script>
<shader-field effect="camPushIn" src="photo.jpg"></shader-field>
```

```js
Shaderfield.mount(el, { effect: "camPushIn", source: "photo.jpg" });
```

The source can also be `text` or `over` (another shader), as for every [style](../../README.md#styles).

## All 25

| Name | ID | Description | Own parameters and defaults |
|---|---|---|---|
| Push In | `camPushIn` | The camera moves slowly towards the middle of the picture. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Pull Out | `camPullOut` | Starts close and draws back to show the whole picture. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Pan | `camPan` | The camera turns from left to right. A negative amount turns it the other way. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Tilt | `camTilt` | The camera looks from low to high. A negative amount looks down. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Truck | `camTruck` | Slides sideways while the background moves less than the subject. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Pedestal | `camPedestal` | The whole camera rises straight up. A negative amount lowers it. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Crane | `camCrane` | Rises, looks down and pulls away, like a camera on a crane. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Jib | `camJib` | Swings up on an arc and settles level. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Arc | `camArc` | Moves around the subject on a curve, from one side to the other. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Orbit | `camOrbit` | Circles the subject without stopping. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Lazy Susan | `camLazySusan` | The picture turns full circle, as if on a turntable. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Camera Roll | `camRoll` | The camera tips over on its own axis and comes back level. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Dutch Angle | `camDutch` | Tips the horizon and holds it, for unease. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.25 |
| Dolly Zoom | `camDollyZoom` | The subject keeps its size while the background stretches away. | `amount` 1, `secs` 4, `ping` 1, `blur` 1, `subject` 0.2 |
| Crash Zoom | `camCrashZoom` | A sudden hard zoom that overshoots a little. | `amount` 1, `secs` 4, `ping` 0, `blur` 2, `subject` 0.25 |
| Yo-yo Zoom | `camYoyoZoom` | Zooms in and springs back again and again. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Whip Pan | `camWhipPan` | A pan so fast that the picture smears, then stops dead. | `amount` 1, `secs` 4, `ping` 0, `blur` 3, `subject` 0.25 |
| Whip Tilt | `camWhipTilt` | A tilt so fast that the picture smears upwards, then stops dead. | `amount` 1, `secs` 4, `ping` 0, `blur` 3, `subject` 0.25 |
| Handheld | `camHandheld` | Small drifts and corrections, like a camera held by a person. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.25 |
| Camera Shake | `camEarthquake` | Hard, fast shaking that fades and hits again. | `amount` 1, `secs` 4, `ping` 0, `blur` 1.5, `subject` 0.25 |
| Drone | `camDrone` | Banks, dips and pushes forward like a small racing drone. | `amount` 1, `secs` 6, `blur` 1.5, `subject` 0.25 |
| Snorricam | `camSnorricam` | The subject stays still while the world swings behind it. | `amount` 1, `secs` 6, `blur` 1, `subject` 0.22 |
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
