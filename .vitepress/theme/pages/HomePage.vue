<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import BlurText from '../components/vuebits/BlurText.vue';
import CountUp from '../components/vuebits/CountUp.vue';
import DecryptedText from '../components/vuebits/DecryptedText.vue';
import FlipCard from '../components/vuebits/FlipCard.vue';
import GlareHover from '../components/vuebits/GlareHover.vue';
import GradientText from '../components/vuebits/GradientText.vue';
import HeroBackground from '../components/HeroBackground.vue';

const stats = [
  { to: 9, label: '业务模块', suffix: '大' },
  { to: 103, label: '篇操作手册', suffix: '' },
  { to: 4, label: '端到端场景', suffix: '类' },
];

const capabilities = [
  {
    title: 'AI 对话',
    desc: '流式对话、人格档案、工具调用与表单确认，写操作双人复核不越界。',
    img: '/handbook/assets/agent/h152f5fd0.webp',
  },
  {
    title: '知识库',
    desc: '入库审批、检索测试、带引用问答，每句回答可追溯到源文档片段。',
    img: '/handbook/assets/knowledge/hb4cd61f7.webp',
  },
  {
    title: '文档库',
    desc: '解析切片、向量索引、多格式导入，文档从上传到可问答全程可视。',
    img: '/handbook/assets/library/heb1fe21b.webp',
  },
  {
    title: '工具与接口',
    desc: '技能 / MCP / 接口库三类工具域，导入即测、发布即用。',
    img: '/handbook/assets/tools/hf6562e98.webp',
  },
  {
    title: '本体治理',
    desc: '可视化建模、SKOS 概念、规则推理与版本发布，语义资产全生命周期。',
    img: '/handbook/assets/ontology/hed73bd14.webp',
  },
  {
    title: '元数据',
    desc: '资产检索、血缘关系、术语指标与质控观测，数据资产一目了然。',
    img: '/handbook/assets/metadata/h52910fdf.webp',
  },
  {
    title: '流程审批',
    desc: '拖拽式流程设计器、会签驳回策略、超时流转与全流程跟踪。',
    img: '/handbook/assets/workflow/h16bb3580.webp',
  },
  {
    title: '人力资源',
    desc: '组织人事、考勤假期、招聘薪酬绩效，HR 全域数字化闭环。',
    img: '/handbook/assets/hr/h9a57f857.webp',
  },
  {
    title: '智能体编排',
    desc: '技能装配、记忆策展、计划任务与桌面端，AI 按你的节奏工作。',
    img: '/handbook/assets/agent/h3115001b.webp',
  },
];

const scenes = [
  {
    title: '知识库问答全链路',
    desc: '上传文档 → 解析切片 → 提交入库 → 审批通过 → 带引用问答，每一步都有明确完成判定，回答逐句可溯源。',
    img: '/handbook/assets/knowledge/hb6169ae3.webp',
  },
  {
    title: '审批流程可视化搭建',
    desc: '拖拽节点、会签策略、条件分支与 AI 生成草稿，审批流从业务诉求到上线部署当日完成。',
    img: '/handbook/assets/workflow/h850e2a88.webp',
  },
  {
    title: 'HR 数字员工台',
    desc: '员工自助请假、经理团队工作台、AI 导入考勤，审批通过自动联动余额与考勤记录。',
    img: '/handbook/assets/hr/h5d65457b.webp',
  },
];
</script>

