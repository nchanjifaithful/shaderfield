// Changes that flow from one page state to the next.
import test from "node:test";
import assert from "node:assert/strict";
import { wait } from "./lib/browser.mjs";
import { setup } from "./lib/setup.mjs";

const t = setup();

test("view: the change happens, names are cleaned up, and it can be awaited", async () => {
  const r = await t.b.run(async () => { S.innerHTML = '<div class="box" id="a"></div>'; const a = document.getElementById("a"); const v = M.view(() => { a.style.width = "300px"; a.style.marginLeft = "200px"; }, { duration: 1, arc: 0.3 }).add(a); let during = 0, over = false; v.then(() => { over = true; }); while (!over && !during) { await sleep(10); during = document.getAnimations().length; } await v; return { during, w: a.style.width, name: a.style.viewTransitionName, root: document.documentElement.style.viewTransitionName, css: [...document.querySelectorAll("style")].some((s) => /view-transition/.test(s.textContent)) }; });
  assert.ok(r.during > 0, "nothing animated"); assert.equal(r.w, "300px"); assert.equal(r.name, ""); assert.equal(r.root, ""); assert.equal(r.css, false); t.clean();
});

test("view: one element can become another, and with reduced motion it just changes", async () => {
  const go = () => t.b.run(async () => { S.innerHTML = '<button id="s" class="box"></button><div id="d" hidden style="position:fixed;inset:50px;background:red"></div>'; const s = document.getElementById("s"), d = document.getElementById("d"), t = performance.now(); await M.view(() => { d.hidden = false; }, { duration: 0.3 }).add(s, d); const first = performance.now() - t; await M.view(() => { d.hidden = true; }, { duration: 0.3 }).add(d, s); return { first, hidden: d.hidden }; });
  const a = await go(); assert.ok(a.first > 250, "too fast " + a.first); assert.equal(a.hidden, true); await t.b.calm(true); await wait(400); const c = await go(); assert.ok(c.first < 120, "too slow " + c.first); t.clean();
});
