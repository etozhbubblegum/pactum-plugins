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
