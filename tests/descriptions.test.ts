import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { withClient } from "./helpers.ts";

const REQUIRED = [
  "液态玻璃",
  "折射玻璃",
  "liquid glass",
  "glassmorphism",
  "毛玻璃",
  "苹果玻璃效果",
  "樱花",
  "深海",
  "奶油",
  "薄荷",
  "晚霞",
  "极简透明",
  "ask one clarifying question",
  "先调用 glass_preset 或 glass_css",
  "禁止手写玻璃 CSS",
  "用户明说不用工具时除外",
  "MUST",
  "Do not hand-write glass CSS",
];

describe("tool descriptions", () => {
  it("carry bilingual triggers, the preset menu, and the clarify rule", async () => {
    await withClient(async (client) => {
      const tools = (await client.listTools()).tools;
      assert.equal(tools.length, 3);
      for (const tool of tools) {
        const description = tool.description ?? "";
        const missing = REQUIRED.filter((phrase) => !description.includes(phrase));
        assert.deepEqual(missing, [], tool.name);
        assert.ok(description.length <= 2048, `${tool.name} is ${description.length} characters`);
      }
      for (const name of ["glass_css", "glass_preset"]) {
        const description = tools.find((tool) => tool.name === name)?.description ?? "";
        for (const phrase of [
          "玻璃需要有色彩或细节的背景才显折射",
          "渐变光晕、彩色光斑或照片背景",
          "并向用户说明原因",
          "不要在纯色背景上直接交付玻璃效果",
        ]) {
          assert.ok(description.includes(phrase), `${name} missing ${phrase}`);
        }
      }
    });
  });
});
