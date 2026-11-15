<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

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
});

const navLinks = [
  { text: '产品能力', href: '/#capabilities' },
  { text: '应用场景', href: '/#scenes' },
  // { text: '使用手册', href: '/handbook/' },
  { text: '关于我们', href: '/about/' },
];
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
          <a v-for="link in navLinks" :key="link.href" :href="link.href" class="xy-nav__link" @click="menuOpen = false">
            {{ link.text }}
          </a>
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
          <a href="/#capabilities" class="xy-footer__link">产品能力</a>
          <a href="/#scenes" class="xy-footer__link">应用场景</a>
          <a href="/handbook/" class="xy-footer__link">使用手册</a>
        </div>
        <div class="xy-footer__col">
          <p class="xy-footer__title">支持</p>
          <a href="mailto:tianchangjun@outlook.com" class="xy-footer__link">tianchangjun@outlook.com</a>
          <a href="tel:17744949695" class="xy-footer__link">177 4494 9695</a>
        </div>
      </div>
      <div class="xy-footer__legal">
        <span>© {{ new Date().getFullYear() }} 鑫亚（深圳）企业管理咨询有限公司</span>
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

/* 顶部态：透明底 + 白字，压在营销页深色 hero 上 */
.xy-header .xy-brand__name,
.xy-header .xy-nav__link,
.xy-header .xy-menu-btn span {
  color: #fff;
}

.xy-header .xy-menu-btn span {
  background: #fff;
}

.xy-header .xy-nav__link:hover {
  background: rgba(255, 255, 255, 0.14);
}

/* 滚动/开菜单后：白底深字 */
.xy-header--solid {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  box-shadow: inset 0 -1px 0 var(--xy-border);
}

.xy-header--solid .xy-brand__name,
.xy-header--solid .xy-nav__link {
  color: var(--xy-ink);
}

.xy-header--solid .xy-menu-btn span {
  background: var(--xy-ink);
}

.xy-header--solid .xy-nav__link:hover {
  background: rgba(35, 39, 46, 0.06);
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

.xy-nav__link {
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 17px;
  font-weight: 550;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.25s ease;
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

  .xy-nav__link {
    padding: 12px 8px;
    font-size: 17px;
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
