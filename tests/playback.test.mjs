// Playback controls, stagger, arcs and springs.
import test from "node:test";
import assert from "node:assert/strict";
import { setup } from "./lib/setup.mjs";

const t = setup();

test("a one-time effect is still a promise, and can be paused and carried on", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = "<h1>Hello</h1>"; const h = S.firstChild, a = M.rise(h, { duration: 0.4, stagger: 0 });
    await sleep(120); a.pause(); const read = () => h.innerHTML; const one = read(); await sleep(200); const two = read(), time = a.time; a.play(); await a;
    return { same: one === two, time, after: read() !== one, isPromise: a instanceof Promise };
  });
  assert.ok(r.isPromise); assert.ok(r.same, "it moved while paused"); assert.ok(r.after); assert.ok(r.time > 0.05 && r.time < 0.35, "time " + r.time); t.clean();
});

test("seeking draws the same picture every time, forwards and backwards", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = "<h1>Hello</h1>"; const h = S.firstChild, a = M.rise(h, { duration: 0.6 }); a.pause();
    const at = async (t) => { await a.seek(t); return h.innerHTML; }; const x = await at(0.3), y = await at(0.5), z = await at(0.3), w = await at(0.05), end = await at(9), back = await at(0.3); return { x: x === z, y: x !== y, w: w !== x, end: end !== x, back: back === x };
  });
  assert.deepEqual(r, { x: true, y: true, w: true, end: true, back: true }); t.clean();
});

test("effects made of several steps can be scrubbed across the steps", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = '<div style="width:400px;height:300px"><div id="w" style="width:400px;height:300px"><div id="t" class="box"></div></div></div>'; const w = document.getElementById("w"), a = M.cameraPush(w, document.getElementById("t"), { duration: 0.3, hold: 0.2, back: true }); a.pause();
    const at = async (t) => { await a.seek(t); return w.style.transform; }; const mid = await at(0.4), late = await at(0.65), again = await at(0.4), early = await at(0.1), late2 = await at(0.65); const d = await a.measure(); return { mid, late, again, early, late2, d };
  });
  assert.equal(r.mid, r.again); assert.equal(r.late, r.late2); assert.notEqual(r.mid, r.late); assert.notEqual(r.early, r.mid); t.near(r.d, 0.8, 0.05, "duration"); t.clean();
});

test("speed, reverse, finish and cancel", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = '<div class="box"></div>'; const e = S.firstChild, out = {}; const x = () => parseFloat(e.style.translate) || 0;
    let a = M.move(e, { x: 200 }, { duration: 0.4 }); a.speed = 4; const t0 = performance.now(); await a; out.fast = performance.now() - t0; out.at = x();
    a = M.move(e, { x: 0 }, { duration: 0.3 }); await a.finish(); out.finish = x();
    a = M.move(e, { x: 100 }, { duration: 0.3 }); await sleep(200); const mid = x(); await a.reverse(); out.mid = mid; out.reversed = x();
    a = M.move(e, { x: 300 }, { duration: 5 }); await sleep(80); a.cancel(); await a; out.cancelled = e.getAttribute("style") || ""; return out;
  });
  assert.ok(r.fast < 300, "took " + r.fast); assert.equal(r.at, 200); assert.equal(r.finish, 0); assert.ok(r.mid > 20); assert.equal(r.reversed, 0); assert.ok(!/300/.test(r.cancelled)); t.clean();
});

test("progress follows a value from 0 to 1", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = '<div class="box"></div>'; const e = S.firstChild; let v = 0; const a = M.move(e, { x: 100 }, { duration: 1, ease: (t) => t }), stop = a.follow(() => v); const x = () => parseFloat(e.style.translate) || 0, out = [];
    for (const q of [0.25, 0.9, 0.5]) { v = q; await sleep(150); out.push(x()); } stop(); v = 1; await sleep(100); out.push(x()); return out;
  });
  t.near(r[0], 25, 2); t.near(r[1], 90, 2); t.near(r[2], 50, 2); t.near(r[3], 50, 2); t.clean();
});

test("effects that keep going still return stop(), and can be paused", async () => {
  const r = await t.b.run(async () => {
    S.innerHTML = "<h1></h1>"; const h = S.firstChild, stop = M.cycleWords(h, ["One", "Two"], { hold: 0.1 }); await sleep(100); stop.pause(); const p = h.innerHTML; await sleep(150); const q = h.innerHTML; stop.play(); await sleep(150); const s = h.innerHTML; stop(); await sleep(80); const u = h.innerHTML; await sleep(120);
    return { type: typeof stop, held: p === q, on: s !== q, stopped: u === h.innerHTML };
  });
  assert.deepEqual(r, { type: "function", held: true, on: true, stopped: true }); t.clean();
});

test("stagger can start anywhere, on a line or a grid", async () => {
  const r = await t.b.run(() => { const s = (o, n = 5) => Array.from({ length: n }, (_, i) => +M.stagger(1, o)(i, n).toFixed(3)); const rnd = s({ from: "random" }, 8); return { first: s({}), last: s({ from: "last" }), center: s({ from: "center" }), edges: s({ from: "edges" }), at: s({ from: 1 }), grid: s({ from: "center", grid: [3, 3] }, 9), rnd: [...rnd].sort((a, b) => a - b), mixed: rnd.join() !== "0,1,2,3,4,5,6,7" }; });
  assert.deepEqual(r.first, [0, 1, 2, 3, 4]); assert.deepEqual(r.last, [4, 3, 2, 1, 0]); assert.deepEqual(r.center, [2, 1, 0, 1, 2]); assert.deepEqual(r.edges, [0, 1, 2, 1, 0]); assert.deepEqual(r.at, [1, 0, 1, 2, 3]); assert.equal(r.grid[4], 0); assert.equal(r.grid[1], 1); assert.equal(r.grid[0], 1.414); assert.deepEqual(r.rnd, [0, 1, 2, 3, 4, 5, 6, 7]); assert.ok(r.mixed);
});

test("an arc bends the way there and lands exactly", async () => {
  const r = await t.b.run(async () => { S.innerHTML = '<div class="box"></div>'; const e = S.firstChild, a = M.move(e, { x: 200, y: 0 }, { duration: 1, arc: { strength: 0.5, rotate: true } }); a.pause(); await a.seek(0.5); const m = e.style.translate, q = e.style.rotate; await a.seek(1); return { m: m.split(" ").map(parseFloat), q, end: e.style.translate, turn: e.style.rotate }; });
  t.near(Math.abs(r.m[1]), 100, 2, "height of the arc"); t.near(r.m[0], 100, 1); assert.equal(r.end, "200px"); assert.equal(r.turn, ""); t.clean();
});

test("springs can be set by duration and bounce", async () => {
  const r = await t.b.run(async () => { const go = async (o) => { let top = 0; const s = M.spring(0, (v) => { top = Math.max(top, v); }, o), t = performance.now(); await s.to(100); return { top, ms: performance.now() - t, v: s.value }; }; return { calm: await go({ visualDuration: 0.3, bounce: 0 }), wild: await go({ visualDuration: 0.3, bounce: 0.6 }) }; });
  assert.ok(r.calm.top <= 100.5, "overshoot " + r.calm.top); assert.ok(r.wild.top > 110, "no bounce " + r.wild.top); assert.ok(r.calm.ms < 3000); t.near(r.calm.v, 100, 0.1); t.clean();
});

