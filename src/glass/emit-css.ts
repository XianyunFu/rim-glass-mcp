import { channelScales, fillDisplacementMap } from "./displacement.js";
import type { GlassParams } from "./params.js";
import { mapToDataUrl } from "./png.js";
import { GLASS_RUNTIME } from "./runtime.js";

function hexToRgb(hex: string): string {
  const value = hex.replace("#", "");
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function glassCss(params: GlassParams): string {
  const map = fillDisplacementMap(params.width, params.height, params.radius, params.bevel);
  const href = mapToDataUrl(map);
  const [red, green, blue] = channelScales(params.refraction, params.dispersion);
  const rgb = hexToRgb(params.tintColor);
  const frost = Math.max(params.blur, 12);

  return `<!--
  Rim Glass — paste-ready liquid glass
  1. Paste the <svg> once, near the end of <body>.
  2. Paste the <style> in your stylesheet.
  3. Paste the <script> after the SVG.
  4. Add class "${params.selector.replace(/^[.#]/, "")}" to cards, buttons, or a nav bar.
  Refraction is applied to the backdrop only, so text on the glass stays sharp.
  Chromium can run the SVG displacement inside backdrop-filter.
  Safari and Firefox fall back to blur + saturate. See the README.
-->
<svg id="rim-glass-defs" aria-hidden="true" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none">
  <defs>
    <filter id="rim-glass-static" filterUnits="userSpaceOnUse" x="-48" y="-48" width="${params.width + 96}" height="${params.height + 96}" color-interpolation-filters="sRGB">
      <feImage href="${href}" result="map" preserveAspectRatio="none" x="0" y="0" width="${params.width}" height="${params.height}"></feImage>
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.45" result="soft"></feGaussianBlur>
      <feDisplacementMap in="soft" in2="map" xChannelSelector="R" yChannelSelector="G" scale="${red.toFixed(3)}" result="shift0"></feDisplacementMap>
      <feDisplacementMap in="soft" in2="map" xChannelSelector="R" yChannelSelector="G" scale="${green.toFixed(3)}" result="shift1"></feDisplacementMap>
      <feDisplacementMap in="soft" in2="map" xChannelSelector="R" yChannelSelector="G" scale="${blue.toFixed(3)}" result="shift2"></feDisplacementMap>
      <feColorMatrix in="shift0" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red"></feColorMatrix>
      <feColorMatrix in="shift1" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green"></feColorMatrix>
      <feColorMatrix in="shift2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue"></feColorMatrix>
      <feComposite in="red" in2="green" operator="arithmetic" k2="1" k3="1" result="rg"></feComposite>
      <feComposite in="rg" in2="blue" operator="arithmetic" k2="1" k3="1"></feComposite>
    </filter>
  </defs>
</svg>
<style>
  ${params.selector} {
    --rim-glass-radius: ${params.radius};
    --rim-glass-refraction: ${params.refraction};
    --rim-glass-bevel: ${params.bevel};
    --rim-glass-blur: ${params.blur};
    --rim-glass-dispersion: ${params.dispersion};
    --rim-glass-highlight: ${params.highlight};
    --rim-glass-tint: ${params.tint};
    --rim-glass-saturate: ${params.saturate};
    --rim-glass-tint-rgb: ${rgb};
    position: relative;
    isolation: isolate;
    overflow: hidden;
    border-radius: calc(var(--rim-glass-radius) * 1px);
    color: inherit;
    background: rgb(var(--rim-glass-tint-rgb) / var(--rim-glass-tint));
    border: 1px solid rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.55));
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.9)),
      inset 0 0 0 1px rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.28)),
      inset 0 -1px 0 rgb(255 255 255 / calc(var(--rim-glass-highlight) * 0.18)),
      0 18px 40px rgb(16 22 36 / 0.16);
    backdrop-filter: blur(${frost}px) saturate(${params.saturate});
    -webkit-backdrop-filter: blur(${frost}px) saturate(${params.saturate});
  }

  ${params.selector}.rim-glass-lens {
    backdrop-filter: var(--rim-glass-filter);
    -webkit-backdrop-filter: var(--rim-glass-filter);
  }

  @media (prefers-reduced-transparency: reduce) {
    ${params.selector} {
      background: rgb(var(--rim-glass-tint-rgb) / 0.92);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }
</style>
<script>
${GLASS_RUNTIME}
RimGlass.mount(${JSON.stringify(params.selector)}, {
  radius: ${params.radius},
  refraction: ${params.refraction},
  bevel: ${params.bevel},
  blur: ${params.blur},
  dispersion: ${params.dispersion},
  saturate: ${params.saturate}
});
</script>
`;
}
