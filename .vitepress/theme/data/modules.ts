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
    icon: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  },
  {
    slug: 'knowledge',
    title: '知识库',
    desc: '入库审批、检索测试、带引用问答，每句回答可追溯到源文档片段。',
    img: '/handbook/assets/knowledge/hb4cd61f7.webp',
    handbookHref: '/handbook/knowledge',
    ready: true,
    icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  },
  {
    slug: 'library',
    title: '文档库',
    desc: '解析切片、向量索引、多格式导入，文档从上传到可问答全程可视。',
    img: '/handbook/assets/library/heb1fe21b.webp',
    handbookHref: '/handbook/library',
    ready: true,
    icon: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  },
  {
    slug: 'tools',
    title: '工具与接口',
    desc: '技能 / MCP / 接口库三类工具域，导入即测、发布即用。',
    img: '/handbook/assets/tools/hf6562e98.webp',
    handbookHref: '/handbook/tools',
    ready: true,
    icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  },
  {
    slug: 'ontology',
    title: '本体治理',
    desc: '可视化建模、SKOS 概念、规则推理与版本发布，语义资产全生命周期。',
    img: '/handbook/assets/ontology/hed73bd14.webp',
    handbookHref: '/handbook/ontology',
    ready: true,
    icon: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  },
  {
    slug: 'metadata',
    title: '元数据',
    desc: '资产检索、血缘关系、术语指标与质控观测，数据资产一目了然。',
    img: '/handbook/assets/metadata/h52910fdf.webp',
    handbookHref: '/handbook/metadata',
    ready: true,
    icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  },
  {
    slug: 'workflow',
    title: '流程审批',
    desc: '拖拽式流程设计器、会签驳回策略、超时流转与全流程跟踪。',
    img: '/handbook/assets/workflow/h16bb3580.webp',
    handbookHref: '/handbook/workflow',
    ready: true,
    icon: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  },
  {
    slug: 'hr',
    title: '人力资源',
    desc: '组织人事、考勤假期、招聘薪酬绩效，HR 全域数字化闭环。',
    img: '/handbook/assets/hr/h9a57f857.webp',
    handbookHref: '/handbook/hr',
    ready: true,
    icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  },
  {
    slug: 'orchestration',
    title: '智能体编排',
    desc: '技能装配、记忆策展、计划任务与桌面端，AI 按你的节奏工作。',
    img: '/handbook/assets/agent/h3115001b.webp',
    handbookHref: '/handbook/agent/02',
    ready: true,
    icon: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  },
];

export function moduleHref(mod: ModuleInfo): string {
  return mod.ready ? `/modules/${mod.slug}` : mod.handbookHref;
}

export function moduleLinkLabel(mod: ModuleInfo): string {
  return mod.ready ? '了解详情' : '阅读手册';
}
