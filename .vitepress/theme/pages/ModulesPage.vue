<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import BlurText from '../components/vuebits/BlurText.vue';
import DecryptedText from '../components/vuebits/DecryptedText.vue';
import FlipCard from '../components/vuebits/FlipCard.vue';
import GradientText from '../components/vuebits/GradientText.vue';
import HeroBackground from '../components/HeroBackground.vue';
import { modules, moduleHref, moduleLinkLabel } from '../data/modules';
</script>

<template>
  <div>
    <!-- Hero：与首页同版式同动画（BlurText 标题 + DecryptedText 文案） -->
    <section class="xy-hero">
      <HeroBackground />
      <div class="xy-hero__content">
        <p class="xy-eyebrow xy-eyebrow--light">Platform</p>
        <h1 class="xy-hero__title">
          <BlurText text="九大业务模块" :delay="120" animate-by="letters" :threshold="0.1" />
        </h1>
        <p class="xy-hero__slogan">
          <DecryptedText
            text="从对话、知识到流程与人事 —— 九个模块共用一个底座，数据互通、权限统一"
            :speed="45"
            animate-on="view"
          />
        </p>
        <div class="xy-hero__cta">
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
            <FlipCard>
              <template #front>
                <a :href="moduleHref(mod)" class="xy-card xy-modcard">
                  <img :src="mod.img" :alt="mod.title" class="xy-card__img" loading="lazy" />
                  <div class="xy-card__body">
                    <h3 class="xy-card__title">{{ mod.title }}</h3>
                    <p class="xy-card__desc">{{ mod.desc }}</p>
                  </div>
                </a>
              </template>
              <template #back>
                <div class="xy-mod-back">
                  <p class="xy-mod-back__title">{{ mod.title }}</p>
                  <p class="xy-mod-back__desc">{{ mod.desc }}</p>
                  <a :href="moduleHref(mod)" class="xy-mod-back__link">{{ moduleLinkLabel(mod) }} →</a>
                </div>
              </template>
            </FlipCard>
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
/* Hero 基础原语在 custom.css 全局（与首页同源） */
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

/* 翻面背面：深蓝渐变底 + 摘要 + 入口（与首页模块卡同语言） */
.xy-mod-back {
  height: 100%;
  background: var(--xy-hero-gradient);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  padding: 22px 22px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.xy-mod-back__title {
  margin: 0 0 10px;
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.xy-mod-back__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.78);
}

.xy-mod-back__link {
  margin-top: auto;
  padding-top: 14px;
  font-size: 14px;
  font-weight: 600;
  color: #7dd3fc;
  text-decoration: none;
}

.xy-mod-back__link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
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
  .xy-modgrid {
    grid-template-columns: 1fr;
  }
}
</style>
