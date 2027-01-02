<sub><a href="../README.md">Shaderfield</a> / Components</sub>

# Components

Every shader, style and motion effect in Shaderfield has its own page with a description, usage, parameters or options, and a link to its live demo.

- [Shaders](#shaders) · 31
- [Styles](#styles) · 12
- [Camera moves](styles/camera.md) · 25
- [Colour grades](styles/grades.md) · 9
- [Motion effects](#motion-effects) · 168
  - [Text](#text) · 36
  - [Type effects](#type-effects) · 4
  - [Interface](#interface) · 70
  - [Menus](#menus) · 2
  - [Controls](#controls) · 12
  - [Cards](#cards) · 2
  - [Status](#status) · 6
  - [Pointer](#pointer) · 1
  - [Simulations](#simulations) · 1
  - [Transitions](#transitions) · 27
  - [Picture swaps](#picture-swaps) · 1
  - [Light](#light) · 6

## Shaders

<table width="100%">
<tr>
<td width="33%" valign="top"><a href="shaders/current.md"><img src="../assets/shader-previews/flow-streaks.png" width="280" alt="Flow Streaks"></a><br><b><a href="shaders/current.md">Flow Streaks</a></b><br><sub><code>current</code></sub></td>
<td width="33%" valign="top"><a href="shaders/fret.md"><img src="../assets/shader-previews/circuit-arcs.png" width="280" alt="Circuit Arcs"></a><br><b><a href="shaders/fret.md">Circuit Arcs</a></b><br><sub><code>fret</code></sub></td>
<td width="33%" valign="top"><a href="shaders/skein.md"><img src="../assets/shader-previews/woven-lines.png" width="280" alt="Woven Lines"></a><br><b><a href="shaders/skein.md">Woven Lines</a></b><br><sub><code>skein</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/harmonia.md"><img src="../assets/shader-previews/chord-circle.png" width="280" alt="Chord Circle"></a><br><b><a href="shaders/harmonia.md">Chord Circle</a></b><br><sub><code>harmonia</code></sub></td>
<td width="33%" valign="top"><a href="shaders/halo.md"><img src="../assets/shader-previews/radial-bloom.png" width="280" alt="Radial Bloom"></a><br><b><a href="shaders/halo.md">Radial Bloom</a></b><br><sub><code>halo</code></sub></td>
<td width="33%" valign="top"><a href="shaders/thermal.md"><img src="../assets/shader-previews/heat-map.png" width="280" alt="Heat Map"></a><br><b><a href="shaders/thermal.md">Heat Map</a></b><br><sub><code>thermal</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/mesh.md"><img src="../assets/shader-previews/spring-net.png" width="280" alt="Spring Net"></a><br><b><a href="shaders/mesh.md">Spring Net</a></b><br><sub><code>mesh</code></sub></td>
<td width="33%" valign="top"><a href="shaders/decrypt.md"><img src="../assets/shader-previews/decode-lens.png" width="280" alt="Decode Lens"></a><br><b><a href="shaders/decrypt.md">Decode Lens</a></b><br><sub><code>decrypt</code></sub></td>
<td width="33%" valign="top"><a href="shaders/datawall.md"><img src="../assets/shader-previews/cipher-wall.png" width="280" alt="Cipher Wall"></a><br><b><a href="shaders/datawall.md">Cipher Wall</a></b><br><sub><code>datawall</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/sand.md"><img src="../assets/shader-previews/sand-text.png" width="280" alt="Sand Text"></a><br><b><a href="shaders/sand.md">Sand Text</a></b><br><sub><code>sand</code></sub></td>
<td width="33%" valign="top"><a href="shaders/assemble.md"><img src="../assets/shader-previews/particle-portrait.png" width="280" alt="Particle Portrait"></a><br><b><a href="shaders/assemble.md">Particle Portrait</a></b><br><sub><code>assemble</code></sub></td>
<td width="33%" valign="top"><a href="shaders/aurora.md"><img src="../assets/shader-previews/aurora.png" width="280" alt="Aurora"></a><br><b><a href="shaders/aurora.md">Aurora</a></b><br><sub><code>aurora</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/horizon.md"><img src="../assets/shader-previews/synth-valley.png" width="280" alt="Synth Valley"></a><br><b><a href="shaders/horizon.md">Synth Valley</a></b><br><sub><code>horizon</code></sub></td>
<td width="33%" valign="top"><a href="shaders/blink.md"><img src="../assets/shader-previews/square-text.png" width="280" alt="Square Text"></a><br><b><a href="shaders/blink.md">Square Text</a></b><br><sub><code>blink</code></sub></td>
<td width="33%" valign="top"><a href="shaders/blinkfield.md"><img src="../assets/shader-previews/square-field.png" width="280" alt="Square Field"></a><br><b><a href="shaders/blinkfield.md">Square Field</a></b><br><sub><code>blinkfield</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/sparkle.md"><img src="../assets/shader-previews/sparkle.png" width="280" alt="Sparkle"></a><br><b><a href="shaders/sparkle.md">Sparkle</a></b><br><sub><code>sparkle</code></sub></td>
<td width="33%" valign="top"><a href="shaders/filings.md"><img src="../assets/shader-previews/iron-filings.png" width="280" alt="Iron Filings"></a><br><b><a href="shaders/filings.md">Iron Filings</a></b><br><sub><code>filings</code></sub></td>
<td width="33%" valign="top"><a href="shaders/gather.md"><img src="../assets/shader-previews/magnet-snap.png" width="280" alt="Magnet Snap"></a><br><b><a href="shaders/gather.md">Magnet Snap</a></b><br><sub><code>gather</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/lattice.md"><img src="../assets/shader-previews/cube-tunnel.png" width="280" alt="Cube Tunnel"></a><br><b><a href="shaders/lattice.md">Cube Tunnel</a></b><br><sub><code>lattice</code></sub></td>
<td width="33%" valign="top"><a href="shaders/orbits.md"><img src="../assets/shader-previews/orbit-rings.png" width="280" alt="Orbit Rings"></a><br><b><a href="shaders/orbits.md">Orbit Rings</a></b><br><sub><code>orbits</code></sub></td>
<td width="33%" valign="top"><a href="shaders/hearth.md"><img src="../assets/shader-previews/glow-bed.png" width="280" alt="Glow Bed"></a><br><b><a href="shaders/hearth.md">Glow Bed</a></b><br><sub><code>hearth</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/lightsurge.md"><img src="../assets/shader-previews/light-surge.png" width="280" alt="Light Surge"></a><br><b><a href="shaders/lightsurge.md">Light Surge</a></b><br><sub><code>lightsurge</code></sub></td>
<td width="33%" valign="top"><a href="shaders/swirl.md"><img src="../assets/shader-previews/silk-swirl.png" width="280" alt="Silk Swirl"></a><br><b><a href="shaders/swirl.md">Silk Swirl</a></b><br><sub><code>swirl</code></sub></td>
<td width="33%" valign="top"><a href="shaders/waves.md"><img src="../assets/shader-previews/wave-bands.png" width="280" alt="Wave Bands"></a><br><b><a href="shaders/waves.md">Wave Bands</a></b><br><sub><code>waves</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/stage.md"><img src="../assets/shader-previews/stage-light.png" width="280" alt="Stage Light"></a><br><b><a href="shaders/stage.md">Stage Light</a></b><br><sub><code>stage</code></sub></td>
<td width="33%" valign="top"><a href="shaders/globe.md"><img src="../assets/shader-previews/dot-globe.png" width="280" alt="Dot Globe"></a><br><b><a href="shaders/globe.md">Dot Globe</a></b><br><sub><code>globe</code></sub></td>
<td width="33%" valign="top"><a href="shaders/sweep.md"><img src="../assets/shader-previews/glyph-sweep.png" width="280" alt="Glyph Sweep"></a><br><b><a href="shaders/sweep.md">Glyph Sweep</a></b><br><sub><code>sweep</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/matrix.md"><img src="../assets/shader-previews/matrix.png" width="280" alt="Matrix"></a><br><b><a href="shaders/matrix.md">Matrix</a></b><br><sub><code>matrix</code></sub></td>
<td width="33%" valign="top"><a href="shaders/asciify.md"><img src="../assets/shader-previews/ascii-text.png" width="280" alt="ASCII Text"></a><br><b><a href="shaders/asciify.md">ASCII Text</a></b><br><sub><code>asciify</code></sub></td>
<td width="33%" valign="top"><a href="shaders/graph.md"><img src="../assets/shader-previews/glyph-graph.png" width="280" alt="Glyph Graph"></a><br><b><a href="shaders/graph.md">Glyph Graph</a></b><br><sub><code>graph</code></sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="shaders/glassicons.md"><img src="../assets/shader-previews/glass-icons.png" width="280" alt="Glass Icons"></a><br><b><a href="shaders/glassicons.md">Glass Icons</a></b><br><sub><code>glassicons</code></sub></td>
</tr>
</table>

| Shader | ID | Renderer | Description |
|---|---|---|---|
| [Flow Streaks](shaders/current.md) | `current` | GLSL · WebGL | Line-integral flow streaks that speed up, heat up and bend around the cursor. Renders at half resolution because it is heavy per pixel. |
| [Circuit Arcs](shaders/fret.md) | `fret` | GLSL · WebGL | Truchet arcs that join into endless circuits, with light pulses running along every path. |
| [Woven Lines](shaders/skein.md) | `skein` | GLSL · WebGL | Woven filaments that ripple at their own pace, drift sideways and draw in from the left. |
| [Chord Circle](shaders/harmonia.md) | `harmonia` | GLSL · WebGL | Times-table chords on a circle. As the multiplier drifts, cardioids, nephroids and roses appear. |
| [Radial Bloom](shaders/halo.md) | `halo` | GLSL · WebGL | A soft radial bloom with a slowly orbiting focal point. Made for hero backgrounds. |
| [Heat Map](shaders/thermal.md) | `thermal` | GLSL · WebGL | Drifting heat sources merge into a banded thermal map. |
| [Spring Net](shaders/mesh.md) | `mesh` | Canvas 2D | A spring lattice that glows by tension. Every kick travels across it like a struck net. |
| [Decode Lens](shaders/decrypt.md) | `decrypt` | GLSL · WebGL 2 | Text is rebuilt from best-fit glyphs and kept scrambled. A lens with a glowing, aberrated rim decodes it as it passes. |
| [Cipher Wall](shaders/datawall.md) | `datawall` | GLSL · WebGL 2 | A wall of backlog items held in cipher. Two lenses hunt across it and decode what they cross. |
| [Sand Text](shaders/sand.md) | `sand` | GLSL · WebGL 2 | Lines gather from fine drifting grains into crisp text, hold, then blow back to dust. |
| [Particle Portrait](shaders/assemble.md) | `assemble` | GLSL · WebGL | Thousands of particles orbit in a tilted ring, then swirl in to rebuild an image, catch a sweep of light and unravel again. |
| [Aurora](shaders/aurora.md) | `aurora` | Canvas 2D | Aurora curtains sweep in from the left over a ridge and a rippling lake, flare, then fade to start again. |
| [Synth Valley](shaders/horizon.md) | `horizon` | Canvas 2D | A striped sun rises behind a wireframe valley that flies toward the camera. |
| [Square Text](shaders/blink.md) | `blink` | Canvas 2D | Each line dissolves in square by square, holds, then blinks out. |
| [Square Field](shaders/blinkfield.md) | `blinkfield` | Canvas 2D | A floor of blinking squares rises and falls on a slow tide with a bright crest. |
| [Sparkle](shaders/sparkle.md) | `sparkle` | Canvas 2D | A sparkle spins in and punches through to colour, then the field closes back into a star and bursts into a twinkle of glints and sparks. |
| [Iron Filings](shaders/filings.md) | `filings` | Canvas 2D | A grid of iron filings turns to face a magnet as it sweeps, arcs and orbits. Far filings answer a beat late; a second pole repels. |
| [Magnet Snap](shaders/gather.md) | `gather` | Canvas 2D | Filings at rest catch a passing magnet, then collapse inward and lock into a 5×5 mark around it before letting go. |
| [Cube Tunnel](shaders/lattice.md) | `lattice` | Canvas 2D | An endless lattice of slowly turning wireframe cubes flows toward the camera and fades into the dark. |
| [Orbit Rings](shaders/orbits.md) | `orbits` | Canvas 2D | Tilted rings with tick marks sway round a haloed core over a faint starfield. Comets with fading tails pass behind and in front of the core. |
| [Glow Bed](shaders/hearth.md) | `hearth` | Canvas 2D | A bed of soft light breathes and sways along the bottom edge. |
| [Light Surge](shaders/lightsurge.md) | `lightsurge` | Canvas 2D | Columns of light rise from the floor over a colour wash, sway, then lift away on a cycle. Time a cut to the peak. |
| [Silk Swirl](shaders/swirl.md) | `swirl` | GLSL · WebGL | Silk bands spiral in toward the centre and keep turning. A native rewrite; no third-party shader code. |
| [Wave Bands](shaders/waves.md) | `waves` | Canvas 2D | Rows of soft waves drift across a second colour and breathe. |
| [Stage Light](shaders/stage.md) | `stage` | Canvas 2D | Light pours up from a glowing base, with soft shafts, a mirrored floor and drifting motes. |
| [Dot Globe](shaders/globe.md) | `globe` | Canvas 2D | A globe of dots turns slowly. Land on the near side lights up and pings. |
| [Glyph Sweep](shaders/sweep.md) | `sweep` | GLSL · WebGL 2 | A band of glyphs sweeps across the frame, tears the scanlines and swaps one line of text for the next. |
| [Matrix](shaders/matrix.md) | `matrix` | GLSL · WebGL 2 | Columns of green glyph rain fall over a line of text. Each falling head lights the words it passes. |
| [ASCII Text](shaders/asciify.md) | `asciify` | Canvas 2D | Crisp text wipes into ASCII glyphs, a scan band lights and densifies the characters it crosses, then the text wipes back. |
| [Glyph Graph](shaders/graph.md) | `graph` | GLSL · WebGL 2 | Columns of glyphs rise from the floor like a chart, keep moving, then climb to fill the frame and loop. |
| [Glass Icons](shaders/glassicons.md) | `glassicons` | three.js · WebGL | Clear prismatic glass icons with rainbow edges spin in, settle, and match-cut to the next. |

## Styles

A style is applied to something else: an image, a video, text, or any shader above.

<table width="100%">
<tr>
<td width="50%" valign="top"><a href="styles/dither.md"><img src="../assets/style-previews/dither.png" width="280" alt="Dither"></a><br><b><a href="styles/dither.md">Dither</a></b><br><sub><code>dither</code></sub></td>
<td width="50%" valign="top"><a href="styles/ascii.md"><img src="../assets/style-previews/ascii.png" width="280" alt="ASCII"></a><br><b><a href="styles/ascii.md">ASCII</a></b><br><sub><code>ascii</code></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="styles/engrave.md"><img src="../assets/style-previews/engrave.png" width="280" alt="Engraving"></a><br><b><a href="styles/engrave.md">Engraving</a></b><br><sub><code>engrave</code></sub></td>
<td width="50%" valign="top"><a href="styles/halftone.md"><img src="../assets/style-previews/halftone.png" width="280" alt="Halftone"></a><br><b><a href="styles/halftone.md">Halftone</a></b><br><sub><code>halftone</code></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="styles/fluted.md"><img src="../assets/style-previews/fluted.png" width="280" alt="Fluted Glass"></a><br><b><a href="styles/fluted.md">Fluted Glass</a></b><br><sub><code>fluted</code></sub></td>
<td width="50%" valign="top"><a href="styles/blueprint.md"><img src="../assets/style-previews/blueprint.png" width="280" alt="Blueprint"></a><br><b><a href="styles/blueprint.md">Blueprint</a></b><br><sub><code>blueprint</code></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="styles/crt.md"><img src="../assets/style-previews/crt.png" width="280" alt="CRT"></a><br><b><a href="styles/crt.md">CRT</a></b><br><sub><code>crt</code></sub></td>
<td width="50%" valign="top"><a href="styles/woodblock.md"><img src="../assets/style-previews/woodblock.png" width="280" alt="Woodblock"></a><br><b><a href="styles/woodblock.md">Woodblock</a></b><br><sub><code>woodblock</code></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="styles/glitch.md"><img src="../assets/style-previews/glitch.png" width="280" alt="Glitch"></a><br><b><a href="styles/glitch.md">Glitch</a></b><br><sub><code>glitch</code></sub></td>
<td width="50%" valign="top"><a href="styles/riso.md"><img src="../assets/style-previews/riso.png" width="280" alt="Risograph"></a><br><b><a href="styles/riso.md">Risograph</a></b><br><sub><code>riso</code></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="styles/stained.md"><img src="../assets/style-previews/stained.png" width="280" alt="Stained Glass"></a><br><b><a href="styles/stained.md">Stained Glass</a></b><br><sub><code>stained</code></sub></td>
<td width="50%" valign="top"><a href="styles/sumi.md"><img src="../assets/style-previews/sumi.png" width="280" alt="Ink Wash"></a><br><b><a href="styles/sumi.md">Ink Wash</a></b><br><sub><code>sumi</code></sub></td>
</tr>
</table>

| Style | ID | Renderer | Description |
|---|---|---|---|
| [Dither](styles/dither.md) | `dither` | GLSL · WebGL 2 | Repaints an image, a video, text or another shader in a few flat colours on a visible pixel grid. |
| [ASCII](styles/ascii.md) | `ascii` | GLSL · WebGL 2 | Types out an image, a video, text or another shader in characters, with strokes that follow its edges. |
| [Engraving](styles/engrave.md) | `engrave` | GLSL · WebGL 2 | Cuts an image, a video, text or another shader into fine ink lines that swell in the shadows. |
| [Halftone](styles/halftone.md) | `halftone` | GLSL · WebGL 2 | Prints an image, a video, text or another shader as dots from four rotated ink screens. |
| [Fluted Glass](styles/fluted.md) | `fluted` | GLSL · WebGL 2 | Shows an image, a video, text or another shader through ribbed glass that bends and splits its light. |
| [Blueprint](styles/blueprint.md) | `blueprint` | GLSL · WebGL 2 | Drafts an image, a video, text or another shader in white outlines and hatching on a blue grid. |
| [CRT](styles/crt.md) | `crt` | GLSL · WebGL 2 | Shows an image, a video, text or another shader on a curved tube with scanlines, a phosphor mask and bloom. |
| [Woodblock](styles/woodblock.md) | `woodblock` | GLSL · WebGL 2 | Prints an image, a video, text or another shader in flat colours with key lines and wood grain. |
| [Glitch](styles/glitch.md) | `glitch` | GLSL · WebGL 2 | Breaks up an image, a video, text or another shader with torn slices, split channels and stray blocks. |
| [Risograph](styles/riso.md) | `riso` | GLSL · WebGL 2 | Prints an image, a video, text or another shader in spot inks, with grain and plates slightly out of register. |
| [Stained Glass](styles/stained.md) | `stained` | GLSL · WebGL 2 | Sets an image, a video, text or another shader in leaded panes of coloured glass. |
| [Ink Wash](styles/sumi.md) | `sumi` | GLSL · WebGL 2 | Paints an image, a video, text or another shader in layered ink that pools and bleeds on paper. |

### Camera moves

[All 25 camera moves](styles/camera.md), with their IDs and parameters.

### Colour grades

[All 9 colour grades](styles/grades.md), with their IDs and parameters.

## Motion effects

All helpers live on `Shaderfield.motion`. One-shot helpers return a `Promise`; continuous helpers return a stop function.

### Text

| Effect | Helper | Description |
|---|---|---|
| [Type in](motion/type-in.md) | `typeIn` | Letter entrances. `mode`: `soft`, `decode`, `flip`, `scatter`, `glitch`. `accent`: two colours used for the chromatic split. |
| [Letter Rise](motion/rise.md) | `rise` | Each letter rises through its own mask on an expo ease. |
| [Line Rise](motion/line-rise.md) | `lineRise` | Each line rises from below its mask, then leaves upward. |
| [Block Reveal](motion/cut.md) | `cut` | A solid block wipes open, then its words roll up. |
| [Type Log](motion/type-lines.md) | `typeLines` | Log lines type out one by one and check off when done. |
| [Count Up](motion/count-up.md) | `countUp` | Numbers count up on an expo ease with steady-width digits. |
| [Reveal words](motion/reveal-words.md) | `revealWords` | Scroll-linked word reveal. Wrap words in `*asterisks*` to accent them. |
| [Type Swap](motion/type-swap.md) | `typeSwap` | The last word deletes, then the next one types in. |
| [Roll Words](motion/roll-words.md) | `rollWords` | Each word pushes the last out with a per-letter roll. |
| [Scramble Solve](motion/solve.md) | `solve` | Words roll in as scrambled glyphs, then resolve letter by letter. |
| [Letter Pop](motion/pop.md) | `pop` | Letters rise, overshoot and sharpen out of a blur. |
| [Lyric Flow](motion/lyric-flow.md) | `lyricFlow` | The current line lights up and the list glides to keep it centred. |
| [Neon Type](motion/neon-type.md) | `neonType` | Letters type on and flicker like neon before they hold. |
| [Focus Pull](motion/focus-pull.md) | `focusPull` | Text racks into focus out of a blur, by line or by letter. |
| [Track In](motion/track-in.md) | `trackIn` | A tagline tightens its letter spacing as it sharpens. |
| [Glyph Write](motion/glyph-write.md) | `glyphWrite` | Letters resolve left to right behind a short run of scrambled glyphs. |
| [Slam In](motion/slam-in.md) | `slamIn` | Oversized words fly in out of a blur, or drop from a giant zoom, then keep drifting. |
| [Kinetic Letters](motion/kinetic.md) | `kinetic` | Letters orbit in and collapse into the word, settle off an arch, tumble about, or the words push apart. |
| [Colour Wave](motion/color-wave.md) | `colorWave` | Letters rise out of a blur in an accent colour, then settle into the text colour. Also steps by word. |
| [Echo Converge](motion/converge.md) | `converge` | Two faint copies above and below slide into the word as it sharpens. |
| [Slot Roll](motion/slot-roll.md) | `slotRoll` | Words roll through a slot that resizes to fit each one, with faint echoes as it lands. |
| [Split Tone](motion/split-tone.md) | `splitTone` | Letters light up from the edges inward, then a second colour sweeps through the line from right to left. |
| [Word Trail](motion/word-trail.md) | `wordTrail` | Words land one by one and the earlier ones dim back, so the eye follows the newest. |
| [Marquee Light](motion/marquee.md) | `marquee` | An oversized line drifts sideways while its letters brighten one after another. |
| [Underline Cycle](motion/underline-cycle.md) | `underlineCycle` | Value words take turns. Each one's underline draws in, then retracts to the right as it leaves. |
| [Pill Words](motion/pill-words.md) | `pillWords` | An outlined pill opens and the words grow into it one at a time. |
| [Square Reveal](motion/square-reveal.md) | `squareReveal` | A solid square pops in at the right and slides left, unmasking the title behind it. |
| [Centre Split](motion/center-split.md) | `centerSplit` | The middle letter stands up, then the word opens outward from it. |
| [Typewriter](motion/typewriter.md) | `typewriter` | Plain typing behind a blinking caret, for prompts, form fields and drafts. |
| [Caption Pop](motion/captions.md) | `captions` | Subtitle words pop in one at a time. The word being spoken sits on an accent pill. |
| [Rule List](motion/rule-list.md) | `ruleList` | Rows rise out of a blur while a hairline draws under each one. |
| [Strike Through](motion/strike.md) | `strike` | A line draws across the text, straight through or as a diagonal cross-out. |
| [Fly Copy](motion/fly-copy.md) | `flyCopy` | Copy a quote and its letters fly into the button. |
| [Sand Text](motion/sand-text.md) | `sandText` | A question crumbles grain by grain as the time runs out. Answer, and every grain flies back into its letter. |
| [Helix Text](motion/helix-text.md) | `helixText` | Letters wind around an upright spiral that turns. Drag it to spin it. |
| [Cycle Words](motion/cycle-words.md) | `cycleWords` | One word after another passes through the same place in a sentence. |

### Type effects

| Effect | Helper | Description |
|---|---|---|
| [Springy Typing](motion/bounce-type.md) | `bounceType` | Every letter you type into a field lands with a bounce. |
| [Vortex Clear](motion/vortex-clear.md) | `vortexClear` | The text curls into the clear button. Press again and it is thrown back out. |
| [Spill Limit](motion/spill-limit.md) | `spillLimit` | Letters past the limit fall out of the box, and the box shakes its head. |
| [Ghost Hint](motion/ghost-hint.md) | `ghostHint` | The rest of the sentence waits in a faint colour. Tab takes it. |

### Interface

| Effect | Helper | Description |
|---|---|---|
| [Tick Pop](motion/tick.md) | `tick` | A check pops out of an empty ring with a little overshoot. |
| [Progress Bars](motion/bars.md) | `bars` | Bars fill one after another on an expo ease. |
| [Focus Card](motion/focus-card.md) | `focusCard` | On hover, corner brackets snap in over a dot grid and spotlight. |
| [Press Ripple](motion/pressable.md) | `pressable` | A press squeezes the button and sends out layered ripples. |
| [Signal Bars](motion/signal-bars.md) | `signalBars` | Thin status bars grow in a staggered sweep to show uptime. |
| [Tab Morph](motion/tab-morph.md) | `tabMorph` | The active icon tab springs open to show its label. |
| [Masked Scroll](motion/masked-scroll.md) | `maskedScroll` | A list glides under a fade mask so rows dissolve at the edge. |
| [Spring follow](motion/spring-follow.md) | `springFollow` | A label follows the cursor on a spring. Use `stop.set({ stiffness, damping })`. |
| [Pen Trail](motion/pen-trail.md) | `penTrail` | A pen leaves a fading, tapering stroke and reveals a wordmark. |
| [Bracket Hop](motion/bracket-hop.md) | `bracketHop` | Corner brackets spin between targets and snap open around each. |
| [Bracket Cursor](motion/bracket-cursor.md) | `bracketCursor` | The pointer becomes a reticle that snaps around links. |
| [Color Index](motion/color-index.md) | `colorIndex` | A project list steps row by row as the background changes colour. |
| [Disc Stack](motion/disc-stack.md) | `discStack` | Tilted discs cycle: the top one lifts away and returns at the back. |
| [Shine](motion/shine.md) | `shine` | A crisp glint sweeps across a button once. |
| [Typing Dots](motion/typing-dots.md) | `typingDots` | Three dots bounce in a wave while a reply is coming. |
| [Click Cursor](motion/click-cursor.md) | `clickCursor` | A pointer arcs in, clicks, and fires sparks and a ripple. |
| [Scan Beam](motion/scan-beam.md) | `scanBeam` | A glowing scanline sweeps a card and lights up each field. |
| [Wire Draw](motion/wire.md) | `wire` | Curved connectors draw from one element to several others. |
| [Pick Focus](motion/pick-focus.md) | `pickFocus` | All options pulse, then the chosen one lights up and the rest dim. |
| [Lock Click](motion/lock-click.md) | `lockClick` | A padlock drops in, snaps shut, then turns into a check. |
| [Odometer](motion/odometer.md) | `odometer` | A count rolls to its next value. The old number blurs up and out as the new one rises in. |
| [Toast Stack](motion/toast-stack.md) | `toastStack` | Notifications land stacked behind each other, then fan out into a list. |
| [Dot Morph](motion/dot-morph.md) | `dotMorph` | A dot of colour stretches into the pill behind a label, and the label flips to ink. |
| [Prompt Send](motion/prompt-send.md) | `promptSend` | A request types into a composer, the send button lights and is pressed, the box rises and the reply follows. |
| [Coverflow](motion/coverflow.md) | `coverflow` | Cards fan out in 3D around the one in focus and glide when it changes. |
| [Card Drift](motion/card-drift.md) | `cardDrift` | A deck of cards turned in 3D drifts along a diagonal, endlessly. |
| [Shared Morph](motion/morph.md) | `morph` | An open card glides and resizes into its slot in the grid while its details fold away. |
| [Card Flip](motion/flip-card.md) | `flipCard` | The card turns edge-on and comes back showing its other face. |
| [Progress Button](motion/progress-button.md) | `progressButton` | The button squeezes, fills with progress under a busy label, then pops into a completed state as its check draws in. |
| [Live Feed](motion/live-feed.md) | `liveFeed` | New rows push in at the top while the older ones slide down and dim. |
| [Face Scan](motion/face-scan.md) | `faceScan` | A tick ring fills while a scanline sweeps a face glyph, then it folds into a filled check. |
| [Coin Pill](motion/coin-pill.md) | `coinPill` | A currency coin pops in, a pill slides out of it and the country name types in. |
| [Streak Dots](motion/streak.md) | `streak` | A row of day dots fills with colour one by one, each with a small pop. |
| [Switch](motion/toggle.md) | `toggle` | Toggles slide their knobs across as the track fills with colour. |
| [Step List](motion/step-list.md) | `stepList` | A dot and an arrow mark the active item and step down the list. The rest stay muted. |
| [Node Map](motion/node-map.md) | `nodeMap` | Clips pop onto a board, the chosen ones ring up, dotted links draw between them and the rest dim and strike through. |
| [Drag Swap](motion/drag-swap.md) | `dragSwap` | A card lifts with a tilt and a shadow, travels to another slot while that card glides back, and the two trade places. |
| [Waveform](motion/waveform.md) | `waveform` | Bars grow up out of a line, then a playhead sweeps through and colours them. |
| [Swatch Rise](motion/swatches.md) | `swatches` | Palette columns rise from below one after another, then their names and values fade in. |
| [Tile Pop](motion/tile-pop.md) | `tilePop` | Photo tiles pop up from small with a tint that clears. Name tiles fill top-down in steps and their text fades in. |
| [Timeline Draw](motion/timeline.md) | `timeline` | The rule draws across, stems grow to each milestone, the boxes open and the copy settles in. |
| [Flicker On](motion/flicker-in.md) | `flickerIn` | Tiles switch on in a scattered order, each stepping up in a few hard flickers, as the wall settles back. |
| [Candles](motion/candles.md) | `candles` | A candlestick chart wipes in from the left. |
| [Photo Flicker](motion/photo-flicker.md) | `photoFlicker` | A frame opens and flicks through photos, then tints, collapses into a pill and turns. |
| [Tilt Glare](motion/tilt-glare.md) | `tiltGlare` | A card leans away from the pointer on a spring while a soft glare tracks it and the shadow slides the other way. |
| [Card Fan](motion/card-fan.md) | `cardFan` | A tight pile of cards springs open into a fan on hover, overshoots a little, and gathers again. |
| [Avatar Lift](motion/avatar-lift.md) | `avatarLift` | The hovered face in an overlapping row rises on a spring and its neighbours rise a little with it. |
| [Arrow Open](motion/arrow-open.md) | `arrowOpen` | A resting chevron slides forward and a shaft draws in behind it, so it becomes an arrow on hover. |
| [Digit Pop](motion/digit-pop.md) | `digitPop` | Only the digits that changed leave through a blur, and the new ones pop in one after another. |
| [State Swap](motion/state-swap.md) | `stateSwap` | A status label blurs up and away, the next one sharpens in from below, and the width eases between them. |
| [Icon Swap](motion/icon-swap.md) | `iconSwap` | The outgoing icon shrinks into a blur while the next one grows out of it. |
| [Check Draw](motion/check-draw.md) | `checkDraw` | A checkbox squeezes, fills with colour and its check draws itself. |
| [Like Burst](motion/like-burst.md) | `likeBurst` | An outlined heart squeezes, pops back filled, and throws off a ring of scattered particles. |
| [Error Shake](motion/error-shake.md) | `errorShake` | A field shakes with each swing smaller than the last while its border and message turn red. |
| [Input Dissolve](motion/input-dissolve.md) | `inputDissolve` | Clearing a field lifts each word off into a blur over a fading shadow, then the placeholder comes in. |
| [Toast](motion/toast.md) | `toast` | A notice floats up out of a blur, holds, then leaves faster than it arrived. |
| [Skeleton](motion/skeleton.md) | `skeleton` | Placeholder bones are measured from the real content, shimmer while it loads, then cross-fade into it through a blur. |
| [Menu Morph](motion/menu-morph.md) | `menuMorph` | A round button grows into its own menu from the corner it sits in. |
| [Gooey Menu](motion/gooey-menu.md) | `gooeyMenu` | A plus button splits into actions that stretch away like drops of liquid, then pull back in. |
| [Confetti Burst](motion/confetti.md) | `confetti` | A burst goes up from a button. Some of it falls back and settles along the button's top edge. |
| [Cookie Bite](motion/cookie-bite.md) | `cookieBite` | A consent banner. Accept eats the cookie in three bites, no thanks flicks it away. |
| [Quiet Pile](motion/quiet-pile.md) | `quietPile` | Notes keep piling up until quiet is switched on. Then they settle into one calm line. |
| [Pull to Refresh](motion/pull-refresh.md) | `pullRefresh` | A drop stretches out of the top edge as you pull, snaps off and spins while new things load. |
| [Code Scan](motion/code-scan.md) | `codeScan` | Corner brackets chase a drifting code, lock on, and the code folds into a link. |
| [Zip Files](motion/zip-files.md) | `zipFiles` | Fanned files rush together, squash and become one parcel. Press it to let them out. |
| [Press](motion/press-hold.md) | `press` | Double presses, long presses and presses that repeat while held, by pointer or keyboard. |
| [Pinch Zoom](motion/pinch-zoom.md) | `pinchZoom` | Zoom, turn and move a picture with two fingers, the wheel, a double tap or the keys. It settles straight and stays inside its frame. |
| [Sort Board](motion/sort-board.md) | `sortBoard` | Cards move within a grid and between lists, by dragging or with the arrow keys. The others make room. |
| [Spring](motion/spring-value.md) | `spring` | A number, or a list of them, that chases its goal and keeps its speed when the goal changes. |
| [Stagger Order](motion/stagger-order.md) | `stagger` | Delays by distance: from the middle, the edges, a corner or one cell of a grid. Any helper with a stagger option takes it. |

### Menus

| Effect | Helper | Description |
|---|---|---|
| [Tab Bar](motion/tab-bar.md) | `tabBar` | The chosen tab opens to show its name. The others fold back to their icon. |
| [Drop Tabs](motion/drop-tabs.md) | `dropTabs` | The marker is a drop of glass. Hold it and it swells, drag it and it stretches with your speed, let go and it lands on the nearest tab. |

### Controls

| Effect | Helper | Description |
|---|---|---|
| [Keycap](motion/keycap-words.md) | `keycapWords` | One large key. Every press types the next word above it, and the last press locks it in. |
| [Lock Save](motion/lock-save.md) | `lockSave` | The shackle drops and clicks shut when the save worked. When it did not, it hits the latch and rattles open. |
| [Plug and Socket](motion/plug-connect.md) | `plugConnect` | Drag the plug along its cord into the socket, or press it. It snaps in with a few sparks and the light comes on. |
| [Heat Dial](motion/heat-dial.md) | `heatDial` | Turn the ring to a temperature. The marks light up from cold to warm and a word says how it feels. |
| [Number Stepper](motion/number-stepper.md) | `numberStepper` | Plus and minus with digits that roll the way the number went. Hold a button to go faster; at the limit it nudges back. |
| [Password Meter](motion/password-meter.md) | `passwordMeter` | Four bars fill and change colour as a password gets better, with one hint about what helps next. |
| [Mention Field](motion/mention-field.md) | `mentionField` | @ opens a list of people. A pick drops into the sentence as a chip. |
| [Face Row](motion/invite-row.md) | `inviteRow` | Each person you add pops in as a face in a stacked row. Press a face to take it out again. |
| [Search Button](motion/search-grow.md) | `searchGrow` | A round button opens into a search field and folds back when you leave it empty. |
| [Check List](motion/check-list.md) | `checkList` | The box fills, the tick draws itself and a line runs through the words. |
| [Follow](motion/follow-stack.md) | `followStack` | Your face slides out of the button into the row of followers, and the count goes up by one. |
| [Make Room](motion/room-action.md) | `roomAction` | Follow shrinks so that Message fits next to it. |

### Cards

| Effect | Helper | Description |
|---|---|---|
| [Plan Switch](motion/plan-switch.md) | `planSwitch` | The marker slides between plans while the price counts to its new amount. |
| [Tear to Split](motion/tear-split.md) | `tearSplit` | Pull a bill apart and each half shows its share. Press it to join it again. |

### Status

| Effect | Helper | Description |
|---|---|---|
| [Storage Bar](motion/storage-bar.md) | `storageBar` | Parts of a whole in one bar. Clear one and the others slide together, while the numbers count. |
| [Stat Chart](motion/stat-chart.md) | `statChart` | A number and its line. Another range reshapes the same line and counts the number over. |
| [Tape Deck](motion/tape-deck.md) | `tapeDeck` | Two reels wind from one to the other. Turn a reel or drag the wave to move through the sound. |
| [Goo Dots](motion/goo-dots.md) | `gooDots` | Three drops hop while something thinks, then run together into the answer. |
| [Stream Reply](motion/stream-reply.md) | `streamReply` | A small thinking pill opens into the answer, which arrives word by word. |
| [Dot Sphere](motion/dot-sphere.md) | `dotSphere` | A sphere of dots breathes while something thinks. Then the dots fly apart and write a word. |

### Pointer

| Effect | Helper | Description |
|---|---|---|
| [Magnet](motion/magnet.md) | `magnet` | A button leans towards the pointer and lets go with a wobble. Its label leans a little further. |

### Simulations

| Effect | Helper | Description |
|---|---|---|
| [Fog Glass](motion/fog-glass.md) | `fogGlass` | A steamed window in the rain. Drops run down and leave clear trails, a finger wipes, and the steam comes back. |

### Transitions

| Effect | Helper | Description |
|---|---|---|
| [Curtain](motion/curtain.md) | `curtain` | Pixel cells cover, `onSwap` runs, then they clear. |
| [Iris Close](motion/iris.md) | `iris` | A card closes to a hairline, pinches to the centre, then reopens. |
| [Line Draw](motion/draw-frame.md) | `drawFrame` | A hairline frame and an underline draw themselves in. |
| [Line Draw](motion/draw-line.md) | `drawLine` | A hairline frame and an underline draw themselves in. |
| [Block Reveal](motion/stripes.md) | `stripes` | A solid block wipes open, then its words roll up. |
| [Camera Push](motion/camera-push.md) | `cameraPush` | The layout scales and pans until one element fills the frame. |
| [Light Flash](motion/flash.md) | `flash` | The frame snaps to light on a hit, then falls off fast. |
| [Radial Reveal](motion/radial-reveal.md) | `radialReveal` | Elements appear in a ring that grows from the centre. |
| [Footer Reveal](motion/underlay-reveal.md) | `underlayReveal` | The page lifts away to reveal the footer underneath. |
| [Shock Ring](motion/shock.md) | `shock` | A thin glowing ring bursts out from a point. |
| [Push Through](motion/push-through.md) | `pushThrough` | The scene zooms toward one point while it blurs away. |
| [Blinds](motion/blinds.md) | `blinds` | Horizontal bands close from their centre lines in a ragged order, the scene swaps, and they open again. |
| [Column Rise](motion/column-wipe.md) | `columnWipe` | Stepped columns of colour rise to cover the frame, the scene swaps, then they retreat upward. |
| [Block Wipe](motion/block-wipe.md) | `blockWipe` | A grid of blocks fills from one corner, the scene swaps, and the blocks clear in the same direction. |
| [Doors](motion/doors.md) | `doors` | Two panels slide in from the sides with ragged edges, meet in the middle for the swap, then part. |
| [Beam Wipe](motion/beam-wipe.md) | `beamWipe` | A bundle of slanted beams sweeps across. The next scene is revealed behind its trailing edge. |
| [Mark Expand](motion/mark-expand.md) | `markExpand` | The logo mark grows until it fills the frame with its colour, ready for the next scene. |
| [Circle Flood](motion/circle-flood.md) | `circleFlood` | A disc of colour bursts out of the pressed button until it covers the frame. |
| [Circle Sweep](motion/circle-sweep.md) | `circleSweep` | Two large discs sweep in, cover the frame for the swap, then sweep out the other side. |
| [Runway Wipe](motion/runway.md) | `runway` | The next page rises from the bottom like a curtain while its content lifts into place. |
| [Whip Pan](motion/whip.md) | `whip` | One window whips off to the side with a speed blur as the next whips in. |
| [Camera Path](motion/camera-path.md) | `cameraPath` | The camera glides and zooms through a list of stops, holding on each, then pulls back. |
| [Squeeze](motion/squeeze.md) | `squeeze` | An image between two words pinches down to a sliver and the words close in around it. |
| [Genie](motion/genie.md) | `genie` | A picture is poured through a funnel into a button, and out again. |
| [Pixel Relay](motion/pixel-relay.md) | `pixelRelay` | A picture breaks into tiles that hop over to another place and build it again there. |
| [View Flow](motion/view-flow.md) | `view` | Change the page and let its parts flow from the old place to the new one. A card grows into a page, a thumbnail into a player. |
| [Arc Move](motion/arc-move.md) | `move` | An element travels by x and y, straight or along an arc. |

### Picture swaps

| Effect | Helper | Description |
|---|---|---|
| [Peel Corner](motion/peel-corner.md) | `peelCorner` | Lift the lower corner of a picture, like a sticker, to see the one below. |

### Light

| Effect | Helper | Description |
|---|---|---|
| [Glow Sheen](motion/glow-text.md) | `glowText` | A bright band drifts through gradient text under a soft glow. |
| [Impact Glow](motion/glow-hub.md) | `glowHub` | A halo behind an element flares each time something lands. |
| [Border Comet](motion/trace-border.md) | `traceBorder` | A glowing comet races around a border, in one colour or a blend of hues. |
| [Glass Ignite](motion/ignite.md) | `ignite` | A hollow glass shape blurs in, flares as a sheen sweeps across it, then cools to a thin glowing outline. |
| [Organic Shimmer](motion/organic-shimmer.md) | `organicShimmer` | A loading surface where soft hues drift and light up the edges as a wide band passes corner to corner. |
| [Spectrum Ring](motion/spectrum-ring.md) | `spectrumRing` | A soft arc of colour travels around a border over a faint line, with a quiet glow behind it. |
