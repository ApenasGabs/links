import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("OFFICIAL_LINKS contains exclusively Portfolio (apenasgabs.dev), GitHub and LinkedIn", () => {
  const source = fs.readFileSync(
    path.resolve("src/data/links.ts"),
    "utf-8"
  );

  assert.match(source, /https:\/\/apenasgabs\.dev/);
  assert.match(source, /https:\/\/github\.com\/ApenasGabs/);
  assert.match(source, /https:\/\/linkedin\.com\/in\/apenasgabs/);

  const urlMatches = source.match(/url:\s*"https:\/\/[^"]+"/g) || [];
  assert.equal(
    urlMatches.length,
    3,
    "Must contain strictly 3 official outbound links"
  );
});
