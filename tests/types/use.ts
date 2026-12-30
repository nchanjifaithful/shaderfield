// Not run: "npm test" checks that this file fits the types.
import Shaderfield, { motion, mount, scope, type Field, type Played } from "shaderfield";
import { use } from "shaderfield/core";
import halo from "shaderfield/effects/halo";
import rise from "shaderfield/motion/rise";

const el = document.querySelector<HTMLElement>("#el")!;
const field: Field = mount(el, { effect: "halo", palette: "aqua", params: { speed: 1 } });
field.link("scale", "scroll", { from: 0.5, to: 2 }).set({ speed: 0.5 });
const played: Played = rise(el, { by: "char", stagger: motion.stagger(0.04, { from: "center" }) });
played.pause(); played.progress = 0.5; const off = played.follow("scroll"); off(); await played;
const dial = motion.heatDial(el, { value: 21, onChange: (n) => n }); dial.set(24); dial();
motion.spring([0, 0], ([x, y]) => x + y, { bounce: 0.2 }).to([1, 2]);
await motion.view(() => {}).add(".card", ".page", { arc: 0.4 });
const stop = scope(el, ({ $, wide }) => { if (wide) motion.magnet($("button")!); }, { media: { wide: "(min-width: 700px)" } }); stop.refresh();
const { genie } = await use("genie"); await genie(el, el, { out: true });
document.createElement("shader-field").field.setEffect("halo"); halo.params[0].max.toFixed(); window.Shaderfield.motion.rise(el);
// @ts-expect-error a palette is a name
Shaderfield.mount(el, { palette: 4 });
// @ts-expect-error there is no such helper
motion.riise(el);
