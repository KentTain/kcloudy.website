<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import AnimatedContent from '../components/vuebits/AnimatedContent.vue';
import BlurText from '../components/vuebits/BlurText.vue';
import DecryptedText from '../components/vuebits/DecryptedText.vue';
import HeroBackground from '../components/HeroBackground.vue';

interface SceneVideo {
  src: string;
  label: string;
}

interface Scene {
  no: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
  href: string;
  videos: SceneVideo[];
}

const scenes: Scene[] = [
  {
    no: '01',
    title: 'HR 接口库导入与会话请假单',
    desc: '把 HR 查询接口导入接口库，在对话中查询人力数据；用表单确认方式在对话里发起请假，写操作双人复核不越界。',
    img: '/handbook/assets/scene/h8e4d06b0.webp',
    alt: '对话中的请假表单卡',
    href: '/handbook/scene/01',
    videos: [{ src: '/handbook/assets/scene/01-hr-api-recording.webm', label: '操作录屏' }],
  },
  {
    no: '02',
    title: '知识库问答全链路',
    desc: '走通「上传文档 → 解析切片索引 → 提交入库 → 审批 → 带引用问答」的完整链路，回答逐句可溯源。',
    img: '/handbook/assets/scene/h494af6e3.webp',
    alt: '带引用回答的知识库问答',
    href: '/handbook/scene/02',
    videos: [{ src: '/handbook/assets/scene/02-kb-qa-recording.webm', label: '操作录屏' }],
  },
  {
    no: '03',
    title: '本体对接 HR',
    desc: '在自动注册基线上完成 HR 数据治理增值，并让报表口径与智能体消费同源。',
    img: '/handbook/assets/ontology/h85891975.webp',
    alt: '本体映射与推荐采纳',
    href: '/handbook/scene/03',
    videos: [{ src: '/handbook/assets/scene/03-ontology-hr-recording.webm', label: '操作录屏' }],
  },
  {
    no: '04',
    title: '浏览器抓取智能体',
    desc: '用对话抓取无开放接口站点的列表与表格数据，含需登录站点的登录让渡。',
    img: '/handbook/assets/agent/h152f5fd0.webp',
    alt: '对话中的工具结果与表单卡',
    href: '/handbook/scene/04',
    videos: [{ src: '/handbook/assets/scene/04-browser-agent-recording.webm', label: '操作录屏' }],
  },
  {
    no: '05',
    title: 'HR 智能问数',
    desc: '在对话中完成「问口径 → 问推理 → 问数据」的智能问数，一次提问同时得到口径说明与业务数据。',
    img: '/handbook/assets/hr/h9a57f857.webp',
    alt: '人事域仪表盘',
    href: '/handbook/scene/05',
    videos: [{ src: '/handbook/assets/scene/05-hr-smart-query-recording.webm', label: '操作录屏' }],
  },
  {
    no: '06',
    title: '请假审批流全链',
    desc: '走通「发起 → 条件分支路由 → 审批 → 接口自动扣假 → 结果核对」的流程链，条件分支按请假天数自动路由审批人。',
    img: '/handbook/assets/workflow/h17bf8faf.webp',
    alt: '请假审批流画布',
    href: '/handbook/scene/06',
    videos: [{ src: '/handbook/assets/scene/06-leave-approval-recording.webm', label: '操作录屏' }],
  },
  {
    no: '07',
    title: '文档解析与转换全链',
    desc: '配置解析引擎与转换规则后，上传文档自动解析、按绑定规则自动转换，确认后直接产出模板化新文档。',
    img: '/handbook/assets/scene/hcaddbac0.webp',
    alt: '转换任务详情抽屉',
    href: '/handbook/scene/07',
    videos: [{ src: '/handbook/assets/scene/07-document-parse-convert-recording.webm', label: '操作录屏' }],
  },
];

const activeScene = ref<Scene | null>(null);

function closeVideo() {
  activeScene.value = null;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeVideo();
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <div>
    <!-- Hero：与首页同版式同动画（BlurText 标题 + DecryptedText 文案） -->
    <section class="xy-hero">
      <HeroBackground />
      <div class="xy-hero__content">
        <p class="xy-eyebrow xy-eyebrow--light">Scenarios</p>
        <h1 class="xy-hero__title">
          <BlurText text="端到端场景" :delay="120" animate-by="letters" :threshold="0.1" />
        </h1>
        <p class="xy-hero__slogan">
          <DecryptedText
            text="七篇剧本把多个模块串成完整业务 —— 照着手册，当天跑通"
            :speed="45"
            animate-on="view"
          />
        </p>
        <div class="xy-hero__cta">
          <a href="/modules" class="xy-cta xy-cta--primary">浏览九大模块</a>
          <a href="/handbook/scene/" class="xy-cta xy-cta--ghost">打开场景手册</a>
        </div>
      </div>
    </section>

    <!-- 场景列表：图文交替 -->
    <section class="xy-section">
      <div class="xy-container">
        <p class="xy-eyebrow">Playbooks</p>
        <h2 class="xy-section-title xy-section-title--lg">七篇剧本，七种把事办成的方式</h2>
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
              <div class="xy-scene__actions">
                <a :href="scene.href" class="xy-scene__link">查看场景剧本 →</a>
                <button type="button" class="xy-scene__link xy-scene__video-btn" @click="activeScene = scene">
                  ▶ 查看教学视频
                </button>
              </div>
            </div>
            <img :src="scene.img" :alt="scene.alt" class="xy-scene__img" loading="lazy" />
          </AnimatedContent>
        </div>
      </div>
    </section>

    <!-- 教学视频弹框 -->
    <Teleport to="body">
      <div v-if="activeScene" class="xy-video-modal" @click.self="closeVideo">
        <div class="xy-video-modal__card">
          <button type="button" class="xy-video-modal__close" aria-label="关闭" @click="closeVideo">×</button>
          <h3 class="xy-video-modal__title">{{ activeScene.title }} · 教学视频</h3>
          <div v-for="v in activeScene.videos" :key="v.src" class="xy-video-modal__item">
            <p v-if="activeScene.videos.length > 1" class="xy-video-modal__label">{{ v.label }}</p>
            <video :src="v.src" class="xy-video-modal__player" controls autoplay muted playsinline></video>
          </div>
        </div>
      </div>
    </Teleport>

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
/* Hero 基础原语在 custom.css 全局（与首页同源） */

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

.xy-scene__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
}

.xy-scene__video-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
  line-height: inherit;
}

.xy-scene__video-btn:hover {
  color: #0369a1;
}

/* 教学视频弹框 */
.xy-video-modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(19, 26, 61, 0.62);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
}

.xy-video-modal__card {
  position: relative;
  background: #ffffff;
  border-radius: 16px;
  padding: 28px;
  max-width: 960px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 64px rgba(19, 26, 61, 0.28);
}

.xy-video-modal__close {
  position: absolute;
  top: 14px;
  right: 18px;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f1f5f9;
  color: #334155;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.xy-video-modal__close:hover {
  background: #e2e8f0;
}

.xy-video-modal__title {
  margin: 0 28px 18px 0;
  font-size: 18px;
  font-weight: 620;
  color: #131a3d;
}

.xy-video-modal__item + .xy-video-modal__item {
  margin-top: 20px;
}

.xy-video-modal__label {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--xy-muted);
}

.xy-video-modal__player {
  width: 100%;
  display: block;
  border-radius: 10px;
  background: #000000;
  aspect-ratio: 8 / 5;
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
</style>
