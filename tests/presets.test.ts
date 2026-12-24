import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { clarifyIntent } from "../src/glass/clarify.ts";
import { resolveParams } from "../src/glass/params.ts";
import { PRESET_IDS, PRESETS, resolvePreset } from "../src/glass/presets.ts";

describe("presets", () => {
  it("ships the six requested looks", () => {
    assert.deepEqual(PRESETS.map((preset) => preset.id), [...PRESET_IDS]);
    assert.equal(resolvePreset("樱花")?.id, "sakura");
    assert.equal(resolvePreset("深海")?.id, "deep-sea");
    assert.equal(resolvePreset("奶油")?.id, "cream");
    assert.equal(resolvePreset("薄荷")?.id, "mint");
    assert.equal(resolvePreset("晚霞")?.id, "sunset");
    assert.equal(resolvePreset("极简透明")?.id, "clear");
  });

  it("keeps default optics clear in the center and quiet at the fringe", () => {
    const params = resolveParams();
    assert.ok(params.blur <= 1);
    assert.ok(params.tint <= 0.08);
    assert.ok(params.dispersion <= 0.35);
    assert.ok(params.refraction >= 40);
    assert.ok(params.highlight >= 0.9);
  });

  it("asks before acting on a contradictory sentence", () => {
    const blur = clarifyIntent("做成很糊的毛玻璃，但中心还要通透清晰");
    assert.ok(blur?.question.includes("通透"));
    const moods = clarifyIntent("用樱花或者深海都可以");
    assert.ok(moods?.question.includes("樱花"));
  });
});
