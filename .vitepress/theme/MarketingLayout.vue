<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import GooeyNav from './components/vuebits/GooeyNav.vue';
import { modules } from './data/modules';

const { page } = useData();

// 版权年：初始值=构建期常量（SSR 与客户端首帧同源，渲染期 new Date() 跨年会
// 触发 hydration mismatch），挂载后同步浏览端时钟兜底跨年旧页面
declare const __BUILD_YEAR__: number;
const copyrightYear = ref<number>(__BUILD_YEAR__);
onMounted(() => {
  copyrightYear.value = new Date().getFullYear();
});

const scrolled = ref(false);
const menuOpen = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 24;
}

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  detachDropHooks();
});

const gooItems = [
  { label: '首页', href: '/' },
  { label: '产品能力', href: '/modules' },
  { label: '应用场景', href: '/solutions' },
  { label: '关于我们', href: '/about' },
];

const gooInitialIndex = computed(() => {
  const path = page.value.relativePath;
  if (path === 'index.md') return 0;
  if (path === 'modules.md' || path.startsWith('modules/')) return 1;
  if (path === 'solutions.md') return 2;
  if (path === 'about.md') return 3;
  return -1;
});

/* 产品能力下拉：面板挂在 header 下，JS 量 goo 第二颗药丸锚定；hover 桥接不动 GooeyNav 内部 */
const modulesOpen = ref(false);
const dropLeft = ref(0);
let closeTimer: ReturnType<typeof setTimeout> | null = null;
let navUl: HTMLElement | null = null;

function anchorDrop() {
  const li = navUl?.children[1] as HTMLElement | undefined;
  if (!li) return;
  const rect = li.getBoundingClientRect();
  dropLeft.value = Math.max(16, rect.left + rect.width / 2 - 390);
}

function openDrop() {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  anchorDrop();
  modulesOpen.value = true;
}

function scheduleClose() {
  if (closeTimer) clearTimeout(closeTimer);
  closeTimer = setTimeout(() => (modulesOpen.value = false), 160);
}

function onDocClick(e: MouseEvent) {
  const t = e.target as HTMLElement;
  if (!t.closest('.xy-goo') && !t.closest('.xy-moddrop')) modulesOpen.value = false;
}

function onResize() {
  modulesOpen.value = false;
}

function detachDropHooks() {
  const target = navUl?.children[1] as HTMLElement | undefined;
  target?.removeEventListener('mouseenter', openDrop);
  target?.removeEventListener('mouseleave', scheduleClose);
  document.removeEventListener('click', onDocClick);
  window.removeEventListener('resize', onResize);
  navUl = null;
}

function attachDropHooks() {
  navUl = document.querySelector('.xy-goo ul');
  if (!navUl) return;
  const target = navUl.children[1] as HTMLElement | undefined;
  target?.addEventListener('mouseenter', openDrop);
  target?.addEventListener('mouseleave', scheduleClose);
  document.addEventListener('click', onDocClick);
  window.addEventListener('resize', onResize);
}

/* GooeyNav 带 key 随路由重挂载，监听须等新 DOM 就绪后重挂 */
watch(
  () => page.value.relativePath,
  () => {
    modulesOpen.value = false;
    menuOpen.value = false;
    nextTick(attachDropHooks);
  },
);

onBeforeUnmount(detachDropHooks);

onMounted(attachDropHooks);
</script>

