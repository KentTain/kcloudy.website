<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import GradientText from '../components/vuebits/GradientText.vue';
import HeroBackground from '../components/HeroBackground.vue';
import { modules, moduleHref, moduleLinkLabel } from '../data/modules';
</script>

<template>
  <div>
    <!-- Hero：深蓝紫渐变 + vue-bits 背景 -->
    <section class="xy-modhero">
      <HeroBackground />
      <div class="xy-container xy-modhero__inner">
        <p class="xy-eyebrow xy-eyebrow--light">Platform</p>
        <h1 class="xy-modhero__title">九大业务模块</h1>
        <p class="xy-modhero__lead">
          从对话、知识到流程与人事，九个模块共用一个底座：数据互通、权限统一、体验一致。
          功能之间天然贯通，不再是孤岛工具的拼装。
        </p>
        <div class="xy-cta-row">
          <a href="/handbook/" class="xy-cta xy-cta--primary">进入使用手册</a>
          <a href="/about" class="xy-cta xy-cta--ghost">了解鑫亚</a>
        </div>
      </div>
    </section>

    <!-- 能力矩阵：9 张模块卡，整卡可点 -->
    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Capabilities</p>
        <h2 class="xy-section-title xy-section-title--lg">
          <GradientText :colors="['#38bdf8', '#c9b6fb', '#38bdf8']" :animation-speed="10">
            能力矩阵
          </GradientText>
        </h2>
        <p class="xy-section-desc">每个模块都有一页完整介绍：核心功能、模块联动与上手路径。</p>
        <div class="xy-modgrid">
          <AnimatedContent
            v-for="mod in modules"
            :key="mod.slug"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <a :href="moduleHref(mod)" class="xy-card xy-modcard">
              <img :src="mod.img" :alt="mod.title" class="xy-card__img" loading="lazy" />
              <div class="xy-card__body">
                <h3 class="xy-card__title">{{ mod.title }}</h3>
                <p class="xy-card__desc">{{ mod.desc }}</p>
                <span class="xy-modcard__link">{{ moduleLinkLabel(mod) }} →</span>
              </div>
            </a>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-ctaband">
      <h2 class="xy-section-title xy-section-title--lg">挑一个模块，从手册第一个任务开始</h2>
      <p class="xy-ctaband__desc">每个任务都写清楚在哪做、怎么做、做到什么程度算完成，当天就能跑通。</p>
      <div class="xy-cta-row xy-cta-row--center">
        <a href="/handbook/" class="xy-cta xy-cta--primary">开始阅读手册</a>
        <a href="/#scenes" class="xy-cta xy-cta--ghost-dark">查看应用场景</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.xy-modhero {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--xy-hero-gradient);
}

.xy-modhero__inner {
  position: relative;
  z-index: 1;
  padding-top: 150px;
  padding-bottom: 96px;
}

.xy-modhero__title {
  font-size: clamp(30px, 4.6vw, 52px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: rgba(255, 255, 255, 0.95);
  margin: 0 0 18px;
}

.xy-modhero__lead {
  font-size: 17px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
  max-width: 720px;
  margin: 0 0 32px;
}

.xy-modgrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.xy-modcard {
  display: flex;
  flex-direction: column;
  text-decoration: none;
}

.xy-modcard__link {
  margin-top: auto;
  padding-top: 14px;
  font-size: 14px;
  font-weight: 600;
  color: #0284c7;
}

.xy-ctaband {
  text-align: center;
  background: linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%);
}

.xy-ctaband__desc {
  font-size: 17px;
  line-height: 1.7;
  color: var(--xy-muted);
  margin: 12px 0 36px;
}

@media (max-width: 900px) {
  .xy-modgrid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .xy-modhero__inner {
    padding-top: 130px;
    padding-bottom: 80px;
  }

  .xy-modgrid {
    grid-template-columns: 1fr;
  }
}
</style>
