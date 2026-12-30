// The types fit real use, and docs/motion, where they come from, matches the code.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { ROOT } from "./lib/browser.mjs";
import { readDocs } from "../tools/types.mjs";

test("every demo is in the index with a page, and every page is about a helper that exists", () => {
  const any = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} : any), apply: () => any, construct: () => any });
  const w = { Shaderfield: any, devicePixelRatio: 1, document: any, navigator: any, matchMedia: () => ({ matches: false }), addEventListener() {}, requestAnimationFrame() {}, performance, setTimeout() {}, console }; w.window = w;
  vm.runInContext(fs.readFileSync(path.join(ROOT, "shaderfield-demos.js"), "utf8"), vm.createContext(w)); const second = ["Word Rise", "Stripe Wipe"];   // the same helpers as Letter Rise and Block Reveal, shown another way
  const index = fs.readFileSync(path.join(ROOT, "docs/README.md"), "utf8");
  assert.deepEqual([...w.SFDemos].map((d) => d.name).filter((n) => { if (second.includes(n)) return false; const m = index.split(`| [${n}](motion/`)[1]; return !m || !fs.existsSync(path.join(ROOT, "docs/motion", m.split(")")[0])); }), []);
  const { helpers, extra } = JSON.parse(fs.readFileSync(path.join(ROOT, "dist/catalog.json"), "utf8")); assert.deepEqual(Object.keys(readDocs(ROOT)).filter((h) => !helpers.includes(h) && !extra.includes(h)), []);
});

test("tests/types/use.ts fits the types", () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, "node_modules/typescript/bin/tsc"), "--noEmit", "--strict", "--target", "es2022", "--module", "nodenext", "--lib", "es2023,dom,dom.iterable,dom.asynciterable", "tests/types/use.ts"], { cwd: ROOT, encoding: "utf8" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
