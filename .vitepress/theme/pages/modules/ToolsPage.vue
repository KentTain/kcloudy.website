<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Tools & APIs"
    title="工具与接口"
    lead="技能、MCP、接口函数、数据源连接——三类工具域一个入口，导入即测、发布即用，AI 的手因此伸到每一个业务系统。"
    features-intro="工具库收藏、接口库发布、连接库登记，三层递进把外部能力装进平台。"
    :features="[
      {
        title: '工具库',
        desc: '浏览与收藏平台内置工具与 MCP 服务：卡片网格分类清晰，收藏的工具在会话配置里一键勾选可用。',
        img: '/handbook/assets/tools/hf6562e98.webp',
        alt: '工具库卡片网格',
      },
      {
        title: '接口库',
        desc: '导入外部系统的 OpenAPI 规格即成为可调用接口：参数树可视、导入即测，发布后在 AI 对话的工具面板直接勾选。',
        img: '/handbook/assets/tools/h99c433c3.webp',
        alt: '接口参数树',
      },
      {
        title: '连接库',
        desc: '登记数据源服务作为连接：采集任务据此拉取表、血缘与画像，数据资产治理从这一步开始。',
        img: '/handbook/assets/tools/h5bcd1820.webp',
        alt: '连接库类型卡片',
      },
    ]"
    relations-desc="工具域是平台的手脚：会话靠它执行，编排靠它装配，元数据靠它采集。"
    :relations="[
      { slug: 'agent', desc: '工具 / MCP / 接口函数在会话工具面板勾选即用。' },
      { slug: 'orchestration', desc: '技能与工具装配给智能体配上可执行的业务能力。' },
      { slug: 'metadata', desc: '连接库登记的数据源由采集任务拉成数据资产。' },
    ]"
    scenario-desc="「HR 接口库导入与会话请假单」剧本里，HR 查询接口导入接口库后，对话中就能查人力数据、表单确认发起请假。"
    cta-title="把业务系统接进对话"
    cta-desc="导入一份 OpenAPI 规格，五分钟让它变成 AI 可调用的接口工具。"
    handbook-href="/handbook/tools"
  />
</template>
