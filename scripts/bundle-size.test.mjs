import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

test("script.js gzip size stays within the agreed budget", async () => {
  const script = await readFile(new URL("../script.js", import.meta.url));
  const gzipped = gzipSync(script).length;
  assert.ok(gzipped < 520_000, `script.js gzip is ${gzipped} bytes; split data before growing further`);
});
