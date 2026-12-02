<script setup lang="ts">
import AnimatedContent from '../../components/vuebits/AnimatedContent.vue';
import GlareHover from '../../components/vuebits/GlareHover.vue';
import GradientText from '../../components/vuebits/GradientText.vue';
import HeroBackground from '../../components/HeroBackground.vue';
import { modules, moduleHref, type ModuleInfo } from '../../data/modules';

const features = [
  {
    title: '会话配置抽屉',
    desc: '人格档案、模型与推理档位（无 / 最低 / 低 / 中 / 高）随抽屉切换，配置编辑自动保存；还能按维度限定本次会话引用的知识库与文档库文档，AI 只在你划定的范围内作答。',
    img: '/handbook/assets/agent/h81150e21.webp',
    alt: '会话配置抽屉',
  },
  {
    title: '工具调用与表单确认',
    desc: 'AI 调用工具的过程与结果直接显示在消息里，表格数据渲染成表；写操作下发动态表单卡，由你填写提交后才真正执行，提交后出现回执卡与确认回复，闭环可核对。',
    img: '/handbook/assets/agent/h152f5fd0.webp',
    alt: '工具结果与表单卡',
  },
  {
    title: '多智能体与来源标记',
    desc: '会话接入多个人格预设的智能体，回答标注来源；切换档案从新会话生效，历史随会话保留，随时回溯每一次问答的来龙去脉。',
    img: '/handbook/assets/agent/h3115001b.webp',
    alt: '智能体列表与来源标记',
  },
];

const relations = [
  { slug: 'knowledge', desc: '限定会话可引用的知识库，回答逐句可溯源。' },
  { slug: 'library', desc: '上传的附件进入会话专用临时区，AI 可检索其内容作答。' },
  { slug: 'tools', desc: '内置工具 / 技能 / MCP / 接口函数四类工具装配进会话。' },
  { slug: 'orchestration', desc: '人格档案与技能来自智能体管理，计划任务定时发起对话。' },
];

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
        <p class="xy-eyebrow xy-eyebrow--light">Module · AI Chat</p>
        <h1 class="xy-aghero__title">AI 对话</h1>
        <p class="xy-aghero__lead">
          一个会话窗口，接通全部能力：模型、知识、工具与流程在同一个对话框里可用。
          写操作先出表单再执行，AI 只在你确认的边界内动手。
        </p>
        <div class="xy-cta-row">
          <a href="/handbook/agent/01" class="xy-cta xy-cta--primary">查看操作手册</a>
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
        <p class="xy-section-desc">对话不只是聊天——配置、执行、追溯都在同一个界面完成。</p>
        <div class="xy-feats">
          <AnimatedContent
            v-for="(feat, i) in features"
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
            <GlareHover
              class-name="xy-feat-glare"
              width="100%"
              height="auto"
              background="transparent"
              border-radius="16px"
              border-color="var(--xy-border)"
              :glare-size="320"
              :glare-opacity="0.4"
              :transition-duration="800"
            >
              <img :src="feat.img" :alt="feat.alt" class="xy-feat__img" loading="lazy" />
            </GlareHover>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- 模块联动 -->
    <section class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Integration</p>
        <h2 class="xy-section-title xy-section-title--lg">模块联动</h2>
        <p class="xy-section-desc">AI 对话是平台的统一入口，四个模块在会话里各就各位。</p>
        <div class="xy-rels">
          <AnimatedContent
            v-for="(rel, i) in relations"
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
        <p class="xy-section-desc">
          「知识库问答全链路」场景剧本里，AI 对话是问答的终点站：文档入库审批通过后，
          你在对话里提问，回答带引用、逐句可溯源。
        </p>
        <a href="/handbook/scene/" class="xy-scene-link">查看场景剧本 →</a>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-ctaband">
      <h2 class="xy-section-title xy-section-title--lg">把对话接进你的业务</h2>
      <p class="xy-ctaband__desc">从第一次问答开始，十分钟了解会话、档案与工具确认的全部玩法。</p>
      <div class="xy-cta-row xy-cta-row--center">
        <a href="/handbook/agent/01" class="xy-cta xy-cta--primary">阅读 AI 对话手册</a>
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
}

.xy-feat-glare {
  cursor: default;
}

/* 模块联动卡 */
.xy-rels {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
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

  .xy-rels {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .xy-aghero__inner {
    padding-top: 130px;
    padding-bottom: 80px;
  }
}
</style>
