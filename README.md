# website/ — 鑫亚企业产品网站（VitePress）

面向访客的产品官网与使用手册文档区，部署于 www.kcloudy.com。

## 结构

- 官网区（营销页）：`/`（首页）、`/about`（关于我们）、`/modules`（产品能力总览）、`/modules/{slug}`（九个模块详情）、`/solutions`（应用场景）——入口 `*.md` 只是占位壳，内容在 `.vitepress/theme/pages/`（页面映射表见 `AppLayout.vue` 的 `marketingPages`，九模块数据单一来源 `theme/data/modules.ts`），营销壳在 `MarketingLayout.vue`（自绘 header/footer）
- 手册文档区：`/handbook/`——**同步产物**（`.gitignore` 已忽略），真源在 `docs/handbook/`（结构见 docs/handbook/AGENTS.md），手册内容一律改真源后重新同步，不在此直接修改
- 动效：全部使用 vue-bits 组件（copy-paste 于 `.vitepress/theme/components/vuebits/`），依赖 gsap / motion-v / ogl
- 主题路由切换：`theme/AppLayout.vue` 按 `relativePath` 是否以 `handbook/` 开头，分别套用默认文档主题或营销布局

## 命令

```bash
pnpm install   # 首次
pnpm dev       # predev 自动同步手册 → http://localhost:5199（主应用 dev 占用 5173）
pnpm build     # prebuild 自动同步手册 → 产物 .vitepress/dist/
pnpm preview   # 预览构建产物（默认 4173；注意 sirv 启动时预扫文件，重新 build 后必须重启 preview）
```

## 手册同步（scripts/sync-handbook.mjs）

- 真源：`docs/handbook/` → 产物：`website/handbook/`（页面）、`website/public/handbook/assets/`（截图，官网区绝对引用用哈希名）、`.vitepress/sidebar.data.ts`（侧栏；**入库文件**，手册增删页面或改标题后随手册改动一并提交）
- 处理：剥 HTML 注释；README.md → index.md；页面/资产 slug 化（中文文件名在 vite preview/sirv 下不解码 percent-encoding）；站内链接全量重写为站点绝对路径；逃逸 handbook 根的开发文档链接降级为纯文本；生成 `.vitepress/sidebar.data.ts`
- 发布范围：`docs/handbook/` 下除 `AGENTS.md`、`assets/`、`scripts/` 外的 Markdown 全部发布为手册页面；新增非章节目录须在 `collectMarkdownFiles` 加排除，否则会被当成一章发布
- 新增章节目录：同步脚本自动发现；展示顺序在 `CHAPTER_ORDER` 常量维护
- 死链检查：`vitepress build` 检查手册页内的站内链接，链接到未发布文件（如 `AGENTS.md`、`scripts/README.md`）会使构建失败；合入 main 前以 `build` 通过为准

官网区对手册的硬编码引用不经过死链检查，手册侧有下列改动时须同步：

| 官网区引用 | 位置 | 触发联动的手册改动 |
| ---------- | ---- | ------------------ |
| 页面链接 `/handbook/{章节}/{序号}` | `theme/data/modules.ts`、`pages/HomePage.vue`、`pages/SolutionsPage.vue`、`pages/modules/*Page.vue` | 页面改编号或删除、章节目录改名 |
| 截图 `/handbook/assets/{章节}/h{哈希}.webp`（哈希 = md5(真源相对路径) 前 8 位） | 同上 | 截图改名、移动、删除 |
| 「篇使用手册」统计 | `pages/HomePage.vue` 的 `stats` | 手册增删页面 |

## 部署

**自动化（本仓发布线，与主仓 platform 侧流水线独立）**：main push 触发本仓 `.github/workflows/release.yml`——拉主仓 main（手册真源所在）后把本仓内容装配至主仓挂载点 `web/vue/src/website`，以主仓仓根为构建上下文 `docker build`，冒烟（/health + 产物结构断言）后推 ACR（tag `vue-YYYYMMDD.运行号`）；deploy-master（Environment 审批）SSH master bump publish 仓 `.env.website` 的 `VERSION_FRONTEND` 并滚动 `ai-frontend-website`，健康检查通过后创建 GitHub Release。

**产品手册（docs/handbook）随 website 一起上线**，没有独立的发布动作：

1. 手册只改真源 `docs/handbook/`（主仓，`website/handbook/` 是生成产物，不入库），合入主仓 main。
2. 手册改动生效需触发本仓流水线：主仓手册变更合入 main 后，向本仓推一个空提交（官网代码无改动时）触发重构建——CI 构建时手册真源拉自主仓 main，本仓 HEAD 仅锁定官网代码；本仓有改动时主仓记得 bump gitlink。
3. CI 以主仓仓根为构建上下文 `docker build` website 镜像：根 `.dockerignore` 整体剪除 `docs` 后用 `!docs/handbook` 放行；Dockerfile 执行 `COPY docs/handbook/ /handbook_src/` 并设 `HANDBOOK_SRC=/handbook_src`（放在 srcDir 外，避免被 VitePress 当站点内容扫描）。
4. 容器内 `pnpm build` 先触发 `prebuild` 跑 `sync-handbook.mjs`，按 `HANDBOOK_SRC` 生成手册区，再做 `vitepress build`；手册中的死链在这一步直接使镜像构建失败。
5. 镜像冒烟断言官网首页与 `/handbook/index.html`、`/handbook/assets/` 存在，推 ACR 后由 master 拉取并滚动 `ai-frontend-website`。

本地验证不走 Dockerfile：在主仓工作区（挂载点）`pnpm dev` / `pnpm build` 用同一个同步脚本，默认读取主仓 `docs/handbook`。

**手动构建**：主仓仓根 `docker build -f web/vue/src/website/Dockerfile -t <tag> .`（构建上下文=主仓仓根，手册真源 docs/handbook 在容器内同步）。

部署编排：publish 仓 `deploy/docker-compose.website.yml`（master 8092）+ 网关 `deploy/nginx/conf.d/20-website.conf`（www.kcloudy.com）：

```nginx
location / {
    try_files $uri $uri/ $uri.html =404;
}
```

注意 CSP（docker/nginx/proxy_params）：只放行 `*.kcloudy.com`，本站无任何 CDN 外链资源，兼容。

## 与主工程的隔离

主工程（web/vue）三处已排除本目录：`tsconfig.json` exclude、`biome.jsonc` files.includes、`vitest.config.ts` coverage.exclude。本目录有独立 `package.json` + `pnpm-workspace.yaml`，依赖与主工程互不影响。
