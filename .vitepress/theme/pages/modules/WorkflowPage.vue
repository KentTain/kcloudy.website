<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Workflow"
    title="流程审批"
    lead="拖拽搭建审批流，当天上线：流程设计器、表单管理、会签驳回策略、超时流转与全流程跟踪内建。"
    features-intro="发起、办理、搭建、管理——审批流的四个角色各有专属工作台。"
    :features="[
      {
        title: '流程设计器',
        desc: '拖拽节点搭出审批流：会签或签、条件分支、驳回策略与超时流转在画布上直接配置，业务诉求到上线当日完成。',
        img: '/handbook/assets/workflow/h16bb3580.webp',
        alt: '流程设计器画布',
      },
      {
        title: '审批表单设计器',
        desc: '审批表单同样可视化搭建：字段、布局与校验随拖随配，流程与表单解耦，改表单不动流程。',
        img: '/handbook/assets/workflow/hbf25fcbb.webp',
        alt: '审批表单设计器',
      },
      {
        title: '待办办理与流程跟踪',
        desc: '待办中心集中办理，审批意见与转办留痕；流程实例跟踪图画出每个节点的去向，卡在哪一步一目了然。',
        img: '/handbook/assets/workflow/h767a0953.webp',
        alt: '待办办理页',
      },
    ]"
    relations-desc="审批是业务闭环的闸门：对话里发起，HR 里联动，处处留痕。"
    :relations="[
      { slug: 'agent', desc: 'AI 生成审批草稿，对话表单确认后发起流程。' },
      { slug: 'hr', desc: '请假等 HR 单据经审批中心流转，通过自动联动余额与考勤。' },
    ]"
    scenario-desc="「审批流程可视化搭建」剧本演示拖拽节点、会签策略与条件分支，审批流从业务诉求到上线部署当日完成。"
    cta-title="把审批流从纸面搬进画布"
    cta-desc="从发起第一个流程开始，体验待办办理与全流程跟踪。"
    handbook-href="/handbook/workflow"
  />
</template>
