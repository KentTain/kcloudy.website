<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import BlurText from '../components/vuebits/BlurText.vue';
import DecryptedText from '../components/vuebits/DecryptedText.vue';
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
  { date: '2025-03', title: '平台起步', desc: '首个发行版发布，对话与知识能力上线。' },
  { date: '2025-10', title: '能力扩张', desc: '月度版本持续发布，模块矩阵逐步成型。' },
  {
    date: '2026-06',
    title: '体系化',
    desc: '九大模块齐备，104 篇使用手册成册，产品官网与文档站上线。',
  },
  { date: '现在', title: '持续演进', desc: '端到端场景剧本与数据治理能力持续加厚。' },
];

/* 平台演进时间轴：GSAP ScrollTrigger——桌面横轴 scaleX scrub 生长 + 节点弹出 + 卡片浮入；移动端竖轴 */
const gtRoot = useTemplateRef<HTMLElement>('gtRoot');
let gtCtx: gsap.Context | null = null;

onMounted(() => {
  const root = gtRoot.value;
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gtCtx = gsap.context(() => {
    const mm = gsap.matchMedia();

    // 桌面横轴：线从左往右生长，卡片自下浮入
    mm.add('(min-width: 900px)', () => {
      gsap.fromTo(
        '.xy-gtimeline__progress',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 78%', end: 'bottom 78%', scrub: 0.6 },
        },
      );
      root.querySelectorAll('[data-gtl-card]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: i % 2 === 0 ? -32 : 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });
    });

    // 移动端竖轴：线自上而下生长，卡片自右滑入
    mm.add('(max-width: 899px)', () => {
      gsap.fromTo(
        '.xy-gtimeline__progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 75%', end: 'bottom 75%', scrub: 0.6 },
        },
      );
      root.querySelectorAll('[data-gtl-card]').forEach((el) => {
        gsap.fromTo(
          el,
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });
    });

    // 节点弹出（横竖轴通用）
    mm.add('(min-width: 0px)', () => {
      root.querySelectorAll('[data-gtl-node]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(2.4)',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });
    });
  }, root);
});

onBeforeUnmount(() => gtCtx?.revert());
</script>

<template>
  <div>
    <section class="xy-hero">
      <HeroBackground />
      <div class="xy-hero__content">
        <p class="xy-eyebrow xy-eyebrow--light">About Us</p>
        <h1 class="xy-hero__title">
          <BlurText text="鑫亚（深圳）企业管理咨询有限公司" :delay="120" animate-by="letters" :threshold="0.1" />
        </h1>
        <p class="xy-hero__slogan">
          <DecryptedText
            text="企业 AI 的价值不在炫技，而在把事办成 —— 让对话、知识、治理与流程在同一个平台里闭环"
            :speed="45"
            animate-on="view"
          />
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
        <div class="xy-gtimeline" ref="gtRoot">
          <div class="xy-gtimeline__track"><span class="xy-gtimeline__progress" /></div>
          <div v-for="(m, i) in milestones" :key="m.date" class="xy-gtimeline__item">
            <div class="xy-gtimeline__zone xy-gtimeline__zone--top">
              <div v-if="i % 2 === 0" class="xy-gtimeline__card" :data-gtl-card="m.date">
                <span class="xy-gtimeline__date">{{ m.date }}</span>
                <h3 class="xy-gtimeline__title">{{ m.title }}</h3>
                <p class="xy-gtimeline__desc">{{ m.desc }}</p>
              </div>
            </div>
            <div class="xy-gtimeline__rail">
              <span class="xy-gtimeline__node" :data-gtl-node="m.date" />
            </div>
            <div class="xy-gtimeline__zone xy-gtimeline__zone--bottom">
              <div v-if="i % 2 === 1" class="xy-gtimeline__card" :data-gtl-card="m.date">
                <span class="xy-gtimeline__date">{{ m.date }}</span>
                <h3 class="xy-gtimeline__title">{{ m.title }}</h3>
                <p class="xy-gtimeline__desc">{{ m.desc }}</p>
              </div>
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
/* Hero 基础原语在 custom.css 全局（与首页同源） */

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

/* 平台演进时间轴：桌面横向之字形（卡片上下交错），GSAP 轴线 scaleX scrub 生长；移动端回退竖排 */
.xy-gtimeline {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.xy-gtimeline__track {
  position: absolute;
  top: 189px;
  left: 12.5%;
  right: 12.5%;
  height: 2px;
  background: var(--xy-border);
}

.xy-gtimeline__progress {
  position: absolute;
  inset: 0;
  display: block;
  background: linear-gradient(90deg, var(--xy-sky), var(--xy-violet));
  transform-origin: left;
}

.xy-gtimeline__item {
  position: relative;
  display: grid;
  grid-template-rows: 170px 40px 170px;
}

.xy-gtimeline__zone {
  display: flex;
}

.xy-gtimeline__zone--top {
  align-items: flex-end;
  padding-bottom: 16px;
}

.xy-gtimeline__zone--bottom {
  align-items: flex-start;
  padding-top: 16px;
}

.xy-gtimeline__rail {
  display: flex;
  align-items: center;
  justify-content: center;
}

.xy-gtimeline__node {
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: #fff;
  border: 3px solid var(--xy-sky);
  box-shadow: 0 0 0 5px rgba(56, 189, 248, 0.14);
}

.xy-gtimeline__card {
  background: #fff;
  border: 1px solid var(--xy-border);
  border-radius: 14px;
  padding: 16px 18px;
  height: 100%;
  box-shadow: 0 2px 12px rgba(19, 26, 61, 0.06);
  transition:
    border-color 0.2s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.xy-gtimeline__card:hover {
  border-color: var(--xy-sky);
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(19, 26, 61, 0.12);
}

.xy-gtimeline__date {
  display: inline-block;
  font-size: 15px;
  font-weight: 700;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 6px;
}

.xy-gtimeline__title {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 620;
  letter-spacing: -0.01em;
}

.xy-gtimeline__desc {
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

@media (max-width: 899px) {
  .xy-scope-grid,
  .xy-contact-grid {
    grid-template-columns: 1fr;
  }

  .xy-pillar-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  /* 时间轴移动端：回退竖排（轴线靠左，卡片全部右侧） */
  .xy-gtimeline {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .xy-gtimeline__track {
    top: 0;
    bottom: 0;
    left: 7px;
    right: auto;
    width: 2px;
    height: auto;
  }

  .xy-gtimeline__progress {
    background: linear-gradient(180deg, var(--xy-sky), var(--xy-violet));
    transform-origin: top;
  }

  .xy-gtimeline__item {
    display: grid;
    grid-template-columns: 28px 1fr;
    grid-template-rows: none;
    padding: 10px 0;
  }

  .xy-gtimeline__zone {
    height: auto;
    padding: 0;
  }

  .xy-gtimeline__zone--top {
    grid-column: 2;
    grid-row: 1;
    align-items: flex-start;
  }

  .xy-gtimeline__zone--bottom {
    grid-column: 2;
    grid-row: 2;
    align-items: flex-start;
  }

  .xy-gtimeline__rail {
    grid-column: 1;
    grid-row: 1 / span 2;
    align-items: flex-start;
    padding-top: 16px;
  }
}

@media (max-width: 600px) {
  .xy-pillar-grid {
    grid-template-columns: 1fr;
  }
}
</style>
