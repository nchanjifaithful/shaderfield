// The hands-on controls: pointer, keyboard, putting everything back, and reduced motion
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { open, serve, until } from "./lib/browser.mjs";

let site, b; before(async () => { site = await serve(); b = await open(); }); after(async () => { await b.close(); site.close(); });
const page = async (html) => { await b.go(site.url + "tests/pages/blank.html"); b.errors.length = 0; await b.run((h) => { document.body.innerHTML = `<div id="host" style="position:relative;padding:60px;width:600px;font:16px sans-serif">${h}</div>`; window.$ = (q) => document.querySelector(q); window.said = []; window.m = Shaderfield.motion; }, html); };
const box = (q) => b.run((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; }, q);
const press = async (q) => { const [x, y] = await box(q); await b.mouse("mouseMoved", x, y); await b.mouse("mousePressed", x, y); await b.mouse("mouseReleased", x, y); };
const is = async (src, what) => { assert.ok(await until(() => b.run(src)), what + " | " + b.errors.join()); };
const pull = async (from, to) => { await b.mouse("mouseMoved", ...from); await b.mouse("mousePressed", ...from); for (let i = 1; i <= 8; i++) await b.mouse("mouseMoved", from[0] + (to[0] - from[0]) * i / 8, from[1] + (to[1] - from[1]) * i / 8, { down: true }); await b.mouse("mouseReleased", ...to); };

// Everything that keeps going, with the markup it needs
const KEEPS = {
  magnet: ["<button id=a><span>Hi</span></button>"], keycapWords: ["<div id=a></div>"], lockSave: ["<button id=a>Save</button>"], plugConnect: ["<div id=a></div>"], heatDial: ["<div id=a></div>"], numberStepper: ["<div id=a></div>"],
  passwordMeter: ["<input id=a><div id=c></div>"], bounceType: ["<input id=a>"], vortexClear: ["<input id=a value=hello><button id=c>x</button>"], spillLimit: ["<input id=a><p id=c></p>"], ghostHint: ["<input id=a>"], mentionField: ["<div id=a></div>", { people: ["Ada Bell", "Ravi Shah"] }],
  inviteRow: ["<div id=a></div>"], searchGrow: ["<div id=a></div>"], checkList: ["<ul id=a><li>One <b>bold</b></li><li data-checked>Two</li></ul>"], followStack: ["<div id=a></div>"], roomAction: ["<div id=a></div>"], tabBar: ["<nav id=a><button aria-label=One>1</button><button aria-label=Two>2</button></nav>"],
  dropTabs: ["<div id=a><button>One</button><button>Two</button><button>Three</button></div>"], planSwitch: ["<div id=a></div>"], storageBar: ["<div id=a></div>"], statChart: ["<div id=a></div>"], cookieBite: ["<div id=a></div>"], quietPile: ["<div id=a><p>One</p><p>Two</p></div>"],
  peelCorner: ["<div id=a style='width:300px;height:200px'><div>A</div><div>B</div></div>"], tearSplit: ["<div id=a></div>"], pullRefresh: ["<div id=a style='height:200px'><div style='height:100%;overflow:auto'>List</div></div>"], codeScan: ["<div id=a style='height:200px'></div>"], zipFiles: ["<div id=a style='height:200px'><i>1</i><i>2</i></div>"],
  tapeDeck: ["<div id=a></div>"], fogGlass: ["<div id=a style='height:200px'>Window</div>"], gooDots: ["<div id=a></div>"], streamReply: ["<div id=a></div>"], dotSphere: ["<div id=a style='height:200px'></div>", { dots: 200 }], sandText: ["<h2 id=a>Still <em>there</em>?</h2>"], helixText: ["<div id=a style='height:200px'>Old</div>"],
};
for (const calm of [false, true]) test(`every one starts, stops and leaves nothing behind${calm ? ", with reduced motion" : ""}`, async () => {
  await b.calm(calm); const bad = [];
  for (const [name, [html, opt]] of Object.entries(KEEPS)) {
    await page(html);
    const r = await b.run(async (name, opt) => {
      const clean = () => $("#host").innerHTML.replace(/ style=""/g, ""), was = clean(), stop = m[name]($("#a"), ...($("#c") ? [$("#c")] : []), ...(opt ? [opt] : [])), changed = clean() !== was || name === "ghostHint" || name === "magnet";
      await new Promise((q) => setTimeout(q, 60)); stop(); await new Promise((q) => setTimeout(q, 30)); return { changed, was, now: clean() };
    }, name, opt);
    if (!r.changed) bad.push(name + " did nothing"); if (r.was !== r.now) bad.push(`${name}\n  was ${r.was.slice(0, 200)}\n  now ${r.now.slice(0, 300)}`); if (b.errors.length) bad.push(name + ": " + b.errors[0]);
  }
  await b.calm(false); assert.deepEqual(bad, []);
});

