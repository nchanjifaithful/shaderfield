// Builds dist/ from shaderfield.js:
//   core.js + effects/*.js + motion/*.js   a small start that fetches each effect and helper when it is needed
//   index.js                               everything as a module
//   shaderfield.min.js                     everything as one plain script
//   catalog.json                           names, descriptions and settings of all of it
//   *.d.ts                                 TypeScript types
// node tools/build.mjs --only halo,rise,toast --out mine.js   makes one plain script with just those
import fs from "node:fs";
import path from "node:path";
import { build, transform } from "esbuild";
import { split } from "./split.mjs";
import { catalog } from "./catalog.mjs";
import { readDocs, types } from "./types.mjs";

const ROOT = path.resolve(import.meta.dirname, ".."), DIST = path.join(ROOT, "dist"), TARGET = "es2022";
const arg = (n) => { const i = process.argv.indexOf("--" + n); return i < 0 ? null : process.argv[i + 1]; };
const source = fs.readFileSync(path.join(ROOT, "shaderfield.js"), "utf8"), info = catalog(source), parts = split(source), J = JSON.stringify;
const BASE_LINE = source.split("\n").find((l) => l.startsWith("  const BASE_URL =")).trim();

for (const e of info.effects) if (!parts.effects.has(e.id)) throw new Error("The split lost the effect " + e.id);
for (const h of info.helpers) if (!parts.helpers.has(h)) throw new Error("The split lost the helper " + h);

const IS_CORE = ["PALETTES", "Field", "mount", "scope", "css", "steer", "EZ", "spring", "stagger", "view", "textPanel", "FETCH", "SCOPE"];
const top = (name) => parts.head(parts.root.names.get(name)).id;
function code(id, base) {
  const list = parts.groups.get(parts.units[id]), own = new Set(list.flatMap((u) => u.names)), seen = new Set(own), out = [];
  for (const u of list) {
    for (const [x, t] of u.links) if (!seen.has(x) && t.id !== id) { seen.add(x); out.push(`import { ${x} } from "u:${t.id}";`); }
    for (const t of u.needs) if (t.effect) out.push(`import "u:${t.id}";`);
    for (const [m, t] of u.kit || []) if (!seen.has("KIT_" + m)) { seen.add("KIT_" + m); out.push(own.has(m) ? `const KIT_${m} = ${m};` : `import { ${m} as KIT_${m} } from "u:${parts.head(t).id}";`); }
    if (u.uses.has("BASE_URL")) out.push(base);
    if (u.uses.has("PARAM_KEYS")) out.push(`const PARAM_KEYS = ${J(info.paramKeys)};`);
  }
  // The element is defined once the core is ready to fetch, not while it is still loading
  if (list.includes(parts.element)) { out.push(`export function define() { ${parts.element.code} }`); return out.join("\n"); }
  out.push(...list.map((u) => u.code.replace(/\bKIT\.(\w+)/g, "KIT_$1"))); if (own.size) out.push(`export { ${[...own].join(", ")} };`);
  return out.join("\n");
}
const LISTS = `export const ORDER = [], STYLES = [], motion = {};`;
const CORE = `${IS_CORE.map((x) => `import { ${x} } from "u:${top(x)}";`).join("\n")} import { EFFECTS } from "u:${top("EFFECTS")}"; import { define } from "u:${parts.element.id}"; import { ORDER, STYLES, motion } from "sf:lists"; import { scoped } from "sf:mount";
Object.assign(motion, { ease: EZ, TYPE_MODES: ${J(info.modes)}, spring, stagger, view });`;
const PUBLIC = `{ version: ${J(info.version)}, textPanel, EFFECTS, ORDER, STYLES, PALETTES, Field, mount: scoped, scope, css, motion`;
const effectEntry = (id) => { const e = info.effects.find((x) => x.id === id), under = e.over ? e.over.split(":")[0] : null; return `import "u:${parts.effects.get(id).id}"; import { ${e.kind === "style" ? "STYLES" : "ORDER"} as list } from "sf:lists"; import { EFFECTS } from "u:${top("EFFECTS")}"; ${under && parts.effects.has(under) ? `import "effect:${under}";` : ""}\nif (!list.includes(${J(id)})) list.push(${J(id)}); export default EFFECTS[${J(id)}];`; };
const helperEntry = (name) => { const h = parts.helpers.get(name), own = h.from ? `import { ${h.name} as fn } from "u:${parts.head(h.from).id}";` : `import "u:${h.id}"; import { ${h.holder} as box } from "u:${parts.head(h.scope.names.get(h.holder)).id}"; const fn = box.${name};`; return `${own} import { steer } from "u:${top("steer")}"; import { motion } from "sf:lists";\nexport default motion.${name} = steer(fn);`; };

