<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import HeroBackground from '../components/HeroBackground.vue';

const businessPills = ['信息技术咨询', '软件开发', 'AI 智能体应用'];

const scopeItems = [
  {
    no: '01',
    title: '信息技术咨询',
    desc: '从 AI 落地路径规划到数据治理体系设计，为企业提供可落地的技术咨询与陪跑服务。',
  },
  {
    no: '02',
    title: '软件开发',
    desc: '自研企业级 AI 助手平台，覆盖 AI 对话、知识库、文档、本体治理、元数据、流程审批与人力资源。',
  },
  {
    no: '03',
    title: 'AI 智能体应用',
    desc: '智能体编排、技能装配、计划任务与桌面端交付，让 AI 以同事的方式融入日常工作。',
  },
];

const contacts = [
  { label: '邮箱', value: 'tianchangjun@outlook.com', href: 'mailto:tianchangjun@outlook.com' },
  { label: '手机', value: '177 4494 9695', href: 'tel:17744949695' },
  { label: '官网', value: 'www.kcloudy.com', href: 'https://www.kcloudy.com/' },
];

const platformPillars = [
  {
    title: '一体化底座',
    desc: '九大模块共用一个底座：同库、同权限、同体验，数据天然互通，不再是孤岛工具的拼装。',
  },
  {
    title: '多端覆盖',
    desc: 'Web 工作台、桌面客户端与 HR 独立实例并存，跨域单点登录，登录一次处处可达。',
  },
  {
    title: '开放集成',
    desc: '技能 / MCP / OpenAPI 接口三类工具域，外部系统能力导入即测、发布即用。',
  },
  {
    title: '可追溯治理',
    desc: '入库审批、写操作表单确认、操作审计留痕——AI 只在你确认的边界内动手。',
  },
];

const milestones = [
  { date: '2026-09', title: '平台起步', desc: '首个发行版发布，对话与知识能力上线。' },
  { date: '2026-10', title: '能力扩张', desc: '月度版本持续发布，模块矩阵逐步成型。' },
  {
    date: '2026-11',
    title: '体系化',
    desc: '九大模块齐备，104 篇操作手册成册，产品官网与文档站上线。',
  },
  { date: '现在', title: '持续演进', desc: '端到端场景剧本与数据治理能力持续加厚。' },
];
</script>

