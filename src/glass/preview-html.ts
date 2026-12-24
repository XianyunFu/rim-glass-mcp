import { DEFAULT_PARAMS } from "./params.js";
import { PRESETS } from "./presets.js";
import { GLASS_RUNTIME } from "./runtime.js";

export function renderPreviewHtml(): string {
  const presets = JSON.stringify(
    PRESETS.map((preset) => ({
      id: preset.id,
      label: preset.label,
      scene: preset.scene,
      params: preset.params,
    })),
  );

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Rim Glass Preview</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><rect width='16' height='16' rx='4' fill='%23ffffff'/></svg>" />
  <style>
    :root {
      --rim-glass-radius: ${DEFAULT_PARAMS.radius};
      --rim-glass-refraction: ${DEFAULT_PARAMS.refraction};
      --rim-glass-bevel: ${DEFAULT_PARAMS.bevel};
      --rim-glass-blur: ${DEFAULT_PARAMS.blur};
      --rim-glass-dispersion: ${DEFAULT_PARAMS.dispersion};
      --rim-glass-highlight: ${DEFAULT_PARAMS.highlight};
      --rim-glass-tint: ${DEFAULT_PARAMS.tint};
      --rim-glass-saturate: ${DEFAULT_PARAMS.saturate};
      --rim-glass-tint-rgb: 247 251 255;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; min-height: 100%; }
    body {
      font-family: "Iowan Old Style", "Palatino Linotype", Palatino, "Songti SC", serif;
      color: #142033;
      background:
        radial-gradient(circle at 12% 18%, #ff7ab8 0%, transparent 28%),
        radial-gradient(circle at 82% 12%, #5ad0ff 0%, transparent 26%),
        radial-gradient(circle at 70% 78%, #ffe066 0%, transparent 30%),
        radial-gradient(circle at 18% 82%, #7dffb3 0%, transparent 28%),
        linear-gradient(160deg, #6d5cff 0%, #ff6b4a 48%, #1ec8c8 100%);
    }
    .stage {
      min-height: 100vh;
      padding: 28px 24px 48px;
      background-image:
        repeating-linear-gradient(90deg, rgb(255 255 255 / 0.16) 0 2px, transparent 2px 28px),
        repeating-linear-gradient(0deg, rgb(20 24 40 / 0.08) 0 1px, transparent 1px 28px);
    }
    .nav, .card, .chip, button.glass {
      --rim-glass-filter: blur(12px) saturate(var(--rim-glass-saturate));
    }
    .nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 14px 18px;
      margin-bottom: 22px;
    }
    .brand { font-weight: 700; letter-spacing: 0.02em; }
    .nav nav { display: flex; gap: 10px; flex-wrap: wrap; }
    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 280px;
      gap: 18px;
    }
    .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .card { padding: 20px 20px 18px; min-height: 168px; }
    .card h2, .panel h2 { margin: 0 0 8px; font-size: 1.25rem; }
    .card p, .panel p, .scene { margin: 0; line-height: 1.55; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
    button.glass, .chip {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 10px 14px;
      font: inherit;
      color: inherit;
    }
    .panel {
      padding: 16px;
      position: sticky;
      top: 16px;
    }
    label { display: grid; gap: 4px; margin: 10px 0; font-size: 0.92rem; }
    input[type="range"] { width: 100%; }
    .presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 4px; }
    .scene { margin-top: 8px; font-size: 0.92rem; min-height: 4.8em; }
    .rim-glass, .nav, .card, .chip, button.glass, .panel {
      border-radius: calc(var(--rim-glass-radius) * 1px);
      background: rgb(var(--rim-glass-tint-rgb) / var(--rim-glass-tint));
      border: 1px solid rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.55));
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.9)),
        inset 0 0 0 1px rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.28)),
        0 18px 40px rgb(16 22 36 / 0.16);
      backdrop-filter: var(--rim-glass-filter, blur(12px) saturate(1.4));
      -webkit-backdrop-filter: var(--rim-glass-filter, blur(12px) saturate(1.4));
    }
    @media (max-width: 860px) {
      .layout, .cards { grid-template-columns: 1fr; }
      .panel { position: static; }
      .stage { padding: 16px 14px 32px; }
    }
  </style>