<template>
  <div>
    <!-- Hero：深蓝紫渐变 + vue-bits 背景 -->
    <section class="xy-hero">
      <HeroBackground />
      <div class="xy-hero__content">
        <div class="xy-hero__headline">
          <img src="/logo.png" alt="鑫亚咨询" class="xy-hero__logo" />
          <BlurText
            class="xy-hero__title"
            text="企业级 AI 助手平台"
            :delay="120"
            animate-by="letters"
            :threshold="0.1"
          />
        </div>
        <p class="xy-hero__slogan">
          <DecryptedText
            text="对话 · 知识 · 治理 · 流程 —— 让每个团队拥有自己的 AI 中台"
            :speed="45"
            animate-on="view"
          />
        </p>
        <div class="xy-hero__cta">
          <a href="/handbook/" class="xy-cta xy-cta--primary">进入使用手册</a>
          <a href="/about/" class="xy-cta xy-cta--ghost">了解鑫亚</a>
        </div>
      </div>
    </section>

    <!-- 数据条 -->
    <section class="xy-stats">
      <AnimatedContent
        v-for="stat in stats"
        :key="stat.label"
        :distance="60"
        :duration="0.8"
        :initial-opacity="0"
      >
        <div class="xy-stats__item">
          <span class="xy-stats__number">
            <CountUp :to="stat.to" :duration="1.6" />{{ stat.suffix }}
          </span>
          <span class="xy-stats__label">{{ stat.label }}</span>
        </div>
      </AnimatedContent>
    </section>

    <!-- 能力矩阵 -->
    <section id="capabilities" class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Capabilities</p>
        <h2 class="xy-section-title xy-section-title--lg">
          <GradientText :colors="['#38bdf8', '#c9b6fb', '#38bdf8']" :animation-speed="10">
            一体化能力矩阵
          </GradientText>
        </h2>
        <p class="xy-section-desc">九大模块覆盖企业 AI 落地全链路，功能之间天然贯通，不再是孤岛工具的拼装。</p>
        <div class="xy-cap-grid">
          <AnimatedContent
            v-for="cap in capabilities"
            :key="cap.title"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
            class="xy-cap-cell"
          >
            <FlipCard>
              <template #front>
                <article class="xy-card">
                  <img :src="cap.img" :alt="cap.title" class="xy-card__img" loading="lazy" />
                  <div class="xy-card__body">
                    <h3 class="xy-card__title">{{ cap.title }}</h3>
                    <p class="xy-card__desc">{{ cap.desc }}</p>
                  </div>
                </article>
              </template>
              <template #back>
                <div class="xy-cap-back">
                  <p class="xy-cap-back__eyebrow">{{ cap.title }}</p>
                  <p class="xy-cap-back__desc">{{ cap.desc }}</p>
                  <a href="/handbook/" class="xy-cap-back__link">查看使用手册 →</a>
                </div>
              </template>
            </FlipCard>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- 应用场景 -->
    <section id="scenes" class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Scenarios</p>
        <h2 class="xy-section-title xy-section-title--lg">照着手册，当天跑通完整业务</h2>
        <p class="xy-section-desc">四篇端到端场景剧本把多个模块串成完整业务，每一步都有明确完成判定。</p>
        <div class="xy-scenes">
          <AnimatedContent
            v-for="(scene, i) in scenes"
            :key="scene.title"
            :distance="48"
            :duration="0.8"
            :initial-opacity="0"
            class="xy-scene-row"
            :class="{ 'xy-scene-row--flip': i % 2 === 1 }"
          >
            <div class="xy-scene__text">
              <h3 class="xy-scene__title">{{ scene.title }}</h3>
              <p class="xy-scene__desc">{{ scene.desc }}</p>
              <a href="/handbook/scene/" class="xy-scene__link">查看场景剧本 →</a>
            </div>
            <GlareHover
              class-name="xy-scene-glare"
              width="100%"
              height="auto"
              background="transparent"
              border-radius="16px"
              border-color="var(--xy-border)"
              :glare-size="320"
              :glare-opacity="0.4"
              :transition-duration="800"
            >
              <img :src="scene.img" :alt="scene.title" class="xy-scene__img xy-scene__img--flat" loading="lazy" />
            </GlareHover>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-cta-band">
      <h2 class="xy-section-title xy-section-title--lg xy-cta-band__title">从第一句对话开始，把事办成</h2>
      <p class="xy-cta-band__desc">打开操作手册，每个任务都写清楚在哪做、怎么做、做到什么程度算完成。</p>
      <div class="xy-hero__cta">
        <a href="/handbook/" class="xy-cta xy-cta--primary">开始阅读手册</a>
        <a href="mailto:tianchangjun@outlook.com" class="xy-cta xy-cta--ghost-dark">联系我们</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.xy-hero {
  position: relative;
  min-height: 560px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--xy-hero-gradient);
}

.xy-hero__content {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 140px 24px 120px;
  width: 100%;
}

.xy-hero__headline {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
}

.xy-hero__logo {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
}

