export const PRESET_IDS = ["sakura", "deep-sea", "cream", "mint", "sunset", "clear"] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export interface GlassPreset {
  id: PresetId;
  label: string;
  aliases: string[];
  scene: string;
  sceneEn: string;
  params: {
    radius: number;
    refraction: number;
    bevel: number;
    blur: number;
    dispersion: number;
    highlight: number;
    tint: number;
    saturate: number;
    tintColor: string;
  };
}

export const PRESETS: GlassPreset[] = [
  {
    id: "sakura",
    label: "樱花",
    aliases: ["樱花", "sakura", "cherry", "blossom", "粉色", "日系", "少女"],
    scene: "适合春日活动页、美妆与生活方式站点。粉调很浅，边缘折射清楚，中心仍能看清后面的花瓣和照片。",
    sceneEn: "Spring campaigns, beauty, and lifestyle pages. A pale petal tint, a clear rim bend, and a center that still shows the photo behind it.",
    params: {
      radius: 26,
      refraction: 24,
      bevel: 18,
      blur: 3,
      dispersion: 0.26,
      highlight: 0.78,
      tint: 0.16,
      saturate: 1.35,
      tintColor: "#ffe4ef",
    },
  },
  {
    id: "deep-sea",
    label: "深海",
    aliases: ["深海", "deep-sea", "deep sea", "ocean", "夜晚", "午夜", "night"],
    scene: "适合仪表盘、夜间阅读和金融界面。折射略强，模糊仍克制，深蓝底上的字不会糊成一团。",
    sceneEn: "Dashboards, night reading, and finance UIs. A slightly stronger bend, restrained blur, and type that stays readable on a deep blue field.",
    params: {
      radius: 20,
      refraction: 30,
      bevel: 22,
      blur: 4,
      dispersion: 0.22,
      highlight: 0.58,
      tint: 0.22,
      saturate: 1.28,
      tintColor: "#d7e6ff",
    },
  },
  {
    id: "cream",
    label: "奶油",
    aliases: ["奶油", "cream", "beige", "燕麦", "暖白", "纸感"],
    scene: "适合笔记、阅读和安静的产品页。暖白薄雾，高光柔和，长时间看也不刺眼。",
    sceneEn: "Notes, reading, and quiet product pages. A warm ivory veil, a soft highlight, and contrast that stays comfortable for a long session.",
    params: {
      radius: 28,
      refraction: 20,
      bevel: 18,
      blur: 3.5,
      dispersion: 0.16,
      highlight: 0.64,
      tint: 0.2,
      saturate: 1.18,
      tintColor: "#fff6e8",
    },
  },
  {
    id: "mint",
    label: "薄荷",
    aliases: ["薄荷", "mint", "清新", "fresh", "绿", "健康"],
    scene: "适合健康、效率和浅色 SaaS。中心更透，模糊更低，适合叠在浅色插画或表格上。",
    sceneEn: "Health, productivity, and light SaaS. A clearer center and lower blur, so illustrations and tables behind the glass stay sharp.",
    params: {
      radius: 22,
      refraction: 26,
      bevel: 18,
      blur: 2,
      dispersion: 0.22,
      highlight: 0.74,
      tint: 0.12,
      saturate: 1.42,
      tintColor: "#e7fff6",
    },
  },
  {
    id: "sunset",
    label: "晚霞",
    aliases: ["晚霞", "sunset", "dusk", "黄昏", "日落", "暖橙"],
    scene: "适合作品集、音乐和傍晚活动页。边缘高光偏暖，色散略明显，但仍停在一条细彩虹边上。",
    sceneEn: "Portfolios, music, and evening campaigns. A warm rim highlight and a slightly livelier fringe that still stays a thin rainbow edge.",
    params: {
      radius: 24,
      refraction: 27,
      bevel: 20,
      blur: 3,
      dispersion: 0.34,
      highlight: 0.82,
      tint: 0.18,
      saturate: 1.48,
      tintColor: "#ffe8d6",
    },
  },
  {
    id: "clear",
    label: "极简透明",
    aliases: ["极简透明", "极简", "透明", "clear", "minimal", "transparent", "crystal"],
    scene: "适合摄影集、作品墙和需要看清背景的浮层。几乎无色，折射集中在细边上，背景细节尽量保留。",
    sceneEn: "Photo galleries, showcases, and overlays that must keep the background readable. Almost colorless, with refraction kept to a thin rim.",
    params: {
      radius: 16,
      refraction: 22,
      bevel: 14,
      blur: 1.5,
      dispersion: 0.12,
      highlight: 0.5,
      tint: 0.06,
      saturate: 1.22,
      tintColor: "#ffffff",
    },
  },
];

const BY_ID = new Map(PRESETS.map((preset) => [preset.id, preset]));

export function resolvePreset(input: string): GlassPreset | undefined {
  const raw = input.trim().toLowerCase();
  if (!raw) return undefined;
  const direct = BY_ID.get(raw as PresetId);
  if (direct) return direct;
  return PRESETS.find((preset) =>
    preset.aliases.some((alias) => alias.toLowerCase() === raw || raw.includes(alias.toLowerCase())),
  );
}

export function presetMenu(): string {
  return PRESETS.map(
    (preset) =>
      `${preset.id} / ${preset.label}: ${preset.scene} EN: ${preset.sceneEn}`,
  ).join(" ");
}
