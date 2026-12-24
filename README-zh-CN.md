<div align="center">

# Rim Glass MCP

**给 AI 编程 agent 用的液态玻璃。**

把 Rim Glass 的那套光学交给会写代码的 agent：圆角矩形距离场，
写成位移图，再用 SVG `feDisplacementMap` 让背景在边缘弯折，
并留下一条克制的 RGB 色散。

![version](https://img.shields.io/badge/version-0.1.0-blue)
![node](https://img.shields.io/badge/node-%E2%89%A522-lightgrey)
![mcp](https://img.shields.io/badge/MCP-stdio-purple)
![license](https://img.shields.io/badge/license-MIT-green)

**简体中文** · [English](README.md)

![湖面照片上的液态玻璃导航和卡片](assets/hero.jpg)

</div>

> 多数毛玻璃只是模糊。Rim Glass 弯的是边缘，中心保持通透，玻璃上的字仍然清楚。

---

## 🚀 快速开始（30 秒）

不用 clone，也不用 build。贴上 npx 配置，然后在**本地**对话里直接说。

```json
{
  "mcpServers": {
    "rim-glass": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "xy-rim-glass"]
    }
  }
}
```

1. 把上面的配置贴进 Cursor 或 Grok Build。Claude Code 则运行 `claude mcp add --transport stdio rim-glass -- npx -y xy-rim-glass`。
2. 打开本地对话，说：「给导航栏和卡片加液态玻璃」。
3. 要微调，在同一段对话里直接说，比如「边缘再弯一点」或「中心再透一点」。

云端对话看不到本地 MCP。请在装好这份配置的电脑上，用本地对话。

---

## ✨ 为什么是 Rim Glass MCP？

Rim Glass 已经作为 Obsidian 插件上架。这个包装把同一套光学做成 MCP 服务，让 Claude Code、Cursor 或其他 agent 能把效果加进 Web 应用。

- **真实边缘折射** — 圆角矩形距离场写出位移图，边缘从镜片内侧取样背景
- **克制的色散** — 红、绿、蓝用略微不同的位移强度，彩虹只停在一条细边上
- **能直接粘贴** — `glass_css` 给出 CSS、SVG 和一小段运行时；`glass_component` 给出 React 和 Vue
- **六套现成样子** — 樱花、深海、奶油、薄荷、晚霞、极简透明
- **可以当场调** — `npx xy-rim-glass preview` 写出 `preview.html` 并打开背景实验室：深色、浅色、照片、你自己的截图，同一套玻璃参数可以在每种背景上对比

---

## 🧰 工具

| 工具 | 做什么 |
| --- | --- |
| `glass_css` | 参数全部可选，返回可直接粘贴的 CSS、SVG 滤镜和使用说明 |
| `glass_component` | 同一套光学，输出 React 组件和 Vue 单文件组件 |
| `glass_preset` | 预设库，每套含参数和适用场景 |

默认参数开箱即用：折射大约 44px，模糊 0.5px，色散 0.28，着色 0.05，边缘高光 0.94。边缘弯折清楚，中心通透。

如果一句话自己打架——比如「很糊，但中心还要通透」，或者同时点了两套预设——工具会先问一句，再生成。

### 预设

| 预设 | 可以这样说 | 适用场景 |
| --- | --- | --- |
| `sakura` | 樱花、粉色、日系 | 春日活动、美妆、生活方式 |
| `deep-sea` | 深海、夜晚、仪表盘 | 仪表盘、夜间阅读、金融界面 |
| `cream` | 奶油、暖白、纸感 | 笔记、阅读、安静的产品页 |
| `mint` | 薄荷、清新、浅色效率工具 | 健康、效率、浅色插画 |
| `sunset` | 晚霞、黄昏、暖高光 | 作品集、音乐、傍晚活动页 |
| `clear` | 极简透明、通透、晶体 | 摄影集和需要看清背景的浮层 |

![樱花预设](assets/preset-sakura.png)

![深海预设](assets/preset-deep-sea.png)

![奶油预设](assets/preset-cream.png)

![薄荷预设](assets/preset-mint.png)

![晚霞预设](assets/preset-sunset.png)

![极简透明预设](assets/preset-clear.png)

---

## 🎨 背景提醒

玻璃需要有色彩或细节的背景，折射才看得见。纯色背景上，包括纯深色页面，玻璃会像一张半透明卡片，边缘弯折会消失。换成照片、渐变光晕或彩色光斑后，边缘弯折就清楚了。

如果页面是纯色或素背景，Agent 会自动加上渐变光晕、彩色光斑或照片背景，并向你说明原因。它不会在纯色背景上直接交付玻璃效果。

---

## 📦 安装

需要 **Node.js 22** 或更新版本。

### 用 npx（推荐）

```bash
npx -y xy-rim-glass
```

这条命令会在 stdio 上启动 MCP 服务。要打开实时预览：

```bash
npx -y xy-rim-glass preview
```

### 从源码构建

```bash
git clone https://github.com/XianyunFu/rim-glass-mcp.git
cd rim-glass-mcp
npm install
npm run build
node dist/index.js preview
```

`dist` 不进仓库。`prepublishOnly` 会自动构建。

---

## 🔌 配置 MCP

### Cursor 与 Grok Build

```json
{
  "mcpServers": {
    "rim-glass": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "xy-rim-glass"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport stdio rim-glass -- npx -y xy-rim-glass
```

---

## 💬 工具示例

### `glass_css`

对 agent 说：「给价格卡片加上液态玻璃。」

```json
{ "selector": ".price-card", "preset": "clear" }
```

结果里有 SVG 滤镜、CSS，以及一段会在卡片尺寸变化时重算位移图的运行时。

### `glass_component`

对 agent 说：「给我一个可以改参数的 React 玻璃面板。」

```json
{ "preset": "sakura", "radius": 28 }
```

会同时得到 React 的 `RimGlass` 和一份 Vue `<script setup>`。props 覆盖圆角、折射、边缘宽度、模糊、色散、高光、着色、饱和度和着色颜色。

### `glass_preset`

对 agent 说：「看看薄荷这套玻璃。」

```json
{ "name": "薄荷" }
```

不传 `name` 时，返回全部六套。

---

## 🌐 浏览器兼容

折射要同时满足两件事：

1. 支持 `backdrop-filter`
2. 能把含 `feDisplacementMap` 的 SVG 滤镜用在 `backdrop-filter` 里

| 引擎 | `backdrop-filter` 里的 SVG 位移 | 访客看到的效果 |
| --- | --- | --- |
| Chromium（Chrome、Edge，以及基于 Chromium 的应用） | 支持 | 真实边缘折射和 RGB 色散 |
| Safari | `backdrop-filter` 和 `feDisplacementMap` 都有，但不能稳定地把 SVG 滤镜用作背景滤镜 | 降级为模糊、饱和、着色和边缘高光 |
| Firefox | 支持 `backdrop-filter`；把 SVG 滤镜放进 `backdrop-filter` 不是稳定路径 | 同样的毛玻璃降级 |

生成的 CSS 始终带着降级：

```css
backdrop-filter: blur(12px) saturate(1.4);
-webkit-backdrop-filter: blur(12px) saturate(1.4);
```

运行时认出 Chromium 后，会升级成 `url(#rim-glass-lens) blur(...) saturate(...)`。玻璃上的文字不会经过位移图。

系统打开 `prefers-reduced-transparency: reduce` 时，面板接近实色，并去掉背景滤镜。

普通的 CSS `filter: url(#...)` 会连同文字一起扭曲像素。Rim Glass 用的是 `backdrop-filter`，所以弯的只是玻璃后面的内容。

---

## 🛠️ 本地开发

```bash
npm install
npm run build
npm test
npm run preview
```

`npm test` 会先构建服务，检查位移图，再通过真实的 MCP 会话调用三个工具。

stdio 服务的日志走 stderr。stdout 留给协议本身。

---

## 📄 许可

MIT
