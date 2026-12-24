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
      --ink: #142033;
      --muted: rgb(20 32 51 / 0.78);
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; min-height: 100%; }
    body {
      font-family: "Iowan Old Style", "Palatino Linotype", Palatino, "Songti SC", serif;
      color: var(--ink);
      background: #f4efe6;
    }
    body[data-tone="dark"] {
      --ink: #f4f7fb;
      --muted: rgb(244 247 251 / 0.86);
    }
    body[data-tone="photo"] {
      --ink: #071422;
      --muted: #071422;
    }
    body[data-tone="photo"] .card p,
    body[data-tone="photo"] .panel p,
    body[data-tone="photo"] .scene,
    body[data-tone="photo"] .lab p,
    body[data-tone="photo"] .slider {
      font-weight: 600;
    }
    body[data-tone="dark"] .card h2,
    body[data-tone="dark"] .card p,
    body[data-tone="dark"] .panel h2,
    body[data-tone="dark"] .panel p,
    body[data-tone="dark"] .scene,
    body[data-tone="dark"] .brand,
    body[data-tone="dark"] .slider,
    body[data-tone="dark"] .chip,
    body[data-tone="dark"] button.glass {
      text-shadow: 0 1px 2px rgb(0 0 0 / 0.55);
    }
    body[data-tone="photo"] .card h2,
    body[data-tone="photo"] .card p,
    body[data-tone="photo"] .panel h2,
    body[data-tone="photo"] .panel p,
    body[data-tone="photo"] .scene,
    body[data-tone="photo"] .brand,
    body[data-tone="photo"] .slider,
    body[data-tone="photo"] .chip,
    body[data-tone="photo"] button.glass,
    body[data-tone="photo"] .lab,
    body[data-tone="photo"] .lab p {
      text-shadow:
        -1px -1px 0 rgb(255 255 255 / 0.95),
        1px -1px 0 rgb(255 255 255 / 0.95),
        -1px 1px 0 rgb(255 255 255 / 0.95),
        1px 1px 0 rgb(255 255 255 / 0.95),
        0 0 6px rgb(255 255 255 / 0.95),
        0 0 14px rgb(255 255 255 / 0.85);
    }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 0;
      background: #f4efe6;
    }
    .backdrop[data-bg="dark"] { background: #12151c; }
    .backdrop[data-bg="light"] { background: #f7f4ee; }
    .backdrop[data-bg="deep-sea"] {
      background:
        radial-gradient(circle at 20% 20%, #1d4f86 0%, transparent 36%),
        radial-gradient(circle at 80% 70%, #0b2a4a 0%, transparent 40%),
        linear-gradient(165deg, #071624 0%, #12385c 55%, #0a2238 100%);
    }
    .backdrop[data-bg="forest"] {
      background:
        radial-gradient(circle at 18% 80%, #1f6b45 0%, transparent 34%),
        radial-gradient(circle at 78% 18%, #3f8f5a 0%, transparent 30%),
        linear-gradient(160deg, #0d2418 0%, #1c4a32 52%, #123024 100%);
    }
    .backdrop[data-bg="sunset"] {
      background:
        radial-gradient(circle at 70% 18%, #ffd08a 0%, transparent 28%),
        linear-gradient(180deg, #2a1848 0%, #c4513a 46%, #f0a15a 78%, #f6d7a8 100%);
    }
    .backdrop[data-bg="rainbow"] {
      background:
        repeating-linear-gradient(
          118deg,
          #ff4f8b 0 36px,
          #ffb703 36px 72px,
          #3DDC97 72px 108px,
          #3d9bff 108px 144px,
          #8b5cf6 144px 180px
        );
    }
    .backdrop[data-bg="paper"] {
      background-color: #f6f1e4;
      background-image:
        linear-gradient(rgb(70 110 160 / 0.18) 1px, transparent 1px),
        linear-gradient(90deg, rgb(70 110 160 / 0.18) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .backdrop[data-bg="photo"],
    .backdrop[data-bg="upload"] {
      background-position: center;
      background-size: cover;
      background-repeat: no-repeat;
    }
    .backdrop[data-bg="photo"] {
      background-image: url("assets/preview-landscape.jpg");
    }
    .editor {
      display: none;
      position: absolute;
      inset: 0;
      grid-template-columns: 220px 1fr;
      background: #1e1e1e;
      color: #d4d4d4;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 13px;
    }
    .backdrop[data-bg="editor"] .editor { display: grid; }
    .editor aside {
      background: #252526;
      border-right: 1px solid #333;
      padding: 16px 14px;
    }
    .editor .file { padding: 4px 0; color: #9cdcfe; }
    .editor .file.dim { color: #858585; }
    .editor main { padding: 0; }
    .editor .tabs {
      display: flex;
      gap: 0;
      background: #2d2d2d;
      border-bottom: 1px solid #333;
    }
    .editor .tab { padding: 10px 14px; color: #969696; }
    .editor .tab.on { background: #1e1e1e; color: #fff; }
    .editor pre { margin: 0; padding: 18px 20px; line-height: 1.7; }
    .kw { color: #c586c0; }
    .fn { color: #dcdcaa; }
    .str { color: #ce9178; }
    .cm { color: #6a9955; }
    .stage {
      position: relative;
      z-index: 1;
      min-height: 100vh;
      padding: 22px 24px 48px;
    }
    .lab {
      margin-bottom: 16px;
      padding: 14px 16px 12px;
      border-radius: 18px;
      color: var(--ink);
      background: rgb(var(--rim-glass-tint-rgb) / var(--rim-glass-tint));
      border: 1px solid rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.7));
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.95)),
        0 10px 24px rgb(16 22 36 / 0.08);
      backdrop-filter: blur(calc(var(--rim-glass-blur) * 1px)) saturate(var(--rim-glass-saturate));
      -webkit-backdrop-filter: blur(calc(var(--rim-glass-blur) * 1px)) saturate(var(--rim-glass-saturate));
    }
    .lab h1 { margin: 0 0 6px; font-size: 1.15rem; }
    .lab p { margin: 0 0 10px; line-height: 1.5; }
    .bg-row, .custom-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .custom-row { margin-top: 10px; }
    .bg-row button, .custom-row label.pick {
      appearance: none;
      border: 1px solid rgb(255 255 255 / 0.45);
      background: rgb(255 255 255 / 0.28);
      color: inherit;
      border-radius: 999px;
      padding: 7px 12px;
      font: inherit;
      cursor: pointer;
    }
    body[data-tone="dark"] .bg-row button,
    body[data-tone="dark"] .custom-row label.pick {
      background: rgb(8 12 20 / 0.28);
      border-color: rgb(255 255 255 / 0.22);
    }
    .bg-row button[aria-pressed="true"] {
      outline: 2px solid currentColor;
    }
    .custom-row input[type="color"] {
      width: 42px;
      height: 32px;
      border: 0;
      background: transparent;
      padding: 0;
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
    .card p, .panel p, .scene { margin: 0; line-height: 1.55; color: var(--muted); }
    .card h2, .panel h2, .brand { color: var(--ink); }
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
    label.slider { display: grid; gap: 4px; margin: 10px 0; font-size: 0.92rem; }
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
        0 10px 24px rgb(16 22 36 / 0.08);
      backdrop-filter: var(--rim-glass-filter, blur(12px) saturate(1.4));
      -webkit-backdrop-filter: var(--rim-glass-filter, blur(12px) saturate(1.4));
    }
    @media (max-width: 860px) {
      .layout, .cards { grid-template-columns: 1fr; }
      .panel { position: static; }
      .stage { padding: 16px 14px 32px; }
      .editor { grid-template-columns: 1fr; }
      .editor aside { display: none; }
    }
  </style>
</head>
<body data-tone="light">
  <div class="backdrop" id="backdrop" data-bg="light">
    <div class="editor" aria-hidden="true">
      <aside>
        <div class="file">src</div>
        <div class="file dim">glass.ts</div>
        <div class="file dim">preview.html</div>
        <div class="file dim">README.md</div>
      </aside>
      <main>
        <div class="tabs"><div class="tab on">glass.ts</div><div class="tab">preview.html</div></div>
        <pre><span class="kw">export function</span> <span class="fn">rimGlass</span>(panel) {
  <span class="cm">// bend the backdrop, keep the type sharp</span>
  <span class="kw">const</span> lens = buildLens(panel.radius, panel.bevel);
  panel.backdropFilter = <span class="str">"url(#rim) blur(3px)"</span>;
  <span class="kw">return</span> lens;
}</pre>
      </main>
    </div>
  </div>
  <div class="stage">
    <section class="lab">
      <h1>背景实验室</h1>
      <p>玻璃近乎透明，颜色来自背景。预设只带轻微着色倾向。换背景时，玻璃参数保持不变，方便对比同一套玻璃在不同环境里的样子。</p>
      <div class="bg-row" id="backgrounds"></div>
      <div class="custom-row">
        <label>纯色 <input id="solid" type="color" value="#f7f4ee" /></label>
        <label class="pick">上传图片或截图 <input id="upload" type="file" accept="image/*" hidden /></label>
      </div>
    </section>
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
          <p>背景会在圆角边缘折一下。卡片中间保持通透，标题不被位移图拉歪。</p>
          <div class="row">
            <button class="glass" data-glass type="button">开始使用</button>
            <button class="glass" data-glass type="button">查看预设</button>
          </div>
        </article>
        <article class="card" data-glass>
          <h2>给 Agent 的液态玻璃</h2>
          <p>同一套圆角矩形距离场，可以贴进普通网页、React 或 Vue。先换背景，再决定参数。</p>
        </article>
        <article class="card" data-glass>
          <h2>同一套玻璃，不同环境</h2>
          <p>深色、浅色、照片和你自己的截图，都可以垫在这套玻璃下面。参数不会跟着背景一起变。</p>
        </article>
        <article class="card" data-glass>
          <h2>降级也还能用</h2>
          <p>如果浏览器不能把 SVG 位移放进 backdrop-filter，页面会退回模糊加饱和，布局和文字仍然完整。</p>
        </article>
      </section>
      <aside class="panel" data-glass>
        <h2>实时调参</h2>
        <div class="presets" id="presets"></div>
        <p class="scene" id="scene">默认参数：边缘折射更强，高光更亮，模糊和着色都很轻，中心通透。</p>
        <label class="slider">圆角 <input id="radius" type="range" min="0" max="48" step="1" value="${DEFAULT_PARAMS.radius}" /></label>
        <label class="slider">折射 <input id="refraction" type="range" min="0" max="48" step="1" value="${DEFAULT_PARAMS.refraction}" /></label>
        <label class="slider">边缘宽度 <input id="bevel" type="range" min="6" max="40" step="1" value="${DEFAULT_PARAMS.bevel}" /></label>
        <label class="slider">模糊 <input id="blur" type="range" min="0" max="16" step="0.5" value="${DEFAULT_PARAMS.blur}" /></label>
        <label class="slider">色散 <input id="dispersion" type="range" min="0" max="1" step="0.02" value="${DEFAULT_PARAMS.dispersion}" /></label>
        <label class="slider">高光 <input id="highlight" type="range" min="0" max="1" step="0.02" value="${DEFAULT_PARAMS.highlight}" /></label>
        <label class="slider">着色 <input id="tint" type="range" min="0" max="0.5" step="0.01" value="${DEFAULT_PARAMS.tint}" /></label>
      </aside>
    </div>
  </div>
  <script>
${GLASS_RUNTIME}
const PRESETS = ${presets};
const BACKGROUNDS = [
  { id: "dark", label: "深色", tone: "dark" },
  { id: "light", label: "浅色", tone: "light" },
  { id: "deep-sea", label: "深海蓝", tone: "dark" },
  { id: "forest", label: "森林绿", tone: "dark" },
  { id: "sunset", label: "晚霞", tone: "dark" },
  { id: "rainbow", label: "彩虹", tone: "light" },
  { id: "paper", label: "网格纸", tone: "light" },
  { id: "editor", label: "代码编辑器", tone: "dark" },
  { id: "photo", label: "照片", tone: "photo" }
];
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
function luminance(hex) {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function markBackground(id) {
  document.querySelectorAll("#backgrounds button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.bg === id ? "true" : "false");
  });
}
function setTone(tone) {
  document.body.dataset.tone = tone;
}
function setBackground(id, tone) {
  const backdrop = document.getElementById("backdrop");
  backdrop.dataset.bg = id;
  if (id !== "upload" && id !== "solid") backdrop.style.backgroundImage = "";
  if (id !== "solid") backdrop.style.backgroundColor = "";
  if (id === "photo") backdrop.style.backgroundImage = 'url("assets/preview-landscape.jpg")';
  setTone(tone);
  markBackground(id);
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
const bgBox = document.getElementById("backgrounds");
BACKGROUNDS.forEach((item) => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.bg = item.id;
  button.textContent = item.label;
  button.addEventListener("click", () => setBackground(item.id, item.tone));
  bgBox.appendChild(button);
});
control("solid").addEventListener("input", () => {
  const color = control("solid").value;
  const backdrop = document.getElementById("backdrop");
  backdrop.dataset.bg = "solid";
  backdrop.style.backgroundImage = "none";
  backdrop.style.backgroundColor = color;
  setTone(luminance(color) < 0.55 ? "dark" : "light");
  markBackground("");
});
control("upload").addEventListener("change", () => {
  const file = control("upload").files && control("upload").files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const backdrop = document.getElementById("backdrop");
    backdrop.dataset.bg = "upload";
    backdrop.style.backgroundColor = "#111";
    backdrop.style.backgroundImage = "url(" + reader.result + ")";
    setTone("photo");
    markBackground("");
  };
  reader.readAsDataURL(file);
});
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
setBackground("light", "light");
applyVars();
  </script>
</body>
</html>
`;
}
