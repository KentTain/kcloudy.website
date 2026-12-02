export interface ModuleInfo {
  slug: string;
  title: string;
  desc: string;
  img: string;
  handbookHref: string;
  ready: boolean;
}

export const modules: ModuleInfo[] = [
  {
    slug: 'agent',
    title: 'AI 对话',
    desc: '流式对话、人格档案、工具调用与表单确认，写操作双人复核不越界。',
    img: '/handbook/assets/agent/h152f5fd0.webp',
    handbookHref: '/handbook/agent/01',
    ready: true,
  },
  {
    slug: 'knowledge',
    title: '知识库',
    desc: '入库审批、检索测试、带引用问答，每句回答可追溯到源文档片段。',
    img: '/handbook/assets/knowledge/hb4cd61f7.webp',
    handbookHref: '/handbook/knowledge',
    ready: false,
  },
  {
    slug: 'library',
    title: '文档库',
    desc: '解析切片、向量索引、多格式导入，文档从上传到可问答全程可视。',
    img: '/handbook/assets/library/heb1fe21b.webp',
    handbookHref: '/handbook/library',
    ready: false,
  },
  {
    slug: 'tools',
    title: '工具与接口',
    desc: '技能 / MCP / 接口库三类工具域，导入即测、发布即用。',
    img: '/handbook/assets/tools/hf6562e98.webp',
    handbookHref: '/handbook/tools',
    ready: false,
  },
  {
    slug: 'ontology',
    title: '本体治理',
    desc: '可视化建模、SKOS 概念、规则推理与版本发布，语义资产全生命周期。',
    img: '/handbook/assets/ontology/hed73bd14.webp',
    handbookHref: '/handbook/ontology',
    ready: false,
  },
  {
    slug: 'metadata',
    title: '元数据',
    desc: '资产检索、血缘关系、术语指标与质控观测，数据资产一目了然。',
    img: '/handbook/assets/metadata/h52910fdf.webp',
    handbookHref: '/handbook/metadata',
    ready: false,
  },
  {
    slug: 'workflow',
    title: '流程审批',
    desc: '拖拽式流程设计器、会签驳回策略、超时流转与全流程跟踪。',
    img: '/handbook/assets/workflow/h16bb3580.webp',
    handbookHref: '/handbook/workflow',
    ready: false,
  },
  {
    slug: 'hr',
    title: '人力资源',
    desc: '组织人事、考勤假期、招聘薪酬绩效，HR 全域数字化闭环。',
    img: '/handbook/assets/hr/h9a57f857.webp',
    handbookHref: '/handbook/hr',
    ready: false,
  },
  {
    slug: 'orchestration',
    title: '智能体编排',
    desc: '技能装配、记忆策展、计划任务与桌面端，AI 按你的节奏工作。',
    img: '/handbook/assets/agent/h3115001b.webp',
    handbookHref: '/handbook/agent/02',
    ready: false,
  },
];

export function moduleHref(mod: ModuleInfo): string {
  return mod.ready ? `/modules/${mod.slug}` : mod.handbookHref;
}

export function moduleLinkLabel(mod: ModuleInfo): string {
  return mod.ready ? '了解详情' : '阅读手册';
}
