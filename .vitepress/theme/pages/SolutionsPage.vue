<script setup lang="ts">
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import HeroBackground from '../components/HeroBackground.vue';

const scenes = [
  {
    no: '01',
    title: 'HR 接口库导入与会话请假单',
    desc: '把 HR 查询接口导入接口库，在对话中查询人力数据；用表单确认方式在对话里发起请假，写操作双人复核不越界。',
    img: '/handbook/assets/scene/h8e4d06b0.webp',
    alt: '对话中的请假表单卡',
    href: '/handbook/scene/01',
  },
  {
    no: '02',
    title: '知识库问答全链路',
    desc: '走通「上传文档 → 解析切片索引 → 提交入库 → 审批 → 带引用问答」的完整链路，回答逐句可溯源。',
    img: '/handbook/assets/scene/h494af6e3.webp',
    alt: '带引用回答的知识库问答',
    href: '/handbook/scene/02',
  },
  {
    no: '03',
    title: '本体对接 HR',
    desc: '在自动注册基线上完成 HR 数据治理增值，并让报表口径与智能体消费同源。',
    img: '/handbook/assets/ontology/h85891975.webp',
    alt: '本体映射与推荐采纳',
    href: '/handbook/scene/03',
  },
  {
    no: '04',
    title: '浏览器抓取智能体',
    desc: '用对话抓取无开放接口站点的列表与表格数据，含需登录站点的登录让渡。',
    img: '/handbook/assets/agent/h152f5fd0.webp',
    alt: '对话中的工具结果与表单卡',
    href: '/handbook/scene/04',
  },
  {
    no: '05',
    title: 'HR 智能问数',
    desc: '在对话中完成「问口径 → 问推理 → 问数据」的智能问数，一次提问同时得到口径说明与业务数据。',
    img: '/handbook/assets/hr/h9a57f857.webp',
    alt: '人事域仪表盘',
    href: '/handbook/scene/05',
  },
];
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="xy-solhero">
      <HeroBackground />
      <div class="xy-container xy-solhero__inner">
        <p class="xy-eyebrow xy-eyebrow--light">Scenarios</p>
        <h1 class="xy-solhero__title">端到端场景</h1>
        <p class="xy-solhero__lead">
          五篇场景剧本把多个模块串成完整业务：每一步都有明确完成判定，
          照着手册当天就能跑通。这就是「一体化」最直接的证明。
        </p>
        <div class="xy-cta-row">
          <a href="/modules" class="xy-cta xy-cta--primary">浏览九大模块</a>
          <a href="/handbook/scene/" class="xy-cta xy-cta--ghost">打开场景手册</a>
        </div>
      </div>
    </section>

    <!-- 场景列表：图文交替 -->
    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Playbooks</p>
        <h2 class="xy-section-title xy-section-title--lg">五篇剧本，五种把事办成的方式</h2>
        <p class="xy-section-desc">每个剧本都是一份可执行的操作序列，涉及角色、前置条件与验证结果俱全。</p>
        <div class="xy-scenes">
          <AnimatedContent
            v-for="(scene, i) in scenes"
            :key="scene.no"
            :distance="48"
            :duration="0.8"
            :initial-opacity="0"
            class="xy-scene-row"
            :class="{ 'xy-scene-row--flip': i % 2 === 1 }"
          >
            <div class="xy-scene__text">
              <span class="xy-scene__no">{{ scene.no }}</span>
              <h3 class="xy-scene__title">{{ scene.title }}</h3>
              <p class="xy-scene__desc">{{ scene.desc }}</p>
              <a :href="scene.href" class="xy-scene__link">查看场景剧本 →</a>
            </div>
            <img :src="scene.img" :alt="scene.alt" class="xy-scene__img" loading="lazy" />
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="xy-section xy-ctaband">
      <h2 class="xy-section-title xy-section-title--lg">挑一个剧本，今天就开始</h2>
      <p class="xy-ctaband__desc">涉及角色与权限、前置条件、步骤与验证结果——照着做，做到什么程度算完成写得清清楚楚。</p>
      <div class="xy-cta-row xy-cta-row--center">
        <a href="/handbook/scene/" class="xy-cta xy-cta--primary">打开场景手册</a>
        <a href="mailto:tianchangjun@outlook.com" class="xy-cta xy-cta--ghost-dark">联系我们</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.xy-solhero {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--xy-hero-gradient);
}

.xy-solhero__inner {
  position: relative;
  z-index: 1;
  padding-top: 150px;
  padding-bottom: 96px;
}

.xy-solhero__title {
  font-size: clamp(30px, 4.6vw, 52px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: rgba(255, 255, 255, 0.95);
  margin: 0 0 18px;
}

.xy-solhero__lead {
  font-size: 17px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
  max-width: 720px;
  margin: 0 0 32px;
}

/* 场景行：图文交替 */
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

.xy-scene__no {
  display: inline-block;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  background: var(--xy-brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 14px;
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
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.xy-scene__img:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(19, 26, 61, 0.12);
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
  .xy-solhero__inner {
    padding-top: 130px;
    padding-bottom: 80px;
  }
}
</style>