.xy-hero__title {
  margin: 0;
  font-size: clamp(36px, 6vw, 64px);
  font-weight: 650;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: rgba(255, 255, 255, 0.95);
}

@media (max-width: 600px) {
  .xy-hero__headline {
    gap: 14px;
  }

  .xy-hero__logo {
    width: 52px;
    height: 52px;
  }
}

.xy-hero__slogan {
  margin: 0 0 36px;
  font-size: clamp(16px, 2.2vw, 20px);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

.xy-hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.xy-cta {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.15s ease, background-color 0.15s ease;
}

.xy-cta--primary {
  background: var(--xy-brand-gradient);
  color: #fff;
}

.xy-cta--primary:hover {
  filter: brightness(1.08);
}

.xy-cta--ghost {
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: rgba(255, 255, 255, 0.95);
}

.xy-cta--ghost:hover {
  background: rgba(255, 255, 255, 0.12);
}

.xy-cta--ghost-dark {
  border: 1px solid var(--xy-border);
  color: var(--xy-ink);
}

.xy-cta--ghost-dark:hover {
  background: rgba(35, 39, 46, 0.05);
}

/* 数据条 */
.xy-stats {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 8px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px 96px;
}

.xy-stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.xy-stats__number {
  font-size: 44px;
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.02em;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.xy-stats__label {
  font-size: 14px;
  color: var(--xy-muted);
}

/* 区块（.xy-section/.xy-container/.xy-eyebrow 等共享原语在 custom.css 全局） */
.xy-section-title--lg {
  font-size: clamp(28px, 4vw, 44px);
  margin: 0 0 16px;
}

/* 能力卡片 */
.xy-cap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.xy-cap-cell {
  display: block;
}

/* FlipCard 背面：深蓝紫渐变底 + 摘要 + 手册入口 */
.xy-cap-back {
  height: 100%;
  background: var(--xy-hero-gradient);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.xy-cap-back__eyebrow {
  margin: 0 0 12px;
  font-size: 21px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.xy-cap-back__desc {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
}

.xy-cap-back__link {
  margin-top: auto;
  padding-top: 16px;
  font-size: 14px;
  font-weight: 600;
  color: #7dd3fc;
  text-decoration: none;
}

.xy-cap-back__link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* 场景 */
.xy-scenes {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

.xy-scene-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: center;
}

.xy-scene-row--flip {
  grid-template-columns: 1.2fr 1fr;
}

.xy-scene-row--flip .xy-scene__text {
  order: 2;
}

.xy-scene-row--flip .xy-scene__img {
  order: 1;
}

.xy-scene__title {
  margin: 0 0 14px;
  font-size: 26px;
  font-weight: 620;
  letter-spacing: -0.015em;
}

.xy-scene__desc {
  margin: 0 0 18px;
  font-size: 16px;
  line-height: 1.75;
  color: var(--xy-muted);
}

.xy-scene__link {
  font-size: 15px;
  font-weight: 600;
  color: #0284c7;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.xy-scene__img {
  width: 100%;
  display: block;
}

.xy-scene__img--flat {
  border: none;
  border-radius: 0;
}

.xy-scene-glare {
  cursor: default;
}

/* CTA 带状区 */
.xy-cta-band {
  text-align: center;
  background: linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%);
}

.xy-cta-band__title {
  margin-bottom: 12px;
}

.xy-cta-band__desc {
  font-size: 17px;
  line-height: 1.7;
  color: var(--xy-muted);
  margin: 0 0 36px;
}

.xy-cta-band .xy-hero__cta {
  justify-content: center;
}

.xy-cta-band .xy-cta--primary {
  color: #fff;
}

@media (max-width: 900px) {
  .xy-cap-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .xy-scene-row,
  .xy-scene-row--flip {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .xy-scene-row--flip .xy-scene__text {
    order: 1;
  }

  .xy-scene-row--flip .xy-scene__img {
    order: 2;
  }
}

@media (max-width: 600px) {
  .xy-hero__content {
    padding: 120px 20px 96px;
  }

  .xy-cap-grid {
    grid-template-columns: 1fr;
  }

  .xy-stats {
    gap: 20px 48px;
  }

  .xy-section {
    padding: 64px 0;
  }
}
</style>
