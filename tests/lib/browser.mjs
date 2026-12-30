// A small local server and a headless Chrome or Edge, driven over the DevTools protocol. No packages needed.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

export const ROOT = path.resolve(import.meta.dirname, "../..");
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Wait for something to become true, for up to four seconds
export async function until(check, ms = 4000) { for (const t = Date.now(); Date.now() - t < ms; await wait(40)) if (await check()) return true; return false; }
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript", mjs: "text/javascript", svg: "image/svg+xml", json: "application/json", css: "text/css", png: "image/png", webp: "image/webp", woff2: "font/woff2" };

export function serve(root = ROOT) {
  const server = http.createServer((q, r) => {
    let file = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (file.endsWith(path.sep)) file += "index.html";
    if (!file.startsWith(root)) { r.writeHead(403); return r.end(); }
    fs.readFile(file, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": TYPES[file.split(".").pop()] || "application/octet-stream" }); r.end(e ? "" : d); });
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok({ url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() })));
}

const PLACES = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"];

export async function open({ width = 1000, height = 700, reduced = false } = {}) {
  const bin = PLACES.find((p) => p && fs.existsSync(p));
  if (!bin) throw new Error("No Chrome or Edge found. Set CHROME_PATH.");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shaderfield-test-"));
  const args = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--autoplay-policy=no-user-gesture-required", "--enable-unsafe-swiftshader"];
  if (process.env.CI) args.push("--no-sandbox", "--use-angle=swiftshader");
  const proc = spawn(bin, [...args, "about:blank"], { stdio: "ignore" });
  const portFile = path.join(dir, "DevToolsActivePort");
  let port, page;
  for (let i = 0; i < 150 && !page; i++) {
    await wait(100);
    try { port = port || fs.readFileSync(portFile, "utf8").split("\n")[0]; page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page"); } catch { /* still starting */ }
  }
  if (!page) { proc.kill(); throw new Error("The browser did not start."); }
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
  let n = 0; const waiting = {}, errors = [], requests = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) { waiting[m.id]?.(m); delete waiting[m.id]; return; }
    const p = m.params;
    if (m.method === "Runtime.exceptionThrown") errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text);
    if (m.method === "Runtime.consoleAPICalled" && p.type === "error") errors.push(p.args.map((a) => a.value ?? a.description).join(" "));
    if (m.method === "Network.requestWillBeSent") requests.push(p.request.url);
  };
  const send = (method, params = {}) => new Promise((ok, no) => { waiting[++n] = (m) => (m.error ? no(new Error(`${method}: ${m.error.message}`)) : ok(m.result)); ws.send(JSON.stringify({ id: n, method, params })); });
  for (const d of ["Page", "Runtime", "Network"]) await send(d + ".enable");
  await send("Network.setCacheDisabled", { cacheDisabled: true });
  const size = (w, h, mobile = false) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
  const calm = (on) => send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: on ? "reduce" : "no-preference" }] });
  await size(width, height); await calm(reduced);
  // run(fn, ...args): run a function in the page and give back what it returns
  const run = async (fn, ...a) => { const r = await send("Runtime.evaluate", { expression: typeof fn === "string" ? fn : `(${fn})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  return {
    send, run, errors, requests, size, calm,
    go: async (url) => { await send("Page.navigate", { url }); for (let i = 0; i < 100; i++) { await wait(50); if (await run("document.readyState === 'complete' && location.href !== 'about:blank'").catch(() => false)) return; } throw new Error("Page did not load: " + url); },
    mouse: (type, x, y, o = {}) => send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" && !o.down ? "none" : "left", buttons: o.down || type === "mousePressed" ? 1 : 0, clickCount: o.count ?? 1 }),
    touch: (type, points) => send("Input.dispatchTouchEvent", { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) }),
    key: async (key, code = key, n = { Enter: 13, " ": 32, Escape: 27, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[key] || key.charCodeAt(0)) => { const p = { key, code, windowsVirtualKeyCode: n, ...(key.length === 1 ? { text: key } : key === "Enter" ? { text: "\r" } : {}) }; await send("Input.dispatchKeyEvent", { type: "keyDown", ...p }); await send("Input.dispatchKeyEvent", { type: "keyUp", ...p }); },
    shot: async (file) => fs.writeFileSync(file, Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64")),
    close: async () => { await send("Browser.close").catch(() => {}); ws.close(); await wait(200); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the browser may still hold it */ } },
  };
}
