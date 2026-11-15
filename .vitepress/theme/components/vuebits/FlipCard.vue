<template>
  <div class="xy-flip">
    <div class="xy-flip__inner">
      <div class="xy-flip__face xy-flip__front">
        <slot name="front" />
      </div>
      <div class="xy-flip__face xy-flip__back">
        <slot name="back" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 自实现翻转卡（vue-bits 无 FlipCard）：hover 绕 Y 轴翻转，正面撑高、背面绝对覆盖 */
.xy-flip {
  perspective: 1400px;
  height: 100%;
}

.xy-flip__inner {
  position: relative;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1);
  transform-style: preserve-3d;
}

.xy-flip:hover .xy-flip__inner {
  transform: rotateY(180deg);
}

.xy-flip__face {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.xy-flip__front {
  position: relative;
  height: 100%;
}

.xy-flip__back {
  position: absolute;
  inset: 0;
  transform: rotateY(180deg);
}
</style>
