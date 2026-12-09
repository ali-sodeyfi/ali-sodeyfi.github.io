import test from "node:test";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { runtimeSource } from "./test-helpers.mjs";

test("runtime modules gzip size stays within the agreed budget", async () => {
  const gzipped = gzipSync(await runtimeSource()).length;
  assert.ok(gzipped < 60_000, `runtime modules gzip is ${gzipped} bytes; split data before growing further`);
});
