import { PRESETS, resolvePreset } from "./presets.js";

export interface Clarification {
  question: string;
  reason: string;
}

interface Conflict {
  left: RegExp;
  right: RegExp;
  question: string;
  reason: string;
}

const CONFLICTS: Conflict[] = [
  {
    left: /糊|模糊|磨砂很重|heavy blur|blurry|frosted hard/i,
    right: /通透|清晰|不糊|crystal|clear center|sharp/i,
    question: "你同时提到了更糊和更通透。要偏磨砂，还是保持中心清晰、只在边缘折射？",
    reason: "blur vs clarity",
  },
  {
    left: /色散很强|彩虹很重|strong dispersion|heavy rainbow|明显色散/i,
    right: /克制|轻微|subtle|quiet fringe|不要彩虹/i,
    question: "你同时提到了更强的色散和更克制的色散。边缘彩虹要明显一点，还是只留一条细边？",
    reason: "dispersion strength",
  },
  {
    left: /极简透明|全透明|fully clear|minimal transparent/i,
    right: /厚重|不透明|opaque|heavy frost|磨砂玻璃/i,
    question: "你同时提到了极简透明和更厚的磨砂。这块玻璃要几乎无色，还是做成更实的霜面？",
    reason: "clear vs frost",
  },
  {
    left: /不要折射|无折射|flat glass|no refraction|只要模糊/i,
    right: /液态玻璃|折射|liquid glass|苹果玻璃|edge bend/i,
    question: "你同时提到了不要折射，以及液态玻璃或边缘折射。要真实边缘折射，还是只要普通毛玻璃模糊？",
    reason: "refraction vs frost only",
  },
];

export function clarifyIntent(intent: string | undefined): Clarification | undefined {
  const text = intent?.trim();
  if (!text) return undefined;

  for (const conflict of CONFLICTS) {
    if (conflict.left.test(text) && conflict.right.test(text)) {
      return { question: conflict.question, reason: conflict.reason };
    }
  }

  const mentioned = PRESETS.filter((preset) =>
    preset.aliases.some((alias) => text.toLowerCase().includes(alias.toLowerCase())),
  );
  const unique = [...new Set(mentioned.map((preset) => preset.id))];
  if (unique.length > 1) {
    const labels = mentioned
      .filter((preset, index, list) => list.findIndex((item) => item.id === preset.id) === index)
      .map((preset) => `${preset.label}（${preset.id}）`)
      .join("、");
    return {
      question: `你同时提到了多套预设：${labels}。先选一套，我再按那套参数生成。`,
      reason: "multiple presets",
    };
  }

  const named = resolvePreset(text);
  if (/不要|别用|不是/.test(text) && named && text.includes(named.label)) {
    return {
      question: `你提到了「${named.label}」，语气像是不想用它。要换成哪一套预设，还是直接给自定义参数？`,
      reason: "rejected preset",
    };
  }

  return undefined;
}
