import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("the release script runs on Ubuntu 24.04", () => {
	assert.match(readFileSync("/etc/os-release", "utf8"), /VERSION_ID="24\.04"/);
});
