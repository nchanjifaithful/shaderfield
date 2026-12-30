/* Shaderfield site demos: one stage per motion helper. Not needed in your project; shaderfield.js is the library. */
(function () {
  const M = () => window.Shaderfield.motion;
  const INK = "#f2f2f4", MUTE = "#a4a6b0", DIM = "#7d7f89";
  let ACC = "#0ea5e9", ACC2 = "#e0f2fe";
  const wait = (s) => new Promise(r => setTimeout(r, s * 1000));
  const stage = (el, big, html, extra) => {
    el.innerHTML = html;
    const pos = getComputedStyle(el).position === "static" ? "position:relative;" : "";
    el.style.cssText += `;font-size:${big ? 16 : 10}px;color:${INK};${pos}overflow:hidden;` + (extra || "");
    return (s) => el.querySelector(s);
  };
  const center = "display:flex;align-items:center;justify-content:center;";
  const D = [];
  const once = (fn) => { let r = null; return () => r || (r = Promise.resolve().then(fn).finally(() => { r = null; })); };
  const add = (d) => D.push(d);

  add({ id: "letter-rise", name: "Letter Rise", cat: "Text", from: "Gloww · Blastlabs · Closebook", desc: "Each letter rises through its own mask on an expo ease.",
    code: `Shaderfield.motion.rise(el, { by: "char", stagger: 0.045, duration: 1.1 });\n// exit: Shaderfield.motion.rise(el, { by: "char", out: true });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:5.4em;font-weight:500;letter-spacing:-0.05em;line-height:1">Shaderfield</div>`, center); return { play: () => M().rise(q("[data-t]"), { by: "char" }) }; } });

  add({ id: "word-rise", name: "Word Rise", cat: "Text", from: "Orfa Agents Launch", desc: "Words roll up through masks one after another, then roll out.",
    code: `Shaderfield.motion.rise(el, { by: "word", stagger: 0.07, duration: 0.6 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:3em;font-weight:600;letter-spacing:-0.035em;line-height:1.1;max-width:13em;padding:0 1em">The control room for AI agents.</div>`, center);
      return { play: async () => { await M().rise(q("[data-t]"), { by: "word" }); await wait(0.6); await M().rise(q("[data-t]"), { by: "word", out: true, stagger: 0.04, duration: 0.45 }); return M().rise(q("[data-t]"), { by: "word" }); } }; } });

  add({ id: "line-rise", name: "Line Rise", cat: "Text", from: "App Features · Desktop Features", desc: "Each line rises from below its mask, then leaves upward.",
    code: `<div id="head">\n  <div>02 / Settings</div>\n  <div>Every setting,</div>\n  <div>one tap away.</div>\n</div>\n\nShaderfield.motion.lineRise(head);\nShaderfield.motion.lineRise(head, { out: true });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="display:flex;flex-direction:column;padding:0 2.4em"><div style="font-size:1.1em;color:${MUTE};margin-bottom:0.6em">02 / Settings</div><div style="font-size:3.6em;font-weight:600;letter-spacing:-0.045em;line-height:1.02">Every setting,</div><div style="font-size:3.6em;font-weight:600;letter-spacing:-0.045em;line-height:1.02">one tap away.</div></div>`, "display:flex;align-items:center;");
      return { play: async () => { await M().lineRise(q("[data-t]")); await wait(0.6); await M().lineRise(q("[data-t]"), { out: true }); return M().lineRise(q("[data-t]")); } }; } });

  add({ id: "cut-reveal", name: "Block Reveal", cat: "Text", from: "Dev Agency Services", desc: "A solid block wipes open, then its words roll up.",
    code: `Shaderfield.motion.stripes(section);\nShaderfield.motion.cut(label, { color: "#09090b" });\nShaderfield.motion.cut(title, { color: "#09090b", delay: 0.25 });`,
    build(el, big) { const q = stage(el, big, `<div style="position:absolute;inset:0;${center}flex-direction:column;gap:1em"><div data-a style="font-family:'Geist Mono',monospace;font-size:1em;text-transform:uppercase;letter-spacing:0.15em;color:#38bdf8;padding:0.4em 0.7em">Development studio</div><div data-b style="font-size:3.8em;font-weight:600;letter-spacing:-0.05em;padding:0.15em 0.4em 0.25em">We build software.</div></div>`); const stop = M().stripes(el);
      return { play: () => Promise.all([M().cut(q("[data-a]"), { color: "#0b0b0e" }), M().cut(q("[data-b]"), { color: "#0b0b0e", delay: 0.25 })]), stop }; } });

  add({ id: "type-log", name: "Type Log", cat: "Text", from: "Orfa Agents Launch", desc: "Log lines type out one by one and check off when done.",
    code: `Shaderfield.motion.typeLines(el, [\n  "Fetching repository",\n  "Running test suite",\n  "Opening pull request"\n], { accent: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-family:'Geist Mono',monospace;font-size:1.25em;width:min(26em,80%)"></div>`, center); const lines = ["Fetching repository", "Running test suite", "Patching 3 files", "Opening pull request"];
      const p = () => M().typeLines(q("[data-t]"), lines, { accent: ACC, perLine: 0.32, gap: 0.4 }); return { play: p }; } });

  add({ id: "count-up", name: "Count Up", cat: "Text", from: "Tended HR · Closebook", desc: "Numbers count up on an expo ease with steady-width digits.",
    code: `Shaderfield.motion.countUp(el, { to: 4212.5, decimals: 2, prefix: "€", duration: 1.6 });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:center;gap:0.6em"><div style="font-size:1.1em;color:${MUTE}">Net pay · March</div><div data-t style="font-size:5em;font-weight:500;letter-spacing:-0.04em">€0.00</div></div>`, center);
      return { play: () => M().countUp(q("[data-t]"), { to: 4212.5, decimals: 2, prefix: "€", duration: 1.1 }) }; } });

  add({ id: "tick-pop", name: "Tick Pop", cat: "Interface", from: "Tended HR · Closebook", desc: "A check pops out of an empty ring with a little overshoot.",
    code: `items.forEach((row, i) =>\n  Shaderfield.motion.tick(row.querySelector(".tick"), { color: "#0ea5e9", delay: i * 0.55 })\n);`,
    build(el, big) { const items = ["Contract signed", "Laptop shipped", "Buddy intro with Leo", "Team lunch booked"];
      const q = stage(el, big, `<div style="display:flex;flex-direction:column;gap:0.9em;width:min(22em,80%)">${items.map(t => `<div style="display:flex;align-items:center;gap:0.9em;font-size:1.3em"><span data-k></span><span>${t}</span></div>`).join("")}</div>`, center);
      return { play: () => Promise.all([...el.querySelectorAll("[data-k]")].map((k, i) => M().tick(k, { color: ACC, delay: i * 0.5, size: big ? 26 : 18 }))) }; } });

  add({ id: "progress-bars", name: "Progress Bars", cat: "Interface", from: "Tended HR · Orfa Agents", desc: "Bars fill one after another on an expo ease.",
    code: `Shaderfield.motion.bars(el, { values: [1, 1, 1, 0.6], color: "#0ea5e9", stagger: 0.28 });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;gap:1em;width:min(26em,80%)"><div style="display:flex;justify-content:space-between;font-size:1.1em;color:${MUTE}"><span>Amara · scorecard</span><span>4 interviewers</span></div><div data-t></div></div>`, center);
      return { play: () => M().bars(q("[data-t]"), { values: [1, 1, 1, 0.6], color: ACC, height: big ? 8 : 6 }) }; } });

  add({ id: "focus-card", name: "Focus Card", cat: "Interface", from: "Orfa Agents Launch", desc: "On hover, corner brackets snap in over a dot grid and spotlight.",
    code: `const stop = Shaderfield.motion.focusCard(card, { color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-c style="position:relative;width:min(24em,78%);aspect-ratio:16/10;background:#0a0a0a;outline:1px solid rgba(242,242,244,0.1);padding:1.6em;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between"><div style="display:flex;justify-content:space-between;font-size:1em;color:${MUTE};text-transform:uppercase;letter-spacing:0.05em"><span>12 min</span><span style="font-family:'Geist Mono',monospace">agt_03</span></div><div style="font-size:1.9em;font-weight:500;letter-spacing:-0.02em">Refactor auth module</div></div>`, center);
      const stop = M().focusCard(q("[data-c]"), { color: ACC }); return { play: async () => { stop.set(1); await wait(1.6); stop.set(0); }, stop }; } });

  add({ id: "press-ripple", name: "Press Ripple", cat: "Interface", from: "Desktop Features · Closebook", desc: "A press squeezes the button and sends out layered ripples.",
    code: `const stop = Shaderfield.motion.pressable(button, {\n  depth: 0.06, spread: 2.6, rings: 3, center: true,\n  color: "rgba(9,9,11,0.45)", haloColor: "#f2f2f4"\n});\nstop.press(); // trigger from code`,
    build(el, big) { const q = stage(el, big, `<button data-b style="all:unset;cursor:pointer;display:flex;align-items:center;gap:0.6em;height:3.2em;padding:0 1.6em;border-radius:999px;background:${INK};color:#09090b;font-size:1.25em;font-weight:500">Dispatch 6 agents</button>`, center);
      const stop = M().pressable(q("[data-b]"), { color: "rgba(9,9,11,0.45)", haloColor: INK, center: true }); return { play: () => { stop.press(); return wait(0.9); }, stop }; } });

  add({ id: "signal-bars", name: "Signal Bars", cat: "Interface", from: "Desktop Features", desc: "Thin status bars grow in a staggered sweep to show uptime.",
    code: `Shaderfield.motion.signalBars(el, {\n  count: 32,\n  rows: [\n    { label: "API", state: "Operational", color: "#0ea5e9", filled: 32 },\n    { label: "Database", state: "Degraded", color: "#fbbf24", filled: 22 }\n  ]\n});`,
    build(el, big) { const q = stage(el, big, `<div data-t style="width:min(28em,82%);font-size:1.05em"></div>`, center); const n = big ? 40 : 28;
      return { play: () => M().signalBars(q("[data-t]"), { count: n, height: big ? 30 : 22, rows: [{ label: "API", state: "Operational", color: ACC, filled: n }, { label: "Database", state: "Degraded", color: "#fbbf24", filled: Math.round(n * 0.7) }, { label: "Storage", state: "Operational", color: ACC, filled: n }] }) }; } });

  add({ id: "tab-morph", name: "Tab Morph", cat: "Interface", from: "App Features Video", desc: "The active icon tab springs open to show its label.",
    code: `const tabs = Shaderfield.motion.tabMorph(el, { tabs: ["Dashboard", "Notifications", "Settings"] });\ntabs.set(2);`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:${big ? 14 : 11}px"></div>`, center); const stop = M().tabMorph(q("[data-t]"), { tabs: ["Dashboard", "Notifications", "Settings", "Changelog", "Security"] });
      const iv = setInterval(() => { if (!stop.user) stop.next(); }, 1600); return { play: () => stop.next(), stop: () => { clearInterval(iv); stop(); } }; } });

  add({ id: "masked-scroll", name: "Masked Scroll", cat: "Interface", from: "Desktop Features · App Features", desc: "A list glides under a fade mask so rows dissolve at the edge.",
    code: `<div id="viewport" style="height:220px"><div>…rows…</div></div>\n\nconst stop = Shaderfield.motion.maskedScroll(viewport, { duration: 2, hold: 1.2 });`,
    build(el, big) { const rows = ["Deploy finished", "New comment on PR #42", "Invoice paid", "Agent 02 done", "Weekly report ready", "2 new sign-ups", "Backup complete", "Storage at 80%", "Payout scheduled", "New device sign-in"];
      const q = stage(el, big, `<div data-v style="height:68%;width:min(24em,80%)"><div style="display:flex;flex-direction:column;gap:0.3em">${rows.map(r => `<div style="padding:0.7em 0.8em;border-radius:0.6em;background:#141418;font-size:1.15em">${r}</div>`).join("")}</div></div>`, center);
      const stop = M().maskedScroll(q("[data-v]")); return { play: () => {}, stop }; } });

  add({ id: "pen-trail", name: "Pen Trail", cat: "Interface", from: "Drawing Cursor Film", desc: "A pen leaves a fading, tapering stroke and reveals a wordmark.",
    code: `const stop = Shaderfield.motion.penTrail(stage, {\n  color: "#0ea5e9", width: 6, fade: 0.9,\n  reveal: wordmark        // optional: masked in behind the pen\n});`,
    build(el, big) { const q = stage(el, big, `<div data-w style="position:absolute;inset:0;${center}font-size:5em;letter-spacing:-0.05em;white-space:nowrap">Shaderfield</div>`, "background:#0b0b0e;color:#fff;cursor:none;");
      const stop = M().penTrail(el, { color: ACC, width: big ? 6 : 3.5, reveal: q("[data-w]") }); return { play: () => stop.reset(), stop }; } });

  add({ id: "iris", name: "Iris Close", cat: "Transitions", from: "Orfa Agents · Dev Agency", desc: "A card closes to a hairline, pinches to the centre, then reopens.",
    code: `await Shaderfield.motion.iris(card, { content: scene, color: "#0ea5e9" });\nawait Shaderfield.motion.iris(card, { content: scene, open: true });\n// Shaderfield.motion.iris(card, { shutter: true });`,
    build(el, big) { const q = stage(el, big, `<div data-f style="position:absolute;inset:14% 16%;border-radius:0.8em;overflow:hidden;background:#0a0a0c;outline:1px solid rgba(242,242,244,0.14)"><div data-c style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:1px;background:rgba(242,242,244,0.1)">${["Triage inbox", "Refactor auth", "Write release notes", "Fix flaky test", "Update pricing", "Migrate DB"].map(t => `<div style="background:#0a0a0a;padding:0.8em;font-size:1em;display:flex;align-items:flex-end">${t}</div>`).join("")}</div></div>`);
      return { play: async () => { const f = q("[data-f]"); await M().iris(f, { content: q("[data-c]"), color: ACC }); await wait(0.4); return M().iris(f, { content: q("[data-c]"), color: ACC, open: true }); } }; } });

  add({ id: "line-draw", name: "Line Draw", cat: "Transitions", from: "Dev Agency · Gloww · Shader Trials", desc: "A hairline frame and an underline draw themselves in.",
    code: `Shaderfield.motion.drawFrame(box, { color: "#0ea5e9" });\nShaderfield.motion.drawLine(rule, { delay: 0.4 });`,
    build(el, big) { const q = stage(el, big, `<div data-f style="position:absolute;inset:12%;${center}flex-direction:column;gap:1.2em"><div style="font-size:4em;font-weight:500;letter-spacing:-0.05em">Gloww</div><div style="width:14em;display:flex;flex-direction:column;gap:0.8em"><div data-l style="height:2px;background:${ACC};transform:scaleX(0)"></div><div style="font-family:'Geist Mono',monospace;font-size:1em;letter-spacing:0.14em;text-transform:uppercase;color:${ACC}">Coming soon</div></div></div>`);
      return { play: () => Promise.all([M().drawFrame(q("[data-f]"), { color: ACC }), M().drawLine(q("[data-l]"), { delay: 0.4 })]) }; } });

  add({ id: "stripe-wipe", name: "Stripe Wipe", cat: "Transitions", from: "Dev Agency Services", desc: "Diagonal stripes wipe in from the left and keep drifting.",
    code: `const stop = Shaderfield.motion.stripes(section, { angle: -60, gap: 13, drift: 10 });`,
    build(el, big) { stage(el, big, `<div style="position:absolute;inset:0;${center}"><div style="font-family:'Geist Mono',monospace;font-size:1.3em;letter-spacing:0.04em;color:${MUTE};background:#0b0b0e;padding:0.5em 0.8em">Software for teams that ship</div></div>`); let stop = M().stripes(el);
      return { play: () => { stop(); stop = M().stripes(el); }, stop: () => stop() }; } });

  add({ id: "camera-push", name: "Camera Push", cat: "Transitions", from: "Orfa Agents · Closebook · Desktop Features", desc: "The layout scales and pans until one element fills the frame.",
    code: `await Shaderfield.motion.cameraPush(world, targetCard, { scale: 2.4, back: true });`,
    build(el, big) { const q = stage(el, big, `<div data-w style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:0.8em;padding:1.2em;box-sizing:border-box">${["Triage inbox", "Refactor auth", "Release notes", "Fix flaky test", "Update pricing", "Migrate DB"].map((t, i) => `<div ${i === 4 ? "data-target" : ""} style="background:#121216;border-radius:0.6em;padding:0.9em;font-size:1.1em;display:flex;flex-direction:column;justify-content:space-between;outline:1px solid ${i === 4 ? ACC : "rgba(242,242,244,0.08)"}"><span style="color:${MUTE};font-size:0.8em">agt_0${i + 1}</span><span>${t}</span></div>`).join("")}</div>`);
      return { play: () => M().cameraPush(q("[data-w]"), q("[data-target]"), { scale: 2.2, back: true }) }; } });

  add({ id: "push-through", name: "Push Through", cat: "Transitions", from: "Document AI Teaser", desc: "The scene zooms toward one point while it blurs away.",
    code: `await Shaderfield.motion.pushThrough(scene, { origin: card, scale: 2.4, blur: 16 });\nawait Shaderfield.motion.pushThrough(scene, { reverse: true });`,
    build(el, big) { const q = stage(el, big, `<div data-w style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:0.8em;padding:1.2em;box-sizing:border-box">${["Triage inbox", "Refactor auth", "Release notes", "Fix flaky test", "Update pricing", "Migrate DB"].map((t, i) => `<div ${i === 1 ? "data-target" : ""} style="background:#121216;border-radius:0.6em;padding:0.9em;font-size:1.1em;display:flex;flex-direction:column;justify-content:space-between;outline:1px solid ${i === 1 ? ACC : "rgba(242,242,244,0.08)"}"><span style="color:${MUTE};font-size:0.8em">agt_0${i + 1}</span><span>${t}</span></div>`).join("")}</div>`);
      return { play: once(async () => { const w = q("[data-w]"); await M().pushThrough(w, { origin: q("[data-target]"), scale: 2.2, blur: 14 }); await wait(0.25); await M().pushThrough(w, { reverse: true }); }) }; } });

  add({ id: "flash", name: "Light Flash", cat: "Transitions", from: "Blastlabs Flow", desc: "The frame snaps to light on a hit, then falls off fast.",
    code: `Shaderfield.motion.flash(stage, { peak: 0.8, duration: 0.9 });`,
    build(el, big) { const q = stage(el, big, `<div data-s style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 80% at 50% 60%, ${ACC} 0%, #1e3a8a 45%, #050816 100%)"></div><div data-t style="position:absolute;inset:0;${center}font-size:6em;font-weight:600;letter-spacing:-0.05em">Blast</div>`);
      let on = true; const run = async () => { await wait(0.4); while (on) { const t = q("[data-t]"); t.style.transform = "scale(1.06)"; M().play(0.5, s => { t.style.transform = `scale(${(1.06 - 0.06 * M().ease.out(s / 0.5)).toFixed(4)})`; }); await M().flash(el, { peak: 0.85 }); await wait(0.8); } }; run();
      return { play: () => wait(0.1), stop: () => { on = false; } }; } });

  add({ id: "radial-reveal", name: "Radial Reveal", cat: "Transitions", from: "Kinetic Opening", desc: "Elements appear in a ring that grows from the centre.",
    code: `Shaderfield.motion.radialReveal(grid, { duration: 1.4, spread: 0.25 });`,
    build(el, big) { const n = big ? 24 : 16, m = big ? 12 : 9; const q = stage(el, big, `<div data-g style="position:absolute;inset:8%;display:grid;grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${m},1fr);place-items:center">${Array.from({ length: n * m }, () => `<span style="width:4px;height:4px;border-radius:50%;background:${ACC};opacity:0"></span>`).join("")}</div>`);
      return { play: () => M().radialReveal(q("[data-g]")) }; } });

  add({ id: "footer-reveal", name: "Footer Reveal", cat: "Transitions", from: "Dev Agency Services", desc: "The page lifts away to reveal the footer underneath.",
    code: `Shaderfield.motion.underlayReveal(page, footer, { duration: 1.5 });\nShaderfield.motion.underlayReveal(page, footer, { reverse: true });`,
    build(el, big) { const q = stage(el, big, `<div data-u style="position:absolute;left:0;right:0;bottom:0;height:62%;background:${ACC};color:#0a0c0d;padding:1.4em;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;opacity:0"><div style="font-size:2em;font-weight:600;letter-spacing:-0.035em">Have something to build?</div><div style="font-size:4.4em;font-weight:600;letter-spacing:-0.06em;line-height:0.8">Studio</div></div><div data-p style="position:absolute;inset:0;background:#0b0b0e;${center}"><div style="font-size:2.6em;font-weight:600;letter-spacing:-0.04em">We build software.</div></div>`);
      return { play: async () => { await M().underlayReveal(q("[data-p]"), q("[data-u]"), { distance: el.clientHeight * 0.62 }); await wait(1); return M().underlayReveal(q("[data-p]"), q("[data-u]"), { distance: el.clientHeight * 0.62, reverse: true }); } }; } });

  const loopDemo = (start) => { let s = null; return { play: () => { if (!s) s = start(); return wait(2.5); }, stop: () => { s && s(); s = null; } }; };

  add({ id: "type-swap", name: "Type Swap", cat: "Text", from: "Signpost Typewriter", desc: "The last word deletes, then the next one types in.",
    code: `Shaderfield.motion.typeSwap(el, ["BRANDS", "APPS", "LOGOS", "WEBSITES"], {\n  caret: "bar", caretColor: "#0ea5e9", hold: 1.6\n});`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;gap:0.6em;padding:0 2.4em"><div style="font-size:1.6em;font-weight:700;letter-spacing:-0.03em">We design</div><div data-t style="font-size:5em;font-weight:800;letter-spacing:-0.045em;line-height:1;height:1.1em"></div></div>`, "display:flex;align-items:center;");
      return loopDemo(() => M().typeSwap(q("[data-t]"), ["BRANDS", "APPS", "LOGOS", "IDENTITIES", "WEBSITES"], { caretColor: ACC, hold: 1 })); } });

  add({ id: "roll-words", name: "Roll Words", cat: "Text", from: "Keep Marching", desc: "Each word pushes the last out with a per-letter roll.",
    code: `Shaderfield.motion.rollWords(el, ["Build", "ship", "repeat"], {\n  duration: 0.5, stagger: 0.025, hold: 0.75\n});`,
    build(el, big) { const q = stage(el, big, `<div data-t style="width:100%;font-size:5.4em;font-weight:800;letter-spacing:-0.05em;text-transform:uppercase"></div>`, center);
      return loopDemo(() => M().rollWords(q("[data-t]"), ["Build", "ship", "repeat"], { hold: 0.5 })); } });

  add({ id: "solve", name: "Scramble Solve", cat: "Text", from: "Keep Marching", desc: "Words roll in as scrambled glyphs, then resolve letter by letter.",
    code: `Shaderfield.motion.solve(el, { perWord: 0.55, solveAfter: 0.3 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:2.7em;font-weight:800;letter-spacing:-0.05em;text-transform:uppercase;justify-content:center;max-width:9em;line-height:1.2">Keep marching forward</div>`, center);
      return { play: () => M().solve(q("[data-t]"), { perWord: 0.4, solveAfter: 0.2 }) }; } });

  add({ id: "pop", name: "Letter Pop", cat: "Text", from: "Product Video", desc: "Letters rise, overshoot and sharpen out of a blur.",
    code: `Shaderfield.motion.pop(el, { by: "char", stagger: 0.04 });\nShaderfield.motion.pop(el, { out: true });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:5.4em;font-weight:600;letter-spacing:-0.04em">Antithesis</div>`, center);
      return { play: async () => { await M().pop(q("[data-t]")); await wait(0.5); await M().pop(q("[data-t]"), { out: true }); return M().pop(q("[data-t]")); } }; } });

  add({ id: "lyric-flow", name: "Lyric Flow", cat: "Text", from: "Lyrics That Flow · Lyric Scroll", desc: "The current line lights up and the list glides to keep it centred.",
    code: `Shaderfield.motion.lyricFlow(el, lines, {\n  mode: "word",        // "line" or "word"\n  accent: "#0ea5e9", focus: 0.38\n});`,
    build(el, big) { const q = stage(el, big, `<div data-t style="position:absolute;inset:0 2em;font-size:2.6em;font-weight:700;letter-spacing:-0.02em;line-height:1.1"></div>`);
      return loopDemo(() => M().lyricFlow(q("[data-t]"), ["The current line stays bright", "Everything else fades back", "And the whole view glides up", "To keep your place in the song", "Thanks for watching"], { mode: "word", accent: ACC })); } });

  add({ id: "bracket-hop", name: "Bracket Hop", cat: "Interface", from: "Clause Film", desc: "Corner brackets spin between targets and snap open around each.",
    code: `Shaderfield.motion.bracketHop(stage, [...stage.querySelectorAll(".tile")], {\n  hold: 1.1, press: true\n});`,
    build(el, big) { const tiles = ["Formation", "Fundraising", "Contracts", "Hiring"].map(n => `<div data-k style="border:2px dashed rgba(255,255,255,0.27);padding:1em 1.2em;font-size:1.5em;font-weight:540">${n}</div>`).join("");
      const q = stage(el, big, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1.6em">${tiles}</div>`, center + "background:#0a1210;");
      return loopDemo(() => M().bracketHop(el, [...el.querySelectorAll("[data-k]")], { press: true })); } });

  add({ id: "bracket-cursor", name: "Bracket Cursor", cat: "Interface", from: "Clause Legal", desc: "The pointer becomes a reticle that snaps around links.",
    code: `<a href="#" data-magnetic>Book a call</a>\n\nconst stop = Shaderfield.motion.bracketCursor(document.body, {\n  spin: 90, pull: 0.08\n});`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:center;gap:1.6em"><div style="display:flex;align-items:center;gap:0.4em;font-size:1.25em;font-weight:540"><span data-magnetic style="padding:0.45em 0.8em">Services</span><span data-magnetic style="padding:0.45em 0.8em">Pricing</span><span data-magnetic style="padding:0.45em 0.9em;border-radius:999px;outline:1px solid rgba(255,255,255,0.3)">Book a call</span></div><div style="color:#7d7f89;font-size:1.05em">Move over the links</div></div>`, center + "background:#0a1210;");
      return loopDemo(() => M().bracketCursor(el)); } });

  add({ id: "color-index", name: "Color Index", cat: "Interface", from: "Color List", desc: "A project list steps row by row as the background changes colour.",
    code: `Shaderfield.motion.colorIndex(el, [\n  { name: "Aarzoo", badge: "Print Design", bg: "#ff0000" },\n  { name: "Eternal Echoes", badge: "Typography", bg: "#8b5cf6" }\n]);`,
    build(el, big) { const q = stage(el, big, `<div data-t style="position:absolute;inset:0;font-size:4.4em;letter-spacing:-0.05em;color:#000"></div>`);
      return loopDemo(() => M().colorIndex(q("[data-t]"), [{ name: "Aarzoo", badge: "Print Design", bg: "#ff0000" }, { name: "Lost Horizons", badge: "Concept Art", bg: "#ffffff" }, { name: "Eternal Echoes", badge: "Typography", bg: "#8b5cf6" }, { name: "Abstract Dimensions", badge: "Experimental Media", bg: "#e5389b" }, { name: "Silent Stories", badge: "Photography", bg: "#06b6d4" }, { name: "Fading Memories", badge: "Editorial Design", bg: "#10b981" }, { name: "Weekend", badge: "Sound Design", bg: "#adcaba" }])); } });

  add({ id: "disc-stack", name: "Disc Stack", cat: "Interface", from: "Cryptar Launch Portrait", desc: "Tilted discs cycle: the top one lifts away and returns at the back.",
    code: `Shaderfield.motion.discStack(el, ["a.jpg", "b.jpg", "#0ea5e9"], {\n  tilt: 58, hold: 1.1, surface: "#17171b", ring: "rgba(242,242,244,0.18)"\n});`,
    build(el, big) { stage(el, big, "", "background:radial-gradient(120% 90% at 50% 40%, #16161b, #09090b 70%);");
      const faces = [`radial-gradient(circle at 35% 30%, #ffffff66, transparent 45%), ${ACC}`, `radial-gradient(circle at 35% 30%, #ffffff66, transparent 45%), #facc15`, `radial-gradient(circle at 35% 30%, #ffffff66, transparent 45%), #ef4444`, `radial-gradient(circle at 35% 30%, #ffffff66, transparent 45%), #a855f7`];
      return loopDemo(() => M().discStack(el, faces, { size: Math.min(el.clientWidth, el.clientHeight) * 0.62, tilt: 58, hold: 1.1, surface: "#17171b", ring: "rgba(242,242,244,0.18)" })); } });

  add({ id: "shine", name: "Shine", cat: "Interface", from: "Product Video", desc: "A crisp glint sweeps across a button once.",
    code: `Shaderfield.motion.shine(button, { duration: 0.75 });`,
    build(el, big) { const q = stage(el, big, `<div data-b style="padding:0.8em 1.6em;border-radius:999px;background:${ACC};color:#06140d;font-size:1.8em;font-weight:600">Try it free</div>`, center);
      return { play: async () => { await wait(0.2); return M().shine(q("[data-b]")); } }; } });

  add({ id: "typing-dots", name: "Typing Dots", cat: "Interface", from: "Product Video", desc: "Three dots bounce in a wave while a reply is coming.",
    code: `const stop = Shaderfield.motion.typingDots(el, { size: 10, color: "#9a9a96" });`,
    build(el, big) { const q = stage(el, big, `<div style="padding:1em 1.3em;border-radius:1.2em;background:#1b1b20"><span data-d></span></div>`, center);
      return loopDemo(() => M().typingDots(q("[data-d]"), { size: big ? 12 : 8, color: "#9a9a96" })); } });

  add({ id: "shock", name: "Shock Ring", cat: "Transitions", from: "Product Video", desc: "A thin glowing ring bursts out from a point.",
    code: `Shaderfield.motion.shock(stage, x, y, { to: 300, duration: 0.7 });`,
    build(el, big) { stage(el, big, `<div style="width:1.2em;height:1.2em;border-radius:50%;background:#f2f2f4;font-size:1.6em"></div>`, center);
      return { play: async () => { const x = el.clientWidth / 2, y = el.clientHeight / 2, r = Math.min(x, y) * 0.9; M().shock(el, x, y, { to: r }); await wait(0.18); return M().shock(el, x, y, { to: r * 0.6, width: 2 }); } }; } });

  const card = (extra) => `border-radius:0.7em;background:rgba(242,242,244,0.05);outline:1px solid rgba(242,242,244,0.14);${extra || ""}`;

  add({ id: "glow-sheen", name: "Glow Sheen", cat: "Light", from: "Document AI Teaser", desc: "A bright band drifts through gradient text under a soft glow.",
    code: `const stop = Shaderfield.motion.glowText(word, {\n  colors: ["#0ea5e9", "#e0f2fe"], period: 3.6, glow: 16\n});`,
    build(el, big) { const q = stage(el, big, `<div style="font-size:4.6em;font-weight:600;letter-spacing:-0.04em;line-height:1.1;text-align:center;padding:0 0.6em">Stays <span data-t>private</span></div>`, center);
      return loopDemo(() => M().glowText(q("[data-t]"), { colors: [ACC, ACC2], glow: big ? 16 : 10 })); } });

  add({ id: "neon-type", name: "Neon Type", cat: "Text", from: "Document AI Teaser", desc: "Letters type on and flicker like neon before they hold.",
    code: `Shaderfield.motion.neonType(el, { cps: 26, glowColor: "#0ea5e9", hold: 1.2 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:2.6em;font-weight:600;letter-spacing:-0.035em;line-height:1.1;text-align:center;max-width:76%;text-wrap:balance">Ship your next release</div>`, center);
      return { play: once(() => M().neonType(q("[data-t]"), { glowColor: ACC, cps: 34, hold: 0.6 })) }; } });

  add({ id: "focus-pull", name: "Focus Pull", cat: "Text", from: "Document AI Teaser", desc: "Text racks into focus out of a blur, by line or by letter.",
    code: `await Shaderfield.motion.focusPull(el);\nawait Shaderfield.motion.focusPull(el, { out: true });\nShaderfield.motion.focusPull(el, { by: "char", spread: 0.3 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:3.4em;font-weight:600;letter-spacing:-0.04em;white-space:nowrap">Automatically.</div>`, center);
      return { play: once(async () => { const t = q("[data-t]"); await M().focusPull(t); await wait(0.4); await M().focusPull(t, { out: true }); await M().focusPull(t, { by: "char" }); }) }; } });

  add({ id: "track-in", name: "Track In", cat: "Text", from: "Document AI Teaser", desc: "A tagline tightens its letter spacing as it sharpens.",
    code: `Shaderfield.motion.trackIn(tagline, { from: 0.32, to: 0.02, duration: 0.8 });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:center;gap:0.5em"><div style="font-size:4.4em;font-weight:600;letter-spacing:-0.045em;line-height:1">Fieldnote</div><div data-t style="font-size:1.6em;color:#c9cad1;white-space:nowrap">Notes that sort themselves</div></div>`, center);
      return { play: once(() => M().trackIn(q("[data-t]"), { duration: 0.6 })) }; } });

  add({ id: "click-cursor", name: "Click Cursor", cat: "Interface", from: "Document AI Teaser", desc: "A pointer arcs in, clicks, and fires sparks and a ripple.",
    code: `await Shaderfield.motion.clickCursor(stage, button, {\n  color: "#0ea5e9", size: 28,\n  onClick: () => {}   // runs on the press\n});`,
    build(el, big) { const q = stage(el, big, `<div data-b style="display:flex;align-items:center;gap:0.6em;padding:0.85em 1.7em;border-radius:999px;background:${ACC};color:#09090b;font-size:1.7em;font-weight:600;box-shadow:0 0 2.2em rgba(14,165,233,0.35)">Book a demo<span>→</span></div>`, center);
      return { play: once(async () => { await wait(0.15); const b = q("[data-b]"); return M().clickCursor(el, b, { color: ACC, size: big ? 30 : 20 }); }) }; } });

  add({ id: "scan-beam", name: "Scan Beam", cat: "Interface", from: "Document AI Teaser", desc: "A glowing scanline sweeps a card and lights up each field.",
    code: `<div id="doc">\n  <span data-scan>INV-2048</span>\n  …\n</div>\n\nawait Shaderfield.motion.scanBeam(doc, {\n  color: "#0ea5e9", duration: 0.9,\n  onHit: (item, i) => {}\n});`,
    build(el, big) { const rows = [["Vendor", "Harbor & Co"], ["Invoice no.", "INV-2048"], ["Date", "12 Mar 2026"], ["Total", "€504.00"]].map(([k, v]) => `<div style="display:flex;justify-content:space-between;gap:1.6em"><span style="color:#7d7f89">${k}</span><span data-scan style="color:#f2f2f4">${v}</span></div>`).join("");
      const q = stage(el, big, `<div data-d style="width:16em;padding:1.2em 1.3em;box-sizing:border-box;display:flex;flex-direction:column;gap:0.8em;font-size:1.2em;${card("border-radius:0.8em;")}"><div style="width:40%;height:0.5em;border-radius:1em;background:rgba(242,242,244,0.8);margin-bottom:0.2em"></div>${rows}</div>`, center);
      return { play: once(() => M().scanBeam(q("[data-d]"), { color: ACC, pad: big ? 4 : 3 })) }; } });

  add({ id: "wire-draw", name: "Wire Draw", cat: "Interface", from: "Document AI Teaser", desc: "Curved connectors draw from one element to several others.",
    code: `outputs.forEach((out, i) =>\n  Shaderfield.motion.wire(stage, hub, out, { color: "#0ea5e9", delay: i * 0.14 })\n);`,
    build(el, big) { const outs = ["JSON", "CSV", "Spreadsheet", "Webhook"].map(n => `<div data-k style="padding:0.5em 1em;font-size:1.3em;color:#e4e5ea;${card("border-radius:0.6em;")}">${n}</div>`).join("");
      const q = stage(el, big, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 14%"><div data-h style="width:4.6em;height:4.6em;border-radius:50%;background:#121216;box-shadow:inset 0 0 0 1.5px ${ACC},0 0 1.4em ${ACC}55;display:flex;align-items:center;justify-content:center"><span style="width:1.1em;height:1.1em;border-radius:50%;background:${ACC}"></span></div><div style="display:flex;flex-direction:column;gap:0.8em">${outs}</div></div>`);
      return { play: once(async () => { if (el._sfWire) el._sfWire.textContent = ""; const h = q("[data-h]"); await Promise.all([...el.querySelectorAll("[data-k]")].map((k, i) => M().wire(el, h, k, { color: ACC, delay: i * 0.14, width: big ? 2 : 1.5 }))); }) }; } });

  add({ id: "pick-focus", name: "Pick Focus", cat: "Interface", from: "Document AI Teaser", desc: "All options pulse, then the chosen one lights up and the rest dim.",
    code: `await Shaderfield.motion.pickFocus(cards, 0, { color: "#0ea5e9", dim: 0.72 });\nShaderfield.motion.pickFocus(cards, -1); // reset`,
    build(el, big) { const opts = [["JSON", ".json"], ["CSV", ".csv"], ["Excel", ".xlsx"], ["XML", ".xml"]].map(([a, b]) => `<div data-k style="display:flex;justify-content:space-between;align-items:center;width:14em;padding:0.65em 1.1em;box-sizing:border-box;font-size:1.25em;${card()}"><span style="font-weight:600;color:#f2f2f4">${a}</span><span style="color:#7d7f89">${b}</span></div>`).join("");
      stage(el, big, `<div style="display:flex;flex-direction:column;gap:0.55em">${opts}</div>`, center);
      return { play: once(async () => { const ks = [...el.querySelectorAll("[data-k]")]; await M().pickFocus(ks, -1, { duration: 0.3, color: ACC }); await M().clickCursor(el, ks[0], { color: ACC, size: big ? 28 : 18, at: [0.6, 0.6], onClick: () => M().pickFocus(ks, 0, { color: ACC }) }); }) }; } });

  add({ id: "lock-click", name: "Lock Click", cat: "Interface", from: "Document AI Teaser", desc: "A padlock drops in, snaps shut, then turns into a check.",
    code: `await Shaderfield.motion.lockClick(el, {\n  size: 120, color: "#0ea5e9", tick: true\n});`,
    build(el, big) { const q = stage(el, big, `<div data-l></div>`, center);
      return { play: once(() => M().lockClick(q("[data-l]"), { size: big ? 220 : 110, color: ACC, tick: true })) }; } });

  add({ id: "impact-glow", name: "Impact Glow", cat: "Light", from: "Document AI Teaser", desc: "A halo behind an element flares each time something lands.",
    code: `const glow = Shaderfield.motion.glowHub(el, { color: "#0ea5e9", size: 1.9 });\nglow.hit();      // flare\nglow.hit(0.5);   // softer`,
    build(el, big) { const q = stage(el, big, `<div data-h style="width:13em;height:13em;border-radius:50%;background:#101013;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.2em"><span data-n style="font-size:2.2em;font-weight:600;letter-spacing:-0.03em;font-variant-numeric:tabular-nums">1,204</span><span style="font-size:1em;color:#7d7f89">fields read</span></div>`, center);
      const glow = M().glowHub(q("[data-h]"), { color: ACC }); let n = 1204;
      return { play: once(async () => { for (const s of [1, 0.6, 0.6, 1]) { glow.hit(s); n += 1; q("[data-n]").textContent = n.toLocaleString("en-US"); await wait(0.45); } }), stop: glow }; } });

  add({ id: "border-comet", name: "Border Comet", cat: "Light", from: "Document AI Teaser", desc: "A glowing comet races around a border, in one colour or a blend of hues.",
    code: `const stop = Shaderfield.motion.traceBorder(button, {\n  color: "#0ea5e9", length: 0.3, speed: 0.3\n});\n// multi-hue: { hues: ["#a78bfa", "#60a5fa", "#0ea5e9"] }`,
    build(el, big) { const q = stage(el, big, `<div data-b style="display:flex;gap:0.6em;align-items:center;padding:0.9em 1.8em;border-radius:1.4em;background:rgba(242,242,244,0.06);outline:0.5px solid rgba(242,242,244,0.4);font-size:1.6em;color:#f2f2f4;box-shadow:0 0 2em rgba(14,165,233,0.14)">Read the docs<span style="color:${ACC}">→</span></div>`, center);
      return loopDemo(() => M().traceBorder(q("[data-b]"), { color: ACC, width: big ? 2 : 1.5 })); } });

  // ── Motion Tryouts ──
  const TILE = [["#2c2f36", "#141619", 18, 48], ["#202329", "#0f1114", 82, 26], ["#32353c", "#18191d", 42, 38], ["#25282e", "#121418", 90, 18], ["#2e3138", "#151619", 8, 56], ["#22252a", "#101113", 62, 32]];
  const tileBg = (i) => { const [a, b, x, k] = TILE[i % TILE.length]; return `radial-gradient(120% 85% at ${x}% 0%, color-mix(in srgb, ${ACC} ${k}%, transparent) 0%, transparent 62%), linear-gradient(170deg, ${a} 0%, ${b} 100%)`; };
  const remake = (n, text) => { if (n._base == null) n._base = n.getAttribute("style") || ""; const m = n.cloneNode(false); m._base = n._base; m.setAttribute("style", n._base); m.removeAttribute("aria-label"); delete m.dataset.sfText; m.textContent = text; n.replaceWith(m); return m; };
  const flipB = (q) => () => { const b = q("[data-b]"); b.style.visibility = b.style.visibility === "hidden" ? "" : "hidden"; };
  const MONO = "'Geist Mono',monospace", BG1 = "#0d0d10", BG2 = "#16161a", PANEL = "#121216", LINE = "rgba(242,242,244,0.1)";
  const H1 = "font-weight:600;letter-spacing:-0.04em;line-height:1.05;";
  const scene = (k, text, bg, col, hid, fs = 3.6) => `<div data-${k} style="position:absolute;inset:0;${center}text-align:center;background:${bg};color:${col};font-size:${fs}em;${H1}${hid ? "visibility:hidden;" : ""}">${text}</div>`;
  const swap2 = (a, b, bgB = BG2) => scene("a", a, BG1, INK) + scene("b", b, bgB, INK, true);

  add({ id: "glyph-write", name: "Glyph Write", cat: "Text", from: "Bllind Launch", desc: "Letters resolve left to right behind a short run of scrambled glyphs.",
    code: `Shaderfield.motion.glyphWrite(el, { front: 3, duration: 0.6 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:${big ? 6 : 4}em;${H1}line-height:1.15">Shaderfield</div>`, center); return { play: once(() => M().glyphWrite(q("[data-t]"), { duration: 0.7 })) }; } });

  add({ id: "slam-in", name: "Slam In", cat: "Text", from: "Echoform · Kinetik · Bllind · Gridd", desc: "Oversized words fly in out of a blur, or drop from a giant zoom, then keep drifting.",
    code: `Shaderfield.motion.slamIn(line1, { from: "right" });\nShaderfield.motion.slamIn(line2, { from: "left", delay: 0.12 });\n// from: "left" | "right" | "up" | "down" | "zoom"`,
    build(el, big) { const L = "position:absolute;font-weight:700;letter-spacing:-0.055em;line-height:0.9;color:#09090b;white-space:nowrap;";
      const q = stage(el, big, `<div data-a style="${L}left:-0.05em;top:6%;font-size:8em">All feedback</div><div data-b style="${L}left:24%;top:52%;font-size:9em">one inbox</div>`, `background:${ACC};`); let s = [], n = 0;
      const go = () => { s.forEach(f => f()); const z = n++ % 2, dr = big ? 30 : 14; el.style.background = ACC; s = [M().slamIn(q("[data-a]"), { from: z ? "zoom" : "right", scale: 6, drift: dr }), M().slamIn(q("[data-b]"), { from: z ? "up" : "left", delay: 0.12, distance: z ? 500 : 1100, drift: dr })]; };
      return { play: () => { go(); return wait(1.6); }, stop: () => s.forEach(f => f()) }; } });

  add({ id: "kinetic", name: "Kinetic Letters", cat: "Text", from: "Gridd Launch", desc: "Letters orbit in and collapse into the word, settle off an arch, tumble about, or the words push apart.",
    code: `Shaderfield.motion.kinetic(el, { mode: "orbit" });\n// mode: "orbit" | "arch" | "jumble" | "spread"`,
    build(el, big) { const W = ["complicated", "freeing", "headache", "charging made simple"], MD = ["orbit", "arch", "jumble", "spread"]; let i = 0;
      const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:center;gap:1.6em"><div data-t style="font-size:3.4em;font-weight:500;letter-spacing:-0.02em;white-space:nowrap;justify-content:center"></div><div data-m style="font-family:${MONO};font-size:1em;color:${DIM}"></div></div>`, center);
      return { play: once(async () => { const k = i++ % 4, t = remake(q("[data-t]"), W[k]); q("[data-m]").textContent = `mode: "${MD[k]}"`; await M().kinetic(t, { mode: MD[k], radius: big ? 5.5 : 3.6 }); await wait(0.5); }) }; } });

  add({ id: "color-wave", name: "Colour Wave", cat: "Text", from: "Vaulton Launch · Invois App", desc: "Letters rise out of a blur in an accent colour, then settle into the text colour. Also steps by word.",
    code: `Shaderfield.motion.colorWave(el, { from: "#0ea5e9", stagger: 0.035 });\nShaderfield.motion.colorWave(el, { by: "word", from: "#0ea5e9" });`,
    build(el, big) { let n = 0; const q = stage(el, big, `<div data-t style="font-size:4em;${H1}white-space:nowrap;justify-content:center"></div>`, center);
      return { play: once(async () => { const w = n++ % 2, t = remake(q("[data-t]"), w ? "A new motion kit" : "Worlds to build?"); await M().colorWave(t, w ? { by: "word", from: ACC } : { from: ACC }); await wait(0.4); }) }; } });

  add({ id: "converge", name: "Echo Converge", cat: "Text", from: "Vaulton Launch", desc: "Two faint copies above and below slide into the word as it sharpens.",
    code: `Shaderfield.motion.converge(el, { gap: 0.92, ghost: 0.16 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:7em;${H1}">Meet</div>`, center);
      return { play: once(() => M().converge(q("[data-t]"), { ghostColor: ACC, ghost: 0.3 })) }; } });

  add({ id: "slot-roll", name: "Slot Roll", cat: "Text", from: "Vaulton Launch", desc: "Words roll through a slot that resizes to fit each one, with faint echoes as it lands.",
    code: `Shaderfield.motion.slotRoll(el, ["dynamic", "flexible", "adaptive", "fastest"], { hold: 0.8 });`,
    build(el, big) { const q = stage(el, big, `<div style="font-size:${big ? 4.2 : 3.4}em;font-weight:500;letter-spacing:-0.03em;white-space:nowrap;display:flex;align-items:center;line-height:1.15em"><span style="display:block;height:1.15em">the&nbsp;</span><span data-s style="color:${ACC}"></span></div>`, center);
      return loopDemo(() => M().slotRoll(q("[data-s]"), ["dynamic", "flexible", "adaptive", "fastest"])); } });

  add({ id: "split-tone", name: "Split Tone", cat: "Text", from: "Invois Reveal", desc: "Letters light up from the edges inward, then a second colour sweeps through the line from right to left.",
    code: `Shaderfield.motion.splitTone(el, {\n  colors: ["#0ea5e9", "#f2f2f4"],  // swept colour, starting colour\n  from: 1.05, to: -0.05, soft: 0.05, duration: 1.4\n});`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:${big ? 2.7 : 1.7}em;font-weight:600;letter-spacing:-0.03em;line-height:1.2;white-space:nowrap">The beginning of something new</div>`, center);
      return { play: once(async () => { await M().splitTone(q("[data-t]"), { colors: [ACC, INK], from: 1.05, to: -0.05, soft: 0.05, duration: 1.4 }); await wait(0.6); }) }; } });

  add({ id: "word-trail", name: "Word Trail", cat: "Text", from: "Gridd Launch", desc: "Words land one by one and the earlier ones dim back, so the eye follows the newest.",
    code: `Shaderfield.motion.wordTrail(el, { stagger: 0.24, dim: 0.4, keep: 2 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:2.4em;font-weight:500;letter-spacing:-0.02em;justify-content:center;max-width:80%;line-height:1.3">as the need to use electric cars becomes the norm</div>`, center);
      return { play: once(async () => { await M().wordTrail(q("[data-t]"), { stagger: 0.2 }); await wait(0.6); }) }; } });

  add({ id: "marquee", name: "Marquee Light", cat: "Text", from: "Gridd Launch · Vaulton Launch", desc: "An oversized line drifts sideways while its letters brighten one after another.",
    code: `Shaderfield.motion.marquee(el, { distance: -0.6, duration: 2.6, dim: 0.18 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="position:absolute;left:0.5em;top:50%;margin-top:-0.55em;font-size:10em;font-weight:500;letter-spacing:-0.04em;line-height:1.1;white-space:nowrap">every investment is worthwhile</div>`);
      return { play: once(async () => { await M().marquee(q("[data-t]"), { duration: 2.6, distance: -0.62, stagger: 0.06 }); await wait(0.4); }) }; } });

  add({ id: "underline-cycle", name: "Underline Cycle", cat: "Text", from: "Oncheck Brand Animation", desc: "Value words take turns. Each one's underline draws in, then retracts to the right as it leaves.",
    code: `Shaderfield.motion.underlineCycle(el, ["Crafted.", "Bold.", "Yours."], { color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:5.4em;font-weight:600;letter-spacing:-0.04em"></div>`, center);
      return loopDemo(() => M().underlineCycle(q("[data-t]"), ["Crafted.", "Bold.", "Yours."], { color: ACC, thickness: "0.035em", width: "1.6em" })); } });

  add({ id: "pill-words", name: "Pill Words", cat: "Text", from: "Gridd Launch", desc: "An outlined pill opens and the words grow into it one at a time.",
    code: `Shaderfield.motion.pillWords(el, { stagger: 0.35 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:1.7em">don’t have the resources</div>`, center);
      return { play: once(async () => { await M().pillWords(q("[data-t]"), { color: "rgba(242,242,244,0.6)" }); await wait(0.6); }) }; } });

  add({ id: "square-reveal", name: "Square Reveal", cat: "Text", from: "Corporate Presentation", desc: "A solid square pops in at the right and slides left, unmasking the title behind it.",
    code: `Shaderfield.motion.squareReveal(title, { color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:2.6em;${H1}text-align:center;white-space:pre;padding:0 0.2em">To present your\ncompany in a new light</div>`, center);
      return { play: once(() => M().squareReveal(q("[data-t]"), { color: ACC })) }; } });

  add({ id: "center-split", name: "Centre Split", cat: "Text", from: "Gridd Launch", desc: "The middle letter stands up, then the word opens outward from it.",
    code: `Shaderfield.motion.centerSplit(wordmark, { duration: 0.45 });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="font-size:${big ? 6 : 4.6}em;font-weight:700;letter-spacing:-0.045em;line-height:1.15;white-space:nowrap">shaderfield</div>`, center);
      return { play: once(async () => { await M().centerSplit(q("[data-t]")); await wait(0.5); }) }; } });

  add({ id: "typewriter", name: "Typewriter", cat: "Text", from: "Onne · Vindora · Echoform", desc: "Plain typing behind a blinking caret, for prompts, form fields and drafts.",
    code: `Shaderfield.motion.typewriter(field, { cps: 30, caretColor: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div style="width:min(26em,82%);padding:1.2em 1.4em;border-radius:1em;background:${PANEL};outline:1px solid ${LINE};font-size:1.45em;line-height:1.4;min-height:4.6em;box-sizing:border-box"><span data-t>Clear layout and fast turnaround. The comparison table makes the plans easy to read.</span></div>`, center);
      return { play: once(() => M().typewriter(q("[data-t]"), { cps: 38, caretColor: ACC })) }; } });

  add({ id: "caption-pop", name: "Caption Pop", cat: "Text", from: "Vindora Launch", desc: "Subtitle words pop in one at a time. The word being spoken sits on an accent pill.",
    code: `Shaderfield.motion.captions(el, "Spring, but louder.", { accent: "#0ea5e9", per: 0.3 });`,
    build(el, big) { const q = stage(el, big, `<div style="position:absolute;inset:10% 14%;border-radius:1em;background:${tileBg(4)};display:flex;align-items:flex-end;justify-content:center;padding-bottom:1.6em;box-sizing:border-box"><div data-t style="font-size:2.6em;font-weight:700;letter-spacing:-0.02em;max-width:92%"></div></div>`);
      return { play: once(async () => { await M().captions(q("[data-t]"), "Spring, but louder.", { accent: ACC, ink: "#09090b", pill: INK, text: "#09090b" }); await wait(0.6); }) }; } });

  add({ id: "rule-list", name: "Rule List", cat: "Text", from: "Oncheck Brand Book", desc: "Rows rise out of a blur while a hairline draws under each one.",
    code: `Shaderfield.motion.ruleList(list, { stagger: 0.14 });`,
    build(el, big) { const rows = ["The brand", "Personality and voice", "Logo", "Colour", "Typography"];
      const q = stage(el, big, `<div data-l style="width:min(24em,80%);display:flex;flex-direction:column">${rows.map((t, i) => `<div style="display:flex;align-items:baseline;gap:1.6em;padding:0.5em 0"><span style="font-family:${MONO};font-size:0.8em;color:${DIM}">0${i + 1}</span><span style="font-size:1.5em;font-weight:500;letter-spacing:-0.02em">${t}</span></div>`).join("")}</div>`, center);
      return { play: once(() => M().ruleList(q("[data-l]"), { color: INK, opacity: 0.22 })) }; } });

  add({ id: "strike", name: "Strike Through", cat: "Text", from: "Oncheck Brand Book", desc: "A line draws across the text, straight through or as a diagonal cross-out.",
    code: `Shaderfield.motion.strike(el, { color: "#0ea5e9" });\nShaderfield.motion.strike(card, { angle: 45 });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:0.8em;font-size:1.6em;color:${MUTE}">${["You NEED this dress!!", "Shop now before it’s gone.", "Best-selling must-have maxi."].map(t => `<span data-k>${t}</span>`).join("")}</div>`, center);
      return { play: once(async () => { const ks = [...el.querySelectorAll("[data-k]")]; ks.forEach(k => k.querySelectorAll("[data-sf-strike]").forEach(n => n.remove())); await wait(0.2); await Promise.all(ks.map((k, i) => M().strike(k, { delay: i * 0.25, color: ACC }))); await wait(0.5); }) }; } });

  add({ id: "odometer", name: "Odometer", cat: "Interface", from: "Echoform · Kinetik", desc: "A count rolls to its next value. The old number blurs up and out as the new one rises in.",
    code: `const votes = Shaderfield.motion.odometer(el, { value: 47 });\nvotes.set(48);`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;align-items:center;gap:1.2em;padding:1em 1.2em;border-radius:1em;background:${PANEL};outline:1px solid ${LINE}"><div data-b style="width:4.4em;height:4.4em;border-radius:0.9em;background:${BG2};outline:1.5px solid rgba(242,242,244,0.14);display:flex;flex-direction:column;align-items:center;justify-content:center"><span data-a style="font-size:1em;font-weight:700;color:${MUTE}">▲</span><span data-n style="font-size:1.6em;font-weight:600"></span></div><div><div style="font-size:1.45em;font-weight:600;letter-spacing:-0.02em">Bulk export to CSV</div><div style="color:${MUTE};margin-top:0.3em">Requested by Northwind and 46 more</div></div></div>`, center);
      const od = M().odometer(q("[data-n]"), { value: 47 });
      return { play: once(async () => { const b = q("[data-b]"), v = od.value() >= 52 ? 47 : od.value() + 1; M().play(0.22, t => (b.style.transform = `scale(${(1 - 0.12 * Math.sin((Math.PI * t) / 0.22)).toFixed(3)})`)); b.style.outlineColor = ACC; q("[data-a]").style.color = ACC; await od.set(v); await wait(0.7); }), stop: od }; } });

  add({ id: "dot-morph", name: "Dot Morph", cat: "Interface", from: "Echoform · Kinetik", desc: "A dot of colour stretches into the pill behind a label, and the label flips to ink.",
    code: `Shaderfield.motion.dotMorph(tag, { color: "#0ea5e9", ink: "#09090b" });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="display:flex;align-items:center;gap:0.6em;padding:0 1.5em;height:3em;font-size:2em;font-weight:500;letter-spacing:-0.02em;white-space:nowrap">Export<span style="font-family:${MONO};font-size:0.7em;opacity:0.6">48</span></div>`, center);
      return { play: once(async () => { await M().dotMorph(q("[data-t]"), { color: ACC, ink: "#09090b" }); await wait(0.6); }) }; } });

  add({ id: "toast-stack", name: "Toast Stack", cat: "Interface", from: "Echoform · Kinetik", desc: "Notifications land stacked behind each other, then fan out into a list.",
    code: `<div id="toasts" style="position:relative;height:340px">\n  <div>Shipped: Bulk export</div> …\n</div>\n\nShaderfield.motion.toastStack(toasts, { stagger: 0.18 });`,
    build(el, big) { const ts = [["Shipped: Bulk export", "Linked to 48 requests"], ["48 customers notified", "Release note sent"], ["Northwind replied", "“This saves us an hour a week.”"]];
      const q = stage(el, big, `<div data-s style="position:relative;width:min(24em,80%);height:86%"></div>`, center);
      return { play: once(async () => { const s = q("[data-s]"); s.innerHTML = ts.map(([a, b]) => `<div style="display:flex;align-items:center;gap:0.9em;padding:0.8em 1em;border-radius:0.9em;background:${BG2};outline:1px solid ${LINE};box-shadow:0 1em 2em rgba(0,0,0,0.4)"><span style="flex:none;width:1.9em;height:1.9em;border-radius:50%;outline:1.5px solid ${ACC};display:flex;align-items:center;justify-content:center;color:${ACC};font-weight:700">✓</span><div><div style="font-weight:600;font-size:1.1em">${a}</div><div style="color:${MUTE};margin-top:0.2em">${b}</div></div></div>`).join(""); if (!big) s.style.fontSize = "0.85em"; await M().toastStack(s, { gap: big ? 14 : 6, peek: big ? 16 : 8 }); await wait(1); }) }; } });

  add({ id: "prompt-send", name: "Prompt Send", cat: "Interface", from: "Echoform · Kinetik · Vindora", desc: "A request types into a composer, the send button lights and is pressed, the box rises and the reply follows.",
    code: `Shaderfield.motion.promptSend(stage, {\n  text: "Build a coverflow carousel", color: "#0ea5e9",\n  reply: "Agent is building your carousel",\n  steps: ["read   examples/coverflow", "write  Carousel.tsx"]\n});`,
    build(el, big) { stage(el, big, "", `font-size:${big ? 20 : 11}px;`);
      return { play: once(async () => { await M().promptSend(el, { text: "Build a coverflow carousel", color: ACC, background: PANEL, border: "rgba(242,242,244,0.14)", reply: "● Agent is building your carousel", steps: ["read   examples/coverflow", "write  components/Carousel.tsx", "add    drag + snap"], cps: 26 }); await wait(0.8); }) }; } });

  add({ id: "coverflow", name: "Coverflow", cat: "Interface", from: "Kinetik Plus", desc: "Cards fan out in 3D around the one in focus and glide when it changes.",
    code: `const flow = Shaderfield.motion.coverflow(el, ["a.jpg", "b.jpg", "c.jpg", "#0ea5e9"], { hold: 1.4 });\nflow.next();`,
    build(el, big) { stage(el, big, ""); const s = big ? 0.66 : 0.34; return loopDemo(() => M().coverflow(el, Array.from({ length: 7 }, (_, i) => tileBg(i)), { width: 300 * s, height: 380 * s, spread: 200 * s, tail: 70 * s, rotate: 48, radius: big ? 12 : 8, hold: 1.4 })); } });

  add({ id: "card-drift", name: "Card Drift", cat: "Interface", from: "Kinetik Plus", desc: "A deck of cards turned in 3D drifts along a diagonal, endlessly.",
    code: `Shaderfield.motion.cardDrift(el, ["a.jpg", "b.jpg", "c.jpg"], { rate: 1.8, rotate: -48 });`,
    build(el, big) { stage(el, big, ""); const s = big ? 0.6 : 0.3; return loopDemo(() => M().cardDrift(el, Array.from({ length: 9 }, (_, i) => tileBg(i)), { width: 300 * s, height: 400 * s, dx: 100 * s, dy: -60 * s, dz: -150 * s, rate: 1.2, radius: big ? 14 : 8 })); } });

  add({ id: "shared-morph", name: "Shared Morph", cat: "Interface", from: "Kinetik · Vindora · Gridd", desc: "An open card glides and resizes into its slot in the grid while its details fold away.",
    code: `await Shaderfield.motion.morph(modal, gridSlot, { duration: 0.6 });`,
    build(el, big) { const q = stage(el, big, `<div data-g style="position:absolute;inset:12% 18%;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:0.8em">${[0, 1, 2, 3].map(i => `<div style="border-radius:0.8em;background:${tileBg(i + 1)}"></div>`).join("")}</div><div data-m style="position:absolute;overflow:hidden;background:${BG2};box-shadow:0 2em 5em rgba(0,0,0,0.6)"><div data-i style="background:${tileBg(1)}"></div><div data-x style="padding:${big ? "0.8em 1em" : "0.6em 0.7em"}"><div style="font-size:1.4em;font-weight:600;letter-spacing:-0.02em;white-space:nowrap">Shared layout</div><div style="color:${MUTE};margin-top:0.3em;${big ? "" : "display:none"}">One element, two states.</div></div></div>`);
      const m = q("[data-m]"), img = q("[data-i]"), tx = q("[data-x]"), ks = [...q("[data-g]").children];
      const open = () => { Object.assign(m.style, { left: "30%", top: "7%", width: "40%", height: "86%", borderRadius: "0.8em" }); img.style.height = big ? "64%" : "56%"; tx.style.opacity = 1; ks.forEach((k, i) => (k.style.opacity = i ? 0.25 : 0)); }; open();
      return { play: once(async () => { open(); await wait(0.5); const h0 = big ? 64 : 56; M().play(0.6, t => { const k = M().ease.inOut(t / 0.6); img.style.height = h0 + (100 - h0) * k + "%"; tx.style.opacity = (1 - Math.min(1, k * 2.5)).toFixed(3); ks.forEach((c, i) => i && (c.style.opacity = (0.25 + 0.75 * k).toFixed(3))); });
        await M().morph(m, ks[0]); await wait(1.2); }) }; } });

  add({ id: "card-flip", name: "Card Flip", cat: "Interface", from: "Vaulton Product", desc: "The card turns edge-on and comes back showing its other face.",
    code: `<div id="card"><div>front</div><div style="display:none">back</div></div>\n\nawait Shaderfield.motion.flipCard(card);\nShaderfield.motion.flipCard(card, { back: false });`,
    build(el, big) { const q = stage(el, big, `<div data-c style="width:12em;height:15em"><div style="height:100%;border-radius:1em;background:${PANEL};outline:1px solid ${LINE};overflow:hidden"><div style="height:52%;background:${tileBg(1)}"></div><div style="padding:0.9em 1.1em"><div style="font-family:${MONO};font-size:0.7em;color:${MUTE};letter-spacing:0.1em">REAL ESTATE</div><div style="font-size:1.5em;font-weight:600;letter-spacing:-0.02em;margin-top:0.2em">Harbor Tower</div><div style="font-family:${MONO};font-size:1.15em;margin-top:0.5em">$48,000,000</div></div></div><div style="display:none;height:100%"><div style="height:100%;border-radius:1em;background:${PANEL};outline:1.5px solid ${ACC};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.8em"><div style="width:6em;height:6em;border-radius:50%;border:0.4em solid ${ACC};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-weight:700"><span style="font-size:1.7em">HRB</span></div><div style="font-weight:600;font-size:1.2em">Harbor Tower</div><div style="font-family:${MONO};color:${MUTE}">40,000 units</div></div></div></div>`, center);
      return { play: once(async () => { const c = q("[data-c]"); await M().flipCard(c); await wait(0.9); await M().flipCard(c, { back: false }); }) }; } });

  add({ id: "progress-button", name: "Progress Button", cat: "Interface", from: "Vaulton Product", desc: "The button squeezes, fills with progress under a busy label, then pops into a completed state as its check draws in.",
    code: `await Shaderfield.motion.progressButton(button, { busy: "Publishing…", done: "Published", duration: 0.8 });\nShaderfield.motion.progressButton(button, { reset: true });`,
    build(el, big) { const q = stage(el, big, `<div data-b style="padding:0 1.8em;height:3.2em;border-radius:999px;background:${INK};color:#09090b;font-size:1.4em;font-weight:600;display:flex;align-items:center;white-space:nowrap">Publish</div>`, center);
      return { play: once(async () => { const b = q("[data-b]"); await M().progressButton(b, { reset: true }); await wait(0.25); await M().progressButton(b, { busy: "Publishing…", done: "Published", duration: 0.9, doneColor: ACC, doneInk: "#09090b" }); await wait(1.1); return M().progressButton(b, { reset: true }); }) }; } });

  add({ id: "live-feed", name: "Live Feed", cat: "Interface", from: "Vaulton Product", desc: "New rows push in at the top while the older ones slide down and dim.",
    code: `Shaderfield.motion.liveFeed(list, rowsHtml, { interval: 0.66, max: 5 });`,
    build(el, big) { const rows = [["Lisbon", 12], ["Singapore", 40], ["Dubai", 250], ["London", 8], ["Toronto", 30], ["Zurich", 1200], ["São Paulo", 20], ["Seoul", 90]].map(([c, u]) => `<span style="flex:none;width:1.3em;height:1.3em;border-radius:50%;border:2px solid ${ACC};box-sizing:border-box"></span><span style="font-weight:600">${c}</span><span style="margin-left:auto;font-family:${MONO};color:${MUTE}">+${u.toLocaleString("en-US")} units</span>`);
      const q = stage(el, big, `<div data-f style="width:min(24em,80%);height:${big ? 280 : 150}px;font-size:1.2em"></div>`, center);
      return loopDemo(() => M().liveFeed(q("[data-f]"), rows, { rowHeight: big ? 52 : 30, interval: 0.7 })); } });

  add({ id: "face-scan", name: "Face Scan", cat: "Interface", from: "Invois App Launch", desc: "A tick ring fills while a scanline sweeps a face glyph, then it folds into a filled check.",
    code: `await Shaderfield.motion.faceScan(el, { size: 200, color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-f></div>`, center); return { play: once(async () => { await M().faceScan(q("[data-f]"), { size: big ? 260 : 130, color: ACC, ink: INK, track: "#26262c" }); await wait(0.6); }) }; } });

  add({ id: "coin-pill", name: "Coin Pill", cat: "Interface", from: "Invois App Launch", desc: "A currency coin pops in, a pill slides out of it and the country name types in.",
    code: `Shaderfield.motion.coinPill(el, { symbol: "₦", code: "NGN", label: "Nigeria", color: "#0ea5e9" });`,
    build(el, big) { const mk = [["₦", "NGN", "Nigeria"], ["₵", "GHS", "Ghana"], ["KSh", "KES", "Kenya"]]; let i = 0;
      const q = stage(el, big, `<div data-p style="font-size:${big ? 2.4 : 1.5}em"></div>`, center);
      return { play: once(async () => { const [symbol, code, label] = mk[i++ % 3]; await M().coinPill(q("[data-p]"), { symbol, code, label, color: ACC, pill: INK, ink: "#09090b" }); await wait(0.8); }) }; } });

  add({ id: "streak-dots", name: "Streak Dots", cat: "Interface", from: "Onne Launch", desc: "A row of day dots fills with colour one by one, each with a small pop.",
    code: `Shaderfield.motion.streak(el, { labels: ["M", "T", "W", "T", "F"], color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-s style="font-size:${big ? 1.7 : 1.15}em"></div>`, center);
      return { play: once(async () => { await M().streak(q("[data-s]"), { color: ACC, track: "rgba(242,242,244,0.16)", muted: MUTE }); await wait(0.6); }) }; } });

  add({ id: "switch", name: "Switch", cat: "Interface", from: "Vaulton Product · Vindora", desc: "Toggles slide their knobs across as the track fills with colour.",
    code: `Shaderfield.motion.toggle(el, { on: true, color: "#0ea5e9" });`,
    build(el, big) { stage(el, big, `<div style="display:flex;flex-direction:column;gap:1em;font-size:1.3em">${["Verified holders only", "Auto captions", "Weekly digest"].map(l => `<div style="display:flex;align-items:center;gap:0.9em"><span data-s></span><span>${l}</span></div>`).join("")}</div>`, center);
      const ss = [...el.querySelectorAll("[data-s]")]; ss.forEach(s => M().toggle(s, { on: false, duration: 0.01, off: "#2a2a30" }));
      return { play: once(async () => { for (const s of ss) { M().toggle(s, { on: true, color: ACC, off: "#2a2a30" }); await wait(0.3); } await wait(0.9); ss.forEach(s => M().toggle(s, { on: false, color: ACC, off: "#2a2a30" })); await wait(0.3); }) }; } });

  add({ id: "step-list", name: "Step List", cat: "Interface", from: "Gridd Launch", desc: "A dot and an arrow mark the active item and step down the list. The rest stay muted.",
    code: `const steps = Shaderfield.motion.stepList(list, { interval: 0.8, color: "#0ea5e9" });\nsteps.set(2);`,
    build(el, big) { const q = stage(el, big, `<div data-l style="display:flex;flex-direction:column;gap:0.7em;font-size:2.4em;font-weight:500;letter-spacing:-0.02em">${["buy", "use", "monetise"].map(w => `<div>${w}</div>`).join("")}</div>`, center);
      return loopDemo(() => M().stepList(q("[data-l]"), { color: ACC, ink: INK, muted: DIM })); } });

  add({ id: "node-map", name: "Node Map", cat: "Interface", from: "Vindora Launch", desc: "Clips pop onto a board, the chosen ones ring up, dotted links draw between them and the rest dim and strike through.",
    code: `Shaderfield.motion.nodeMap(board, clips, {\n  links: [[0, 5, "match cut"], [5, 2, "motion flow"], [2, 7, "beat drop"]],\n  color: "#0ea5e9"\n});`,
    build(el, big) { const P = [[4, 10], [29, 10], [54, 10], [79, 10], [4, 62], [29, 62], [54, 62], [79, 62]];
      const q = stage(el, big, `<div data-b style="position:absolute;inset:8%;border-radius:1em;background:${PANEL};outline:1px solid ${LINE};background-image:radial-gradient(rgba(242,242,244,0.08) 1.5px, transparent 2px);background-size:1.6em 1.6em">${P.map(([x, y], i) => `<div data-n style="position:absolute;left:${x}%;top:${y}%;width:17%;height:26%;border-radius:0.6em;background:${tileBg(i)};color:#fff;font-family:${MONO};font-size:0.8em;padding:0.4em 0.5em;box-sizing:border-box;opacity:0">clip_0${i + 1}</div>`).join("")}</div>`);
      return { play: once(async () => { const b = q("[data-b]"); await M().nodeMap(b, b.querySelectorAll("[data-n]"), { links: [[0, 5, "match cut"], [5, 2, "motion flow"], [2, 7, "beat drop"]], color: ACC, width: big ? 4 : 2.5, labelSize: big ? "0.85em" : "0.75em" }); await wait(0.8); }) }; } });

  add({ id: "drag-swap", name: "Drag Swap", cat: "Interface", from: "Vindora Launch", desc: "A card lifts with a tilt and a shadow, travels to another slot while that card glides back, and the two trade places.",
    code: `await Shaderfield.motion.dragSwap(cardD, cardB);`,
    build(el, big) { stage(el, big, `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8em;width:min(24em,78%)">${["Opener", "Close-up", "City", "Drop"].map((t, i) => `<div data-k style="padding:0.55em;border-radius:0.8em;background:${BG2};outline:1px solid ${LINE}"><div style="height:3.2em;border-radius:0.5em;background:${tileBg(i + 2)};color:#fff;font-weight:700;padding:0.35em 0.55em;box-sizing:border-box">${i + 1}</div><div style="font-weight:600;margin-top:0.45em">${t}</div></div>`).join("")}</div>`, center);
      return { play: once(async () => { const ks = [...el.querySelectorAll("[data-k]")]; await M().dragSwap(ks[3], ks[1]); await wait(0.6); }) }; } });

  add({ id: "waveform", name: "Waveform", cat: "Interface", from: "Vindora Launch", desc: "Bars grow up out of a line, then a playhead sweeps through and colours them.",
    code: `Shaderfield.motion.waveform(el, { bars: 46, color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div style="width:min(28em,84%);display:flex;flex-direction:column;gap:1em"><div style="display:flex;gap:0.5em">${["Warm", "Energetic", "Calm"].map((v, i) => `<span style="flex:1;text-align:center;padding:0.6em 0;border-radius:2em;background:${i === 1 ? ACC : BG2};color:${i === 1 ? "#09090b" : INK};font-weight:600;font-size:0.95em;white-space:nowrap">${v}</span>`).join("")}</div><div data-w style="height:${big ? 110 : 60}px"></div></div>`, center);
      return loopDemo(() => M().waveform(q("[data-w]"), { color: ACC, track: "rgba(242,242,244,0.18)", bars: big ? 46 : 30, gap: big ? "6px" : "4px" })); } });

  add({ id: "swatch-rise", name: "Swatch Rise", cat: "Interface", from: "Oncheck Brand Book · Gridd", desc: "Palette columns rise from below one after another, then their names and values fade in.",
    code: `Shaderfield.motion.swatches(el, [\n  { color: "#09090b", name: "Ink", ratio: 34 },\n  { color: "#0ea5e9", name: "Accent", ratio: 18, ink: "#09090b" }\n]);`,
    build(el, big) { const q = stage(el, big, `<div data-s style="position:absolute;inset:0;font-size:${big ? 1.4 : 0.85}em"></div>`);
      return { play: once(async () => { await M().swatches(q("[data-s]"), [{ color: "#09090b", name: "Ink", ratio: 30, ink: INK, hex: "#09090B" }, { color: BG2, name: "Graphite", ratio: 22, ink: INK }, { color: ACC, name: "Accent", ratio: 18, ink: "#09090b" }, { color: ACC2, name: "Mist", ratio: 15, ink: "#09090b" }, { color: INK, name: "Paper", ratio: 15, ink: "#09090b" }]); await wait(0.5); }) }; } });

  add({ id: "tile-pop", name: "Tile Pop", cat: "Interface", from: "Corporate Presentation", desc: "Photo tiles pop up from small with a tint that clears. Name tiles fill top-down in steps and their text fades in.",
    code: `<div id="grid">\n  <div><img …></div>\n  <div data-fill>Adam Jordan</div>\n</div>\n\nShaderfield.motion.tilePop(grid, { color: "#0ea5e9", tint: "#0ea5e9" });`,
    build(el, big) { const nm = ["Adam Jordan", "Lidia Sanches", "Sam Adams", "Mark Chen", "Nora Lind", "Adam Kun"]; let cells = "";
      for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) cells += (r + c) % 2 === 0 ? `<div style="background:${tileBg(r * 6 + c)}"></div>` : `<div data-fill style="color:#09090b;padding:0.6em;font-weight:500;font-size:${big ? 1.05 : 0.7}em;line-height:1.1"><div>${nm[(r * 6 + c) >> 1].replace(" ", "<br>")}</div></div>`;
      const q = stage(el, big, `<div data-g style="position:absolute;inset:14% 5%;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:1fr 1fr">${cells}</div>`);
      return { play: once(async () => { await M().tilePop(q("[data-g]"), { color: ACC, tint: ACC }); await wait(0.6); }) }; } });

  add({ id: "timeline-draw", name: "Timeline Draw", cat: "Interface", from: "Corporate Presentation", desc: "The rule draws across, stems grow to each milestone, the boxes open and the copy settles in.",
    code: `Shaderfield.motion.timeline(el, [\n  { x: 0.14, year: "1987", text: "The idea is born." },\n  { x: 0.38, year: "1989", text: "First office opens." }\n], { color: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="width:88%;height:80%;font-size:${big ? 1.15 : 0.75}em;color:${MUTE}"></div>`, center);
      return { play: once(async () => { await M().timeline(q("[data-t]"), [{ x: 0.12, year: "1987", text: "The idea is born." }, { x: 0.37, year: "1989", text: "First office opens." }, { x: 0.62, year: "2001", text: "Two new offices." }, { x: 0.87, year: "2008", text: "A million customers." }], { color: ACC, line: "rgba(242,242,244,0.3)", labelWidth: "7em" }); await wait(0.6); }) }; } });

  add({ id: "flicker-on", name: "Flicker On", cat: "Interface", from: "Corporate Presentation", desc: "Tiles switch on in a scattered order, each stepping up in a few hard flickers, as the wall settles back.",
    code: `Shaderfield.motion.flickerIn(wall.children, { spread: 0.8, steps: 4 });`,
    build(el, big) { const th = `<div style="aspect-ratio:16/10;background:${BG2};outline:1px solid ${LINE};position:relative"><i style="position:absolute;left:10%;top:16%;width:12%;height:14%;background:${ACC}"></i><i style="position:absolute;left:28%;top:18%;width:40%;height:9%;background:rgba(242,242,244,0.5)"></i><i style="position:absolute;left:10%;top:46%;width:60%;height:5%;background:rgba(242,242,244,0.16)"></i><i style="position:absolute;left:10%;top:60%;width:46%;height:5%;background:rgba(242,242,244,0.16)"></i></div>`;
      const q = stage(el, big, `<div data-w style="position:absolute;inset:-12%;display:grid;grid-template-columns:repeat(6,1fr);gap:0.8em;align-content:center">${th.repeat(36)}</div>`);
      return { play: once(async () => { const w = q("[data-w]"); M().play(2, t => (w.style.transform = `scale(${(1.18 - 0.18 * M().ease.out(t / 2)).toFixed(4)})`)); await M().flickerIn(w.children, { spread: 0.9 }); await wait(1.2); }) }; } });

  add({ id: "candles", name: "Candles", cat: "Interface", from: "Vaulton Launch", desc: "A candlestick chart wipes in from the left.",
    code: `Shaderfield.motion.candles(chart, { count: 30, duration: 1.3 });`,
    build(el, big) { const q = stage(el, big, `<div style="width:min(30em,86%);display:flex;flex-direction:column;gap:0.8em"><div style="display:flex;align-items:center;gap:0.8em"><span style="font-weight:600;font-size:1.4em;letter-spacing:-0.02em">HRB / USDC</span><span style="font-weight:600;color:#22c58b;background:#22c58b1f;border-radius:0.4em;padding:0.2em 0.5em">+6.7%</span></div><div data-c style="height:${big ? 220 : 110}px;border-top:1px solid ${LINE};border-bottom:1px solid ${LINE}"></div></div>`, center);
      return { play: once(async () => { await M().candles(q("[data-c]"), { count: big ? 30 : 22 }); await wait(0.6); }) }; } });

  add({ id: "photo-flicker", name: "Photo Flicker", cat: "Interface", from: "Gridd Launch", desc: "A frame opens and flicks through photos, then tints, collapses into a pill and turns.",
    code: `Shaderfield.motion.photoFlicker(frame, ["a.jpg", "b.jpg", "c.jpg", "d.jpg"], { tint: "#0ea5e9" });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;align-items:center;gap:0.5em;font-size:${big ? 2.6 : 1.7}em;font-weight:500;letter-spacing:-0.02em;white-space:nowrap"><span>to</span><div data-f style="flex:none;width:7em;height:4.6em"></div><span>all</span></div>`, center);
      return { play: once(async () => { await M().photoFlicker(q("[data-f]"), [0, 2, 4, 6].map(i => tileBg(i)), { tint: ACC }); await wait(0.6); }) }; } });

  add({ id: "blinds", name: "Blinds", cat: "Transitions", from: "Bllind Launch", desc: "Horizontal bands close from their centre lines in a ragged order, the scene swaps, and they open again.",
    code: `Shaderfield.motion.blinds(stage, { bands: 12, color: "#0ea5e9", onSwap: () => showNext() });`,
    build(el, big) { const q = stage(el, big, scene("a", "Hire on skill.", BG1, INK) + scene("b", "Bias out.", ACC, "#09090b", true, 5.6)); const flip = flipB(q);
      return { play: once(async () => { const toB = q("[data-b]").style.visibility === "hidden"; q("[data-b]").style.background = ACC; await M().blinds(el, { color: toB ? ACC : BG1, onSwap: flip }); await wait(0.5); }) }; } });

  add({ id: "column-rise", name: "Column Rise", cat: "Transitions", from: "Corporate Presentation", desc: "Stepped columns of colour rise to cover the frame, the scene swaps, then they retreat upward.",
    code: `Shaderfield.motion.columnWipe(stage, { cols: 16, color: "#0ea5e9", onSwap: () => showNext() });\n// mode: "both" | "in" | "out"`,
    build(el, big) { const q = stage(el, big, swap2("A step into<br>the digital world", "Present your<br>company")); const flip = flipB(q);
      return { play: once(async () => { await M().columnWipe(el, { color: ACC, background: ACC, onSwap: flip }); await wait(0.5); }) }; } });

  add({ id: "block-wipe", name: "Block Wipe", cat: "Transitions", from: "Corporate Presentation", desc: "A grid of blocks fills from one corner, the scene swaps, and the blocks clear in the same direction.",
    code: `Shaderfield.motion.blockWipe(stage, { from: "tr", color: "#0ea5e9", onSwap: () => showNext() });\n// from: "tr" | "tl" | "br" | "bl" | "r" | "l"`,
    build(el, big) { const q = stage(el, big, swap2("Our team", "Our history")); const flip = flipB(q); let n = 0;
      return { play: once(async () => { await M().blockWipe(el, { color: ACC, from: ["tr", "r", "bl"][n++ % 3], onSwap: flip }); await wait(0.5); }) }; } });

  add({ id: "doors", name: "Doors", cat: "Transitions", from: "Corporate Presentation", desc: "Two panels slide in from the sides with ragged edges, meet in the middle for the swap, then part.",
    code: `Shaderfield.motion.doors(stage, { color: "#0ea5e9", onSwap: () => showNext() });`,
    build(el, big) { const q = stage(el, big, swap2("Achievements", "Milestones")); const flip = flipB(q);
      return { play: once(async () => { await M().doors(el, { color: ACC, onSwap: flip }); await wait(0.5); }) }; } });

  add({ id: "beam-wipe", name: "Beam Wipe", cat: "Transitions", from: "Invois Reveal · Corporate Presentation", desc: "A bundle of slanted beams sweeps across. The next scene is revealed behind its trailing edge.",
    code: `Shaderfield.motion.beamWipe(stage, { next: nextScene, angle: 21, duration: 1.2 });`,
    build(el, big) { const q = stage(el, big, scene("s", "March 24th", BG1, INK) + scene("s", "Coming soon", BG2, INK, true)); let cur = 0;
      const cs = () => [ACC, `color-mix(in srgb, ${ACC} 70%, #000)`, `color-mix(in srgb, ${ACC} 65%, #fff)`, `color-mix(in srgb, ${ACC} 80%, #000)`, ACC, ACC2];
      return { play: once(async () => { const ss = [...el.querySelectorAll("[data-s]")], a = ss[cur], b = ss[1 - cur]; a.style.zIndex = 1; b.style.zIndex = 2; b.style.visibility = ""; await M().beamWipe(el, { next: b, colors: cs(), backing: "rgba(9,9,11,0.85)" }); a.style.visibility = "hidden"; cur = 1 - cur; await wait(0.5); }) }; } });

  add({ id: "mark-expand", name: "Mark Expand", cat: "Transitions", from: "Echoform · Kinetik Plus", desc: "The logo mark grows until it fills the frame with its colour, ready for the next scene.",
    code: `await Shaderfield.motion.markExpand(mark, { stage, keep: true });`,
    build(el, big) { const q = stage(el, big, `<div data-b style="position:absolute;inset:0;background:${ACC};color:#09090b;font-size:7em;font-weight:700;letter-spacing:-0.055em;line-height:0.88;padding:0.15em 0.2em;box-sizing:border-box">Live<br>insights</div><div data-a style="position:absolute;inset:0;${center}gap:0.9em;background:${BG1}"><span data-m style="width:3.6em;height:3.6em;border-radius:1em;background:${ACC}"></span><span style="font-size:3.6em;${H1}">Shaderfield</span></div>`);
      return { play: once(async () => { const a = q("[data-a]"), b = q("[data-b]"), m = q("[data-m]"); a.style.visibility = ""; m.style.background = b.style.background = ACC; await wait(0.3); const f = await M().markExpand(m, { stage: el, keep: true }); a.style.visibility = "hidden"; f.remove(); await wait(1.2); }) }; } });

  add({ id: "circle-flood", name: "Circle Flood", cat: "Transitions", from: "Onne · Vindora · Invois App", desc: "A disc of colour bursts out of the pressed button until it covers the frame.",
    code: `Shaderfield.motion.circleFlood(stage, { origin: button, color: "#0ea5e9", onSwap: () => showEndCard() });\n// next: el — the next scene follows inside the disc`,
    build(el, big) { const q = stage(el, big, `<div data-a style="position:absolute;inset:0;${center}background:${BG1}"><div data-btn style="padding:0.9em 1.6em;border-radius:999px;background:${ACC};color:#09090b;font-weight:600;font-size:1.35em">Share with the team</div></div><div data-b style="position:absolute;inset:0;${center}flex-direction:column;gap:0.3em;background:${ACC};color:#09090b;visibility:hidden"><span style="font-size:4.6em;font-weight:700;letter-spacing:-0.05em">Shaderfield</span><span style="font-size:1.4em;font-weight:500">Motion, every day.</span></div>`);
      return { play: once(async () => { const b = q("[data-b]"), btn = q("[data-btn]"); b.style.visibility = "hidden"; b.style.background = btn.style.background = ACC;
        await new Promise(res => M().clickCursor(el, btn, { color: ACC, size: big ? 28 : 18, linger: 0.1, onClick: () => M().circleFlood(el, { origin: btn, color: ACC, keep: true, duration: 0.7 }).then(f => { b.style.visibility = ""; f.remove(); res(); }) })); await wait(1.4); }) }; } });

  add({ id: "circle-sweep", name: "Circle Sweep", cat: "Transitions", from: "Gridd Launch", desc: "Two large discs sweep in, cover the frame for the swap, then sweep out the other side.",
    code: `Shaderfield.motion.circleSweep(stage, { color: "#0ea5e9", onSwap: () => showNext() });`,
    build(el, big) { const q = stage(el, big, swap2("That’s why", "we built it")); const flip = flipB(q);
      return { play: once(async () => { await M().circleSweep(el, { color: ACC, color2: `color-mix(in srgb, ${ACC} 70%, #000)`, onSwap: flip }); await wait(0.5); }) }; } });

  add({ id: "runway", name: "Runway Wipe", cat: "Transitions", from: "Oncheck Brand Book", desc: "The next page rises from the bottom like a curtain while its content lifts into place.",
    code: `await Shaderfield.motion.runway(nextPage);\nShaderfield.motion.runway(nextPage, { out: true });`,
    build(el, big) { const q = stage(el, big, scene("a", "The house", BG1, INK) + `<div data-b style="position:absolute;inset:0;background:${INK};color:#09090b;clip-path:inset(100% 0 0 0)"><div style="position:absolute;inset:0;${center}font-size:3.4em;${H1}">Made to be kept</div></div>`);
      return { play: once(async () => { const b = q("[data-b]"); await M().runway(b); await wait(1); await M().runway(b, { out: true }); }) }; } });

  add({ id: "whip-pan", name: "Whip Pan", cat: "Transitions", from: "Onne Launch", desc: "One window whips off to the side with a speed blur as the next whips in.",
    code: `await Shaderfield.motion.whip(currentWindow, nextWindow, { direction: "left" });`,
    build(el, big) { const win = (t, rows, off) => `<div data-s style="position:absolute;inset:12% 14%;border-radius:1em;background:${BG2};outline:1px solid ${LINE};padding:1.2em;box-sizing:border-box;box-shadow:0 2em 4em rgba(0,0,0,0.4);${off ? "transform:translateX(200%);" : ""}"><div style="font-weight:600;font-size:1.5em;letter-spacing:-0.02em;margin-bottom:0.8em">${t}</div>${rows.map(([a, v]) => `<div style="display:flex;align-items:center;gap:0.8em;margin-top:0.6em;color:${MUTE}"><span style="flex:1">${a}</span><span style="width:${v * 0.4}%;height:0.5em;border-radius:1em;background:${ACC}"></span></div>`).join("")}</div>`;
      stage(el, big, win("Feedback", [["Pricing page shipped", 70], ["Design review done", 45]]) + win("Q3 goals", [["Self-serve pricing", 82], ["Onboarding in 3 days", 64]], true)); let cur = 0;
      return { play: once(async () => { const ss = [...el.querySelectorAll("[data-s]")]; await M().whip(ss[cur], ss[1 - cur]); cur = 1 - cur; await wait(0.7); }) }; } });

  add({ id: "squeeze", name: "Squeeze", cat: "Transitions", from: "Gridd Launch", desc: "An image between two words pinches down to a sliver and the words close in around it.",
    code: `await Shaderfield.motion.squeeze(photo, { to: 18 });\nShaderfield.motion.squeeze(photo, { open: true });`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;align-items:center;justify-content:center;gap:1.2em;font-size:1.5em;font-weight:500;letter-spacing:-0.02em;white-space:nowrap"><span>the way we</span><div data-i style="width:5em;height:6.5em;border-radius:0.4em;background:${tileBg(2)};flex:none"></div><span>recharge them</span></div>`, center);
      return { play: once(async () => { const i = q("[data-i]"); await wait(0.4); await M().squeeze(i, { to: 10 }); await wait(0.9); await M().squeeze(i, { to: 10, open: true }); }) }; } });

  add({ id: "camera-path", name: "Camera Path", cat: "Transitions", from: "Onne · Vindora", desc: "The camera glides and zooms through a list of stops, holding on each, then pulls back.",
    code: `await Shaderfield.motion.cameraPath(world, [\n  { at: composer, scale: 1.3 },\n  { at: sendButton, scale: 1.6, hold: 0.6 }\n], { back: true });`,
    build(el, big) { const q = stage(el, big, `<div data-w style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:0.8em;padding:1.2em;box-sizing:border-box">${["Triage inbox", "Refactor auth", "Release notes", "Fix flaky test", "Update pricing", "Migrate DB"].map((t, i) => `<div style="background:${PANEL};border-radius:0.6em;padding:0.9em;font-size:1.1em;display:flex;flex-direction:column;justify-content:space-between;outline:1px solid rgba(242,242,244,0.08)"><span style="color:${MUTE};font-size:0.8em">agt_0${i + 1}</span><span>${t}</span></div>`).join("")}</div>`);
      return { play: once(async () => { const w = q("[data-w]"), ks = w.children; [0, 4, 2].forEach(i => (ks[i].style.outlineColor = ACC)); await M().cameraPath(w, [{ at: ks[0], scale: 1.8 }, { at: ks[4], scale: 2.2 }, { at: ks[2], scale: 1.6 }], { back: true, hold: 0.35, duration: 0.7 }); }) }; } });

  add({ id: "glass-ignite", name: "Glass Ignite", cat: "Light", from: "Invois Reveal", desc: "A hollow glass shape blurs in, flares as a sheen sweeps across it, then cools to a thin glowing outline.",
    code: `Shaderfield.motion.ignite(badge, { color: "#0ea5e9", glow: 1 });`,
    build(el, big) { const q = stage(el, big, `<div data-g style="display:flex;align-items:center;gap:0.6em;padding:0.75em 1.5em;border-radius:999px;border:${big ? 2 : 1.5}px solid transparent;font-size:2.2em;font-weight:500;letter-spacing:-0.02em;white-space:nowrap"><span style="width:0.42em;height:0.42em;border-radius:50%;background:currentColor;opacity:0.9"></span>Coming soon</div>`, center);
      return { play: once(async () => { await M().ignite(q("[data-g]"), { color: ACC }); await wait(0.7); }) }; } });

  // ── Interface craft ──
  const ico = (d, s = "1.3em") => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I_FILE = `<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>`, I_IMAGE = `<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M4 16.5l4.5-4.5 4 4 3-3 4.5 4.5"/>`, I_LINK = `<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>`;

  add({ id: "tilt-glare", name: "Tilt Glare", cat: "Interface", from: "Interface Craft Study", desc: "A card leans away from the pointer on a spring while a soft glare tracks it and the shadow slides the other way.",
    code: `const stop = Shaderfield.motion.tiltGlare(card, { max: 12, glare: 0.32 });
stop.set(0.9, 0.1); // aim from code`,
    build(el, big) { const q = stage(el, big, `<div data-c style="width:min(22em,72%);aspect-ratio:1.6;border-radius:1.2em;box-sizing:border-box;padding:1.4em;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(150deg,#26282f,#111216 70%);outline:1px solid ${LINE}"><div style="display:flex;justify-content:space-between;align-items:center"><span style="width:1.9em;height:1.9em;border-radius:0.5em;background:${ACC}"></span><span style="font-family:${MONO};color:${MUTE}">NO. 0120</span></div><div><div style="font-size:1.7em;font-weight:600;letter-spacing:-0.03em">Studio pass</div><div style="color:${MUTE};margin-top:0.3em">All shaders · All motion</div></div></div>`, center);
      const stop = M().tiltGlare(q("[data-c]"));
      return { play: once(async () => { for (const [x, y] of [[0.12, 0.85], [0.5, 0.35], [0.92, 0.1]]) { stop.set(x, y); await wait(0.55); } await stop.set(null); }), stop }; } });

  add({ id: "card-fan", name: "Card Fan", cat: "Interface", from: "Interface Craft Study", desc: "A tight pile of cards springs open into a fan on hover, overshoots a little, and gathers again.",
    code: `const fan = Shaderfield.motion.cardFan(pile, { angle: 11, spread: 0.62 });
fan.set(true); // open from code`,
    build(el, big) { const q = stage(el, big, `<div data-f style="width:20em;height:13em;font-size:${big ? 1.3 : 1}em">${[["#f472b6", "#7c2d5e"], [ACC, "#0b2a4a"], ["#fbbf24", "#8a3b12"]].map(([a, b]) => `<div style="width:8em;height:9.5em;border-radius:1.1em;background:radial-gradient(90% 70% at 70% 20%, rgba(255,255,255,0.35), transparent 70%), linear-gradient(160deg, ${a}, ${b});box-shadow:0 0.8em 2em rgba(0,0,0,0.45)"></div>`).join("")}</div>`, center);
      const stop = M().cardFan(q("[data-f]"));
      return { play: once(async () => { stop.set(false); await wait(0.25); stop.set(true); await wait(1.6); await stop.set(false); }), stop }; } });

  add({ id: "avatar-lift", name: "Avatar Lift", cat: "Interface", from: "Interface Craft Study", desc: "The hovered face in an overlapping row rises on a spring and its neighbours rise a little with it.",
    code: `const row = Shaderfield.motion.avatarLift(avatars, { lift: 10, falloff: 0.45 });
row.set(2);`,
    build(el, big) { const who = ["AN", "LK", "MO", "SE", "JT", "RI"];
      const q = stage(el, big, `<div data-r style="display:flex;font-size:${big ? 1.5 : 1.05}em">${[...who, "+4"].map((w, i) => `<div style="width:3.4em;height:3.4em;margin-left:${i ? -0.55 : 0}em;border-radius:50%;box-sizing:border-box;border:3px solid ${BG1};display:flex;align-items:center;justify-content:center;font-weight:600;letter-spacing:-0.02em;background:${i === 6 ? INK : `color-mix(in srgb, ${ACC} ${70 - i * 9}%, #1c1e24)`};color:${i === 6 ? "#09090b" : INK}"><span style="font-size:0.85em">${w}</span></div>`).join("")}</div>`, center);
      const stop = M().avatarLift(q("[data-r]"), { lift: big ? 14 : 8 });
      return { play: once(async () => { for (let i = 0; i < 7; i++) { stop.set(i); await wait(0.2); } await stop.set(null); }), stop }; } });

  add({ id: "arrow-open", name: "Arrow Open", cat: "Interface", from: "Interface Craft Study", desc: "A resting chevron slides forward and a shaft draws in behind it, so it becomes an arrow on hover.",
    code: `Shaderfield.motion.arrowOpen(button);`,
    build(el, big) { const q = stage(el, big, `<button data-b style="all:unset;cursor:pointer;display:flex;align-items:center;gap:0.5em;padding:0.8em 1.5em;border-radius:999px;background:${INK};color:#09090b;font-size:${big ? 2 : 1.6}em;font-weight:500;letter-spacing:-0.02em">See the shaders</button>`, center);
      const stop = M().arrowOpen(q("[data-b]"));
      return { play: once(async () => { stop.set(true); await wait(1.1); await stop.set(false); }), stop }; } });

  add({ id: "digit-pop", name: "Digit Pop", cat: "Interface", from: "Interface Craft Study", desc: "Only the digits that changed leave through a blur, and the new ones pop in one after another.",
    code: `const price = Shaderfield.motion.digitPop(el, {
  value: 58.24, format: v => v.toFixed(2)
});
price.set(59.87);`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;flex-direction:column;align-items:center;gap:0.5em"><div style="font-size:1.1em;color:${MUTE}">Frames per second</div><div data-n style="font-size:5.4em;font-weight:600;letter-spacing:-0.04em;line-height:1.2"></div></div>`, center);
      const vals = [58.24, 59.87, 119.95], n = M().digitPop(q("[data-n]"), { value: vals[0], format: v => v.toFixed(2) }); let i = 0;
      return { play: once(async () => { i = (i + 1) % 3; await n.set(vals[i]); await wait(0.6); i = (i + 1) % 3; await n.set(vals[i]); await wait(0.4); }), stop: n }; } });

  add({ id: "state-swap", name: "State Swap", cat: "Interface", from: "Interface Craft Study", desc: "A status label blurs up and away, the next one sharpens in from below, and the width eases between them.",
    code: `await Shaderfield.motion.stateSwap(label, "Encoding video…");
await Shaderfield.motion.stateSwap(label, "Ready");`,
    build(el, big) { const q = stage(el, big, `<div style="display:flex;align-items:center;gap:0.7em;padding:0.8em 1.4em;border-radius:999px;background:${PANEL};outline:1px solid ${LINE};font-size:${big ? 1.8 : 1.5}em;font-weight:500;letter-spacing:-0.02em"><span style="width:0.5em;height:0.5em;border-radius:50%;background:${ACC}"></span><span data-t>Rendering plate…</span></div>`, center);
      return { play: once(async () => { for (const s of ["Encoding 4K video…", "Ready", "Rendering plate…"]) { await wait(0.7); await M().stateSwap(q("[data-t]"), s); } }) }; } });

  add({ id: "icon-swap", name: "Icon Swap", cat: "Interface", from: "Interface Craft Study", desc: "The outgoing icon shrinks into a blur while the next one grows out of it.",
    code: `const icon = Shaderfield.motion.iconSwap(wrapper); // children: play, pause
button.onclick = () => icon.next();`,
    build(el, big) { const q = stage(el, big, `<button data-b aria-label="Play" style="all:unset;cursor:pointer;width:6em;height:6em;border-radius:50%;background:${INK};color:#09090b;display:flex;align-items:center;justify-content:center;font-size:${big ? 1.4 : 1.1}em"><span data-i><svg viewBox="0 0 24 24" width="2.6em" height="2.6em" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.8-6.8a.8.8 0 0 0 0-1.4L9.2 4.5a.8.8 0 0 0-1.2.7z"/></svg><svg viewBox="0 0 24 24" width="2.6em" height="2.6em" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.3"/></svg></span></button>`, center);
      const b = q("[data-b]"), s = M().iconSwap(q("[data-i]")), go = () => { const r = s.next(); b.setAttribute("aria-label", s.index() ? "Pause" : "Play"); return r; }; b.onclick = go;
      return { play: once(async () => { await go(); await wait(0.9); await go(); await wait(0.3); }), stop: s }; } });

  add({ id: "check-draw", name: "Check Draw", cat: "Interface", from: "Interface Craft Study", desc: "A checkbox squeezes, fills with colour and its check draws itself.",
    code: `Shaderfield.motion.checkDraw(box, { on: true, color: "#0ea5e9" });
Shaderfield.motion.checkDraw(box, { on: false });`,
    build(el, big) { stage(el, big, `<div style="display:flex;flex-direction:column;gap:0.9em;font-size:${big ? 1.8 : 1.5}em">${["Pause off screen", "Respect reduced motion", "Export at 60 fps"].map(t => `<div data-r role="checkbox" aria-checked="false" tabindex="0" style="display:flex;align-items:center;gap:0.7em;cursor:pointer"><span data-k></span>${t}</div>`).join("")}</div>`, center);
      const rows = [...el.querySelectorAll("[data-r]")], put = (r, on, d) => M().checkDraw(r.firstElementChild, { on, color: ACC, ...(d ? { duration: d } : {}) }), flip = (r) => put(r, r.getAttribute("aria-checked") !== "true");
      rows.forEach(r => { put(r, false, 0.01); r.onclick = () => flip(r); r.onkeydown = (e) => { if (e.key === " ") { e.preventDefault(); flip(r); } }; });
      return { play: once(async () => { await Promise.all(rows.map(r => put(r, false))); for (const r of rows) { put(r, true); await wait(0.28); } await wait(0.8); }) }; } });

  add({ id: "like-burst", name: "Like Burst", cat: "Interface", from: "Interface Craft Study", desc: "An outlined heart squeezes, pops back filled, and throws off a ring of scattered particles.",
    code: `Shaderfield.motion.likeBurst(heart, { on: false });
button.onclick = () => Shaderfield.motion.likeBurst(heart, { on: true });`,
    build(el, big) { const q = stage(el, big, `<button data-b style="all:unset;cursor:pointer;display:flex;align-items:center;gap:0.55em;padding:0.75em 1.4em;border-radius:999px;background:${PANEL};outline:1px solid ${LINE};font-size:${big ? 2.2 : 1.8}em;font-weight:500"><span data-h></span>Like</button>`, center);
      let on = false; const h = q("[data-h]"), go = (v) => M().likeBurst(h, { on: (on = v) }); go(false); q("[data-b]").onclick = () => go(!on);
      return { play: once(async () => { if (on) await go(false); await wait(0.2); await go(true); await wait(0.7); }) }; } });

  add({ id: "error-shake", name: "Error Shake", cat: "Interface", from: "Interface Craft Study", desc: "A field shakes with each swing smaller than the last while its border and message turn red.",
    code: `Shaderfield.motion.errorShake(field, { message: "Enter a valid email." });
Shaderfield.motion.errorShake(field, { clear: true });`,
    build(el, big) { const q = stage(el, big, `<div style="width:min(22em,80%);font-size:${big ? 1.4 : 1.15}em"><div data-f style="border:1.5px solid rgba(242,242,244,0.18);border-radius:0.8em;background:${PANEL}"><input aria-label="Email" value="amara@studio" style="all:unset;box-sizing:border-box;width:100%;padding:0.9em 1.1em;color:${INK}"></div></div>`, center);
      return { play: once(async () => { const f = q("[data-f]"); await M().errorShake(f, { clear: true }); await wait(0.3); await M().errorShake(f, { message: "Add the rest of the address, like .com" }); await wait(1.1); }) }; } });

  add({ id: "input-dissolve", name: "Input Dissolve", cat: "Interface", from: "Interface Craft Study", desc: "Clearing a field lifts each word off into a blur over a fading shadow, then the placeholder comes in.",
    code: `clearButton.onclick = () => Shaderfield.motion.inputDissolve(input);`,
    build(el, big) { const q = stage(el, big, `<div style="position:relative;display:flex;align-items:center;gap:0.7em;width:min(24em,84%);box-sizing:border-box;padding:0 0.8em 0 1.1em;height:3.4em;border-radius:999px;background:${PANEL};outline:1px solid ${LINE};font-size:${big ? 1.5 : 1.2}em"><span style="display:flex;color:${MUTE}">${ico(`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>`)}</span><input data-i aria-label="Search" placeholder="Search shaders" value="glass hero background" style="all:unset;flex:1;min-width:0;color:${INK}"><button data-x aria-label="Clear" style="all:unset;cursor:pointer;display:flex;padding:0.3em;border-radius:50%;background:rgba(242,242,244,0.12);color:${INK}">${ico(`<path d="M7 7l10 10M17 7L7 17"/>`, "1em")}</button></div>`, center);
      const i = q("[data-i]"), go = () => M().inputDissolve(i, { placeholderColor: DIM }); q("[data-x]").onclick = go;
      return { play: once(async () => { i.value = "glass hero background"; await wait(0.6); await go(); await wait(0.8); }) }; } });

  add({ id: "toast", name: "Toast", cat: "Interface", from: "Interface Craft Study", desc: "A notice floats up out of a blur, holds, then leaves faster than it arrived.",
    code: `Shaderfield.motion.toast(notice, { hold: 2.4 });
// close early: Shaderfield.motion.toast(notice, { out: true });`,
    build(el, big) { const q = stage(el, big, `<div data-t style="display:flex;align-items:center;gap:0.7em;padding:0.8em 1.4em 0.8em 0.9em;border-radius:999px;background:${INK};color:#09090b;font-size:${big ? 1.6 : 1.3}em;font-weight:500;box-shadow:0 1em 2.5em rgba(0,0,0,0.4)"><span style="display:flex;padding:0.25em;border-radius:50%;background:#09090b;color:${INK}">${ico(`<path d="M6 12.5l4 4 8-9"/>`, "1em")}</span>Preset saved</div>`, center);
      return { play: once(() => M().toast(q("[data-t]"), { hold: 1.4 }).then(() => wait(0.3))) }; } });

  add({ id: "skeleton", name: "Skeleton", cat: "Interface", from: "Interface Craft Study", desc: "Placeholder bones are measured from the real content, shimmer while it loads, then cross-fade into it through a blur.",
    code: `const loading = Shaderfield.motion.skeleton(card);
await loadData();
await loading.reveal();`,
    build(el, big) { const q = stage(el, big, `<div data-s style="width:min(22em,80%);box-sizing:border-box;padding:1.3em;border-radius:1.1em;background:${PANEL};outline:1px solid ${LINE};font-size:${big ? 1.3 : 1.05}em"><div style="display:flex;align-items:center;gap:1em"><div data-bone style="flex:none;width:3.2em;height:3.2em;border-radius:50%;background:${tileBg(3)}"></div><div><div style="font-size:1.2em;font-weight:600;letter-spacing:-0.02em">Aurora, slow drift</div><div style="color:${MUTE};margin-top:0.25em">Saved by Amara at 10:24</div></div></div></div>`, center);
      let s = null; return { play: once(async () => { s && s(); s = M().skeleton(q("[data-s]")); await wait(1.7); await s.reveal(); await wait(0.9); }), stop: () => s && s() }; } });

  add({ id: "menu-morph", name: "Menu Morph", cat: "Interface", from: "Interface Craft Study", desc: "A round button grows into its own menu from the corner it sits in.",
    code: `<div id="add">
  <button aria-label="Add">+</button>
  <div><button>New scene</button><button>Import image</button></div>
</div>

Shaderfield.motion.menuMorph(add, { anchor: "bottom right" });`,
    build(el, big) { const row = (d, t) => `<button style="all:unset;cursor:pointer;display:flex;align-items:center;gap:0.8em;padding:0.7em 2.6em 0.7em 0.8em;border-radius:0.6em">${ico(d)}${t}</button>`;
      const q = stage(el, big, `<div style="position:relative;width:15em;height:12em;font-size:${big ? 1.3 : 1.05}em"><div data-m style="position:absolute;right:0;bottom:0"><button aria-label="Add" style="appearance:none;border:0;padding:0;cursor:pointer;width:3.4em;height:3.4em;font-size:1em;border-radius:50%;background:${INK};color:#09090b;display:flex;align-items:center;justify-content:center">${ico(`<path d="M12 5v14M5 12h14"/>`)}</button><div style="padding:0.5em;display:flex;flex-direction:column;color:#09090b;font-weight:500">${row(I_FILE, "New scene")}${row(I_IMAGE, "Import image")}${row(I_LINK, "Paste a link")}</div></div></div>`, center);
      const s = M().menuMorph(q("[data-m]"), { radius: big ? 20 : 14 });
      return { play: once(async () => { await wait(0.2); s.set(true); await wait(1.7); await s.set(false); }), stop: s }; } });

  add({ id: "gooey-menu", name: "Gooey Menu", cat: "Interface", from: "Interface Craft Study", desc: "A plus button splits into actions that stretch away like drops of liquid, then pull back in.",
    code: `Shaderfield.motion.gooeyMenu(el, [
  { label: "New scene", icon: fileIcon, onSelect: newScene },
  { label: "Import image", icon: imageIcon, onSelect: importImage }
], { radius: 84, from: -180, to: 0 });`,
    build(el, big) { const q = stage(el, big, `<div data-g style="margin-top:${big ? 90 : 56}px"></div>`, center), z = big ? 64 : 40;
      const s = M().gooeyMenu(q("[data-g]"), [["New scene", I_FILE], ["Import image", I_IMAGE], ["Paste a link", I_LINK]].map(([label, d]) => ({ label, icon: ico(d, z * 0.4 + "px") })), { size: z, color: INK });
      return { play: once(async () => { await wait(0.2); s.set(true); await wait(1.7); await s.set(false); await wait(0.2); }), stop: s }; } });

  add({ id: "confetti", name: "Confetti Burst", cat: "Interface", from: "Interface Craft Study", desc: "A burst goes up from a button. Some of it falls back and settles along the button's top edge.",
    code: `button.onclick = () =>
  Shaderfield.motion.confetti(document.body, button, { count: 80, land: 0.4 });`,
    build(el, big) { const q = stage(el, big, `<button data-b style="all:unset;cursor:pointer;margin-top:${big ? 8 : 5}em;padding:0.8em 1.7em;border-radius:999px;background:${INK};color:#09090b;font-size:${big ? 1.7 : 1.5}em;font-weight:500">Publish</button>`, center), b = q("[data-b]");
      const go = () => { M().play(0.25, t => (b.style.transform = `scale(${(1 - 0.06 * Math.sin((Math.PI * t) / 0.25)).toFixed(4)})`)); return M().confetti(el, b, { size: big ? 9 : 5, count: big ? 110 : 60, gravity: big ? 1300 : 700, colors: [ACC, ACC2, "#f472b6", "#fbbf24", "#34d399"] }); }; b.onclick = go;
      return { play: once(go) }; } });

  add({ id: "organic-shimmer", name: "Organic Shimmer", cat: "Light", from: "Interface Craft Study", desc: "A loading surface where soft hues drift and light up the edges as a wide band passes corner to corner.",
    code: `const stop = Shaderfield.motion.organicShimmer(card, { glow: 14 });
// when the content is ready
stop();`,
    build(el, big) { const q = stage(el, big, `<div data-o style="width:min(20em,64%);aspect-ratio:1.25;border-radius:1.6em;background:${PANEL};box-shadow:inset 0 0 0 1px ${LINE};display:flex;align-items:flex-end;box-sizing:border-box;padding:1.4em;color:${MUTE};font-size:${big ? 1.2 : 1}em">Generating image</div>`, center);
      return loopDemo(() => M().organicShimmer(q("[data-o]"), { glow: big ? 18 : 10 })); } });

  // ── Shared pieces: buttons, boxes, icons and pictures that many demos use ──
  const U = (el, big, q, stop, go) => ({ play: once(go), stop });
  const PILL = `border-radius:999px;background:${PANEL};outline:1px solid ${LINE};`, BOX = `border-radius:1.1em;background:${PANEL};outline:1px solid ${LINE};box-sizing:border-box;`, BTN = "all:unset;cursor:pointer;box-sizing:border-box;", SOLID = `${BTN}padding:0.8em 1.5em;border-radius:999px;background:${INK};color:#09090b;font-weight:500;`;
  const P_STAR = `<path d="M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3l-4.8 2.6 1-5.4-4-3.8 5.4-.7z"/>`, P_HOME = `<path d="M4 11l8-7 8 7v8.500H4z"/>`, P_CHAT = `<path d="M4 5h16v11H10l-4 4v-4H4z"/>`, P_USER = `<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1-4 4-5.5 7.5-5.500s6.5 1.5 7.5 5.5"/>`, P_BELL = `<path d="M6 16.5V11a6 6 0 0 1 12 0v5.500l1.5 2h-15z"/><path d="M10 21h4"/>`, P_GEAR = `<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>`, P_CHEV = `<path d="M6 9l6 6 6-6"/>`, P_COPY = `<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`, P_PLAY = `<path d="M8 5v14l11-7z"/>`;
  const ICONS = [P_HOME, P_CHAT, P_STAR, P_BELL, P_USER, P_GEAR, I_FILE, I_IMAGE, I_LINK], NAMES = ["Home", "Messages", "Saved", "Alerts", "Profile", "Settings", "Files", "Images", "Links"];
  const HUES = [["#38bdf8", "#1e3a8a"], ["#f472b6", "#6b21a8"], ["#fbbf24", "#9a3412"], ["#34d399", "#115e59"], ["#a78bfa", "#312e81"], ["#fb7185", "#881337"], ["#22d3ee", "#155e75"], ["#f97316", "#7c2d12"], ["#a3e635", "#3f6212"]];
  // Small made-up pictures: hills, a sun and a sky, different for every index
  const pic = (i, css = "") => { const [a, b] = HUES[i % 9], x = 20 + (i * 37) % 60, y = 26 + (i * 23) % 24; return `<div style="position:relative;overflow:hidden;background:radial-gradient(circle at ${x}% ${y}%,#fff8e7 0 7%,transparent 7.6%),radial-gradient(60% 50% at ${x}% ${y}%,rgba(255,255,255,.55),transparent),linear-gradient(180deg,${a},${b});${css}"><span style="position:absolute;left:-20%;right:${20 - (i % 3) * 14}%;bottom:-34%;height:70%;border-radius:50%;background:color-mix(in srgb,${b} 78%,#000)"></span><span style="position:absolute;left:${24 + (i % 4) * 9}%;right:-26%;bottom:-40%;height:68%;border-radius:50%;background:color-mix(in srgb,${b} 48%,#000)"></span></div>`; };
  const make1 = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };

  // ── Hands and foundations ──
  const ENTRY = `all:unset;box-sizing:border-box;display:block;width:100%;padding:0.85em 1.1em;border-radius:0.8em;background:rgba(242,242,244,.1);outline:1px solid ${LINE};cursor:text;`;
  const art = (i) => { const c = document.createElement("canvas"); c.width = 480; c.height = 320; c.style.cssText = "display:block;width:100%;height:100%;border-radius:inherit"; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 320), [a, b] = HUES[i]; g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 480, 320); x.fillStyle = "#fff8e7"; x.beginPath(); x.arc(330, 100, 40, 0, 7); x.fill(); x.fillStyle = b; x.globalAlpha = 0.7; x.beginPath(); x.ellipse(120, 340, 260, 130, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(400, 350, 230, 100, 0, 0, 7); x.fill(); return c; };
  add({ id: "magnet", name: "Magnet", cat: "Pointer", from: "Hands Kit", desc: "A button leans towards the pointer and lets go with a wobble. Its label leans a little further.", code: `const lean = Shaderfield.motion.magnet(button, { radius: 90, strength: 0.35 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="padding:1.1em 2em;border-radius:2em;background:${INK};color:#101114;font-weight:600;font-size:1.3em"><span style="display:inline-block">Come closer</span></div>`, center), w = q("[data-w]"); const s = M().magnet(w); return { play: once(async () => { for (const [x, y] of [[26, -12], [-24, 10], [18, 14]]) { s(x, y); await wait(0.45); } await s(0, 0); }), stop: s }; } });
  add({ id: "keycap-words", name: "Keycap", cat: "Controls", from: "Hands Kit", desc: "One large key. Every press types the next word above it, and the last press locks it in.", code: `Shaderfield.motion.keycapWords(el, {
  words: ["Ready", "to", "send"],
  onDone: () => form.requestSubmit()
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.35em"></div>`, center), w = q("[data-w]"); const s = M().keycapWords(w, { words: ["Ready", "to", "send"] }); return { play: once(async () => { s.reset(); await wait(0.3); for (let i = 0; i < 3; i++) { await s.set(); await wait(0.25); } }), stop: s }; } });
  add({ id: "lock-save", name: "Lock Save", cat: "Controls", from: "Hands Kit", desc: "The shackle drops and clicks shut when the save worked. When it did not, it hits the latch and rattles open.", code: `Shaderfield.motion.lockSave(button, {
  save: () => fetch("/save", { method: "POST" })
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<button type="button" data-w style="${SOLID}font-size:1.4em;min-width:8em;justify-content:center">Save</button>`, center), w = q("[data-w]"); const s = M().lockSave(w, { save: () => wait(0.8) }); return { play: once(async () => { await s.set("idle"); await wait(0.3); s.set("busy"); await wait(0.8); await s.set("error"); await wait(0.7); s.set("busy"); await wait(0.7); await s.set("saved"); }), stop: s }; } });
  add({ id: "plug-connect", name: "Plug and Socket", cat: "Controls", from: "Hands Kit", desc: "Drag the plug along its cord into the socket, or press it. It snaps in with a few sparks and the light comes on.", code: `Shaderfield.motion.plugConnect(el, {
  label: "Connect the printer",
  onChange: (on) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w></div>`, center), w = q("[data-w]"); const s = M().plugConnect(w, { width: big ? 380 : 220 }); return { play: once(async () => { await s.set(false); await wait(0.3); await s.set(true); await wait(0.8); await s.set(false); await wait(0.4); await s.set(true); }), stop: s }; } });
  add({ id: "heat-dial", name: "Heat Dial", cat: "Controls", from: "Hands Kit", desc: "Turn the ring to a temperature. The marks light up from cold to warm and a word says how it feels.", code: `Shaderfield.motion.heatDial(el, {
  value: 21, min: 16, max: 30,
  onChange: (degrees) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w></div>`, center), w = q("[data-w]"); const s = M().heatDial(w, { size: big ? 270 : 150 }); return { play: once(async () => { await s.set(17); await wait(0.3); await s.set(27.5); await wait(0.4); await s.set(21); }), stop: s }; } });
  add({ id: "number-stepper", name: "Number Stepper", cat: "Controls", from: "Hands Kit", desc: "Plus and minus with digits that roll the way the number went. Hold a button to go faster; at the limit it nudges back.", code: `Shaderfield.motion.numberStepper(el, {
  value: 2, min: 1, max: 12,
  onChange: (n) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.8em"></div>`, center), w = q("[data-w]"); const s = M().numberStepper(w, { value: 8, min: 0, max: 12 }); return { play: once(async () => { await s.set(8); for (const n of [9, 10, 11, 12, 13, 9]) { await s.set(n); await wait(0.18); } }), stop: s }; } });
  add({ id: "password-meter", name: "Password Meter", cat: "Controls", from: "Hands Kit", desc: "Four bars fill and change colour as a password gets better, with one hint about what helps next.", code: `Shaderfield.motion.passwordMeter(input, meter, {
  onChange: (level) => { button.disabled = level < 2; }
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div style="width:min(20em,84%);font-size:1.25em"><input data-i type="text" autocomplete="off" aria-label="Password" style="${ENTRY}"><div data-w style="margin-top:0.8em"></div></div>`, center), w = q("[data-w]"); const s = M().passwordMeter(q("[data-i]"), w); return { play: once(async () => { let v = ""; for (const ch of "blue kettle 42 hill") { v += ch; s.set(v); await wait(0.11); } }), stop: s }; } });
  add({ id: "bounce-type", name: "Springy Typing", cat: "Type effects", from: "Hands Kit", desc: "Every letter you type into a field lands with a bounce.", code: `Shaderfield.motion.bounceType(input);`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<input data-w aria-label="Type here" style="${ENTRY}width:min(16em,84%);font-size:1.8em">`, center), w = q("[data-w]"); const s = M().bounceType(w); return { play: once(async () => { let v = ""; for (const ch of "Type with a bounce") { v += ch; s.set(v); await wait(0.13); } }), stop: s }; } });
  add({ id: "vortex-clear", name: "Vortex Clear", cat: "Type effects", from: "Hands Kit", desc: "The text curls into the clear button. Press again and it is thrown back out.", code: `Shaderfield.motion.vortexClear(input, button);`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div style="position:relative;width:min(17em,84%);font-size:1.5em"><input data-i aria-label="Search" value="Quiet places by the sea" style="${ENTRY}padding-right:3em"><button type="button" data-w style="${BTN}position:absolute;right:0.4em;top:50%;margin-top:-1.1em;width:2.2em;height:2.2em;border-radius:50%;background:rgba(242,242,244,.14);${center}">${ico('<path d="M6 6l12 12M18 6 6 18"/>', "1.1em")}</button></div>`, center), w = q("[data-w]"); const s = M().vortexClear(q("[data-i]"), w, { onState: (k) => { const g = q("svg path"); g && g.setAttribute("d", k === "undo" ? "M4 9h10a5 5 0 0 1 0 10H9M8 5 4 9l4 4" : "M6 6l12 12M18 6 6 18"); } }); return { play: once(async () => { await wait(0.3); await s.set(); await wait(0.6); await s.set(); }), stop: s }; } });
  add({ id: "spill-limit", name: "Spill Limit", cat: "Type effects", from: "Hands Kit", desc: "Letters past the limit fall out of the box, and the box shakes its head.", code: `Shaderfield.motion.spillLimit(textarea, counter, { max: 80 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div style="width:min(19em,84%);font-size:1.3em"><input data-i aria-label="Short bio" style="${ENTRY}"><div data-w style="margin-top:0.6em;min-height:1.4em"></div></div>`, center), w = q("[data-w]"); const s = M().spillLimit(q("[data-i]"), w, { max: 24, always: true }); return { play: once(async () => { let v = ""; for (const ch of "Paints boats in the ") { v += ch; s.set(v); await wait(0.05); } s.set(v + "mornings, often"); await wait(1.4); }), stop: s }; } });
  add({ id: "ghost-hint", name: "Ghost Hint", cat: "Type effects", from: "Hands Kit", desc: "The rest of the sentence waits in a faint colour. Tab takes it.", code: `Shaderfield.motion.ghostHint(input, {
  suggest: async (text) => " and the rest of it"
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<input data-w aria-label="Message" style="${ENTRY}width:min(21em,88%);font-size:1.35em">`, center), w = q("[data-w]"); const s = M().ghostHint(w, { list: ["Thanks for the photos, they came out well", "See you on Friday at the harbour"] }); return { play: once(async () => { for (const t of ["Thanks for", "See you"]) { let v = ""; for (const ch of t) { v += ch; w.value = v; await wait(0.05); } await s.set(t); await wait(0.7); await s.take(); await wait(0.6); } }), stop: s }; } });
  add({ id: "mention-field", name: "Mention Field", cat: "Controls", from: "Hands Kit", desc: "@ opens a list of people. A pick drops into the sentence as a chip.", code: `Shaderfield.motion.mentionField(el, {
  people: [{ name: "Ada Bell" }, { name: "Ravi Shah", image: "ravi.jpg" }],
  onPick: (person) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(20em,86%);font-size:1.25em;margin-top:9em"></div>`, center), w = q("[data-w]"); const s = M().mentionField(w, { people: ["Ada Bell", "Ravi Shah", "Jun Ito", "Rosa Lind"] }); return { play: once(async () => { if (!big) return; for (const t of ["Ask ", "Ask @", "Ask @r", "Ask @ro"]) { s.set(t); await wait(0.4); } await s.pick(0); }), stop: s }; } });
  add({ id: "invite-row", name: "Face Row", cat: "Controls", from: "Hands Kit", desc: "Each person you add pops in as a face in a stacked row. Press a face to take it out again.", code: `Shaderfield.motion.inviteRow(el, {
  people: ["Ada Bell", "Ravi Shah"],
  onChange: (names) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(19em,86%);font-size:1.25em"></div>`, center), w = q("[data-w]"); const s = M().inviteRow(w, { people: ["Ada Bell"] }); return { play: once(async () => { for (const n of ["Ravi Shah", "Jun Ito", "Rosa Lind", "Omar Diop", "Eva Holt"]) { s.set(n); await wait(0.45); } }), stop: s }; } });
  add({ id: "search-grow", name: "Search Button", cat: "Controls", from: "Hands Kit", desc: "A round button opens into a search field and folds back when you leave it empty.", code: `Shaderfield.motion.searchGrow(el, {
  onSearch: (text) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.3em"></div>`, center), w = q("[data-w]"); const s = M().searchGrow(w, { width: big ? 340 : 200, shortcut: big ? "/" : false }); return { play: once(async () => { await s.set(true); await wait(0.7); await s.set(false); }), stop: s }; } });
  add({ id: "check-list", name: "Check List", cat: "Controls", from: "Hands Kit", desc: "The box fills, the tick draws itself and a line runs through the words.", code: `<ul id="list"><li>Book the boat</li><li data-checked>Pack</li></ul>

Shaderfield.motion.checkList(list, {
  onChange: (index, checked, all) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.5em"><div>Book the boat</div><div>Pack a warm coat</div><div>Charge the camera</div></div>`, center), w = q("[data-w]"); const s = M().checkList(w); return { play: once(async () => { for (let i = 0; i < 3; i++) s.set(i, false); await wait(0.4); for (let i = 0; i < 3; i++) { s.set(i); await wait(0.5); } }), stop: s }; } });
  add({ id: "follow-stack", name: "Follow", cat: "Controls", from: "Hands Kit", desc: "Your face slides out of the button into the row of followers, and the count goes up by one.", code: `Shaderfield.motion.followStack(el, {
  people: ["Ada Bell", "Ravi Shah", "Jun Ito"], count: 128,
  me: { name: "You", image: "me.jpg" }, onChange: (on) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(25em,92%);font-size:1.1em"></div>`, center), w = q("[data-w]"); const s = M().followStack(w); return { play: once(async () => { await s.set(false); await wait(0.3); await s.set(true); await wait(0.7); }), stop: s }; } });
  add({ id: "room-action", name: "Make Room", cat: "Controls", from: "Hands Kit", desc: "Follow shrinks so that Message fits next to it.", code: `Shaderfield.motion.roomAction(el, {
  label: "Follow", done: "Following", second: "Message",
  onChange: (on) => {}, onSecond: () => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.3em"></div>`, center), w = q("[data-w]"); const s = M().roomAction(w); return { play: once(async () => { await s.set(false); await wait(0.3); await s.set(true); await wait(0.8); }), stop: s }; } });
  add({ id: "tab-bar", name: "Tab Bar", cat: "Menus", from: "Hands Kit", desc: "The chosen tab opens to show its name. The others fold back to their icon.", code: `<nav id="bar"><button aria-label="Home">…</button><button aria-label="Search">…</button></nav>

Shaderfield.motion.tabBar(bar, { onChange: (index) => {} });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${PILL}padding:0.45em;font-size:1.35em">${[["Home",'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>'],["Search",'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>'],["Saved",'<path d="M7 4h10v16l-5-4-5 4z"/>'],["You",'<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>']].map(([n, d]) => `<button type="button" aria-label="${n}" style="${BTN}">${ico(d)}</button>`).join("")}</div>`, center), w = q("[data-w]"); const s = M().tabBar(w, { color: ACC }); return { play: once(async () => { for (const i of [1, 2, 3, 0]) { await s.set(i); await wait(0.25); } }), stop: s }; } });
  add({ id: "drop-tabs", name: "Drop Tabs", cat: "Menus", from: "Hands Kit", desc: "The marker is a drop of glass. Hold it and it swells, drag it and it stretches with your speed, let go and it lands on the nearest tab.", code: `Shaderfield.motion.dropTabs(bar, { onChange: (index) => {} });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${PILL}font-size:1.35em">${["Day", "Week", "Month", "Year"].map((t) => `<button type="button" style="${BTN}padding:0.85em 1.3em;font-weight:550">${t}</button>`).join("")}</div>`, center), w = q("[data-w]"); const s = M().dropTabs(w); return { play: once(async () => { for (const i of [3, 1, 2, 0]) { await s.set(i); await wait(0.2); } }), stop: s }; } });
  add({ id: "plan-switch", name: "Plan Switch", cat: "Cards", from: "Hands Kit", desc: "The marker slides between plans while the price counts to its new amount.", code: `Shaderfield.motion.planSwitch(el, {
  plans: [{ name: "Monthly", price: 12, note: "per month" },
          { name: "Yearly", price: 96, note: "per year" }]
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${BOX}padding:1.6em 1.8em;width:min(19em,86%);font-size:1.15em"></div>`, center), w = q("[data-w]"); const s = M().planSwitch(w); return { play: once(async () => { for (const i of [1, 0, 1]) { await s.set(i); await wait(0.6); } }), stop: s }; } });
  add({ id: "storage-bar", name: "Storage Bar", cat: "Status", from: "Hands Kit", desc: "Parts of a whole in one bar. Clear one and the others slide together, while the numbers count.", code: `Shaderfield.motion.storageBar(el, {
  total: 128, unit: "GB",
  parts: [{ name: "Photos", size: 46 }, { name: "Apps", size: 28 }]
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${BOX}padding:1.5em;width:min(26em,90%);font-size:1.1em"></div>`, center), w = q("[data-w]"); const s = M().storageBar(w); return { play: once(async () => { for (const [n, z] of [["Photos", 46], ["Apps", 28], ["Video", 21]]) s.set(n, z); await wait(0.7); await s.set("Video"); await wait(0.3); await s.set("Photos", 12); }), stop: s }; } });
  add({ id: "stat-chart", name: "Stat Chart", cat: "Status", from: "Hands Kit", desc: "A number and its line. Another range reshapes the same line and counts the number over.", code: `Shaderfield.motion.statChart(el, {
  sets: [{ name: "Week", value: 1240, points: [4, 6, 5, 8, 7, 9, 12] },
         { name: "Month", value: 5320, points: [9, 7, 8, 5, 10, 13, 15] }]
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${BOX}padding:1.4em 1.6em;width:min(22em,74%);font-size:1.05em"></div>`, center), w = q("[data-w]"); const s = M().statChart(w, { color: ACC }); return { play: once(async () => { for (const i of [1, 2, 0]) { await s.set(i); await wait(0.4); } }), stop: s }; } });
  add({ id: "cookie-bite", name: "Cookie Bite", cat: "Interface", from: "Hands Kit", desc: "A consent banner. Accept eats the cookie in three bites, no thanks flicks it away.", code: `Shaderfield.motion.cookieBite(banner, {
  onAccept: () => {}, onDecline: () => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${BOX}padding:1.3em 1.5em;width:min(30em,90%);font-size:1.05em"></div>`, center), w = q("[data-w]"); const s = M().cookieBite(w); return { play: once(async () => { s.reset(); await wait(0.5); await s.set(true); await wait(0.5); s.reset(); await wait(0.4); await s.set(false); await wait(0.4); s.reset(); }), stop: s }; } });
  add({ id: "quiet-pile", name: "Quiet Pile", cat: "Interface", from: "Hands Kit", desc: "Notes keep piling up until quiet is switched on. Then they settle into one calm line.", code: `const quiet = Shaderfield.motion.quietPile(pile);
toggle.onclick = () => quiet.set(!quiet.value());`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(20em,84%);font-size:1.15em">${["Rosa sent 4 photos", "Standup in 5 minutes", "Your parcel is near", "Jun liked your note", "Battery at 20%"].map((t, i) => `<div style="padding:1em 1.2em;border-radius:1em;background:${["#23252d", "#2a2c36", "#30333f"][i % 3]};box-shadow:0 8px 24px #0006">${t}</div>`).join("")}</div>`, center), w = q("[data-w]"); const s = M().quietPile(w); return { play: once(async () => { await s.set(false); await wait(0.9); await s.set(true); await wait(0.9); }), stop: s }; } });
  add({ id: "peel-corner", name: "Peel Corner", cat: "Picture swaps", from: "Hands Kit", desc: "Lift the lower corner of a picture, like a sticker, to see the one below.", code: `<div id="frame"><img src="before.jpg" alt="Before"><img src="after.jpg" alt="After"></div>

Shaderfield.motion.peelCorner(frame);`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(26em,80%);aspect-ratio:3/2;border-radius:0.8em">${pic(4, "filter:grayscale(1);")}${pic(4)}</div>`, center), w = q("[data-w]"); const s = M().peelCorner(w); return { play: once(async () => { await s.set(0.12); await wait(0.2); await s.set(0.55); await wait(0.4); await s.set(1); await wait(0.4); await s.set(0.12); }), stop: s }; } });
  add({ id: "tear-split", name: "Tear to Split", cat: "Cards", from: "Hands Kit", desc: "Pull a bill apart and each half shows its share. Press it to join it again.", code: `Shaderfield.motion.tearSplit(el, {
  total: 84, label: "Dinner", names: ["You", "Sam"]
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="font-size:1.15em"></div>`, center), w = q("[data-w]"); const s = M().tearSplit(w); return { play: once(async () => { await s.set(false); await wait(0.4); await s.set(true); await wait(0.9); await s.set(false); await wait(0.3); await s.set(true); }), stop: s }; } });
  add({ id: "pull-refresh", name: "Pull to Refresh", cat: "Interface", from: "Hands Kit", desc: "A drop stretches out of the top edge as you pull, snaps off and spins while new things load.", code: `Shaderfield.motion.pullRefresh(frame, {
  onRefresh: () => loadNewMessages()
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="${BOX}width:min(18em,76%);height:88%;font-size:1.15em"><div style="height:100%;overflow:auto;color-scheme:dark;background:#15161b">${["Rosa", "Jun", "Omar", "Eva", "Ravi", "Ada"].map((t, i) => `<div style="display:flex;gap:0.9em;align-items:center;padding:0.9em 1.1em;border-bottom:1px solid ${LINE}"><span style="width:2.2em;height:2.2em;border-radius:50%;background:${HUES[i][0]}"></span>${t}</div>`).join("")}</div></div>`, center), w = q("[data-w]"); const s = M().pullRefresh(w, { color: ACC }); return { play: once(async () => { await wait(0.2); await s.set(); }), stop: s }; } });
  add({ id: "genie", name: "Genie", cat: "Transitions", from: "Hands Kit", desc: "A picture is poured through a funnel into a button, and out again.", code: `const { genie } = Shaderfield.motion;
await genie(photo, button);              // into the button
await genie(photo, button, { out: true }); // and back`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-s style="position:absolute;inset:0"><div data-w style="position:absolute;left:50%;top:8%;width:15em;margin-left:-7.5em;aspect-ratio:3/2;border-radius:0.8em;overflow:hidden;font-size:1.05em">${pic(2, "width:100%;height:100%;")}</div><button type="button" data-b style="${SOLID}position:absolute;left:62%;bottom:7%">Saved</button></div>`, center), w = q("[data-w]");  return { play: once(async () => { w.style.visibility = ""; await wait(0.3); await M().genie(w, q("[data-b]"), { host: q("[data-s]") }); await wait(0.4); await M().genie(w, q("[data-b]"), { host: q("[data-s]"), out: true }); }) }; } });
  add({ id: "pixel-relay", name: "Pixel Relay", cat: "Transitions", from: "Hands Kit", desc: "A picture breaks into tiles that hop over to another place and build it again there.", code: `await Shaderfield.motion.pixelRelay(photo, folder, { columns: 16 });
folder.append(photo);`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-s style="position:absolute;inset:0"><div data-w style="position:absolute;left:8%;top:16%;width:15em;height:10em"></div><div data-b style="position:absolute;right:10%;bottom:16%;width:6em;height:4em;border-radius:0.4em;outline:1.5px dashed ${DIM}"></div></div>`, center), w = q("[data-w]"); w.append(art(1)), q("[data-b]").append(art(1)), q("[data-b] canvas").style.visibility = "hidden"; return { play: once(async () => { const a = w, b = q("[data-b]"), c = b.firstChild, host = q("[data-s]"); a.style.visibility = ""; c.style.visibility = "hidden"; await wait(0.3); await M().pixelRelay(a, b, { host }); c.style.visibility = "visible"; await wait(0.5); c.style.visibility = "hidden"; await M().pixelRelay(b, a, { host }); a.style.visibility = ""; b.style.visibility = ""; }) }; } });
  add({ id: "fly-copy", name: "Fly Copy", cat: "Text", from: "Hands Kit", desc: "Copy a quote and its letters fly into the button.", code: `button.onclick = async () => {
  await Shaderfield.motion.flyCopy(quote, button);
  button.textContent = "Copied";
};`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-s style="position:absolute;inset:0;${center}flex-direction:column;gap:1.8em"><p data-w style="margin:0;max-width:15em;font-size:1.9em;line-height:1.25;text-align:center;letter-spacing:-0.02em">Slow water still finds its way to the sea.</p><button type="button" data-b style="${SOLID}font-size:1.2em;min-width:7em;text-align:center">Copy</button></div>`, center), w = q("[data-w]");  return { play: once(async () => { const b = q("[data-b]"); b.textContent = "Copy"; await wait(0.3); await M().flyCopy(w, b, { copy: false, host: q("[data-s]") }); await M().stateSwap(b, "Copied"); }) }; } });
  add({ id: "code-scan", name: "Code Scan", cat: "Interface", from: "Hands Kit", desc: "Corner brackets chase a drifting code, lock on, and the code folds into a link.", code: `const scan = Shaderfield.motion.codeScan(el, {
  text: "shaderfield.pages.dev", href: "https://shaderfield.pages.dev"
});
scan.set(); // found it`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(24em,86%);height:90%;border-radius:1.2em;background:linear-gradient(160deg,#28303a,#11151b)"></div>`, center), w = q("[data-w]"); const s = M().codeScan(w); return { play: once(async () => { s.reset(); await wait(1.6); await s.set(); await wait(0.8); }), stop: s }; } });
  add({ id: "zip-files", name: "Zip Files", cat: "Interface", from: "Hands Kit", desc: "Fanned files rush together, squash and become one parcel. Press it to let them out.", code: `Shaderfield.motion.zipFiles(el, { name: "photos.zip" });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(26em,92%);height:80%;font-size:1.1em">${[0, 1, 2, 3].map((i) => pic(i + 1, "width:6.5em;height:8em;border-radius:0.6em;box-shadow:0 10px 26px #0007;")).join("")}</div>`, center), w = q("[data-w]"); const s = M().zipFiles(w, { name: "photos.zip" }); return { play: once(async () => { await s.set(false); await wait(0.3); await s.set(true); await wait(0.8); await s.set(false); }), stop: s }; } });
  add({ id: "tape-deck", name: "Tape Deck", cat: "Status", from: "Hands Kit", desc: "Two reels wind from one to the other. Turn a reel or drag the wave to move through the sound.", code: `Shaderfield.motion.tapeDeck(el, { audio: document.querySelector("audio") });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(20em,62%);font-size:1.05em"></div>`, center), w = q("[data-w]"); const s = M().tapeDeck(w, { duration: 94 }); return { play: once(async () => { s.set(20); s.play(); await wait(1.4); for (let i = 0; i < 24; i++) { s.set(22 + i * 1.6); await wait(0.03); } await wait(1); s.pause(); }), stop: s }; } });
  add({ id: "fog-glass", name: "Fog Glass", cat: "Simulations", from: "Hands Kit", desc: "A steamed window in the rain. Drops run down and leave clear trails, a finger wipes, and the steam comes back.", code: `Shaderfield.motion.fogGlass(frame, { drops: 60, rain: 1 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="position:absolute;inset:0">${pic(7, "position:absolute;inset:0;")}</div>`, center), w = q("[data-w]"); const s = M().fogGlass(w); return { play: once(async () => { for (let i = 0; i <= 40; i++) { const u = i / 40; s.set(0.2 + u * 0.6, 0.45 + Math.sin(u * 9) * 0.16); await wait(0.03); } await wait(2.5); }), stop: s }; } });
  add({ id: "goo-dots", name: "Goo Dots", cat: "Status", from: "Hands Kit", desc: "Three drops hop while something thinks, then run together into the answer.", code: `const dots = Shaderfield.motion.gooDots(el);
dots.set("It rains until four, then it clears.");`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(20em,84%);font-size:1.35em;min-height:3em"></div>`, center), w = q("[data-w]"); const s = M().gooDots(w, { color: ACC, ink: "#04121b" }); return { play: once(async () => { s.set(null); await wait(1.9); await s.set("It rains until four, then it clears."); await wait(0.8); }), stop: s }; } });
  add({ id: "stream-reply", name: "Stream Reply", cat: "Status", from: "Hands Kit", desc: "A small thinking pill opens into the answer, which arrives word by word.", code: `const reply = Shaderfield.motion.streamReply(el);
reply.set(stream); // a string, or anything that yields text`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:min(24em,86%);font-size:1.2em;line-height:1.5;min-height:9em"></div>`, center), w = q("[data-w]"); const s = M().streamReply(w); return { play: once(async () => { s.think(); await wait(1.2); await s.set("Take the early ferry. The light is soft until nine, the harbour is quiet, and the last boat back leaves at six."); await wait(0.5); }), stop: s }; } });
  add({ id: "dot-sphere", name: "Dot Sphere", cat: "Status", from: "Hands Kit", desc: "A sphere of dots breathes while something thinks. Then the dots fly apart and write a word.", code: `const orb = Shaderfield.motion.dotSphere(el, { dots: 1400 });
orb.set("Ready"); // orb.set(null) goes back`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="position:absolute;inset:0"></div>`, center), w = q("[data-w]"); const s = M().dotSphere(w, { dots: big ? 1600 : 700 }); return { play: once(async () => { await s.set(null); await wait(1); await s.set("Ready"); await wait(1.2); await s.set(null); }), stop: s }; } });
  add({ id: "sand-text", name: "Sand Text", cat: "Text", from: "Hands Kit", desc: "A question crumbles grain by grain as the time runs out. Answer, and every grain flies back into its letter.", code: `const sand = Shaderfield.motion.sandText(el, {
  seconds: 30, onEnd: () => signOut()
});
stay.onclick = () => sand.set();`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="width:92%;height:11em;font-size:1em"><span></span></div>`, center), w = q("[data-w]"); const s = (w.style.fontSize = big ? "58px" : "30px", w.style.height = big ? "230px" : "120px", w.style.fontWeight = 650, w.textContent = "Still there?", M().sandText(w, { seconds: 4 })); return { play: once(async () => { s.set(); await wait(4.2); s.set(); await wait(1); }), stop: s }; } });
  add({ id: "helix-text", name: "Helix Text", cat: "Text", from: "Hands Kit", desc: "Letters wind around an upright spiral that turns. Drag it to spin it.", code: `Shaderfield.motion.helixText(el, {
  text: "Turning words around and around ", radius: 110
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="position:absolute;inset:0"></div>`, center), w = q("[data-w]"); const s = (w.style.fontSize = big ? "26px" : "14px", M().helixText(w, big ? { radius: 130, rise: 3.8 } : { radius: 70, rise: 2.2 })); return { play: once(async () => { await wait(5); }), stop: s }; } });
  add({ id: "view-flow", name: "View Flow", cat: "Transitions", from: "Foundations", desc: "Change the page and let its parts flow from the old place to the new one. A card grows into a page, a thumbnail into a player.", code: `Shaderfield.motion.view(() => {
  list.hidden = true; page.hidden = false;
}).add(card, page).add(".title", ".page-title");`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-s style="position:absolute;inset:0"></div>`, center), w = q("[data-w]"); const box = q("[data-s]"), small = () => { box.innerHTML = `<div style="position:absolute;inset:0;${center}gap:1.2em">${[1, 3, 5].map((i) => `<div data-p="${i}" style="width:7.5em;height:9.5em;border-radius:0.9em;overflow:hidden">${pic(i, "width:100%;height:100%;")}</div>`).join("")}</div>`; }, large = () => { box.innerHTML = `<div data-big style="position:absolute;inset:8% 12%;border-radius:1.4em;overflow:hidden">${pic(3, "width:100%;height:100%;")}</div>`; }; small();  return { play: once(async () => { small(); await wait(0.4); await M().view(large, { bounce: 0.2 }).add('[data-p="3"]', "[data-big]"); await wait(0.6); await M().view(small, { bounce: 0.2 }).add("[data-big]", '[data-p="3"]'); }) }; } });
  add({ id: "press-hold", name: "Press", cat: "Interface", from: "Foundations", desc: "Double presses, long presses and presses that repeat while held, by pointer or keyboard.", code: `Shaderfield.motion.press(button, {
  hold: 0.9,                          // or count: 2, or repeat: 0.1
  onHold: (p) => ring.style.setProperty("--p", p),
  onPress: () => remove()
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<button type="button" data-w style="${BTN}position:relative;overflow:hidden;padding:1em 2em;border-radius:2em;background:rgba(242,242,244,.12);font-weight:600;font-size:1.35em"><i data-f style="position:absolute;inset:0;background:#e5484d;transform-origin:0 50%;transform:scaleX(0)"></i><span data-l style="position:relative">Hold to delete</span></button>`, center), w = q("[data-w]"); const fill = (p) => { q("[data-f]").style.transform = `scaleX(${p.toFixed(3)})`; }; const s = M().press(w, { hold: 0.9, onHold: (p) => fill(p), onPress: () => { q("[data-l]").textContent = "Deleted"; } }); return { play: once(async () => { q("[data-l]").textContent = "Hold to delete"; await wait(0.3); await M().play(0.9, (t) => fill(Math.min(1, t / 0.9))); q("[data-l]").textContent = "Deleted"; await wait(0.8); fill(0); q("[data-l]").textContent = "Hold to delete"; }), stop: s }; } });
  add({ id: "pinch-zoom", name: "Pinch Zoom", cat: "Interface", from: "Foundations", desc: "Zoom, turn and move a picture with two fingers, the wheel, a double tap or the keys. It settles straight and stays inside its frame.", code: `const zoom = Shaderfield.motion.pinchZoom(frame, { max: 6 });
zoom.set({ scale: 2.5 });
zoom.reset();`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="position:absolute;inset:0">${pic(5, "position:absolute;inset:0;")}</div>`, center), w = q("[data-w]"); const s = M().pinchZoom(w); return { play: once(async () => { await s.set({ scale: 2.4, x: 70, y: 30 }); await wait(0.3); await s.set({ scale: 1.7, turn: 90 }); await wait(0.3); await s.reset(); }), stop: s }; } });
  add({ id: "sort-board", name: "Sort Board", cat: "Interface", from: "Foundations", desc: "Cards move within a grid and between lists, by dragging or with the arrow keys. The others make room.", code: `Shaderfield.motion.sortBoard(board, {
  lists: ".column",
  onSort: ({ item, from, to }) => {}
});`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="display:flex;gap:1em;width:min(30em,92%);font-size:1.1em">${[["Sand the hull", "Order rope"], ["Mix the blue", "Tar the roof"], ["Map the bay"]].map((l) => `<div data-list style="flex:1;min-height:12em;padding:0.6em;border-radius:1em;background:${PANEL}">${l.map((t) => `<div style="padding:0.9em;margin-bottom:0.5em;border-radius:0.7em;background:#262831">${t}</div>`).join("")}</div>`).join("")}</div>`, center), w = q("[data-w]"); const s = M().sortBoard(w, { lists: "[data-list]" }); return { play: once(async () => { await wait(0.2); await s.set([0, 0], [2, 1]); await wait(0.3); await s.set([1, 1], [0, 0]); await wait(0.3); await s.set([2, 1], [1, 0]); }), stop: s }; } });
  add({ id: "arc-move", name: "Arc Move", cat: "Transitions", from: "Foundations", desc: "An element travels by x and y, straight or along an arc.", code: `await Shaderfield.motion.move(el, { x: 240, y: -60 }, { arc: 0.5 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div style="width:min(26em,80%);height:9em;position:relative"><div data-w style="position:absolute;left:0;bottom:0;width:3.4em;height:3.4em;border-radius:1em;background:${ACC}"></div></div>`, center), w = q("[data-w]");  return { play: once(async () => { const X = w.parentElement.clientWidth - w.offsetWidth; for (const arc of [0, 0.35, -0.35]) { await M().move(w, { x: X, y: arc < 0 ? -60 : 0 }, { arc, duration: 0.9 }); await M().move(w, { x: 0, y: 0 }, { arc, duration: 0.9 }); } }) }; } });
  add({ id: "spring-value", name: "Spring", cat: "Interface", from: "Foundations", desc: "A number, or a list of them, that chases its goal and keeps its speed when the goal changes.", code: `const s = Shaderfield.motion.spring([0, 0], ([x, y]) => {
  ball.style.translate = \`\${x}px \${y}px\`;
}, { visualDuration: 0.4, bounce: 0.35 });
addEventListener("pointermove", (e) => s.to([e.clientX, e.clientY]));`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-s style="position:absolute;inset:0;cursor:pointer"><div data-w style="position:absolute;left:50%;top:50%;width:3em;height:3em;margin:-1.5em;border-radius:50%;background:${ACC};pointer-events:none"></div></div>`, center), w = q("[data-w]"); const s = (() => { const box = q("[data-s]"), v = M().spring([0, 0], ([x, y]) => { w.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`; }, { visualDuration: 0.4, bounce: 0.4 }), on = (e) => { const r = box.getBoundingClientRect(); v.to([e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]); }; box.addEventListener("pointerdown", on); return Object.assign(() => { v.stop(); box.removeEventListener("pointerdown", on); }, { to: v.to }); })(); return { play: once(async () => { const W = el.clientWidth * 0.3, H = el.clientHeight * 0.25; for (const p of [[-W, -H], [W, -H], [W, H], [-W, H], [0, 0]]) { s.to(p); await wait(0.42); } }), stop: s }; } });
  add({ id: "stagger-order", name: "Stagger Order", cat: "Interface", from: "Foundations", desc: "Delays by distance: from the middle, the edges, a corner or one cell of a grid. Any helper with a stagger option takes it.", code: `const { stagger, rise } = Shaderfield.motion;
rise(el, { by: "char", stagger: stagger(0.04, { from: "center" }) });
stagger(0.05, { grid: [8, 5], from: 12 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="display:grid;grid-template-columns:repeat(9,2.1em);gap:0.5em;font-size:1.05em">${Array.from({ length: 45 }, () => `<i style="display:block;height:2.1em;border-radius:0.5em;background:${ACC}"></i>`).join("")}</div>`, center), w = q("[data-w]");  return { play: once(async () => { const c = [...w.children]; for (const from of ["center", "edges", "first", 40]) { const f = M().stagger(0.05, { grid: [9, 5], from }), d = c.map((_, i) => f(i, 45)), T = Math.max(...d) + 0.5; await M().play(T, (t) => c.forEach((n, i) => { const u = Math.max(0, Math.min(1, (t - d[i]) / 0.5)), k = Math.sin(u * Math.PI); n.style.transform = `scale(${(1 - k * 0.62).toFixed(3)})`; n.style.opacity = (1 - k * 0.6).toFixed(3); })); } }) }; } });
  add({ id: "cycle-words", name: "Cycle Words", cat: "Text", from: "Foundations", desc: "One word after another passes through the same place in a sentence.", code: `Shaderfield.motion.cycleWords(slot, ["design", "motion", "sound"], { hold: 0.9 });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div style="font-size:3.4em;font-weight:600;letter-spacing:-0.04em;display:flex;gap:0.25em"><span>Made for</span><span data-w style="display:inline-block;color:${ACC};min-width:3.6em"></span></div>`, center), w = q("[data-w]"); const s = M().cycleWords(w, ["design", "motion", "sound", "play"]); return { play: once(async () => { await wait(4); }), stop: s }; } });
  add({ id: "spectrum-ring", name: "Spectrum Ring", cat: "Light", from: "Foundations", desc: "A soft arc of colour travels around a border over a faint line, with a quiet glow behind it.", code: `Shaderfield.motion.spectrumRing(card, { hues: ["#a78bfa", "#60a5fa", "#34d399"] });`, build: (el, b) => { const big = b && el.clientWidth >= 600, q = stage(el, big, `<div data-w style="position:relative;width:20em;padding:2.4em;border-radius:1.6em;background:#101015;font-size:1.1em;box-sizing:border-box;text-align:center">Something is happening</div>`, center), w = q("[data-w]"); const s = M().spectrumRing(w); return { play: once(async () => { await wait(4); }), stop: s }; } });

  // Group related components together: list order drives the grid and the sidebar
  const ORDER_IDS = ["letter-rise","word-rise","line-rise","pop","focus-pull","track-in","color-wave","converge","slam-in","kinetic","roll-words","slot-roll","type-swap","solve","glyph-write","split-tone","word-trail","marquee","pill-words","underline-cycle","neon-type","typewriter","type-log","count-up","lyric-flow","caption-pop","cut-reveal","square-reveal","center-split","rule-list","strike","click-cursor","confetti","bracket-cursor","bracket-hop","pen-trail","press-ripple","arrow-open","shine","pick-focus","focus-card","avatar-lift","tilt-glare","tick-pop","check-draw","lock-click","face-scan","progress-button","switch","icon-swap","like-burst","odometer","digit-pop","dot-morph","state-swap","coin-pill","progress-bars","signal-bars","streak-dots","typing-dots","skeleton","tab-morph","menu-morph","gooey-menu","masked-scroll","live-feed","toast","toast-stack","error-shake","prompt-send","input-dissolve","color-index","step-list","disc-stack","coverflow","card-fan","card-drift","card-flip","shared-morph","drag-swap","photo-flicker","tile-pop","flicker-on","swatch-rise","scan-beam","wire-draw","node-map","timeline-draw","candles","waveform","iris","blinds","column-rise","block-wipe","doors","beam-wipe","stripe-wipe","line-draw","radial-reveal","runway","footer-reveal","whip-pan","mark-expand","circle-flood","circle-sweep","squeeze","camera-push","camera-path","push-through","flash","shock","glow-sheen","impact-glow","border-comet","organic-shimmer","glass-ignite","glitch-slices"];
  const rank = (d) => { const i = ORDER_IDS.indexOf(d.id); return i < 0 ? 999 : i; };
  D.sort((a, b) => rank(a) - rank(b));
  window.SFDemos = D;
  window.SFDemoTheme = { get accent() { return ACC; }, set(c, c2) { ACC = c; ACC2 = c2 || "#f4f4f5"; } };
})();
