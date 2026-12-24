import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { textOf, withClient } from "./helpers.ts";

describe("MCP tools", () => {
  it("lists the three glass tools", async () => {
    await withClient(async (client) => {
      const listed = await client.listTools();
      const names = listed.tools.map((tool) => tool.name).sort();
      assert.deepEqual(names, ["glass_component", "glass_css", "glass_preset"]);
    });
  });

  it("returns paste-ready CSS, both components, and the preset menu", async () => {
    await withClient(async (client) => {
      const css = await client.callTool({ name: "glass_css", arguments: {} });
      assert.equal(css.isError, undefined);
      const cssText = textOf(css);
      assert.match(cssText, /feDisplacementMap/);
      assert.match(cssText, /backdrop-filter/);
      assert.match(cssText, /RimGlass\.mount/);

      const component = await client.callTool({
        name: "glass_component",
        arguments: { preset: "mint" },
      });
      assert.equal(component.isError, undefined);
      const componentText = textOf(component);
      assert.match(componentText, /export function RimGlass/);
      assert.match(componentText, /script setup lang=/);
      assert.match(componentText, /defineProps/);

      const presets = await client.callTool({ name: "glass_preset", arguments: {} });
      assert.equal(presets.isError, undefined);
      const presetText = textOf(presets);
      for (const label of ["樱花", "深海", "奶油", "薄荷", "晚霞", "极简透明"]) {
        assert.match(presetText, new RegExp(label));
      }
    });
  });

  it("asks a clarifying question when the intent contradicts itself", async () => {
    await withClient(async (client) => {
      const result = await client.callTool({
        name: "glass_css",
        arguments: { intent: "做成很糊的毛玻璃，但中心还要通透清晰" },
      });
      assert.equal(result.isError, undefined);
      assert.match(textOf(result), /通透/);
      assert.match(textOf(result), /needsClarification/);
    });
  });
});
