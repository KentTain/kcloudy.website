<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import BlurText from '../components/vuebits/BlurText.vue';
import CountUp from '../components/vuebits/CountUp.vue';
import DecryptedText from '../components/vuebits/DecryptedText.vue';
import FlipCard from '../components/vuebits/FlipCard.vue';
import GlareHover from '../components/vuebits/GlareHover.vue';
import GradientText from '../components/vuebits/GradientText.vue';
import HeroBackground from '../components/HeroBackground.vue';
import { modules, moduleHref } from '../data/modules';

const stats = [
  { to: 9, label: '业务模块', suffix: '大' },
  { to: 106, label: '篇使用手册', suffix: '' },
  { to: 5, label: '端到端场景', suffix: '类' },
];

/* Bento 拼贴：首个模块（AI 对话）作 2×2 主卡，其余 8 个 1×1 铺满 4×3 网格 */
const [flagship, ...restModules] = modules;

/* 主卡加厚版描述（首页专用；完整功能见 /modules/agent） */
const flagshipDesc =
  '人格档案随选，模型与五档推理可调；知识库与文档限定引用，回答逐句可溯源。工具调用过程可视、表格结果直出，写操作下发表单卡，人工确认后才真正执行——AI 只在你确认的边界内动手。';

const mainScene = {
  title: '知识库问答全链路',
  desc: '上传文档 → 解析切片 → 提交入库 → 审批通过 → 带引用问答，每一步都有明确完成判定，回答逐句可溯源。',
  img: '/handbook/assets/scene/h494af6e3.webp',
  href: '/handbook/scene/02',
};

const sceneChips = [
  { no: '01', title: 'HR 接口库导入与会话请假单', href: '/handbook/scene/01' },
  { no: '03', title: '本体对接 HR', href: '/handbook/scene/03' },
  { no: '04', title: '浏览器抓取智能体', href: '/handbook/scene/04' },
  { no: '05', title: 'HR 智能问数', href: '/handbook/scene/05' },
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
          <a href="/modules" class="xy-cta xy-cta--primary">浏览产品能力</a>
          <a href="/solutions" class="xy-cta xy-cta--ghost">查看应用场景</a>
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

    <!-- 模块 Bento 拼贴：主卡 + 八小卡，点击直达详情页 -->
    <section id="capabilities" class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Capabilities</p>
        <h2 class="xy-section-title xy-section-title--lg">
          <GradientText :colors="['#38bdf8', '#c9b6fb', '#38bdf8']" :animation-speed="10">
            一体化能力矩阵
          </GradientText>
        </h2>
        <p class="xy-section-desc">九大模块覆盖企业 AI 落地全链路，功能之间天然贯通，不再是孤岛工具的拼装。</p>
        <div class="xy-bento">
          <AnimatedContent :distance="40" :duration="0.7" :initial-opacity="0" class="xy-bento__main">
            <FlipCard>
              <template #front>
                <a :href="moduleHref(flagship)" class="xy-card xy-btile xy-btile--main">
                  <img class="xy-btile__fullimg" :src="flagship.img" :alt="flagship.title" loading="lazy" />
                  <div class="xy-btile__scrim">
                    <h3 class="xy-btile__title">{{ flagship.title }}</h3>
                    <p class="xy-btile__desc">{{ flagshipDesc }}</p>
                    <span class="xy-btile__link">了解详情 →</span>
                  </div>
                </a>
              </template>
              <template #back>
                <div class="xy-btile-back xy-btile-back--main">
                  <p class="xy-btile-back__title">{{ flagship.title }}</p>
                  <p class="xy-btile-back__desc">{{ flagshipDesc }}</p>
                  <a :href="moduleHref(flagship)" class="xy-btile-back__link">了解详情 →</a>
                </div>
              </template>
            </FlipCard>
          </AnimatedContent>
          <AnimatedContent
            v-for="mod in restModules"
            :key="mod.slug"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <FlipCard>
              <template #front>
                <a :href="moduleHref(mod)" class="xy-card xy-btile">
                  <div class="xy-btile__imgwrap">
                    <img :src="mod.img" :alt="mod.title" loading="lazy" />
                  </div>
                  <div class="xy-btile__body">
                    <h3 class="xy-btile__title">{{ mod.title }}</h3>
                    <p class="xy-btile__desc">{{ mod.desc }}</p>
                  </div>
                </a>
              </template>
              <template #back>
                <div class="xy-btile-back">
                  <p class="xy-btile-back__title">{{ mod.title }}</p>
                  <p class="xy-btile-back__desc">{{ mod.desc }}</p>
                  <a :href="moduleHref(mod)" class="xy-btile-back__link">了解详情 →</a>
                </div>
              </template>
            </FlipCard>
          </AnimatedContent>
        </div>
        <div class="xy-cap-more">
          <a href="/modules" class="xy-scene__link">进入模块总览 →</a>
        </div>
      </div>
    </section>

    <!-- 场景预览：一主 + 四芯片，全量在应用场景页 -->
    <section id="scenes" class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Scenarios</p>
        <h2 class="xy-section-title xy-section-title--lg">照着手册，当天跑通完整业务</h2>
        <p class="xy-section-desc">七篇端到端场景剧本把多个模块串成完整业务，每一步都有明确完成判定。</p>
        <AnimatedContent :distance="48" :duration="0.8" :initial-opacity="0" class="xy-scene-row">
          <div class="xy-scene__text">
            <h3 class="xy-scene__title">{{ mainScene.title }}</h3>
            <p class="xy-scene__desc">{{ mainScene.desc }}</p>
            <a :href="mainScene.href" class="xy-scene__link">查看场景剧本 →</a>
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
            <img :src="mainScene.img" :alt="mainScene.title" class="xy-scene__img xy-scene__img--flat" loading="lazy" />
          </GlareHover>
        </AnimatedContent>
        <div class="xy-scene-chips">
          <a v-for="chip in sceneChips" :key="chip.no" :href="chip.href" class="xy-scene-chip">
            <span class="xy-scene-chip__no">{{ chip.no }}</span>
            <span class="xy-scene-chip__title">{{ chip.title }}</span>
          </a>
        </div>
        <div class="xy-cap-more">
          <a href="/solutions" class="xy-scene__link">查看全部七篇场景剧本 →</a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-cta-band">
      <h2 class="xy-section-title xy-section-title--lg xy-cta-band__title">从第一句对话开始，把事办成</h2>
      <p class="xy-cta-band__desc">打开使用手册，每个任务都写清楚在哪做、怎么做、做到什么程度算完成。</p>
      <div class="xy-hero__cta">
        <a href="/handbook/" class="xy-cta xy-cta--primary">开始阅读手册</a>
        <a href="https://demo.kcloudy.com" target="_blank" rel="noopener noreferrer" class="xy-cta xy-cta--ghost-dark">组件示例</a>
        <a href="mailto:tianchangjun@outlook.com" class="xy-cta xy-cta--ghost-dark">联系我们</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero 基础原语（.xy-hero/.xy-hero__content/__title/__slogan/__cta）在 custom.css 全局 */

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

@media (max-width: 600px) {
  .xy-hero__headline {
    gap: 14px;
  }

  .xy-hero__logo {
    width: 52px;
    height: 52px;
  }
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

.xy-cap-more {
  margin-top: 36px;
  text-align: center;
}

/* 模块 Bento 拼贴 */
.xy-bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.xy-bento__main {
  grid-column: span 2;
  grid-row: span 2;
  display: block;
}

.xy-btile {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
}

.xy-btile__imgwrap {
  overflow: hidden;
  border-bottom: 1px solid var(--xy-border);
}

.xy-btile__imgwrap img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  display: block;
}

/* 翻面背面：深蓝渐变底 + 摘要 + 详情入口 */
.xy-btile-back {
  height: 100%;
  background: var(--xy-hero-gradient);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.xy-btile-back__title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 620;
  letter-spacing: -0.01em;
}

.xy-btile-back__desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
}