</head>
<body>
  <div class="stage">
    <header class="nav rim-glass" data-glass>
      <div class="brand">Rim Glass</div>
      <nav>
        <button class="chip" data-glass type="button">概览</button>
        <button class="chip" data-glass type="button">预设</button>
        <button class="chip" data-glass type="button">文档</button>
      </nav>
    </header>
    <div class="layout">
      <section class="cards">
        <article class="card" data-glass>
          <h2>边缘在弯，字还清楚</h2>
          <p>彩色条纹会在圆角边缘折一下。卡片中间保持通透，标题不被位移图拉歪。</p>
          <div class="row">
            <button class="glass" data-glass type="button">开始使用</button>
            <button class="glass" data-glass type="button">查看预设</button>
          </div>
        </article>
        <article class="card" data-glass>
          <h2>给 Agent 的液态玻璃</h2>
          <p>同一套圆角矩形距离场，可以贴进普通网页、React 或 Vue。先看效果，再决定参数。</p>
        </article>
        <article class="card" data-glass>
          <h2>樱花到深海</h2>
          <p>右侧可以切换六套预设，也可以拖滑杆。折射强度、模糊、色散和高光都会马上反映在这些玻璃面上。</p>
        </article>
        <article class="card" data-glass>
          <h2>降级也还能用</h2>
          <p>如果浏览器不能把 SVG 位移放进 backdrop-filter，页面会退回模糊加饱和，布局和文字仍然完整。</p>
        </article>
      </section>
      <aside class="panel" data-glass>
        <h2>实时调参</h2>
        <div class="presets" id="presets"></div>
        <p class="scene" id="scene">默认参数：边缘折射清晰，中心通透，模糊很轻，色散只留一条细边。</p>
        <label>圆角 <input id="radius" type="range" min="0" max="48" step="1" value="${DEFAULT_PARAMS.radius}" /></label>
        <label>折射 <input id="refraction" type="range" min="0" max="48" step="1" value="${DEFAULT_PARAMS.refraction}" /></label>
        <label>边缘宽度 <input id="bevel" type="range" min="6" max="40" step="1" value="${DEFAULT_PARAMS.bevel}" /></label>
        <label>模糊 <input id="blur" type="range" min="0" max="16" step="0.5" value="${DEFAULT_PARAMS.blur}" /></label>
        <label>色散 <input id="dispersion" type="range" min="0" max="1" step="0.02" value="${DEFAULT_PARAMS.dispersion}" /></label>
        <label>高光 <input id="highlight" type="range" min="0" max="1" step="0.02" value="${DEFAULT_PARAMS.highlight}" /></label>
        <label>着色 <input id="tint" type="range" min="0" max="0.5" step="0.01" value="${DEFAULT_PARAMS.tint}" /></label>
      </aside>
    </div>
  </div>
  <script>
${GLASS_RUNTIME}
const PRESETS = ${presets};
const fields = ["radius", "refraction", "bevel", "blur", "dispersion", "highlight", "tint"];
const control = (id) => document.getElementById(id);
const optics = () => ({
  radius: Number(control("radius").value),
  refraction: Number(control("refraction").value),
  bevel: Number(control("bevel").value),
  blur: Number(control("blur").value),
  dispersion: Number(control("dispersion").value),
  saturate: ${DEFAULT_PARAMS.saturate}
});
function applyVars() {
  const root = document.documentElement;
  const values = {
    radius: control("radius").value,
    refraction: control("refraction").value,
    bevel: control("bevel").value,
    blur: control("blur").value,
    dispersion: control("dispersion").value,
    highlight: control("highlight").value,
    tint: control("tint").value
  };
  root.style.setProperty("--rim-glass-radius", values.radius);
  root.style.setProperty("--rim-glass-refraction", values.refraction);
  root.style.setProperty("--rim-glass-bevel", values.bevel);
  root.style.setProperty("--rim-glass-blur", values.blur);
  root.style.setProperty("--rim-glass-dispersion", values.dispersion);
  root.style.setProperty("--rim-glass-highlight", values.highlight);
  root.style.setProperty("--rim-glass-tint", values.tint);
  document.querySelectorAll("[data-glass]").forEach((el) => {
    el.style.setProperty("--rim-glass-radius", values.radius);
    el.style.setProperty("--rim-glass-refraction", values.refraction);
    el.style.setProperty("--rim-glass-bevel", values.bevel);
    el.style.setProperty("--rim-glass-blur", values.blur);
    el.style.setProperty("--rim-glass-dispersion", values.dispersion);
    el.style.setProperty("--rim-glass-highlight", values.highlight);
    el.style.setProperty("--rim-glass-tint", values.tint);
    RimGlass.attach(el, optics());
    RimGlass.refresh(el, optics());
  });
}
function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16)).join(" ");
}
function usePreset(preset) {
  control("radius").value = preset.params.radius;
  control("refraction").value = preset.params.refraction;
  control("bevel").value = preset.params.bevel;
  control("blur").value = preset.params.blur;
  control("dispersion").value = preset.params.dispersion;
  control("highlight").value = preset.params.highlight;
  control("tint").value = preset.params.tint;
  document.documentElement.style.setProperty("--rim-glass-tint-rgb", hexToRgb(preset.params.tintColor));
  document.documentElement.style.setProperty("--rim-glass-saturate", String(preset.params.saturate));
  document.getElementById("scene").textContent = preset.label + " · " + preset.scene;
  applyVars();
}
const box = document.getElementById("presets");
PRESETS.forEach((preset) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chip";
  button.dataset.glass = "";
  button.textContent = preset.label;
  button.addEventListener("click", () => usePreset(preset));
  box.appendChild(button);
});
fields.forEach((id) => document.getElementById(id).addEventListener("input", applyVars));
applyVars();
  </script>
</body>
</html>
`;
}
