<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Ontology"
    title="本体治理"
    lead="应用即边界的语义工作区：可视化建模、SKOS 概念、实例工厂、规则推理到版本发布——语义资产全生命周期，一个工作区闭环。"
    features-intro="语义闭环五步：建模 → 实例工厂 → 质量校验 → 版本发布 → 语义服务，步步有工具。"
    :features="[
      {
        title: '可视化建模与 SKOS 概念',
        desc: '类与属性在建模工作台拖拽成型，SKOS 概念树治理共享词表；术语库与资产可导入为建模输入，业务语义从此有单一出处。',
        img: '/handbook/assets/ontology/hed73bd14.webp',
        alt: '本体建模工作台',
      },
      {
        title: '实例工厂与映射推荐',
        desc: '字段映射后批量生成实例，系统推荐映射并可一键采纳——数据到语义实例的转化不再逐条手搓。',
        img: '/handbook/assets/ontology/h85891975.webp',
        alt: '映射与推荐采纳',
      },
      {
        title: '质量合规与版本发布',
        desc: 'SHACL 校验与 CQ 能力问题验证把住质量关，版本发布后注册进租户共享库，语义服务接口供其他应用复用。',
        img: '/handbook/assets/ontology/hf15bbd70.webp',
        alt: 'SHACL 质量合规校验',
      },
    ]"
    relations-desc="本体工作区吃进元数据的术语与指标，产出共享词表反哺全平台。"
    :relations="[
      { slug: 'metadata', desc: '术语、分类与指标从元数据侧导入，作为建模输入。' },
      { slug: 'hr', desc: 'HR 数据经本体对接完成治理增值，报表口径同源。' },
      { slug: 'agent', desc: '内置本体工具供会话调用，语义查询随问随答。' },
    ]"
    scenario-desc="「本体对接 HR」剧本演示在自动注册基线上完成 HR 数据治理增值，让报表口径与智能体消费同源。"
    cta-title="给业务数据装上语义骨架"
    cta-desc="从创建一个本体应用开始，走一遍建模到发布的语义闭环。"
    handbook-href="/handbook/ontology"
  />
</template>
