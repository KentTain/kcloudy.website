<script setup lang="ts">
import GradientBlinds from './vuebits/GradientBlinds.vue';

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
      <GradientBlinds
        class="xy-hero-bg__canvas"
        :gradient-colors="['#131a3d', '#38bdf8', '#c9b6fb', '#2b2461']"
        :blind-count="24"
        :angle="30"
        :noise="0.35"
        :distort-amount="0.25"
        spotlight-radius="0.4"
        mix-blend-mode="screen"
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
    linear-gradient(165deg, #131a3d 0%, #2b2461 100%);
}

.xy-hero-bg__canvas {
  position: absolute;
  inset: 0;
}
</style>
