// Every page in examples/ opens without errors and fits a phone.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, open, serve, wait } from "./lib/browser.mjs";

let site, b; before(async () => { site = await serve(); b = await open(); await b.size(375, 780, true); }); after(async () => { await b.close(); site.close(); });
for (const f of fs.readdirSync(path.join(ROOT, "examples")).filter((x) => x.endsWith(".html"))) test(f, async () => {
  b.errors.length = 0; await b.go(site.url + "examples/" + f); await wait(500);
  assert.deepEqual(b.errors, []); assert.ok(await b.run("document.documentElement.scrollWidth <= innerWidth"), "it scrolls sideways"); assert.ok(await b.run("document.title.length > 5"));
});