.xy-btile-back__link {
  margin-top: auto;
  padding-top: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #7dd3fc;
  text-decoration: none;
}

.xy-btile-back__link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.xy-btile-back--main {
  padding: 24px 26px;
}

.xy-btile-back--main .xy-btile-back__title {
  font-size: 24px;
}

.xy-btile-back--main .xy-btile-back__desc {
  font-size: 15px;
}

.xy-btile__body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.xy-btile__title {
  margin: 0;
  font-size: 17px;
  font-weight: 620;
  letter-spacing: -0.01em;
}

.xy-btile__desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--xy-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.xy-btile__link {
  margin-top: auto;
  padding-top: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #0284c7;
}

/* 主卡：更大图文与标题 */
/* 主卡：截图全幅铺满整卡，文字压在底部渐变遮罩上（消除留白，图占面积最大化） */
.xy-btile--main {
  position: relative;
  min-height: 420px;
}

.xy-btile__fullimg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  border-bottom: none;
}

.xy-btile__scrim {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 72px 26px 24px;
  background: linear-gradient(
    180deg,
    rgba(19, 26, 61, 0) 0%,
    rgba(19, 26, 61, 0.62) 42%,
    rgba(19, 26, 61, 0.96) 100%
  );
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #fff;
}

.xy-btile--main .xy-btile__body {
  padding: 20px 24px 24px;
  gap: 8px;
}

.xy-btile--main .xy-btile__title {
  font-size: 24px;
}

.xy-btile--main .xy-btile__desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
  -webkit-line-clamp: 4;
}

.xy-btile--main .xy-btile__link {
  color: #7dd3fc;
}

/* 场景预览 */
.xy-scene-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: center;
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
  border: 1px solid var(--xy-border);
  border-radius: 16px;
}

.xy-scene__img--flat {
  border: none;
  border-radius: 0;
}

.xy-scene-glare {
  cursor: default;
}

/* 场景芯片行 */
.xy-scene-chips {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.xy-scene-chip {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid var(--xy-border);
  border-radius: 12px;
  text-decoration: none;
  transition: border-color 0.2s ease;
}

.xy-scene-chip:hover {
  border-color: var(--xy-sky);
}

.xy-scene-chip__no {
  font-size: 18px;
  font-weight: 700;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.xy-scene-chip__title {
  font-size: 14px;
  font-weight: 550;
  color: var(--xy-ink);
  line-height: 1.5;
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
  .xy-bento {
    grid-template-columns: repeat(2, 1fr);
  }

  .xy-scene-row {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .xy-scene-chips {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .xy-hero__content {
    padding: 120px 20px 96px;
  }

  .xy-bento {
    grid-template-columns: 1fr;
  }

  .xy-bento__main {
    grid-column: span 1;
    grid-row: span 1;
  }

  .xy-stats {
    gap: 20px 48px;
  }

  .xy-section {
    padding: 64px 0;
  }

  .xy-scene-chips {
    grid-template-columns: 1fr;
  }
}
</style>
