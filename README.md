<div align="center">

# Rim Glass MCP

**Liquid glass for AI agents.**

Give a coding agent the Rim Glass lens: a rounded-rectangle distance field,
a displacement map, and an SVG `feDisplacementMap` that bends the backdrop
along the rim, with a quiet RGB fringe.

![version](https://img.shields.io/badge/version-0.1.0-blue)
![node](https://img.shields.io/badge/node-%E2%89%A522-lightgrey)
![mcp](https://img.shields.io/badge/MCP-stdio-purple)
![license](https://img.shields.io/badge/license-MIT-green)

[简体中文](README-zh-CN.md) · **English**

![Liquid glass navbar and cards over a lake photo](assets/hero.jpg)

</div>

> Most glassmorphism only blurs. Rim Glass bends the edge, keeps the center clear, and leaves the type on top sharp.

---

## 🚀 Quick start (30 seconds)

No clone and no build. Paste this MCP config, then talk to the agent in a **local** chat.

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

1. Paste the config above into Cursor or Grok Build. In Claude Code, run `claude mcp add --transport stdio rim-glass -- npx -y xy-rim-glass`.
2. Open a local chat and say: “Add liquid glass to the navbar and the cards.”
3. To tweak it, just say so in the same chat, for example “stronger rim bend” or “clearer center”.

A cloud chat cannot see a local MCP server. Use a local conversation on the machine where this config is installed.

---

## ✨ Why Rim Glass MCP?

Rim Glass already ships as an Obsidian plugin. This package lifts the same optics into an MCP server, so Claude Code, Cursor, or any other agent can drop the effect into a web app.

- **Real edge refraction** — a rounded-rect SDF writes a displacement map; the rim samples the backdrop from inside the pane
- **Quiet dispersion** — red, green, and blue shift by slightly different scales, so the fringe stays a thin rainbow edge
- **Paste-ready output** — `glass_css` returns CSS, SVG, and a tiny runtime; `glass_component` returns React and Vue
- **Six finished looks** — sakura, deep-sea, cream, mint, sunset, and clear
- **A page you can tune** — `npx xy-rim-glass preview` writes `preview.html` and opens a background lab: dark, light, photo, your own screenshot, and the same glass parameters on every backdrop

---

## 🧰 Tools

| Tool | What it does |
| --- | --- |
| `glass_css` | Optional optics in, paste-ready CSS + SVG filter + usage notes out |
| `glass_component` | The same optics as a React component and a Vue single-file component |
| `glass_preset` | The preset library, each look with parameters and a scene note |

Every parameter is optional. Defaults are meant to look finished on the first paste: refraction about 44px, blur 0.5px, dispersion 0.28, tint 0.05, edge highlight 0.94.

If a request fights itself — “heavy frost, but keep the center crystal clear”, or two presets at once — the tool asks one clarifying question before generating.

### Presets

| Preset | Say | Scene |
| --- | --- | --- |
| `sakura` | cherry blossom, soft pink | Spring campaigns, beauty, lifestyle |
| `deep-sea` | deep sea, night, dashboard | Dashboards, night reading, finance |
| `cream` | cream, warm ivory, paper | Notes, reading, quiet product pages |
| `mint` | mint, fresh, light SaaS | Health, productivity, pale illustrations |
| `sunset` | sunset, dusk, warm highlight | Portfolios, music, evening campaigns |
| `clear` | minimal, transparent, crystal | Galleries and overlays that must keep the background |

![Sakura preset](assets/preset-sakura.png)

![Deep sea preset](assets/preset-deep-sea.png)

![Cream preset](assets/preset-cream.png)

![Mint preset](assets/preset-mint.png)

![Sunset preset](assets/preset-sunset.png)

![Clear preset](assets/preset-clear.png)

---

## 🎨 Background reminder

Refraction is only visible when the backdrop has color or detail. On a flat solid background, including a plain dark page, the glass reads as a translucent card and the rim bend disappears. A photo, a gradient glow, or color blobs make the edge bend obvious.

If the page is a solid or plain background, the agent adds a gradient glow, color blobs, or a photo background, and tells you why. It does not deliver the glass effect on a plain solid background.

---

## 📦 Installation

Requires **Node.js 22** or newer.

### With npx (recommended)

```bash
npx -y xy-rim-glass
```

That starts the MCP server on stdio. To open the live preview:

```bash
npx -y xy-rim-glass preview
```

### From source

```bash
git clone https://github.com/XianyunFu/rim-glass-mcp.git
cd rim-glass-mcp
npm install
npm run build
node dist/index.js preview
```

`dist` is not committed. `prepublishOnly` runs the build.

---

## 🔌 Configure the MCP server

### Cursor and Grok Build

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

## 💬 Tool examples

### `glass_css`

Ask: “Add liquid glass to the pricing cards.”

```json
{ "selector": ".price-card", "preset": "clear" }
```

The result includes the SVG filter, the CSS, and a short runtime that rebuilds the displacement map when the card resizes.

### `glass_component`

Ask: “Give me a React glass panel I can restyle.”

```json
{ "preset": "sakura", "radius": 28 }
```

You get `RimGlass` for React and a Vue `<script setup>` file. Props cover radius, refraction, bevel, blur, dispersion, highlight, tint, saturate, and tintColor.

### `glass_preset`

Ask: “Show me the mint glass preset.”

```json
{ "name": "薄荷" }
```

Omit `name` to list all six looks.

---

## 🌐 Browser support

The refraction path needs two things:

1. `backdrop-filter`
2. an SVG filter, including `feDisplacementMap`, used **inside** `backdrop-filter`

| Engine | SVG displacement in `backdrop-filter` | What visitors see |
| --- | --- | --- |
| Chromium (Chrome, Edge, and Chromium-based apps) | Supported | Real rim refraction and the RGB fringe |
| Safari | `backdrop-filter` and `feDisplacementMap` both exist, but Safari does not reliably apply SVG filters as a backdrop | Frosted fallback: blur, saturate, tint, and the edge highlight |
| Firefox | `backdrop-filter` is supported; SVG filters in `backdrop-filter` are not a stable path | Same frosted fallback |

The generated CSS always ships the fallback:

```css
backdrop-filter: blur(12px) saturate(1.4);
-webkit-backdrop-filter: blur(12px) saturate(1.4);
```

When the runtime detects Chromium, it upgrades that to `url(#rim-glass-lens) blur(...) saturate(...)`. Text on the glass is never passed through the displacement map.

`prefers-reduced-transparency: reduce` turns the pane nearly solid and drops the backdrop filter.

A plain CSS `filter: url(#...)` would warp the element's own pixels, including the type. Rim Glass uses `backdrop-filter` so only what sits behind the pane bends.

---

## 🛠️ Local development

```bash
npm install
npm run build
npm test
npm run preview
```

`npm test` builds the server, checks the displacement map, and calls all three tools through a real MCP session.

Logs from the stdio server go to stderr. stdout is reserved for the protocol.

---

## 📄 License

MIT