test("sliders and switches work from the keyboard and tell screen readers", async () => {
  await page(`<div id="dial"></div><div id="step"></div><div id="plug"></div><div id="tear"></div>`);
  await b.run(() => { m.heatDial($("#dial"), { value: 21 }); m.numberStepper($("#step"), { value: 4, max: 5, onChange: (n) => said.push(n) }); m.plugConnect($("#plug")); m.tearSplit($("#tear")); $("#dial").focus(); });
  await b.key("ArrowUp"); assert.equal(await b.run(() => $("#dial").getAttribute("aria-valuenow")), "21.5");
  await b.run(() => $("#step [role=spinbutton]").focus()); await b.key("ArrowUp"); await b.key("ArrowUp"); assert.deepEqual(await b.run("said"), [5], "it stops at the limit");
  await b.run(() => $("#plug button").focus()); await b.key("Enter"); await is(() => $("#plug button").getAttribute("aria-checked") === "true", "Enter did not connect");
  await b.run(() => $("#tear").focus()); await b.key(" "); await is(() => /each/.test($("#tear").getAttribute("aria-label")), "Space did not tear");
});

test("a plug can be dragged in, and falls back when let go early", async () => {
  await page(`<div id="a"></div>`); await b.run(() => { m.plugConnect($("#a"), { onChange: (v) => said.push(v) }); }); const [x, y, w] = await box("#a");
  await pull([x - w * 0.3, y], [x - w * 0.1, y]); assert.deepEqual(await b.run("said"), []); await b.run(() => new Promise((r) => setTimeout(r, 700))); await pull([x - w * 0.3, y], [x + w * 0.4, y]); await is(() => said.join() === "true", "the drag did not connect it");
});

test("holding the stepper repeats, one press counts once", async () => {
  await page(`<div id="a"></div>`); await b.run(() => { m.numberStepper($("#a"), { value: 1, onChange: (n) => said.push(n) }); });
  await press("#a button:last-of-type"); assert.equal(await b.run("said.length"), 1); const [x, y] = await box("#a button:last-of-type"); await b.mouse("mousePressed", x, y); await is(() => said.length > 4, "holding did not repeat"); await b.mouse("mouseReleased", x, y);
  const n = await b.run("said.length"); await b.run(() => new Promise((r) => setTimeout(r, 300))); assert.equal(await b.run("said.length"), n, "it went on after the release");
});

test("the dial turns with the pointer and does not jump over the gap", async () => {
  await page(`<div id="a"></div>`); await b.run(() => { m.heatDial($("#a"), { value: 23 }); }); const [x, y] = await box("#a");
  await b.mouse("mousePressed", x, y - 90); for (let i = 1; i <= 40; i++) { const a = i / 40 * Math.PI * 1.4; await b.mouse("mouseMoved", x + Math.sin(a) * 90, y - Math.cos(a) * 90, { down: true }); } await b.mouse("mouseReleased", x, y); assert.equal(await b.run(() => $("#a").getAttribute("aria-valuenow")), "30");
});

test("the lock follows the save, and shows a failure", async () => {
  await page(`<button id="a">Save</button>`); await b.run(() => { let n = 0; window.s = m.lockSave($("#a"), { save: () => (n++ ? Promise.resolve() : Promise.reject(new Error("no"))) }); });
  await press("#a"); await is(() => s.value() === "error", "no error"); await press("#a"); await is(() => s.value() === "saved", "not saved"); assert.equal(b.errors.length, 0);
});

test("typing helpers read the field: limit, hint, clear and undo", async () => {
  await page(`<input id="a"><p id="n"></p><input id="g"><input id="v" value="Hello"><button id="x">x</button>`);
  await b.run(() => { m.spillLimit($("#a"), $("#n"), { max: 5, always: true, onSpill: (k) => said.push(k) }); m.ghostHint($("#g"), { list: ["Good morning"] }); m.vortexClear($("#v"), $("#x")); $("#a").focus(); });
  await b.send("Input.insertText", { text: "abcdefgh" }); assert.deepEqual(await b.run(() => [$("#a").value, $("#n").textContent, said[0]]), ["abcde", "0 left", 3]);
  await b.run(() => $("#g").focus()); await b.send("Input.insertText", { text: "good" }); await b.key("Tab", "Tab", 9); await is(() => $("#g").value === "good morning", "Tab did not take the hint");
  await press("#x"); await is(() => $("#v").value === "" && $("#x").getAttribute("aria-label") === "Undo", "it was not cleared"); await b.run(() => new Promise((r) => setTimeout(r, 900))); await press("#x"); await is(() => $("#v").value === "Hello" && document.activeElement === $("#v"), "undo did not bring it back");
});

