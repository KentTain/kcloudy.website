<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Knowledge"
    title="知识库"
    lead="把文档治理成可问答、可追溯的知识资产：入库有审批，回答有引用，检索有测试，图谱有实体。知识只能来自文档库提交与审批，来源清晰。"
    features-intro="普通知识库与图谱知识库双形态，个人与团队归属分明，治理能力随规模升级。"
    :features="[
      {
        title: '入库审批',
        desc: '知识库内容只能来自文档库提交与入库审批：审核员（目标知识库拥有者或管理员）逐份把关，通过后文档引用才在库内生效，杜绝未经治理的内容混入。',
        img: '/handbook/assets/knowledge/h49501a3d.webp',
        alt: '入库审批列表',
      },
      {
        title: '检索测试',
        desc: '上线前先测检索质量：输入测试问题，命中片段与得分一目了然，确保「回答带引用」的每句溯源都站得住。',
        img: '/handbook/assets/knowledge/hb6169ae3.webp',
        alt: '检索测试',
      },
      {
        title: '图谱与实体',
        desc: '图谱知识库在普通能力之上增加图谱构建、可视化与实体管理：知识不再是孤立的片段，而是有结构、可探索的关系网络。',
        img: '/handbook/assets/knowledge/hc7727596.webp',
        alt: '图谱可视化',
      },
    ]"
    relations-desc="知识库上游接文档库、下游接对话，是「可追溯问答」的中枢。"
    :relations="[
      { slug: 'library', desc: '文档库提交的源文件经审批后成为知识库内容。' },
      { slug: 'agent', desc: 'AI 对话限定引用知识库，回答逐句标注来源片段。' },
    ]"
    scenario-desc="「知识库问答全链路」剧本完整走一遍：上传 → 解析切片 → 提交入库 → 审批通过 → 带引用问答，每一步都有明确完成判定。"
    cta-title="把团队知识变成可问的资产"
    cta-desc="从一个知识库、一次入库审批开始，当天跑通带引用问答。"
    handbook-href="/handbook/knowledge"
  />
</template>
