<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import MarketingLayout from './MarketingLayout.vue';
import HomePage from './pages/HomePage.vue';
import ModulesPage from './pages/ModulesPage.vue';
import AboutPage from './pages/AboutPage.vue';
import AgentPage from './pages/modules/AgentPage.vue';

const { Layout } = DefaultTheme;
const { page } = useData();
const relativePath = computed(() => page.value.relativePath);
const isDocs = computed(() => relativePath.value.startsWith('handbook/'));
const isHome = computed(() => relativePath.value === 'index.md');
const isModules = computed(() => relativePath.value === 'modules.md');
const isAgentModule = computed(() => relativePath.value === 'modules/agent.md');
</script>

<template>
  <MarketingLayout v-if="!isDocs">
    <ModulesPage v-if="isModules" />
    <AgentPage v-else-if="isAgentModule" />
    <AboutPage v-else-if="!isHome" />
    <HomePage v-else />
  </MarketingLayout>
  <Layout v-else />
</template>