test("a mention is picked with the keys and becomes part of the text", async () => {
  await page(`<div style="height:200px"></div><div id="a"></div>`); await b.run(() => { window.s = m.mentionField($("#a"), { people: ["Ada Bell", "Ravi Shah"], onPick: (p) => said.push(p) }); $("#a [role=textbox]").focus(); });
  await b.send("Input.insertText", { text: "Ask @" }); await is(() => $("#a [role=textbox]").getAttribute("aria-expanded") === "true", "the list did not open"); await b.key("ArrowDown"); await b.key("Enter"); assert.deepEqual(await b.run("said"), ["Ravi Shah"]);
  await b.send("Input.insertText", { text: "first" }); assert.equal(await b.run(() => s.value().replace(/\s+/g, " ").trim()), "Ask @Ravi Shah first");
});

test("tabs move with the arrow keys, and the drop can be dragged", async () => {
  await page(`<nav id="a"><button aria-label="One">1</button><button aria-label="Two">2</button></nav><div id="d"><button style="padding:12px 24px">One</button><button style="padding:12px 24px">Two</button><button style="padding:12px 24px">Three</button></div>`);
  await b.run(() => { window.t = m.tabBar($("#a"), { onChange: (i) => said.push(i) }); window.d = m.dropTabs($("#d")); $("#a button").focus(); }); await b.key("ArrowRight"); assert.deepEqual(await b.run("said"), [1]); assert.equal(await b.run(() => document.activeElement.getAttribute("aria-label")), "Two");
  const [x, y] = await box("#d button:first-of-type"), [x2] = await box("#d button:last-of-type"); await pull([x, y], [x2, y]); assert.equal(await b.run("d.value()"), 2); await press("#d button:nth-of-type(2)"); assert.equal(await b.run("d.value()"), 1);
});

test("pulling the list down refreshes, a short pull does not", async () => {
  await page(`<div id="a" style="height:220px"><div style="height:100%;overflow:auto"><p style="height:600px">List</p></div></div>`); await b.run(() => { m.pullRefresh($("#a"), { onRefresh: async () => { said.push(1); } }); }); const [x] = await box("#a");
  await pull([x, 90], [x, 120]); assert.equal(await b.run("said.length"), 0); await b.run(() => new Promise((r) => setTimeout(r, 500))); await pull([x, 90], [x, 330]); await is(() => said.length === 1, "it did not refresh");
});

test("genie, pixel relay and fly copy clean up after themselves", async () => {
  await page(`<canvas id="a" width="160" height="100" style="display:block"></canvas><div id="to" style="width:60px;height:40px;margin-top:80px"></div><p id="t">Some words</p>`);
  const r = await b.run(async () => { const n = () => $("#host").children.length, k = n(), a = $("#a"); await m.genie(a, $("#to")); const hid = a.style.visibility; await m.genie(a, $("#to"), { out: true }); const back = a.style.visibility; await m.pixelRelay(a, $("#to"), { duration: 0.3 }); const gone = a.style.visibility; await m.flyCopy($("#t"), $("#to"), { copy: false, duration: 0.4 }); return [hid, back, gone, n() - k, $("#t").style.opacity]; });
  assert.deepEqual(r, ["hidden", "", "hidden", 0, ""]);
});

test("a reply streams from anything that yields text", async () => {
  await page(`<div id="a"></div>`); await b.run(() => { window.s = m.streamReply($("#a"), { pace: 0.01 }); s.set((async function* () { for (const t of ["Take the ea", "rly ferry", ". It is quiet."]) yield t; })()); }); await is(() => $("#a [aria-live]").textContent === "Take the early ferry. It is quiet." && $("#a [aria-busy=false]"), "the text did not arrive");
});

test("only a person's own press moves the focus", async () => {
  await page(`<input id="other"><div id="a"></div>`); await b.run(() => { window.s = m.searchGrow($("#a")); $("#other").focus(); s.set(true); }); assert.equal(await b.run(() => document.activeElement.id), "other"); await b.run(() => s.set(false)); await b.run(() => $("#other").blur()); await b.key("/", "Slash", 191); await is(() => document.activeElement.type === "search", "the shortcut did not open it"); await b.key("Escape"); await is(() => document.activeElement.getAttribute("aria-expanded") === "false", "Escape did not close it");
});
