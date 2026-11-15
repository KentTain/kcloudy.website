<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import GradientText from '../components/vuebits/GradientText.vue';

const scopeItems = [
  {
    title: '信息技术咨询',
    desc: '从 AI 落地路径规划到数据治理体系设计，为企业提供可落地的技术咨询与陪跑服务。',
  },
  {
    title: '软件开发',
    desc: '自研企业级 AI 助手平台，覆盖 AI 对话、知识库、文档、本体治理、元数据、流程审批与人力资源。',
  },
  {
    title: 'AI 智能体应用',
    desc: '智能体编排、技能装配、计划任务与桌面端交付，让 AI 以同事的方式融入日常工作。',
  },
];

const contacts = [
  { label: '邮箱', value: 'tianchangjun@outlook.com', href: 'mailto:tianchangjun@outlook.com' },
  { label: '手机', value: '177 4494 9695', href: 'tel:17744949695' },
  { label: '官网', value: 'www.kcloudy.com', href: 'https://www.kcloudy.com/' },
];
</script>

<template>
  <div>
    <section class="xy-about-hero">
      <div class="xy-container">
        <p class="xy-eyebrow">About Us</p>
        <h1 class="xy-about-title">
          <GradientText :colors="['#38bdf8', '#c9b6fb', '#38bdf8']" :animation-speed="10">
            鑫亚（深圳）企业管理咨询有限公司
          </GradientText>
        </h1>
        <p class="xy-about-lead">
          我们相信，企业 AI 的价值不在炫技，而在把事办成。鑫亚聚焦企业 AI 中台的落地，
          让对话、知识、治理与流程在同一个平台里闭环。
        </p>
      </div>
    </section>

    <section class="xy-section">
      <div class="xy-container">
        <h2 class="xy-section-title xy-section-title--lg">经营范围</h2>
        <div class="xy-scope-grid">
          <AnimatedContent
            v-for="item in scopeItems"
            :key="item.title"
            :distance="40"
            :duration="0.7"
            :initial-opacity="0"
          >
            <article class="xy-card xy-scope-card">
              <h3 class="xy-card__title">{{ item.title }}</h3>
              <p class="xy-card__desc">{{ item.desc }}</p>
            </article>
          </AnimatedContent>
        </div>
      </div>
    </section>

    <section class="xy-section xy-section--tinted">
      <div class="xy-container">
        <h2 class="xy-section-title xy-section-title--lg">联系我们</h2>
        <div class="xy-contact-grid">
          <div v-for="c in contacts" :key="c.label" class="xy-contact-item">
            <span class="xy-contact__label">{{ c.label }}</span>
            <a :href="c.href" class="xy-contact__value">{{ c.value }}</a>
          </div>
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
  background: linear-gradient(165deg, #f2f7fd 0%, #f7f4fd 100%);
  padding: 140px 0 72px;
}

.xy-about-title {
  font-size: clamp(28px, 4vw, 44px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0 0 20px;
}

.xy-about-lead {
  font-size: 18px;
  line-height: 1.75;
  color: var(--xy-muted);
  max-width: 760px;
  margin: 0;
}

.xy-scope-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.xy-scope-card {
  padding: 24px;
}

.xy-contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 28px;
}

.xy-contact-item {
  background: #fff;
  border: 1px solid var(--xy-border);
  border-radius: 16px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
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
  text-decoration: none;
}

.xy-contact__value:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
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

  .xy-about-hero {
    padding: 120px 0 56px;
  }
}
</style>
