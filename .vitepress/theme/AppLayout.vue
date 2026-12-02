<script setup lang="ts">
import { computed, type Component } from 'vue';
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import MarketingLayout from './MarketingLayout.vue';
import HomePage from './pages/HomePage.vue';
import ModulesPage from './pages/ModulesPage.vue';
import SolutionsPage from './pages/SolutionsPage.vue';
import AboutPage from './pages/AboutPage.vue';
import AgentPage from './pages/modules/AgentPage.vue';
import KnowledgePage from './pages/modules/KnowledgePage.vue';
import LibraryPage from './pages/modules/LibraryPage.vue';
import ToolsPage from './pages/modules/ToolsPage.vue';
import OntologyPage from './pages/modules/OntologyPage.vue';
import MetadataPage from './pages/modules/MetadataPage.vue';
import WorkflowPage from './pages/modules/WorkflowPage.vue';
import HrPage from './pages/modules/HrPage.vue';
import OrchestrationPage from './pages/modules/OrchestrationPage.vue';

const { Layout } = DefaultTheme;
const { page } = useData();
const relativePath = computed(() => page.value.relativePath);
const isDocs = computed(() => relativePath.value.startsWith('handbook/'));

// 营销页路由表：relativePath → 页面组件；未命中走 首页/关于 兜底
const marketingPages: Record<string, Component> = {
  'index.md': HomePage,
  'modules.md': ModulesPage,
  'solutions.md': SolutionsPage,
  'about.md': AboutPage,
  'modules/agent.md': AgentPage,
  'modules/knowledge.md': KnowledgePage,
  'modules/library.md': LibraryPage,
  'modules/tools.md': ToolsPage,
  'modules/ontology.md': OntologyPage,
  'modules/metadata.md': MetadataPage,
  'modules/workflow.md': WorkflowPage,
  'modules/hr.md': HrPage,
  'modules/orchestration.md': OrchestrationPage,
};

const marketingPage = computed(() => marketingPages[relativePath.value] ?? AboutPage);
</script>

<template>
  <MarketingLayout v-if="!isDocs">
    <component :is="marketingPage" />
  </MarketingLayout>
  <Layout v-else />
</template>
