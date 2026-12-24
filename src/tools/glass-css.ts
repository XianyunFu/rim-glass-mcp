import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { clarifyIntent } from "../glass/clarify.js";
import { glassCss } from "../glass/emit-css.js";
import { resolveParams, type GlassInput } from "../glass/params.js";
import { GLASS_CSS_DESCRIPTION } from "./descriptions.js";
import { clarifyResult, errorResult, okResult } from "./result.js";

export const glassCssInput = {
  preset: z.string().optional().describe("Preset id or name: sakura, deep-sea, cream, mint, sunset, clear, or 樱花、深海、奶油、薄荷、晚霞、极简透明."),
  radius: z.number().optional().describe("Corner radius in CSS pixels. Default 24."),
  refraction: z.number().optional().describe("Peak rim shift in pixels. Default 44."),
  bevel: z.number().optional().describe("Width of the refracting rim. Default 28."),
  blur: z.number().optional().describe("Backdrop blur in pixels. Default 0.5, kept light so the center stays clear."),
  dispersion: z.number().optional().describe("RGB split from 0 to 1. Default 0.28."),
  highlight: z.number().optional().describe("Edge highlight from 0 to 1. Default 0.94."),
  tint: z.number().optional().describe("Fill opacity from 0 to 0.8. Default 0.05."),
  saturate: z.number().optional().describe("Backdrop saturation. Default 1.4."),
  tintColor: z.string().optional().describe("Fill color as #RGB or #RRGGBB."),
  width: z.number().optional().describe("Static map width used before the runtime measures the real element."),
  height: z.number().optional().describe("Static map height used before the runtime measures the real element."),
  selector: z.string().optional().describe("CSS selector that receives the glass. Default .rim-glass."),
  intent: z.string().optional().describe("The user's own sentence. Used to catch contradictory requests before generating."),
};

export function buildGlassCss(input: GlassInput) {
  const clarification = clarifyIntent(input.intent);
  if (clarification) return { clarification };
  const params = resolveParams(input);
  const code = glassCss(params);
  return {
    params,
    code,
    summary: `已经按${params.preset ? `预设 ${params.preset}` : "默认参数"}写好可粘贴的 CSS 和 SVG 滤镜。边缘折射约 ${params.refraction}px，模糊 ${params.blur}px，色散 ${params.dispersion}。把 class 加到卡片、按钮或导航上即可。`,
  };
}

export function registerGlassCss(server: McpServer): void {
  server.registerTool(
    "glass_css",
    {
      title: "Glass CSS",
      description: GLASS_CSS_DESCRIPTION,
      inputSchema: z.object(glassCssInput),
    },
    async (input) => {
      try {
        const result = buildGlassCss(input);
        if ("clarification" in result && result.clarification) {
          return clarifyResult(result.clarification.question, result.clarification.reason);
        }
        return okResult(
          { params: result.params, code: result.code },
          result.summary ?? "",
        );
      } catch (error) {
        return errorResult(error);
      }
    },
  );
}
