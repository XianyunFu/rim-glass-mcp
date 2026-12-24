import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { clarifyIntent } from "../glass/clarify.js";
import { PRESETS, resolvePreset } from "../glass/presets.js";
import { GLASS_PRESET_DESCRIPTION } from "./descriptions.js";
import { clarifyResult, errorResult, okResult } from "./result.js";

export const glassPresetInput = {
  name: z
    .string()
    .optional()
    .describe("Preset id or spoken name. Omit to list every preset."),
  intent: z
    .string()
    .optional()
    .describe("The user's own sentence. Used to catch contradictory requests."),
};

export function buildGlassPreset(name?: string, intent?: string) {
  const clarification = clarifyIntent(intent ?? name);
  if (clarification) return { clarification };

  if (!name?.trim()) {
    return {
      presets: PRESETS,
      summary: `一共 ${PRESETS.length} 套预设：${PRESETS.map((preset) => `${preset.label}（${preset.id}）`).join("、")}。先选一套，再交给 glass_css 或 glass_component。`,
    };
  }

  const preset = resolvePreset(name);
  if (!preset) {
    return {
      presets: PRESETS,
      summary: `没有叫「${name}」的预设。可选：${PRESETS.map((item) => `${item.label}（${item.id}）`).join("、")}。`,
    };
  }

  return {
    preset,
    summary: `${preset.label}：${preset.scene}`,
  };
}

export function registerGlassPreset(server: McpServer): void {
  server.registerTool(
    "glass_preset",
    {
      title: "Glass preset",
      description: GLASS_PRESET_DESCRIPTION,
      inputSchema: glassPresetInput,
    },
    async ({ name, intent }) => {
      try {
        const result = buildGlassPreset(name, intent);
        if ("clarification" in result && result.clarification) {
          return clarifyResult(result.clarification.question, result.clarification.reason);
        }
        return okResult(result as Record<string, unknown>, result.summary);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
