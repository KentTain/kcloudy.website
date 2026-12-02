<script setup lang="ts">
import ModuleDetail from './ModuleDetail.vue';
</script>

<template>
  <ModuleDetail
    eyebrow="Module · AI Chat"
    title="AI 对话"
    lead="一个会话窗口，接通全部能力：模型、知识、工具与流程在同一个对话框里可用。写操作先出表单再执行，AI 只在你确认的边界内动手。"
    features-intro="对话不只是聊天——配置、执行、追溯都在同一个界面完成。"
    :features="[
      {
        title: '会话配置抽屉',
        desc: '人格档案、模型与推理档位（无 / 最低 / 低 / 中 / 高）随抽屉切换，配置编辑自动保存；还能按维度限定本次会话引用的知识库与文档库文档，AI 只在你划定的范围内作答。',
        img: '/handbook/assets/agent/h81150e21.webp',
        alt: '会话配置抽屉',
      },
      {
        title: '工具调用与表单确认',
        desc: 'AI 调用工具的过程与结果直接显示在消息里，表格数据渲染成表；写操作下发动态表单卡，由你填写提交后才真正执行，提交后出现回执卡与确认回复，闭环可核对。',
        img: '/handbook/assets/agent/h152f5fd0.webp',
        alt: '工具结果与表单卡',
      },
      {
        title: '多智能体与来源标记',
        desc: '会话接入多个人格预设的智能体，回答标注来源；切换档案从新会话生效，历史随会话保留，随时回溯每一次问答的来龙去脉。',
        img: '/handbook/assets/agent/h3115001b.webp',
        alt: '智能体列表与来源标记',
      },
    ]"
    relations-desc="AI 对话是平台的统一入口，四个模块在会话里各就各位。"
    :relations="[
      { slug: 'knowledge', desc: '限定会话可引用的知识库，回答逐句可溯源。' },
      { slug: 'library', desc: '上传的附件进入会话专用临时区，AI 可检索其内容作答。' },
      { slug: 'tools', desc: '内置工具 / 技能 / MCP / 接口函数四类工具装配进会话。' },
      { slug: 'orchestration', desc: '人格档案与技能来自智能体管理，计划任务定时发起对话。' },
    ]"
    scenario-desc="「知识库问答全链路」场景剧本里，AI 对话是问答的终点站：文档入库审批通过后，你在对话里提问，回答带引用、逐句可溯源。"
    cta-title="把对话接进你的业务"
    cta-desc="从第一次问答开始，十分钟了解会话、档案与工具确认的全部玩法。"
    handbook-href="/handbook/agent/01"
  />
</template>
