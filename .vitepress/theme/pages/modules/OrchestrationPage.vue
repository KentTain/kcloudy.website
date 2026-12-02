<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Orchestration"
    title="智能体编排"
    lead="让 AI 按你的节奏工作：智能体实例管理、技能装配、跨会话记忆、计划任务与桌面端——AI 以同事的方式融入日常。"
    features-intro="从管理一个智能体实例开始，到记忆、定时任务与桌面端，编排能力层层展开。"
    :features="[
      {
        title: '智能体管理',
        desc: '自建、内置与平台推送的智能体实例统一管理，列表标注来源；人格档案在这里定义，会话里即选即用。',
        img: '/handbook/assets/agent/h3115001b.webp',
        alt: '智能体列表与来源标记',
      },
      {
        title: '跨会话记忆',
        desc: '三类记忆页签查看、检索与维护跨会话记忆，还能运行策展整理——AI 记得住你的偏好与上下文，越用越顺手。',
        img: '/handbook/assets/agent/hb58740da.webp',
        alt: '三类记忆页签',
      },
      {
        title: '计划任务与桌面端',
        desc: '创建定时任务让 AI 到点自动干活并跟踪执行结果；桌面客户端把对话与审批办理带出浏览器，随时随地。',
        img: '/handbook/assets/agent/h79f9f11f.webp',
        alt: '新建计划任务',
      },
    ]"
    relations-desc="编排层调度全平台能力：会话、工具、审批都在它的指挥台上。"
    :relations="[
      { slug: 'agent', desc: '人格档案注入 AI 对话，来源标记随回答展示。' },
      { slug: 'tools', desc: '技能、工具与 MCP 装配给智能体，表单确认闸门不越界。' },
      { slug: 'workflow', desc: '桌面端办理审批，待办事项随身处理。' },
    ]"
    scenario-desc="「浏览器抓取智能体」剧本演示用对话抓取无开放接口站点的列表与表格数据，含需登录站点的登录让渡。"
    cta-title="编排一个属于你的数字同事"
    cta-desc="从智能体管理开始，给会话装配技能、留下记忆、设好计划任务。"
    handbook-href="/handbook/agent/02"
  />
</template>
