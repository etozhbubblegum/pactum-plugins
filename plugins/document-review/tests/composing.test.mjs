import assert from "node:assert/strict";
import test from "node:test";
import { beginComposing, endComposing, isComposing } from "../ui/store.ts";

test("composing is a counter: refreshes wait while any composer is open", () => {
  assert.equal(isComposing(), false);
  beginComposing();
  beginComposing();
  endComposing();
  assert.equal(isComposing(), true);
  endComposing();
  assert.equal(isComposing(), false);
  endComposing();
  assert.equal(isComposing(), false);
});

test("background work parks while a composer is open and runs once after the last one closes", async () => {
  const { deferWhileComposing } = await import("../ui/store.ts");
  let runs = 0;
  const task = () => { runs += 1; };
  assert.equal(deferWhileComposing(task), false, "nothing is parked while no composer is open");
  beginComposing();
  beginComposing();
  assert.equal(deferWhileComposing(task), true);
  assert.equal(deferWhileComposing(task), true, "the same task is parked once");
  endComposing();
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(runs, 0, "one composer is still open");
  endComposing();
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(runs, 1);
});

test("a poll that finds nothing new does not replace the store object", async () => {
  const { sameValue } = await import("../ui/store.ts");
  assert.equal(sameValue({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true);
  assert.equal(sameValue({ a: 1 }, { a: 2 }), false);
  assert.equal(sameValue(null, { a: 1 }), false);
});

test("the composer is isolated from page paint and sticky blur is off while it is open", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync(new URL("../ui/theme.css", import.meta.url), "utf8");
  assert.match(css, /\.dr-composer \{[^}]*contain: layout paint style; will-change: transform/);
  assert.match(css, /\.dr-scroll\[data-composing\] :is\(\.dr-hdr, \.dr-pass, \.dr-ktbar\) \{[^}]*backdrop-filter: none/);
  assert.match(readFileSync(new URL("../ui/page.tsx", import.meta.url), "utf8"), /data-dr-scroll data-composing=\{composer \? "" : undefined\}/);
});
