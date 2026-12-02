<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Metadata"
    title="元数据"
    lead="让数据资产可检索、可追溯、可观测：概览探索、血缘关系、术语指标、质控事件与数据洞察，数据资产一目了然。"
    features-intro="采集任务从连接库拉入资产，此后检索、血缘、质控与洞察都在这里发生。"
    :features="[
      {
        title: '概览探索与资产详情',
        desc: '检索与过滤全租户数据资产，点开任一资产看详情画像——表、字段、来源与归属，找数不再靠问人。',
        img: '/handbook/assets/metadata/h52910fdf.webp',
        alt: '资产检索与过滤',
      },
      {
        title: '血缘关系',
        desc: '表级与字段级血缘图可视，上下游依赖一拖到底；变更影响面先看血缘再动手，不再盲改。',
        img: '/handbook/assets/metadata/h133864a3.webp',
        alt: '血缘关系图',
      },
      {
        title: '质控事件与数据洞察',
        desc: '质控事件与提醒盯住数据质量异动，数据洞察看资产与指标的趋势——治理效果用数据说话。',
        img: '/handbook/assets/metadata/h60aea37e.webp',
        alt: '数据质控',
      },
    ]"
    relations-desc="元数据是数据面的底座：术语指标同源输出，供本体与智能问数消费。"
    :relations="[
      { slug: 'tools', desc: '连接库登记数据源，采集任务把资产拉进元数据。' },
      { slug: 'ontology', desc: '术语库与分类指标被本体工作区复用为语义输入。' },
      { slug: 'hr', desc: 'HR 智能问数的口径说明与指标同源，回答先讲口径再给数。' },
    ]"
    scenario-desc="「HR 智能问数」剧本里，一次提问同时得到口径说明与业务数据——问口径、问推理、问数据，都从元数据的术语指标出发。"
    cta-title="把数据资产盘成看得见的家底"
    cta-desc="登记一个数据源连接，看采集任务把表与血缘拉进资产目录。"
    handbook-href="/handbook/metadata"
  />
</template>
