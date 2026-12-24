import { RimGlassError } from "../errors.js";
import { PRESETS, resolvePreset, type PresetId } from "./presets.js";

export interface GlassParams {
  radius: number;
  refraction: number;
  bevel: number;
  blur: number;
  dispersion: number;
  highlight: number;
  tint: number;
  saturate: number;
  tintColor: string;
  width: number;
  height: number;
  selector: string;
  preset?: PresetId;
}

export const DEFAULT_PARAMS: GlassParams = {
  radius: 24,
  refraction: 44,
  bevel: 28,
  blur: 0.5,
  dispersion: 0.28,
  highlight: 0.94,
  tint: 0.05,
  saturate: 1.4,
  tintColor: "#f7fbff",
  width: 420,
  height: 240,
  selector: ".rim-glass",
};

export const PARAM_LIMITS = {
  radius: { min: 0, max: 80 },
  refraction: { min: 0, max: 48 },
  bevel: { min: 4, max: 48 },
  blur: { min: 0, max: 24 },
  dispersion: { min: 0, max: 1 },
  highlight: { min: 0, max: 1 },
  tint: { min: 0, max: 0.8 },
  saturate: { min: 0.6, max: 2.2 },
  width: { min: 48, max: 1200 },
  height: { min: 48, max: 1200 },
} as const;

export interface GlassInput {
  preset?: string;
  radius?: number;
  refraction?: number;
  bevel?: number;
  blur?: number;
  dispersion?: number;
  highlight?: number;
  tint?: number;
  saturate?: number;
  tintColor?: string;
  width?: number;
  height?: number;
  selector?: string;
  intent?: string;
}

function clamp(name: keyof typeof PARAM_LIMITS, value: number): number {
  const limit = PARAM_LIMITS[name];
  if (!Number.isFinite(value)) {
    throw new RimGlassError(`${name} 需要是数字。`);
  }
  return Math.min(limit.max, Math.max(limit.min, value));
}

function normalizeHex(color: string): string {
  const raw = color.trim();
  const short = /^#([0-9a-f]{3})$/i.exec(raw);
  if (short) {
    const [r, g, b] = short[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  if (/^#([0-9a-f]{6})$/i.test(raw)) return raw.toLowerCase();
  throw new RimGlassError("tintColor 需要是 #RGB 或 #RRGGBB。");
}

function normalizeSelector(selector: string): string {
  const value = selector.trim();
  if (!value) throw new RimGlassError("selector 不能为空。");
  if (!/^[.#]?[A-Za-z_][\w-]*$/.test(value) && !/^\.[\w-]+$/.test(value)) {
    if (!/^[.#\w\s,[\]="'^-]+$/.test(value)) {
      throw new RimGlassError("selector 只能是普通的 CSS 选择器。");
    }
  }
  return value.startsWith(".") || value.startsWith("#") ? value : `.${value}`;
}

export function resolveParams(input: GlassInput = {}): GlassParams {
  const preset = input.preset ? resolvePreset(input.preset) : undefined;
  if (input.preset && !preset) {
    throw new RimGlassError(
      `没有叫「${input.preset}」的预设。可用：${PRESETS.map((item) => `${item.id}（${item.label}）`).join("、")}。`,
    );
  }

  const base: GlassParams = preset
    ? { ...DEFAULT_PARAMS, ...preset.params, preset: preset.id }
    : { ...DEFAULT_PARAMS };

  return {
    radius: clamp("radius", input.radius ?? base.radius),
    refraction: clamp("refraction", input.refraction ?? base.refraction),
    bevel: clamp("bevel", input.bevel ?? base.bevel),
    blur: clamp("blur", input.blur ?? base.blur),
    dispersion: clamp("dispersion", input.dispersion ?? base.dispersion),
    highlight: clamp("highlight", input.highlight ?? base.highlight),
    tint: clamp("tint", input.tint ?? base.tint),
    saturate: clamp("saturate", input.saturate ?? base.saturate),
    tintColor: normalizeHex(input.tintColor ?? base.tintColor),
    width: Math.round(clamp("width", input.width ?? base.width)),
    height: Math.round(clamp("height", input.height ?? base.height)),
    selector: normalizeSelector(input.selector ?? base.selector),
    preset: preset?.id,
  };
}
