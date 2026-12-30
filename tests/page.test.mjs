// Scopes, linked settings and reduced motion.
import test from "node:test";
import assert from "node:assert/strict";
import { until, wait } from "./lib/browser.mjs";
import { setup } from "./lib/setup.mjs";

const t = setup();

test("a scope stops everything inside it, puts elements back and follows the screen size", async () => {
  const before = await t.b.run(() => { S.innerHTML = '<h1>Hello</h1><div class="box"></div>'; window.runs = []; const html = S.innerHTML; window.sc = Shaderfield.scope(S, ({ wide, $ }) => { runs.push(wide); M.cycleWords($("h1"), ["A", "B"]); M.move($(".box"), { x: 50 }, { duration: 3 }); return () => runs.push("end"); }, { media: { wide: "(min-width: 700px)" } }); return html; });
  await wait(100); await t.b.size(500, 700); await until(() => t.b.run(() => runs.length > 1));
  const r = await t.b.run(() => { const during = [...runs]; sc.stop(); return { during, runs, html: S.innerHTML, active: sc.active }; });
  assert.deepEqual(r.during, [true, "end", false]); assert.equal(r.runs.at(-1), "end"); assert.equal(r.active, false);
  assert.ok(!/translate/.test(r.html), r.html); assert.match(before, /Hello/); t.clean();
});

test("a shader setting can follow a number", async () => {
  const r = await t.b.run(async () => { S.innerHTML = '<div style="width:300px;height:200px"></div>'; let v = 0; const f = Shaderfield.mount(S.firstChild, { effect: "smoke" }), k = f.effect.params[0].key; f.link(k, () => v, { from: 1, to: 3, smooth: 0 }); await sleep(200); const a = f.params[k]; v = 0.5; await sleep(200); const c = f.params[k]; f.link(k, null); v = 1; await sleep(150); const d = f.params[k]; f.destroy(); return [a, c, d]; });
  assert.deepEqual(r, [1, 2, 2]); t.clean();
});
