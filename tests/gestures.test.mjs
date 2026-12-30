// Presses, pinching and sorting, with real pointer and key events.
import test from "node:test";
import assert from "node:assert/strict";
import { wait } from "./lib/browser.mjs";
import { setup } from "./lib/setup.mjs";

const t = setup();

test("press: double, long and repeating presses", async () => {
  await t.b.run(() => { S.innerHTML = '<button id="d" class="box"></button><button id="l" class="box"></button><button id="r" class="box"></button>'; window.n = { d: 0, l: 0, held: 0, r: 0, rep: 0 }; const $ = (i) => document.getElementById(i); M.press($("d"), { count: 2, within: 1.5, onPress: () => n.d++ }); M.press($("l"), { hold: 1, onPress: () => n.l++, onHold: (p) => { n.held = Math.max(n.held, p); } }); M.press($("r"), { hold: 0.2, repeat: 0.05, onPress: () => n.r++, onRepeat: () => n.rep++ }); });
  const at = await t.b.run(() => ["d", "l", "r"].map((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.x + 50, r.y + 50]; })); const tap = async ([x, y], ms = 20) => { await t.b.mouse("mousePressed", x, y); await wait(ms); await t.b.mouse("mouseReleased", x, y); };
  await tap(at[0]); assert.equal(await t.b.run("n.d"), 0); await wait(1800); await tap(at[0]); await wait(60); await tap(at[0]); await tap(at[1], 100); assert.equal(await t.b.run("n.l"), 0); await tap(at[1], 1600); await tap(at[2], 1200);
  const n = await t.b.run("n"); assert.equal(n.d, 1); assert.equal(n.l, 1); assert.equal(n.held, 1); assert.equal(n.r, 1); assert.ok(n.rep >= 3, "repeats " + n.rep); t.clean();
});

test("pinch zoom: two fingers zoom and turn, a double tap zooms, keys work", async () => {
  await t.b.run(() => { S.innerHTML = '<div id="f" style="width:400px;height:300px"><div style="width:400px;height:300px;background:linear-gradient(red,blue)"></div></div>'; window.z = M.pinchZoom(document.getElementById("f")); });
  const put = async (type, p) => { await t.b.touch(type, p); await wait(16); }; await put("touchStart", [[150, 150]]); await put("touchStart", [[150, 150], [250, 150]]); for (let i = 1; i <= 8; i++) await put("touchMove", [[150 - i * 10, 150 - i * 2], [250 + i * 10, 150 + i * 2]]); const mid = await t.b.run("z.value()"); await put("touchEnd", []); await wait(900); const end = await t.b.run("z.value()");
  assert.ok(mid.scale > 2.2, "scale " + mid.scale); assert.ok(mid.turn > 5, "turn " + mid.turn); t.near(end.turn, 0, 0.5, "snaps straight"); assert.ok(end.scale > 2);
  await t.b.run("z.reset()"); await wait(700); t.near((await t.b.run("z.value()")).scale, 1, 0.02); await t.b.run("document.getElementById('f').focus()"); await t.b.key("+"); await wait(600); t.near((await t.b.run("z.value()")).scale, 1.4, 0.03); t.clean();
});

test("sort board: drag between lists, arrow keys, and Escape puts a card back", async () => {
  await t.b.run(() => { S.innerHTML = '<div id="bd" style="display:flex;gap:20px"><div class="l" style="width:200px;min-height:300px"></div><div class="l" style="width:200px;min-height:300px"></div></div>'; const ls = document.querySelectorAll(".l"); "ABCDEF".split("").forEach((c, i) => { const d = document.createElement("div"); d.textContent = c; d.style.cssText = "height:50px;margin-bottom:10px;background:#ddd"; ls[i < 4 ? 0 : 1].append(d); }); window.ev = []; window.bd = M.sortBoard(document.getElementById("bd"), { lists: ".l", onSort: (e) => ev.push([e.item.textContent, e.from, e.to]) }); window.read = () => bd.value().map((l) => l.map((k) => k.textContent).join("")); });
  await t.b.mouse("mousePressed", 60, 25); for (let i = 1; i <= 12; i++) { await t.b.mouse("mouseMoved", 60 + i * 18, 25 + i * 5, { down: true }); await wait(16); } await t.b.mouse("mouseReleased", 276, 85); await wait(500);
  assert.deepEqual(await t.b.run("read()"), ["BCD", "EAF"]); assert.deepEqual(await t.b.run("ev"), [["A", { list: 0, index: 0 }, { list: 1, index: 1 }]]);
  await t.b.run("bd.value()[0][0].focus()"); await t.b.key(" ", "Space"); await t.b.key("ArrowDown"); assert.deepEqual(await t.b.run("read()"), ["CBD", "EAF"]); await t.b.key("ArrowRight"); assert.deepEqual(await t.b.run("read()"), ["CD", "EBAF"]); await t.b.key("Escape"); assert.deepEqual(await t.b.run("read()"), ["BCD", "EAF"]);
  await t.b.run("bd.set([1, 0], [0, 3])"); await wait(300); assert.deepEqual(await t.b.run("read()"), ["BCDE", "AF"]); t.clean();
});

test("sort board: dragging to the edge scrolls the list", async () => {
  await t.b.run(() => { S.innerHTML = '<div id="sc" style="height:300px;width:220px;overflow:auto"><div id="g" style="display:grid;gap:10px"></div></div>'; const g = document.getElementById("g"); for (let i = 0; i < 20; i++) { const d = document.createElement("div"); d.textContent = i; d.style.cssText = "height:50px;background:#ddd"; g.append(d); } window.bd = M.sortBoard(g); });
  await t.b.mouse("mousePressed", 60, 25); for (let i = 1; i <= 10; i++) { await t.b.mouse("mouseMoved", 60, 25 + i * 27, { down: true }); await wait(16); } await wait(700); await t.b.mouse("mouseReleased", 60, 295); await wait(450);
  const r = await t.b.run(() => ({ top: document.getElementById("sc").scrollTop, at: bd.value()[0].findIndex((k) => k.textContent === "0") })); assert.ok(r.top > 80, "scrolled " + r.top); assert.ok(r.at > 5, "place " + r.at); t.clean();
});
