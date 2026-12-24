import type { GlassParams } from "./params.js";
import { GLASS_RUNTIME } from "./runtime.js";

export function reactComponent(params: GlassParams): string {
  return `import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type RimGlassProps = {
  radius?: number;
  refraction?: number;
  bevel?: number;
  blur?: number;
  dispersion?: number;
  highlight?: number;
  tint?: number;
  saturate?: number;
  tintColor?: string;
  className?: string;
  children?: ReactNode;
};

const DEFAULTS = {
  radius: ${params.radius},
  refraction: ${params.refraction},
  bevel: ${params.bevel},
  blur: ${params.blur},
  dispersion: ${params.dispersion},
  highlight: ${params.highlight},
  tint: ${params.tint},
  saturate: ${params.saturate},
  tintColor: "${params.tintColor}",
};

let runtimeReady = false;

function ensureRuntime() {
  if (runtimeReady || typeof window === "undefined") return;
  if (!(window as Window & { RimGlass?: unknown }).RimGlass) {
    const script = document.createElement("script");
    script.textContent = ${JSON.stringify(GLASS_RUNTIME)};
    document.head.appendChild(script);
  }
  runtimeReady = true;
}

export function RimGlass(props: RimGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const radius = props.radius ?? DEFAULTS.radius;
  const refraction = props.refraction ?? DEFAULTS.refraction;
  const bevel = props.bevel ?? DEFAULTS.bevel;
  const blur = props.blur ?? DEFAULTS.blur;
  const dispersion = props.dispersion ?? DEFAULTS.dispersion;
  const highlight = props.highlight ?? DEFAULTS.highlight;
  const tint = props.tint ?? DEFAULTS.tint;
  const saturate = props.saturate ?? DEFAULTS.saturate;
  const tintColor = props.tintColor ?? DEFAULTS.tintColor;

  useEffect(() => {
    ensureRuntime();
    const el = ref.current;
    const api = (window as Window & { RimGlass?: { attach: (node: HTMLElement, optics: object) => void } }).RimGlass;
    if (!el || !api) return;
    api.attach(el, { radius, refraction, bevel, blur, dispersion, saturate });
  }, [radius, refraction, bevel, blur, dispersion, saturate]);

  const style = {
    ["--rim-glass-radius" as string]: radius,
    ["--rim-glass-refraction" as string]: refraction,
    ["--rim-glass-bevel" as string]: bevel,
    ["--rim-glass-blur" as string]: blur,
    ["--rim-glass-dispersion" as string]: dispersion,
    ["--rim-glass-highlight" as string]: highlight,
    ["--rim-glass-tint" as string]: tint,
    ["--rim-glass-saturate" as string]: saturate,
    borderRadius: radius,
    background: \`color-mix(in srgb, \${tintColor} \${Math.round(tint * 100)}%, transparent)\`,
    border: \`1px solid rgb(255 255 255 / \${highlight * 0.55})\`,
    boxShadow: \`inset 0 1px 0 rgb(255 255 255 / \${highlight * 0.9}), 0 10px 24px rgb(16 22 36 / 0.08)\`,
    backdropFilter: \`blur(\${Math.max(blur, 12)}px) saturate(\${saturate})\`,
    WebkitBackdropFilter: \`blur(\${Math.max(blur, 12)}px) saturate(\${saturate})\`,
    overflow: "hidden",
    position: "relative",
  } as CSSProperties;

  return (
    <div ref={ref} className={props.className} style={style}>
      {props.children}
    </div>
  );
}
`;
}

export function vueComponent(params: GlassParams): string {
  return `<script setup lang="ts">
import { onMounted, ref, watch } from "vue";

const props = withDefaults(defineProps<{
  radius?: number;
  refraction?: number;
  bevel?: number;
  blur?: number;
  dispersion?: number;
  highlight?: number;
  tint?: number;
  saturate?: number;
  tintColor?: string;
}>(), {
  radius: ${params.radius},
  refraction: ${params.refraction},
  bevel: ${params.bevel},
  blur: ${params.blur},
  dispersion: ${params.dispersion},
  highlight: ${params.highlight},
  tint: ${params.tint},
  saturate: ${params.saturate},
  tintColor: "${params.tintColor}",
});

const root = ref<HTMLElement | null>(null);

function ensureRuntime() {
  if ((window as Window & { RimGlass?: unknown }).RimGlass) return;
  const script = document.createElement("script");
  script.textContent = ${JSON.stringify(GLASS_RUNTIME)};
  document.head.appendChild(script);
}

function mountGlass() {
  ensureRuntime();
  const api = (window as Window & { RimGlass?: { attach: (node: HTMLElement, optics: object) => void } }).RimGlass;
  if (!root.value || !api) return;
  api.attach(root.value, {
    radius: props.radius,
    refraction: props.refraction,
    bevel: props.bevel,
    blur: props.blur,
    dispersion: props.dispersion,
    saturate: props.saturate,
  });
}

onMounted(mountGlass);
watch(() => [props.radius, props.refraction, props.bevel, props.blur, props.dispersion, props.saturate], mountGlass);
</script>

<template>
  <div
    ref="root"
    class="rim-glass"
    :style="{
      '--rim-glass-radius': radius,
      '--rim-glass-refraction': refraction,
      '--rim-glass-bevel': bevel,
      '--rim-glass-blur': blur,
      '--rim-glass-dispersion': dispersion,
      '--rim-glass-highlight': highlight,
      '--rim-glass-tint': tint,
      '--rim-glass-saturate': saturate,
      borderRadius: radius + 'px',
      background: 'color-mix(in srgb, ' + tintColor + ' ' + Math.round(tint * 100) + '%, transparent)',
      border: '1px solid rgb(255 255 255 / ' + highlight * 0.55 + ')',
      boxShadow: 'inset 0 1px 0 rgb(255 255 255 / ' + highlight * 0.9 + '), 0 10px 24px rgb(16 22 36 / 0.08)',
      backdropFilter: 'blur(' + Math.max(blur, 12) + 'px) saturate(' + saturate + ')',
      WebkitBackdropFilter: 'blur(' + Math.max(blur, 12) + 'px) saturate(' + saturate + ')',
      overflow: 'hidden',
      position: 'relative',
    }"
  >
    <slot />
  </div>
</template>
`;
}
