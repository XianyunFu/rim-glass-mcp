import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { clarifyIntent } from "../glass/clarify.js";
import { reactComponent, vueComponent } from "../glass/emit-component.js";
import { resolveParams, type GlassInput } from "../glass/params.js";
import { glassCssInput } from "./glass-css.js";
import { GLASS_COMPONENT_DESCRIPTION } from "./descriptions.js";
import { clarifyResult, errorResult, okResult } from "./result.js";

export function buildGlassComponent(input: GlassInput) {
  const clarification = clarifyIntent(input.intent);
  if (clarification) return { clarification };
  const params = resolveParams(input);
  return {
    params,
    react: reactComponent(params),
    vue: vueComponent(params),
    summary: `React 和 Vue 组件都写好了。props 可以调圆角、折射、模糊、色散、高光和着色。默认边缘清楚、中心通透。`,
  };
}

export function registerGlassComponent(server: McpServer): void {
  server.registerTool(
    "glass_component",
    {
      title: "Glass component",
      description: GLASS_COMPONENT_DESCRIPTION,
      inputSchema: z.object(glassCssInput),
    },
    async (input) => {
      try {
        const result = buildGlassComponent(input);
        if ("clarification" in result && result.clarification) {
          return clarifyResult(result.clarification.question, result.clarification.reason);
        }
        return okResult(
          { params: result.params, react: result.react, vue: result.vue },
          result.summary ?? "",
        );
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
