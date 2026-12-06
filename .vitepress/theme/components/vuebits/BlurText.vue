<template>
  <p ref="rootRef" class="flex flex-wrap blur-text" :class="className">
    <!-- mounted \u524D\u6E32\u67D3\u7EAF\u6587\u672C\uFF1ASSR \u4E0E hydration \u9996\u5E27\u4E00\u81F4\u3002motion-v \u7684 Motion \u5BF9
      initial \u5185\u8054\u6837\u5F0F\u5728 SSR \u4E0E\u5BA2\u6237\u7AEF\u7684\u5904\u7406\u4E0D\u4E00\u81F4\uFF0C\u76F4\u63A5\u53C2\u4E0E hydration \u4F1A\u89E6\u53D1
      "Hydration completed but contains mismatches"\uFF1Bmounted \u540E\u518D\u6302\u52A8\u753B\u5206\u652F -->
    <template v-if="!mounted">
      <span v-for="(segment, index) in elements" :key="index" style="display: inline-block">
        {{ segment === ' ' ? '\u00A0' : segment }}
        <template v-if="animateBy === 'words' && index < elements.length - 1">&nbsp;</template>
      </span>
    </template>
    <template v-else>
      <Motion
        v-for="(segment, index) in elements"
        :key="index"
        tag="span"
        :initial="fromSnapshot"
        :animate="inView ? buildKeyframes(fromSnapshot, toSnapshots) : fromSnapshot"
        :transition="getTransition(index)"
        @animation-complete="handleAnimationComplete(index)"
        style="display: inline-block; will-change: transform, filter, opacity"
      >
        {{ segment === ' ' ? '\u00A0' : segment }}
        <template v-if="animateBy === 'words' && index < elements.length - 1">&nbsp;</template>
      </Motion>
    </template>
  </p>
</template>

<script setup lang="ts">
import { Motion, type Transition } from 'motion-v';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: (t: number) => number;
  onAnimationComplete?: () => void;
  stepDuration?: number;
};

const buildKeyframes = (
  from: Record<string, string | number>,
  steps: Array<Record<string, string | number>>
): Record<string, Array<string | number>> => {
  const keys = new Set<string>([...Object.keys(from), ...steps.flatMap(s => Object.keys(s))]);

  const keyframes: Record<string, Array<string | number>> = {};
  keys.forEach(k => {
    keyframes[k] = [from[k], ...steps.map(s => s[k])];
  });
  return keyframes;
};

const props = withDefaults(defineProps<BlurTextProps>(), {
  text: '',
  delay: 200,
  className: '',
  animateBy: 'words',
  direction: 'top',
  threshold: 0.1,
  rootMargin: '0px',
  easing: (t: number) => t,
  stepDuration: 0.35
});

const inView = ref(false);
const mounted = ref(false);
const rootRef = useTemplateRef<HTMLParagraphElement>('rootRef');
let observer: IntersectionObserver | null = null;

onMounted(() => {
  mounted.value = true;
  if (!rootRef.value) return;

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        inView.value = true;
        observer?.unobserve(rootRef.value as Element);
      }
    },
    {
      threshold: props.threshold,
      rootMargin: props.rootMargin
    }
  );

  observer.observe(rootRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});

watch(
  () => [props.text, props.animateBy, props.direction, props.delay],
  () => {
    inView.value = false;
    if (rootRef.value) {
      observer?.observe(rootRef.value);
    }
  }
);

const elements = computed(() => (props.animateBy === 'words' ? props.text.split(' ') : props.text.split('')));

const defaultFrom = computed(() =>
  props.direction === 'top' ? { filter: 'blur(10px)', opacity: 0, y: -50 } : { filter: 'blur(10px)', opacity: 0, y: 50 }
);

const defaultTo = computed(() => [
  {
    filter: 'blur(5px)',
    opacity: 0.5,
    y: props.direction === 'top' ? 5 : -5
  },
  {
    filter: 'blur(0px)',
    opacity: 1,
    y: 0
  }
]);

const fromSnapshot = computed(() => props.animationFrom ?? defaultFrom.value);
const toSnapshots = computed(() => props.animationTo ?? defaultTo.value);

const stepCount = computed(() => toSnapshots.value.length + 1);
const totalDuration = computed(() => props.stepDuration * (stepCount.value - 1));

const times = computed(() =>
  Array.from({ length: stepCount.value }, (_, i) => (stepCount.value === 1 ? 0 : i / (stepCount.value - 1)))
);

const getTransition = (index: number): Transition => ({
  duration: totalDuration.value,
  times: times.value,
  delay: (index * props.delay) / 1000,
  ease: props.easing
});

const handleAnimationComplete = (index: number) => {
  if (index === elements.value.length - 1) {
    props.onAnimationComplete?.();
  }
};
</script>
