import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, it } from "node:test";
import { root } from "./helpers.ts";

describe("package", () => {
  it("keeps dist out of git and builds before publish", async () => {
    const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8")) as {
      name: string;
      scripts: Record<string, string>;
      files: string[];
      dependencies: Record<string, string>;
      overrides?: Record<string, string>;
    };
    const ignore = await readFile(join(root, ".gitignore"), "utf8");
    const zod = JSON.parse(await readFile(join(root, "node_modules/zod/package.json"), "utf8")) as {
      version: string;
    };
    assert.equal(pkg.name, "xy-rim-glass");
    assert.equal(pkg.dependencies["@modelcontextprotocol/sdk"], "1.32.3");
    assert.equal(pkg.dependencies.zod, "3.25.76");
    assert.equal(pkg.overrides?.zod, "3.25.76");
    assert.equal(zod.version, "3.25.76");
    assert.match(pkg.scripts.prepublishOnly, /build/);
    assert.ok(pkg.files.includes("dist"));
    assert.ok(pkg.files.includes("preview.html"));
    assert.ok(pkg.files.includes("assets/preview-landscape.jpg"));
    assert.match(ignore, /^dist\/$/m);
  });
});