<template>
  <div class="xy-marketing xy-marketing-root">
    <header class="xy-header" :class="{ 'xy-header--solid': scrolled || menuOpen }">
      <div class="xy-header__inner">
        <a class="xy-brand" href="/">
          <img src="/logo.png" alt="鑫亚咨询" class="xy-brand__logo" />
          <span class="xy-brand__name">鑫亚咨询</span>
        </a>
        <nav class="xy-nav" :class="{ 'xy-nav--open': menuOpen }">
          <div class="xy-goo">
            <!-- key=索引：GooeyNav 的 activeIndex 只在挂载时初始化，SPA 切页需重挂载刷新激活药丸 -->
            <GooeyNav :items="gooItems" :initial-active-index="gooInitialIndex" :key="gooInitialIndex" />
          </div>
          <a href="https://demo.kcloudy.com" target="_blank" rel="noopener noreferrer" class="xy-cta xy-cta--nav xy-cta--ghost" @click="menuOpen = false">组件示例</a>
          <a href="/handbook/" class="xy-cta xy-cta--nav" @click="menuOpen = false">进入使用手册</a>
        </nav>
        <button
          type="button"
          class="xy-menu-btn"
          aria-label="切换菜单"
          @click="menuOpen = !menuOpen"
        >
          <span /><span /><span />
        </button>
      </div>

      <!-- 产品能力下拉面板（桌面 hover；移动端不渲染保持扁平菜单） -->
      <Transition name="moddrop">
        <div
          v-if="modulesOpen"
          class="xy-moddrop"
          :style="{ left: `${dropLeft}px` }"
          @mouseenter="openDrop"
          @mouseleave="scheduleClose"
        >
          <div class="xy-moddrop__grid">
            <a
              v-for="mod in modules"
              :key="mod.slug"
              :href="`/modules/${mod.slug}`"
              class="xy-moddrop__item"
            >
              <span class="xy-moddrop__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  v-html="mod.icon"
                />
              </span>
              <span class="xy-moddrop__text">
                <span class="xy-moddrop__name">{{ mod.title }}</span>
                <span class="xy-moddrop__desc">{{ mod.desc }}</span>
              </span>
            </a>
          </div>
          <a href="/modules" class="xy-moddrop__all">进入模块总览 →</a>
        </div>
      </Transition>
    </header>

    <main class="xy-main">
      <slot />
    </main>

    <footer class="xy-footer">
      <div class="xy-footer__inner">
        <div class="xy-footer__col xy-footer__brand">
          <img src="/logo.png" alt="鑫亚咨询" class="xy-brand__logo" />
          <p class="xy-footer__company">鑫亚（深圳）企业管理咨询有限公司</p>
          <p class="xy-footer__muted">信息技术咨询 · 软件开发 · AI 智能体应用</p>
        </div>
        <div class="xy-footer__col">
          <p class="xy-footer__title">产品</p>
          <a href="/modules" class="xy-footer__link">产品能力</a>
          <a href="/solutions" class="xy-footer__link">应用场景</a>
          <a href="/handbook/" class="xy-footer__link">使用手册</a>
          <a href="https://demo.kcloudy.com" target="_blank" rel="noopener noreferrer" class="xy-footer__link">组件示例</a>
        </div>
        <div class="xy-footer__col">
          <p class="xy-footer__title">支持</p>
          <a href="mailto:tianchangjun@outlook.com" class="xy-footer__link">tianchangjun@outlook.com</a>
          <a href="tel:17744949695" class="xy-footer__link">177 4494 9695</a>
        </div>
      </div>
      <div class="xy-footer__legal">
        <span>© {{ copyrightYear }} 鑫亚（深圳）企业管理咨询有限公司</span>
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" class="xy-footer__link">
          粤ICP备2021043258号-2
        </a>
        <span class="xy-footer__muted">www.kcloudy.com</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.xy-marketing-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.xy-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 40;
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}

/* 顶部态：透明底 + 白字，压在营销页深色 hero 上（导航项颜色在 custom.css，GooeyNav DOM 不受 scoped 作用） */
.xy-header .xy-brand__name {
  color: #fff;
}

.xy-header .xy-menu-btn span {
  background: #fff;
}

/* 滚动/开菜单后：白底深字 */
.xy-header--solid {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  box-shadow: inset 0 -1px 0 var(--xy-border);
}

.xy-header--solid .xy-brand__name {
  color: var(--xy-ink);
}

