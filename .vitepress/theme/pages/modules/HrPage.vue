<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · HR"
    title="人力资源"
    lead="独立部署的 HR 数字员工台：组织人事、考勤假期、招聘、薪酬、绩效与审批全流程闭环，AI 能力全程提效。"
    features-intro="与主平台跨域单点登录，登录一次两边互通；HR 全域一个工作台。"
    :features="[
      {
        title: '员工中心',
        desc: '员工列表与详情抽屉管理组织人事：岗位、入职、调动信息完整留痕，花名册随点随查。',
        img: '/handbook/assets/hr/h31e1651c.webp',
        alt: '员工列表与详情抽屉',
      },
      {
        title: '考勤假期与 AI 导入',
        desc: '考勤总览支持 AI 导入打卡数据，请假审批弹窗直办；审批通过自动联动假期余额与考勤记录，无需人工对账。',
        img: '/handbook/assets/hr/hd6bca757.webp',
        alt: '考勤总览与 AI 导入',
      },
      {
        title: '招聘、薪酬到绩效',
        desc: '候选人漏斗卡片流推进招聘，发薪批次明细矩阵管薪酬，绩效周期概览与评级分布看全员表现——人事三表一屏掌握。',
        img: '/handbook/assets/hr/heb85667f.webp',
        alt: '候选人漏斗卡片流',
      },
    ]"
    relations-desc="HR 不孤立：审批联动流程引擎，问数与助手接入对话，本体治理数据口径。"
    :relations="[
      { slug: 'workflow', desc: '请假等单据经审批中心流转，结果自动回写考勤与余额。' },
      { slug: 'agent', desc: 'HR 智能助手支持问数与 JD 生成，对话里办 HR 的事。' },
      { slug: 'ontology', desc: 'HR 数据自动注册进本体，治理增值后口径全域同源。' },
    ]"
    scenario-desc="「HR 接口库导入与会话请假单」「HR 智能问数」两个剧本都围绕 HR 展开：接口导入、对话请假、口径问数一条龙。"
    cta-title="把人事工作交给数字员工台"
    cta-desc="从员工中心开始，看考勤、招聘、薪酬绩效如何在一个台子里闭环。"
    handbook-href="/handbook/hr"
  />
</template>
