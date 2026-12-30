// The build: nothing is lost in the split, sizes stay within their limits, and every part works on its own.
// Run "npm run build" first.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { split } from "../tools/split.mjs";
import { ROOT, open, serve, until } from "./lib/browser.mjs";

const D = path.join(ROOT, "dist"), info = JSON.parse(fs.readFileSync(path.join(D, "catalog.json"), "utf8"));
const kept = new Map(), keep = (k, f) => { if (!kept.has(k)) kept.set(k, f()); return kept.get(k); }, size = (f) => keep("size " + f, () => gzipSync(fs.readFileSync(f)).length);
const deps = (f, seen = new Set()) => { if (seen.has(f)) return seen; seen.add(f); for (const g of keep("deps " + f, () => [...fs.readFileSync(f, "utf8").matchAll(/(?:from|import)"(\.[^"]+)"/g)].map((m) => path.join(path.dirname(f), m[1])))) deps(g, seen); return seen; };
const core = deps(path.join(D, "core.js")), sum = (l) => l.reduce((a, f) => a + size(f), 0), extra = (dir, id) => sum([...deps(path.join(D, dir, id + ".js"))].filter((f) => !core.has(f)));

test("every name a part uses is declared or belongs to the browser", async () => {
  const b = await open(); const { units } = split(fs.readFileSync(path.join(ROOT, "shaderfield.js"), "utf8")), loose = new Map();
  for (const u of units) for (const x of u.uses) if (!u.links.has(x) && !u.names.includes(x) && !["KIT", "BASE_URL", "PARAM_KEYS", "undefined"].includes(x)) loose.set(x, u.member || u.names[0] || u.code.slice(0, 60));
  const missing = await b.run((l) => l.filter((x) => !(x in window)), [...loose.keys()]); await b.close();
  assert.deepEqual(missing.map((x) => `${x} in ${loose.get(x)}`), []);
});

test("sizes stay within tests/sizes.json", () => {
  const limit = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/sizes.json"), "utf8")), over = [], check = (n, v, max) => { if (v > max) over.push(`${n} is ${v} bytes gzipped, the limit is ${max}`); };
  check("the core", sum([...core]), limit.core); check("shaderfield.min.js", size(path.join(D, "shaderfield.min.js")), limit.full);
  for (const e of info.effects) check("effect " + e.id, extra("effects", e.id), limit.effects[e.id] ?? limit.effect);
  for (const h of info.helpers) check("helper " + h, extra("motion", h), limit.helpers[h] ?? limit.helper);
  assert.deepEqual(over, []);
});

test("importing on a server does nothing and does not fail", async () => {
  const all = await import("../dist/index.js"), small = await import("../dist/core.js"), rise = await import("../dist/motion/rise.js");
  assert.equal(all.mount, undefined); assert.equal(typeof small.mount, "function"); assert.equal(typeof rise.default, "function");
});

test("--only makes one script with just the named parts", () => {
  const out = path.join(D, "only-test.js"); execFileSync(process.execPath, [path.join(ROOT, "tools/build.mjs"), "--only", "halo,rise", "--out", out]);
  const text = fs.readFileSync(out, "utf8"); fs.rmSync(out); assert.ok(gzipSync(text).length < 32000, "too large"); new vm.Script(text); assert.ok(text.includes("halo") && !text.includes("bgRoom"));
});

let site, b; before(async () => { site = await serve(); b = await open(); }); after(async () => { await b.close(); site.close(); });

test("the core fetches only what a page asks for", async () => {
  await b.go(site.url + "tests/pages/core.html"); assert.ok(await until(() => b.run(() => window.Shaderfield && document.querySelector("shader-field").field?.id === "halo")));
  assert.ok(await until(() => b.run(() => { const c = document.querySelector("shader-field canvas"), x = Object.assign(document.createElement("canvas"), { width: 20, height: 20 }).getContext("2d"); x.drawImage(c, 0, 0, 20, 20); const d = x.getImageData(0, 0, 20, 20).data; return Math.max(...d.filter((_, i) => i % 4 === 0)) - Math.min(...d.filter((_, i) => i % 4 === 0)) > 8; })), "nothing was drawn");
  const got = () => b.requests.filter((u) => /dist\/(effects|motion)/.test(u)).map((u) => u.split("/dist/")[1]); assert.deepEqual(got(), ["effects/halo.js"]);
  const r = await b.run(async () => { const { rise } = await Shaderfield.use("rise"), h = document.querySelector("h1"); await rise(h, { duration: 0.1 }); const f = document.querySelector("shader-field"); f.setAttribute("effect", "dither"); const still = f.field.id; await Shaderfield.load("dither"); await new Promise((r) => setTimeout(r, 100)); const wrong = await Shaderfield.load("nope").catch((e) => e.message); return { text: h.textContent, still, now: f.field.id, wrong }; });
  assert.equal(r.still, "halo"); assert.equal(r.now, "dither"); assert.match(r.wrong, /no effect called nope/); assert.deepEqual(got().slice(0, 3), ["effects/halo.js", "motion/rise.js", "effects/dither.js"]); assert.deepEqual(b.errors, []);
});

test("every effect and helper loads by itself", async () => {
  await b.go(site.url + "tests/pages/core.html"); b.errors.length = 0;
  const r = await b.run(async (ids, names) => { await Shaderfield.load(...ids); await Shaderfield.use(...names); return { e: ids.filter((x) => !Shaderfield.EFFECTS[x]), h: names.filter((x) => typeof Shaderfield.motion[x] !== "function"), n: Shaderfield.ORDER.length + Shaderfield.STYLES.length }; }, info.effects.map((e) => e.id), info.helpers);
  assert.deepEqual(r.e, []); assert.deepEqual(r.h, []); assert.equal(r.n, info.effects.length); assert.deepEqual(b.errors, []);
});
