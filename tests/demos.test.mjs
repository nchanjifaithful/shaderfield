// Builds and plays every demo with the full file and with the split build, and compares the two builds' effects.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { open, serve, until } from "./lib/browser.mjs";

const HALVES = 2, AT_ONCE = 10;
let site; before(async () => { site = await serve(); }); after(() => site.close());

for (const page of ["demos", "demos-split"]) for (let k = 0; k < HALVES; k++) test(`${page}: every demo plays, part ${k + 1}`, async () => {
  const b = await open({ height: 1000 });
  try {
    await b.go(`${site.url}tests/pages/${page}.html`); if (page !== "demos") assert.ok(await until(() => b.run("window.ready === true"), 30000), "the parts did not load: " + b.errors);
    const n = await b.run("SFDemos.length"), bad = [];
    for (let i = k; i < n; i += HALVES * AT_ONCE) {
      b.errors.length = 0; const list = Array.from({ length: AT_ONCE }, (_, j) => i + j * HALVES).filter((x) => x < n);
      const r = await b.run((l) => Promise.all(l.map(async (x) => {
        const d = SFDemos[x], el = document.createElement("div"), out = []; el.className = "s"; document.getElementById("g").append(el);
        try { const c = d.build(el, true); if (c && c.play) await Promise.race([c.play(), new Promise((q) => setTimeout(q, 400))]); if (!el.childNodes.length) out.push("nothing was built"); const stop = c && (c.stop || c.destroy); if (typeof stop === "function") stop(); } catch (e) { out.push(e.stack); }
        el.remove(); return out.length ? d.id + ": " + out.join() : null;
      })), list);
      bad.push(...r.filter(Boolean)); if (b.errors.length) bad.push(`one of ${await b.run((l) => l.map((x) => SFDemos[x].id).join(", "), list)}: ${b.errors[0].slice(0, 300)}`);
    }
    assert.deepEqual(bad, []);
  } finally { await b.close(); }
});

test("the split build has the same shaders and settings as the full file", async () => {
  const b = await open();
  try {
    const read = () => b.run(() => Object.fromEntries(Object.entries(Shaderfield.EFFECTS).map(([k, e]) => [k, JSON.stringify([e.name, e.desc, e.palette, e.over, e.params, e.kind, typeof e.uniforms, typeof e.draw, (e.frag || "").length, e.frag?.slice(-400)])])));
    await b.go(site.url + "tests/pages/demos.html"); const full = await read(); await b.go(site.url + "tests/pages/demos-split.html"); assert.ok(await until(() => b.run("window.ready === true"), 30000)); const split = await read();
    assert.deepEqual(Object.keys(full).sort(), Object.keys(split).sort()); assert.deepEqual(Object.keys(full).filter((k) => full[k] !== split[k]), []);
  } finally { await b.close(); }
});
