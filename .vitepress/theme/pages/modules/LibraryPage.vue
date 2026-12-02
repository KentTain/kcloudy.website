<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · Library"
    title="文档库"
    lead="文档从上传到可问答的全过程管理：多格式导入、解析切片、向量索引、任务重试与回收站，每一步可视、可追溯。"
    features-intro="上传只是开始——解析、索引、入库、失败重试，全程后台任务可观测。"
    :features="[
      {
        title: '上传与网页导入',
        desc: '本地批量上传、文件夹组织，还能直接导入网页内容；文件进入临时区即可被会话检索，先问答后入库两不误。',
        img: '/handbook/assets/library/h3aa7ba27.webp',
        alt: '网页导入',
      },
      {
        title: '解析切片与向量索引',
        desc: '文档自动解析切片并建立向量索引，切片状态逐列可视——哪篇文档可问答、哪篇还在解析，一眼看清。',
        img: '/handbook/assets/library/h072495ce.webp',
        alt: '向量索引列',
      },
      {
        title: '提交入库与任务重试',
        desc: '解析完成的文件提交入库进入审批流；后台任务失败可定位原因、一键重试，回收站兜底误删，文档生命周期无断点。',
        img: '/handbook/assets/library/heb1fe21b.webp',
        alt: '提交文件入库',
      },
    ]"
    relations-desc="文档库是知识管线的源头：向上承接原始文档，向下供给知识库与会话。"
    :relations="[
      { slug: 'knowledge', desc: '提交入库的文档经审批后成为可问答的知识资产。' },
      { slug: 'agent', desc: '上传的附件进入会话专用临时区，AI 可检索其内容作答。' },
      { slug: 'metadata', desc: '文档资产纳入元数据检索与血缘，数据资产一目了然。' },
    ]"
    scenario-desc="「知识库问答全链路」剧本的第一站就在文档库：上传、解析切片索引，为后续入库与问答打好底座。"
    cta-title="让每一份文档都进入生产线"
    cta-desc="上传一份文档，跟着解析切片到提交入库的进度条，看它一步步变得可问答。"
    handbook-href="/handbook/library"
  />
</template>
