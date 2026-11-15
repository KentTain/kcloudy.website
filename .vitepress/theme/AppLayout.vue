<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import MarketingLayout from './MarketingLayout.vue';
import HomePage from './pages/HomePage.vue';
import AboutPage from './pages/AboutPage.vue';

const { Layout } = DefaultTheme;
const { page } = useData();
const relativePath = computed(() => page.value.relativePath);
const isDocs = computed(() => relativePath.value.startsWith('handbook/'));
const isHome = computed(() => relativePath.value === 'index.md');
</script>

<template>
  <MarketingLayout v-if="!isDocs">
    <AboutPage v-if="!isHome" />
    <HomePage v-else />
  </MarketingLayout>
  <Layout v-else />
</template>
