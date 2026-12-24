/**
 * 本文件由 scripts/sync-handbook.mjs 生成，勿手工编辑。
 * 真源：docs/handbook（结构见 docs/handbook/AGENTS.md）
 */

export interface SidebarItem {
  text: string;
  link?: string;
  items?: SidebarItem[];
}

export const handbookSidebar: SidebarItem[] = [
  {
    "text": "手册首页",
    "link": "/handbook/"
  },
  {
    "text": "快速开始",
    "link": "/handbook/quickstart/",
    "items": [
      {
        "text": "登录与工作台导航",
        "link": "/handbook/quickstart/01"
      },
      {
        "text": "第一次 AI 对话",
        "link": "/handbook/quickstart/02"
      },
      {
        "text": "第一次知识库问答",
        "link": "/handbook/quickstart/03"
      },
      {
        "text": "核心概念与权限",
        "link": "/handbook/quickstart/04"
      },
      {
        "text": "消息与待办",
        "link": "/handbook/quickstart/05"
      }
    ]
  },
  {
    "text": "应用场景",
    "link": "/handbook/scene/",
    "items": [
      {
        "text": "HR 接口库导入与会话请假单",
        "link": "/handbook/scene/01"
      },
      {
        "text": "知识库问答全链路",
        "link": "/handbook/scene/02"
      },
      {
        "text": "本体对接 HR",
        "link": "/handbook/scene/03"
      },
      {
        "text": "浏览器抓取智能体",
        "link": "/handbook/scene/04"
      },
      {
        "text": "HR 智能问数",
        "link": "/handbook/scene/05"
      },
      {
        "text": "请假审批流全链",
        "link": "/handbook/scene/06"
      },
      {
        "text": "文档解析与转换全链",
        "link": "/handbook/scene/07"
      }
    ]
  },
  {
    "text": "AI Harness 使用",
    "link": "/handbook/agent/",
    "items": [
      {
        "text": "AI 对话",
        "link": "/handbook/agent/01"
      },
      {
        "text": "智能体管理",
        "link": "/handbook/agent/02"
      },
      {
        "text": "技能与工具装配",
        "link": "/handbook/agent/03"
      },
      {
        "text": "记忆",
        "link": "/handbook/agent/04"
      },
      {
        "text": "计划任务",
        "link": "/handbook/agent/05"
      },
      {
        "text": "桌面端",
        "link": "/handbook/agent/06"
      }
    ]
  },
  {
    "text": "资源中心 · 文档库",
    "link": "/handbook/library/",
    "items": [
      {
        "text": "文档库概览与创建",
        "link": "/handbook/library/01"
      },
      {
        "text": "上传与文件夹管理",
        "link": "/handbook/library/02"
      },
      {
        "text": "解析切片与索引",
        "link": "/handbook/library/03"
      },
      {
        "text": "提交文件入库",
        "link": "/handbook/library/04"
      },
      {
        "text": "成员与权限",
        "link": "/handbook/library/05"
      },
      {
        "text": "任务与失败重试",
        "link": "/handbook/library/06"
      },
      {
        "text": "回收站",
        "link": "/handbook/library/07"
      },
      {
        "text": "临时文件库",
        "link": "/handbook/library/08"
      },
      {
        "text": "文档详情子页",
        "link": "/handbook/library/09"
      },
      {
        "text": "Wiki 生成与浏览",
        "link": "/handbook/library/10"
      },
      {
        "text": "解析与转换配置",
        "link": "/handbook/library/11"
      },
      {
        "text": "模板库与文档模板",
        "link": "/handbook/library/12"
      }
    ]
  },
  {
    "text": "资源中心 · 知识库",
    "link": "/handbook/knowledge/",
    "items": [
      {
        "text": "知识库概览与创建",
        "link": "/handbook/knowledge/01"
      },
      {
        "text": "知识库文档管理",
        "link": "/handbook/knowledge/02"
      },
      {
        "text": "入库审批",
        "link": "/handbook/knowledge/03"
      },
      {
        "text": "检索测试",
        "link": "/handbook/knowledge/04"
      },
      {
        "text": "问答与引用",
        "link": "/handbook/knowledge/05"
      },
      {
        "text": "图谱与实体",
        "link": "/handbook/knowledge/06"
      },
      {
        "text": "成员与审计",
        "link": "/handbook/knowledge/07"
      }
    ]
  },
  {
    "text": "资源中心 · 工具库、接口库与连接库",
    "link": "/handbook/tools/",
    "items": [
      {
        "text": "浏览与收藏工具",
        "link": "/handbook/tools/01"
      },
      {
        "text": "导入与发布接口工具",
        "link": "/handbook/tools/02"
      },
      {
        "text": "接入外部数据源服务",
        "link": "/handbook/tools/03"
      }
    ]
  },
  {
    "text": "资源中心 · 文档批处理",
    "link": "/handbook/batch/",
    "items": [
      {
        "text": "批次定义与配置",
        "link": "/handbook/batch/01"
      },
      {
        "text": "发起批次与结果",
        "link": "/handbook/batch/02"
      },
      {
        "text": "外部系统对接",
        "link": "/handbook/batch/03"
      }
    ]
  },
  {
    "text": "资源中心 · 文档转换",
    "link": "/handbook/conversion/",
    "items": [
      {
        "text": "转换规则管理",
        "link": "/handbook/conversion/01"
      },
      {
        "text": "转换任务与试跑",
        "link": "/handbook/conversion/02"
      }
    ]
  },
  {
    "text": "元数据",
    "link": "/handbook/metadata/",
    "items": [
      {
        "text": "元数据导览",
        "link": "/handbook/metadata/01"
      },
      {
        "text": "概览探索与资产详情",
        "link": "/handbook/metadata/02"
      },
      {
        "text": "血缘关系",
        "link": "/handbook/metadata/03"
      },
      {
        "text": "术语分类与指标",
        "link": "/handbook/metadata/04"
      },
      {
        "text": "域与数据产品",
        "link": "/handbook/metadata/05"
      },
      {
        "text": "质控事件与提醒",
        "link": "/handbook/metadata/06"
      },
      {
        "text": "数据洞察",
        "link": "/handbook/metadata/07"
      },
      {
        "text": "自定义属性",
        "link": "/handbook/metadata/08"
      }
    ]
  },
  {
    "text": "本体应用",
    "link": "/handbook/ontology/",
    "items": [
      {
        "text": "本体工作流总览",
        "link": "/handbook/ontology/01"
      },
      {
        "text": "本体应用",
        "link": "/handbook/ontology/02"
      },
      {
        "text": "本体库",
        "link": "/handbook/ontology/03"
      },
      {
        "text": "可视化建模",
        "link": "/handbook/ontology/04"
      },
      {
        "text": "SKOS 概念",
        "link": "/handbook/ontology/05"
      },
      {
        "text": "映射与推荐",
        "link": "/handbook/ontology/06"
      },
      {
        "text": "实例工厂",
        "link": "/handbook/ontology/07"
      },
      {
        "text": "能力问题 CQ",
        "link": "/handbook/ontology/08"
      },
      {
        "text": "规则与推理",
        "link": "/handbook/ontology/09"
      },
      {
        "text": "异步任务中心",
        "link": "/handbook/ontology/10"
      },
      {
        "text": "质量与合规",
        "link": "/handbook/ontology/11"
      },
      {
        "text": "版本发布与共享库",
        "link": "/handbook/ontology/12"
      },
      {
        "text": "语义服务",
        "link": "/handbook/ontology/13"
      }
    ]
  },
  {
    "text": "Workflow 工作流",
    "link": "/handbook/workflow/",
    "items": [
      {
        "text": "发起流程",
        "link": "/handbook/workflow/01"
      },
      {
        "text": "办理待办任务",
        "link": "/handbook/workflow/02"
      },
      {
        "text": "搭建审批流程",
        "link": "/handbook/workflow/03"
      },
      {
        "text": "设计审批表单",
        "link": "/handbook/workflow/04"
      },
      {
        "text": "管理流程定义与版本",
        "link": "/handbook/workflow/05"
      },
      {
        "text": "管理流程实例",
        "link": "/handbook/workflow/06"
      }
    ]
  },
  {
    "text": "HR 系统",
    "link": "/handbook/hr/",
    "items": [
      {
        "text": "员工中心",
        "link": "/handbook/hr/01"
      },
      {
        "text": "考勤假期",
        "link": "/handbook/hr/02"
      },
      {
        "text": "招聘管理",
        "link": "/handbook/hr/03"
      },
      {
        "text": "薪酬管理",
        "link": "/handbook/hr/04"
      },
      {
        "text": "绩效管理",
        "link": "/handbook/hr/05"
      },
      {
        "text": "审批中心",
        "link": "/handbook/hr/06"
      },
      {
        "text": "报表分析",
        "link": "/handbook/hr/07"
      },
      {
        "text": "员工自助与团队工作台",
        "link": "/handbook/hr/08"
      },
      {
        "text": "HR 智能助手",
        "link": "/handbook/hr/09"
      }
    ]
  },
  {
    "text": "系统管理",
    "link": "/handbook/admin/",
    "items": [
      {
        "text": "组织与用户管理",
        "link": "/handbook/admin/01"
      },
      {
        "text": "角色与菜单权限",
        "link": "/handbook/admin/02"
      },
      {
        "text": "数据权限",
        "link": "/handbook/admin/03"
      },
      {
        "text": "服务账号与令牌",
        "link": "/handbook/admin/04"
      },
      {
        "text": "平台设置与模型",
        "link": "/handbook/admin/05"
      },
      {
        "text": "字典标签与编码规则",
        "link": "/handbook/admin/06"
      },
      {
        "text": "公告通知与Webhook",
        "link": "/handbook/admin/07"
      },
      {
        "text": "审计与会话日志",
        "link": "/handbook/admin/08"
      },
      {
        "text": "任务管理与模型用量",
        "link": "/handbook/admin/09"
      }
    ]
  },
  {
    "text": "平台管理端",
    "link": "/handbook/platform/",
    "items": [
      {
        "text": "平台管理端登录",
        "link": "/handbook/platform/01"
      },
      {
        "text": "租户管理",
        "link": "/handbook/platform/02"
      },
      {
        "text": "模块与资源配置",
        "link": "/handbook/platform/03"
      },
      {
        "text": "插件与市场",
        "link": "/handbook/platform/04"
      },
      {
        "text": "工具管理与市场",
        "link": "/handbook/platform/05"
      },
      {
        "text": "智能体管理与用量汇总",
        "link": "/handbook/platform/06"
      },
      {
        "text": "提示词中心",
        "link": "/handbook/platform/07"
      }
    ]
  },
  {
    "text": "问题与检查",
    "link": "/handbook/help/",
    "items": [
      {
        "text": "常见问题与排查",
        "link": "/handbook/help/01"
      },
      {
        "text": "角色检查清单",
        "link": "/handbook/help/02"
      },
      {
        "text": "术语表",
        "link": "/handbook/help/03"
      }
    ]
  },
  {
    "text": "发布说明版本索引",
    "link": "/handbook/release/",
    "items": [
      {
        "text": "v20261224.39",
        "link": "/handbook/release/v20261224.39"
      }
    ]
  }
];