const plugin = (base) => ({ name: "shaderfield", setup(b) {
  b.onResolve({ filter: /^(u|sf|effect|motion):/ }, (a) => { const pure = a.path === "sf:lists" || (a.path[0] === "u" && a.path[1] === ":" && !parts.groups.get(parts.units[+a.path.slice(2)]).some((u) => u.effect)); return { path: a.path, namespace: "shaderfield", sideEffects: !pure }; });
  b.onLoad({ filter: /.*/, namespace: "shaderfield" }, (a) => { const [k, x] = a.path.split(":"); return { loader: "js", contents: k === "u" ? code(+x, base) : k === "effect" ? effectEntry(x) : k === "motion" ? helperEntry(x) : x === "lists" ? LISTS : x === "mount" ? `import { mount } from "u:${top("mount")}"; import { SCOPE } from "u:${top("SCOPE")}"; export const scoped = (el, o) => { const f = mount(el, o); if (SCOPE) SCOPE.push(() => f.destroy()); return f; };` : x === "core" ? `${CORE}
const get = (dir, id) => import(/* @vite-ignore */ new URL("./" + dir + "/" + id + ".js", import.meta.url).href), ask = new Map(), once = (dir, id) => { const k = dir + "/" + id; if (!/^\\w+$/.test(id)) return Promise.reject(new Error("[shaderfield] not a name: " + id)); if (!ask.has(k)) ask.set(k, get(dir, id).catch((e) => { ask.delete(k); throw new Error("[shaderfield] there is no " + (dir === "motion" ? "helper" : "effect") + " called " + id, { cause: e }); })); return ask.get(k); };
FETCH.effect = (id) => once("effects", id);
export const load = async (...ids) => { await Promise.all(ids.flat().map((id) => EFFECTS[id] || once("effects", id))); return EFFECTS; };
export const use = async (...names) => { await Promise.all(names.flat().map((n) => motion[n] || once("motion", n))); return motion; };
const Shaderfield = ${PUBLIC}, load, use }; if (typeof window !== "undefined" && !window.Shaderfield) window.Shaderfield = Shaderfield;
define();
export { EFFECTS, ORDER, STYLES, PALETTES, Field, scoped as mount, scope, css, motion }; export default Shaderfield;` : (() => { throw new Error(a.path); })() }; });
} });
const shared = { bundle: true, minify: true, target: TARGET, logLevel: "warning", legalComments: "none", charset: "utf8" };
const banner = `/* Shaderfield ${info.version} · MIT · https://shaderfield.pages.dev */`;

if (arg("only")) {
  const names = arg("only").split(","), known = new Set(info.effects.map((e) => e.id)), out = path.resolve(arg("out") || "shaderfield.custom.js");
  for (const n of names) if (!known.has(n) && !parts.helpers.has(n)) throw new Error(`Nothing is called "${n}". dist/catalog.json lists every name.`);
  const text = `${CORE}\n${names.map((n) => `import "${known.has(n) ? "effect" : "motion"}:${n}";`).join("\n")}\nwindow.Shaderfield = ${PUBLIC}, load: async () => EFFECTS, use: async () => motion };\ndefine();`;
  await build({ ...shared, stdin: { contents: text, resolveDir: ROOT }, format: "iife", outfile: out, banner: { js: banner }, plugins: [plugin(BASE_LINE)] });
  console.log(`${path.relative(process.cwd(), out)}: ${(fs.statSync(out).size / 1024).toFixed(1)} KB, ${names.length} parts`);
} else {
  fs.rmSync(DIST, { recursive: true, force: true }); fs.mkdirSync(DIST);
  const entry = { core: "sf:core" }; info.effects.forEach((e) => { entry["effects/" + e.id] = "effect:" + e.id; }); info.helpers.forEach((h) => { entry["motion/" + h] = "motion:" + h; });
  // Shared code lives two folders deep, so the assets are two folders up
  await build({ ...shared, entryPoints: entry, format: "esm", splitting: true, outdir: DIST, chunkNames: "shared/[hash]", plugins: [plugin('const BASE_URL = new URL("../../", import.meta.url).href;')] });
  const full = await transform(source.replace(BASE_LINE, "const BASE_URL = SHADERFIELD_BASE;"), { minify: true, target: TARGET, charset: "utf8" });
  if (!full.code.includes("SHADERFIELD_BASE")) throw new Error("BASE_URL was not found in shaderfield.js");
  fs.writeFileSync(path.join(DIST, "index.js"), `${banner}\nconst SHADERFIELD_BASE = new URL("../", import.meta.url).href;\n${full.code}const S = (typeof window !== "undefined" && window.Shaderfield) || {};\nexport const { version, EFFECTS, ORDER, STYLES, PALETTES, Field, mount, scope, css, motion, load, use, textPanel } = S;\nexport default S;\n`);
  fs.writeFileSync(path.join(DIST, "shaderfield.min.js"), `${banner}\n${(await transform(source, { minify: true, target: TARGET, charset: "utf8" })).code}`);
  fs.writeFileSync(path.join(DIST, "catalog.json"), JSON.stringify(info));
  const t = types(info, readDocs(ROOT)), put = (f, text) => fs.writeFileSync(path.join(DIST, f), text); put("index.d.ts", t.base); put("core.d.ts", 'export * from "./index.js";\nexport { default } from "./index.js";\n'); put("effects/any.d.ts", t.effect); info.helpers.forEach((h) => put(`motion/${h}.d.ts`, t.part(h)));
  console.log(`dist: ${info.effects.length} effects, ${info.helpers.length} helpers, ${fs.readdirSync(path.join(DIST, "shared")).length} shared files`);
}
