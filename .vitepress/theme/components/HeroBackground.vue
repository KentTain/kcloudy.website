<script setup lang="ts">
import Aurora from './vuebits/Aurora.vue';

defineProps<{
  /** 无 GPU / 降级时显示的静态渐变兜底 */
  fallbackGradient?: string;
}>();
</script>

<template>
  <div class="xy-hero-bg">
    <div
      class="xy-hero-bg__fallback"
      :style="fallbackGradient ? { background: fallbackGradient } : undefined"
    />
    <ClientOnly>
      <Aurora
        class="xy-hero-bg__canvas"
        :color-stops="['#131a3d', '#38bdf8', '#c9b6fb']"
        :amplitude="1.0"
        :blend="0.5"
        :speed="0.8"
      />
    </ClientOnly>
  </div>
</template>

<style scoped>
.xy-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.xy-hero-bg__fallback {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(120% 90% at 15% 10%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0) 55%),
    radial-gradient(120% 90% at 85% 25%, rgba(201, 182, 251, 0.32) 0%, rgba(201, 182, 251, 0) 60%),
    linear-gradient(165deg, #131a3d 0%, #2b2461 80%, #c9b6fb 100%);
}

.xy-hero-bg__canvas {
  position: absolute;
  inset: 0;
}
</style>
