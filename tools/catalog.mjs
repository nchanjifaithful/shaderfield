// Runs shaderfield.js without a browser and lists what is in it.
import vm from "node:vm";

export function catalog(source) {
  const node = () => ({ style: {}, getContext: () => null, addEventListener() {}, setAttribute() {} });
  const window = { addEventListener() {} }, document = { currentScript: { src: "" }, createElement: node, createElementNS: node, addEventListener() {}, documentElement: node(), head: node() };
  vm.runInNewContext(source, { window, document, console, performance, setTimeout, clearTimeout, navigator: {} });
  const S = window.Shaderfield, kind = new Map([...S.ORDER.map((x) => [x, "shader"]), ...S.STYLES.map((x) => [x, "style"])]);
  const effects = [...kind].map(([id, k]) => { const e = S.EFFECTS[id]; return { id, kind: k, name: e.name, group: e.group || (k === "style" ? "Classic" : "Shader"), desc: e.desc, palette: e.palette, over: k === "style" ? e.over : undefined, params: e.params.map((p) => ({ key: p.key, label: p.label, min: p.min, max: p.max, def: p.def })) }; });
  const extra = new Set(["spring", "stagger", "view"]);
  return { version: S.version, effects, helpers: Object.keys(S.motion).filter((k) => typeof S.motion[k] === "function" && !extra.has(k)), extra: [...extra], palettes: Object.keys(S.PALETTES), modes: [...S.motion.TYPE_MODES], eases: Object.keys(S.motion.ease), paramKeys: ["speed", ...new Set(effects.flatMap((e) => e.params.map((p) => p.key)))] };
}
