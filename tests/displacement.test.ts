import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { channelScales, fillDisplacementMap, rimStrength, roundedRectSdf } from "../src/glass/displacement.ts";
import { mapToDataUrl } from "../src/glass/png.ts";

describe("displacement map", () => {
  it("keeps the center neutral and bends the rim inward", () => {
    const map = fillDisplacementMap(80, 48, 12, 10);
    const center = ((24 * 80) + 40) * 4;
    assert.equal(map.data[center], 128);
    assert.equal(map.data[center + 1], 128);

    const right = ((24 * 80) + 78) * 4;
    assert.ok(map.data[right] < 128, "right rim should sample inward");
    assert.ok(map.data[right + 2] > 0, "right rim should store height");
  });

  it("treats the outside of the rounded rect as empty", () => {
    assert.ok(roundedRectSdf(0, 0, 80, 48, 16) > 0);
    assert.ok(roundedRectSdf(40, 24, 80, 48, 16) < 0);
    assert.equal(rimStrength(0, 10), 0);
    assert.equal(rimStrength(10, 10), 0);
    assert.ok(rimStrength(1, 10) > 0.7);
  });

  it("splits RGB scales around the base refraction", () => {
    const [red, green, blue] = channelScales(20, 0.5);
    assert.equal(green, 40);
    assert.ok(red > green);
    assert.ok(blue < green);
  });

  it("encodes a PNG data URL", () => {
    const url = mapToDataUrl(fillDisplacementMap(16, 16, 4, 4));
    assert.match(url, /^data:image\/png;base64,/);
    const bytes = Buffer.from(url.split(",")[1] ?? "", "base64");
    assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  });
});
