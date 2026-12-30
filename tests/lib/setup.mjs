// What every browser test file needs: a site, a browser and a blank page for each test.
import { before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { open, serve } from "./browser.mjs";

export function setup() {
  const t = {};
  before(async () => { t.site = await serve(); t.b = await open(); });
  after(async () => { if (t.b) await t.b.close(); t.site.close(); });
  beforeEach(async () => {
    const b = t.b; await b.calm(false); await b.size(1000, 700); await b.go(t.site.url + "tests/pages/blank.html"); b.errors.length = 0;
    await b.run(() => { window.M = Shaderfield.motion; window.S = document.getElementById("stage"); window.sleep = (ms) => new Promise((r) => setTimeout(r, ms)); });
  });
  t.clean = () => assert.deepEqual(t.b.errors, []);
  t.near = (a, c, by, what) => assert.ok(Math.abs(a - c) <= by, `${what || "value"}: ${a} is not within ${by} of ${c}`);
  return t;
}