<template>
  <div>
    <section class="xy-about-hero">
      <HeroBackground />
      <div class="xy-container xy-about-hero__inner">
        <p class="xy-eyebrow xy-eyebrow--light">About Us</p>
        <h1 class="xy-about-title">鑫亚（深圳）企业管理咨询有限公司</h1>
        <p class="xy-about-lead">
          我们相信，企业 AI 的价值不在炫技，而在把事办成。鑫亚聚焦企业 AI 中台的落地，
          让对话、知识、治理与流程在同一个平台里闭环。
        </p>
        <div class="xy-about-pills">
          <span v-for="pill in businessPills" :key="pill" class="xy-about-pill">{{ pill }}</span>
        </div>
      </div>
    </section>

    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">What We Do</p>
        <h2 class="xy-section-title xy-section-title--lg">经营范围</h2>
        <p class="xy-section-desc">三项业务围绕同一条主线：把企业 AI 从概念推进到日常可用的生产力。</p>
        <div class="xy-scope-grid">
          <AnimatedContent
            v-for="item in scopeItems"
            :key="item.no"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <article class="xy-card xy-scope-card">
              <span class="xy-scope-card__no">{{ item.no }}</span>
              <h3 class="xy-card__title">{{ item.title }}</h3>
              <p class="xy-card__desc">{{ item.desc }}</p>
            </article>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <section class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Platform</p>
        <h2 class="xy-section-title xy-section-title--lg">平台亮点</h2>
        <p class="xy-section-desc">自研企业级 AI 助手平台的四个支点，让 AI 真正进入日常业务。</p>
        <div class="xy-pillar-grid">
          <AnimatedContent
            v-for="(item, i) in platformPillars"
            :key="item.title"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <article class="xy-card xy-pillar-card">
              <span class="xy-pillar-card__no">0{{ i + 1 }}</span>
              <h3 class="xy-card__title">{{ item.title }}</h3>
              <p class="xy-card__desc">{{ item.desc }}</p>
            </article>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Journey</p>
        <h2 class="xy-section-title xy-section-title--lg">平台演进</h2>
        <p class="xy-section-desc">从首个发行版到体系化交付，每一步都落在真实的版本与文档上。</p>
        <div class="xy-timeline">
          <div v-for="m in milestones" :key="m.date" class="xy-timeline__row">
            <span class="xy-timeline__date">{{ m.date }}</span>
            <div class="xy-timeline__body">
              <h3 class="xy-timeline__title">{{ m.title }}</h3>
              <p class="xy-timeline__desc">{{ m.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="xy-section xy-section--tinted">
      <div class="xy-container">
        <p class="xy-eyebrow">Contact</p>
        <h2 class="xy-section-title xy-section-title--lg">联系我们</h2>
        <p class="xy-section-desc">有任何合作意向或产品问题，欢迎直接联系。</p>
        <div class="xy-contact-grid">
          <a v-for="c in contacts" :key="c.label" :href="c.href" class="xy-contact-item">
            <span class="xy-contact__label">{{ c.label }}</span>
            <span class="xy-contact__value">{{ c.value }}</span>
          </a>
        </div>
        <p class="xy-about-note">
          想快速了解平台能力？从<a href="/handbook/" class="xy-inline-link">使用手册</a>开始，
          或浏览<a href="/#capabilities" class="xy-inline-link">产品能力总览</a>。
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.xy-about-hero {
  position: relative;
  overflow: hidden;
  background: var(--xy-hero-gradient);
}

.xy-about-hero__inner {
  position: relative;
  z-index: 1;
  padding-top: 180px;
  padding-bottom: 140px;
}

.xy-about-title {
  font-size: clamp(28px, 4vw, 46px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.95);
  margin: 0 0 20px;
}

.xy-about-lead {
  font-size: 18px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
  max-width: 720px;
  margin: 0 0 28px;
}

.xy-about-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.xy-about-pill {
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(4px);
  color: rgba(255, 255, 255, 0.92);
  font-size: 15px;
  font-weight: 550;
}

.xy-scope-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

/* 平台亮点 */
.xy-pillar-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.xy-pillar-card {
  padding: 26px 24px;
}

.xy-pillar-card__no {
  display: inline-block;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 14px;
}

/* 平台演进时间线 */
.xy-timeline {
  display: flex;
  flex-direction: column;
  max-width: 720px;
}

.xy-timeline__row {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 24px;
  padding: 22px 0;
  border-bottom: 1px solid var(--xy-border);
  position: relative;
}

.xy-timeline__row:last-child {
  border-bottom: none;
}

.xy-timeline__date {
  font-size: 15px;
  font-weight: 700;
  color: #0284c7;
  padding-top: 2px;
}

.xy-timeline__title {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 620;
  letter-spacing: -0.01em;
}

.xy-timeline__desc {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--xy-muted);
}

.xy-scope-card {
  padding: 28px 26px;
}

.xy-scope-card__no {
  display: inline-block;
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 16px;
}

.xy-contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}

.xy-contact-item {
  background: #fff;
  border: 1px solid var(--xy-border);
  border-radius: 16px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-decoration: none;
  transition: border-color 0.2s ease;
}

.xy-contact-item:hover {
  border-color: var(--xy-sky);
}

.xy-contact__label {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--xy-muted);
}

.xy-contact__value {
  font-size: 16px;
  color: #0284c7;
}

.xy-about-note {
  font-size: 15px;
  line-height: 1.7;
  color: var(--xy-muted);
  margin: 0;
}

.xy-inline-link {
  color: #0284c7;
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 900px) {
  .xy-scope-grid,
  .xy-contact-grid {
    grid-template-columns: 1fr;
  }

  .xy-pillar-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .xy-about-hero__inner {
    padding-top: 150px;
    padding-bottom: 110px;
  }
}

@media (max-width: 600px) {
  .xy-pillar-grid {
    grid-template-columns: 1fr;
  }

  .xy-timeline__row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
