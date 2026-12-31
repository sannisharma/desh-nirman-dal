import assert from "node:assert/strict";
import test from "node:test";
import { homePathForLanguage } from "../src/components/homepage/language.mjs";

test("English selection stays on the root homepage", () => {
  assert.equal(homePathForLanguage("en"), "/");
});

test("Hindi selection maps to a stable reloadable Hindi homepage URL", () => {
  assert.equal(homePathForLanguage("hi"), "/hi");
});
