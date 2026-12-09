import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { readRuntimeSource } from "./runtime-modules.mjs";

test("runtime modules gzip size stays within the agreed budget", async () => {
  const script = await readRuntimeSource(fileURLToPath(new URL("../", import.meta.url)));
  const gzipped = gzipSync(script).length;
  assert.ok(gzipped < 60_000, `runtime modules gzip is ${gzipped} bytes; split data before growing further`);
});
