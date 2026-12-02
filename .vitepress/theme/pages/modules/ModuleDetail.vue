<script setup lang="ts">
import AnimatedContent from '../../components/vuebits/AnimatedContent.vue';
import GradientText from '../../components/vuebits/GradientText.vue';
import HeroBackground from '../../components/HeroBackground.vue';
import { modules, moduleHref, type ModuleInfo } from '../../data/modules';

export interface DetailFeature {
  title: string;
  desc: string;
  img: string;
  alt: string;
}

export interface DetailRelation {
  slug: string;
  desc: string;
}

const props = defineProps<{
  eyebrow: string;
  title: string;
  lead: string;
  featuresIntro: string;
  features: DetailFeature[];
  relationsDesc: string;
  relations: DetailRelation[];
  scenarioDesc: string;
  ctaTitle: string;
  ctaDesc: string;
  handbookHref: string;
}>();

function relatedModule(slug: string): ModuleInfo {
  const mod = modules.find((m) => m.slug === slug);
  if (!mod) throw new Error(`未知模块: ${slug}`);
  return mod;
}
</script>

<template>
  <div>
    <!-- Hero：模块一句话定位 -->
    <section class="xy-aghero">
      <HeroBackground />
      <div class="xy-container xy-aghero__inner">
        <p class="xy-eyebrow xy-eyebrow--light">{{ props.eyebrow }}</p>
        <h1 class="xy-aghero__title">{{ props.title }}</h1>
        <p class="xy-aghero__lead">{{ props.lead }}</p>
        <div class="xy-cta-row">
          <a :href="props.handbookHref" class="xy-cta xy-cta--primary">查看操作手册</a>
          <a href="/modules" class="xy-cta xy-cta--ghost">返回模块总览</a>
        </div>
      </div>
    </section>

    <!-- 核心功能：图文交替 -->
    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Features</p>
        <h2 class="xy-section-title xy-section-title--lg">
          <GradientText :colors="['#38bdf8', '#c9b6fb', '#38bdf8']" :animation-speed="10">
            核心功能
          </GradientText>
        </h2>
        <p class="xy-section-desc">{{ props.featuresIntro }}</p>
        <div class="xy-feats">
          <AnimatedContent
            v-for="(feat, i) in props.features"
            :key="feat.title"
            :distance="48"
            :duration="0.8"
            :initial-opacity="0"
            class="xy-feat-row"
            :class="{ 'xy-feat-row--flip': i % 2 === 1 }"
          >
            <div class="xy-feat__text">
              <h3 class="xy-feat__title">{{ feat.title }}</h3>
              <p class="xy-feat__desc">{{ feat.desc }}</p>
            </div>
            <img :src="feat.img" :alt="feat.alt" class="xy-feat__img" loading="lazy" />
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- 模块联动 -->
    <section class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Integration</p>
        <h2 class="xy-section-title xy-section-title--lg">模块联动</h2>
        <p class="xy-section-desc">{{ props.relationsDesc }}</p>
        <div class="xy-rels">
          <AnimatedContent
            v-for="rel in props.relations"
            :key="rel.slug"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <a :href="moduleHref(relatedModule(rel.slug))" class="xy-card xy-rel-card">
              <div class="xy-rel-card__head">
                <h3 class="xy-card__title">{{ relatedModule(rel.slug).title }}</h3>
                <span class="xy-rel-card__arrow">→</span>
              </div>
              <p class="xy-card__desc">{{ rel.desc }}</p>
            </a>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- 场景串联 -->
    <section class="xy-section">
      <div class="xy-container xy-scene-band">
        <p class="xy-eyebrow">Scenario</p>
        <h2 class="xy-section-title xy-section-title--lg">在场景里看它工作</h2>
        <p class="xy-section-desc">{{ props.scenarioDesc }}</p>
        <a href="/solutions" class="xy-scene-link">查看场景剧本 →</a>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-ctaband">
      <h2 class="xy-section-title xy-section-title--lg">{{ props.ctaTitle }}</h2>
      <p class="xy-ctaband__desc">{{ props.ctaDesc }}</p>
      <div class="xy-cta-row xy-cta-row--center">
        <a :href="props.handbookHref" class="xy-cta xy-cta--primary">阅读 {{ props.title }} 手册</a>
        <a href="mailto:tianchangjun@outlook.com" class="xy-cta xy-cta--ghost-dark">联系我们</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.xy-aghero {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--xy-hero-gradient);
}

.xy-aghero__inner {
  position: relative;
  z-index: 1;
  padding-top: 150px;
  padding-bottom: 96px;
}

.xy-aghero__title {
  font-size: clamp(30px, 4.6vw, 52px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: rgba(255, 255, 255, 0.95);
  margin: 0 0 18px;
}

.xy-aghero__lead {
  font-size: 17px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
  max-width: 720px;
  margin: 0 0 32px;
}

/* 功能行：图文交替（复用首页场景行节奏） */
.xy-feats {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

.xy-feat-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: center;
}

.xy-feat-row--flip {
  grid-template-columns: 1.2fr 1fr;
}

.xy-feat-row--flip .xy-feat__text {
  order: 2;
}

.xy-feat-row--flip .xy-feat__img {
  order: 1;
}

.xy-feat__title {
  margin: 0 0 14px;
  font-size: 26px;
  font-weight: 620;
  letter-spacing: -0.015em;
}

.xy-feat__desc {
  margin: 0;
  font-size: 16px;
  line-height: 1.75;
  color: var(--xy-muted);
}

.xy-feat__img {
  width: 100%;
  display: block;
  border: 1px solid var(--xy-border);
  border-radius: 16px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.xy-feat__img:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(19, 26, 61, 0.12);
}

/* 模块联动卡 */
.xy-rels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 24px;
}

.xy-rel-card {
  display: block;
  padding: 24px 26px;
  text-decoration: none;
}

.xy-rel-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.xy-rel-card__arrow {
  color: #0284c7;
  font-weight: 600;
  transition: transform 0.15s ease;
}

.xy-rel-card:hover .xy-rel-card__arrow {
  transform: translateX(4px);
}

/* 场景串联 */
.xy-scene-band {
  padding: 0;
}

.xy-scene-link {
  font-size: 15px;
  font-weight: 600;
  color: #0284c7;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* CTA 带状区 */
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
  .xy-feat-row,
  .xy-feat-row--flip {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .xy-feat-row--flip .xy-feat__text {
    order: 1;
  }

  .xy-feat-row--flip .xy-feat__img {
    order: 2;
  }
}

@media (max-width: 600px) {
  .xy-aghero__inner {
    padding-top: 130px;
    padding-bottom: 80px;
  }
}
</style>
