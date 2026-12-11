import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';
import { handbookSidebar } from './sidebar.data';

const description =
  '鑫亚（深圳）企业管理咨询有限公司企业级 AI 助手平台：AI 对话、知识库、文档库、工具与接口、本体治理、元数据、流程审批、人力资源九大能力一体化企业 AI 中台。';

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: '鑫亚咨询 · AI 助手平台',
    description,
    cleanUrls: true,
    appearance: false,
    lastUpdated: false,
    head: [
      ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      ['meta', { name: 'keywords', content: '企业AI平台,AI对话,知识库,本体治理,元数据,流程审批,鑫亚咨询' }],
      ['meta', { property: 'og:title', content: '鑫亚咨询 · AI 助手平台' }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:url', content: 'https://www.kcloudy.com/' }],
    ],
    themeConfig: {
      logo: '/logo.png',
      nav: [
        { text: '首页', link: '/' },
        { text: '产品能力', link: '/#capabilities' },
        { text: '应用场景', link: '/#scenes' },
        { text: '使用手册', link: '/handbook/' },
        { text: '组件示例', link: 'https://demo.kcloudy.com' },
        { text: '关于我们', link: '/about' },
      ],
      outline: { level: [2, 3], label: '本页目录' },
      docFooter: { prev: '上一篇', next: '下一篇' },
      returnToTopLabel: '回到顶部',
      sidebar: { '/handbook/': handbookSidebar },
      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
            modal: {
              noResultsText: '未找到结果',
              resetButtonTitle: '清除查询条件',
              footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
            },
          },
          miniSearch: {
            options: {
              // 中文检索分词：连续中文段 + 双字 bigram，拉丁/数字按词；
              // 函数会被序列化进客户端 bundle，必须自包含（不可引用 config 顶层作用域）
              tokenize: (text: string): string[] => {
                const tokens: string[] = [];
                for (const seg of text.match(/[一-鿿]+|[a-zA-Z0-9]+/g) ?? []) {
                  if (/[一-鿿]/.test(seg)) {
                    tokens.push(seg);
                    for (let i = 0; i < seg.length - 1; i++) {
                      tokens.push(seg.slice(i, i + 2));
                    }
                  } else {
                    tokens.push(seg.toLowerCase());
                  }
                }
                return tokens;
              },
            },
          },
        },
      },
    },
    vite: {
      plugins: [tailwindcss()],
      // 构建期年份常量：页脚版权年用。SSR 预渲染与客户端首帧必须同源——
      // 渲染期直接 new Date() 会因构建时刻与浏览时刻跨年触发 hydration mismatch；
      // 客户端挂载后再同步浏览端时钟（MarketingLayout）
      define: {
        __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
      },
      // vitepress 客户端依赖 dayjs，但其 optimizeDeps.include 未含 dayjs
      // （vitepress 自身在 exclude 列表导致扫描器不跟进），漏优化会以原始
      // UMD 形式被引用并报 "does not provide an export named 'default'"
      // pnpm 严格布局下 dayjs 需写全依赖链（vitepress 自身 exclude 导致扫描不跟进）
      //
      // mermaid 的 CJS 依赖族同理：vitepress-plugin-mermaid 注入的是裸名
      // include（"@braintree/sanitize-url" 等），非项目直接依赖在 pnpm 布局下
      // 根解析不到被静默丢弃 → 原始 CJS 被 mermaid 的 raw chunk 具名导入报
      // "does not provide an export named 'sanitizeUrl'"，须逐项写链式路径
      optimizeDeps: {
        include: [
          'vitepress > dayjs',
          'mermaid > @braintree/sanitize-url',
          'mermaid > dayjs',
          'mermaid > cytoscape-cose-bilkent',
          'mermaid > cytoscape-fcose',
          'mermaid > fastdom',
          'mermaid > fastdom/extensions/fastdom-promised.js',
          'mermaid > katex',
        ],
      },
      // 插件只别名了 advancedFormat/isoWeek 两个 dayjs 插件，mermaid 还引用
      // duration/customParseFormat，漏别名会以 CJS raw 形态被 default 导入炸掉
      resolve: {
        alias: {
          'dayjs/plugin/duration.js': 'dayjs/esm/plugin/duration',
          'dayjs/plugin/customParseFormat.js': 'dayjs/esm/plugin/customParseFormat',
        },
      },
    },
  })
);