.xy-header--solid .xy-menu-btn span {
  background: var(--xy-ink);
}

.xy-header__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.xy-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.xy-brand__logo {
  width: 36px;
  height: 36px;
}

.xy-brand__name {
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.xy-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.xy-cta {
  display: inline-flex;
  align-items: center;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.15s ease, background-color 0.15s ease;
}

.xy-cta--nav {
  margin-left: 8px;
  padding: 10px 18px;
  background: var(--xy-brand-gradient);
  color: #fff;
}

.xy-cta--nav:hover {
  filter: brightness(1.06);
}

.xy-cta--ghost {
  border: 1px solid var(--xy-border);
  background: transparent;
  color: var(--xy-ink);
}

.xy-cta--ghost:hover {
  border-color: var(--xy-sky);
  filter: none;
}

.xy-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  background: none;
  border: none;
  cursor: pointer;
}

.xy-menu-btn span {
  width: 20px;
  height: 2px;
  border-radius: 2px;
}

/* 产品能力下拉面板 */
.xy-moddrop {
  position: absolute;
  top: 100%;
  width: 780px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(12px);
  border: 1px solid var(--xy-border);
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(19, 26, 61, 0.16);
  z-index: 45;
  transform-origin: top center;
}

.xy-moddrop__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.xy-moddrop__item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.xy-moddrop__item:hover {
  background: rgba(56, 189, 248, 0.12);
}

.xy-moddrop__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: rgba(56, 189, 248, 0.14);
  color: #0284c7;
  flex-shrink: 0;
}

.xy-moddrop__icon svg {
  width: 18px;
  height: 18px;
}

.xy-moddrop__text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.xy-moddrop__name {
  font-size: 14px;
  font-weight: 620;
  color: var(--xy-ink);
  line-height: 1.3;
}

.xy-moddrop__desc {
  font-size: 12px;
  line-height: 1.5;
  color: var(--xy-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.xy-moddrop__all {
  display: block;
  margin-top: 10px;
  padding: 10px 12px 4px;
  border-top: 1px solid var(--xy-border);
  color: #0284c7;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.xy-moddrop__all:hover {
  color: var(--xy-sky);
}

/* 下拉动画：快速滑入 + 轻缩放 */
.moddrop-enter-active {
  transition:
    opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.moddrop-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.moddrop-enter-from,
.moddrop-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}

@media (max-width: 768px) {
  .xy-moddrop {
    display: none;
  }
}

.xy-main {
  flex: 1;
}

.xy-footer {
  background: #14172a;
  color: rgba(255, 255, 255, 0.92);
}

.xy-footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 32px;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 32px;
}

.xy-footer__brand .xy-brand__logo {
  width: 40px;
  height: 40px;
}

.xy-footer__company {
  margin: 16px 0 8px;
  font-size: 15px;
  font-weight: 600;
}

.xy-footer__muted {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}

.xy-footer__title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 14px;
}

.xy-footer__link {
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
}

.xy-footer__link:hover {
  color: var(--xy-sky);
}

.xy-footer__legal {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  align-items: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
}

.xy-footer__legal .xy-footer__link {
  display: inline;
  margin: 0;
  color: rgba(255, 255, 255, 0.55);
}

.xy-footer__legal .xy-footer__link:hover {
  color: var(--xy-sky);
}

@media (max-width: 768px) {
  .xy-menu-btn {
    display: flex;
  }

  .xy-nav {
    display: none;
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 12px 16px 20px;
    background: rgba(255, 255, 255, 0.97);
    backdrop-filter: blur(12px);
    box-shadow: inset 0 -1px 0 var(--xy-border);
  }

  .xy-nav--open {
    display: flex;
  }

  .xy-cta--nav {
    margin: 8px 0 0;
    justify-content: center;
  }

  .xy-footer__inner {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 40px 20px 24px;
  }
}
</style>
