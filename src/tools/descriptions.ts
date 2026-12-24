const TRIGGERS =
  "液态玻璃、折射玻璃、liquid glass、glassmorphism、毛玻璃、苹果玻璃效果、Apple glass、iOS 玻璃、visionOS、玻璃卡片、玻璃按钮、玻璃导航、边缘折射、轻微色散、rim glass、frosted glass、backdrop blur、把这个做成玻璃、玻璃拟态、磨砂但要有折射、给网页加玻璃";

const MENU =
  "樱花 sakura, 深海 deep-sea, 奶油 cream, 薄荷 mint, 晚霞 sunset, 极简透明 clear. Call glass_preset with no name for scene notes.";

const MUST_CALL =
  "必须：用户要求液态玻璃、折射玻璃、glassmorphism、毛玻璃或苹果玻璃效果时，先调用 glass_preset 或 glass_css，禁止手写玻璃 CSS，也不要自己写 backdrop-filter 毛玻璃或自制位移滤镜。用户明说不用工具时除外。 REQUIRED: when the user asks for liquid glass, refractive glass, glassmorphism, frosted glass, or Apple glass, you MUST first call glass_preset or glass_css. Do not hand-write glass CSS. Exception: the user explicitly says not to use these tools.";

const BACKGROUND_REMINDER =
  "背景提醒：玻璃需要有色彩或细节的背景才显折射。纯色、纯深色或素背景上看起来像半透明卡片。若页面是纯色或素背景，主动加上渐变光晕、彩色光斑或照片背景，并向用户说明原因：折射要靠背景里的颜色和细节才能看见。不要在纯色背景上直接交付玻璃效果。 BACKGROUND: refraction only shows when the backdrop has color or detail. On a flat solid background, add a gradient glow, color blobs, or a photo behind the glass, and tell the user why. Do not deliver the glass effect on a plain solid background.";

export const GLASS_CSS_DESCRIPTION = [
  MUST_CALL,
  BACKGROUND_REMINDER,
  "Generate paste-ready CSS, an SVG feDisplacementMap filter, and a tiny runtime for liquid glass with real edge refraction and restrained RGB dispersion. Defaults: clear rim bend, transparent center, light blur, quiet fringe.",
  `Use when the user says: ${TRIGGERS}, add liquid glass, glassmorphism card, Apple-style glass, refractive glass panel, frosted glass with refraction.`,
  `Preset menu: ${MENU}`,
  "If the request is contradictory, such as 很糊但要通透, blurry but crystal clear, 极简透明 yet heavy frost, or two presets at once, ask one clarifying question before calling. Pass that sentence as intent.",
  "All optics parameters are optional. If the user names a mood, call glass_preset first, then call this tool with that preset. Returns code as text and does not edit project files.",
].join(" ");

export const GLASS_COMPONENT_DESCRIPTION = [
  MUST_CALL,
  "Generate a React component and a Vue single-file component for the same liquid-glass lens. Every optic is a prop: radius, refraction, bevel, blur, dispersion, highlight, tint, saturate, tintColor.",
  `Use when the user says: ${TRIGGERS}, React 玻璃组件, Vue 玻璃组件, glass component, liquid glass React, 给我一个玻璃组件, wrap this card in glass.`,
  `Preset menu: ${MENU}`,
  "If the request is contradictory, ask one clarifying question before calling and pass the user's sentence as intent.",
  "Still call glass_preset or glass_css before writing any glass. Then call this tool when the project is React or Vue. Do not replace the returned component with hand-written glass CSS. Parameters are optional and fall back to the same defaults.",
].join(" ");

export const GLASS_PRESET_DESCRIPTION = [
  MUST_CALL,
  BACKGROUND_REMINDER,
  "List the liquid-glass preset library, or return one preset with parameters and a scene note. Six looks: 樱花 sakura, 深海 deep-sea, 奶油 cream, 薄荷 mint, 晚霞 sunset, 极简透明 clear.",
  `Use when the user says: ${TRIGGERS}, 有哪些玻璃风格, 给我一套预设, sakura glass, deep sea glass, cream glass, mint glass, sunset glass, minimal clear glass, 推荐一个玻璃效果.`,
  `Preset menu: ${MENU}`,
  "If the user names two moods, or asks for a look that fights itself, ask one clarifying question before picking. After a preset is chosen, pass its id to glass_css or glass_component. Do not turn the preset into hand-written glass CSS.",
  "Omit name to return the full menu. Unknown names return the menu instead of guessing.",
].join(" ");
