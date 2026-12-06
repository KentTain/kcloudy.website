# AGENTS.md

本文件为 Claude Code 在 website 子仓（kcloudy.website）中工作时提供指导。

## 仓库定位

企业官网与在线手册独立子仓：VitePress 单站 = 官网营销区（`/` 首页、`/modules`、`/solutions`、`/about`，自定义 MarketingLayout）+ 手册文档区（`/handbook/`，默认文档主题），`theme/AppLayout.vue` 按 relativePath 前缀路由级切换。

通过 git submodule **直挂**主仓（kcloudy.ai-platform）`web/vue/src/website`——单原路径直挂，无 symlink 映射层。与 hr 子仓的 `modules/` 挂载 + junction 映射形态不同：website 仅被构建上下文单点消费且依赖自含，junction 不被 git 跟踪，CI checkout 后该路径不存在会导致官网镜像构建失败，故不做映射层。

## 关键纪律

| 纪律 | 说明 |
|------|------|
| 指针同步 | 改本仓必须「先 push 本仓（origin + github 双远端）、再 bump 主仓 gitlink」，禁止只做其一 |
| 手册真源 | 手册内容只改主仓 `docs/handbook/`，经 `scripts/sync-handbook.mjs` 同步生成本仓 `handbook/`（同步产物：不直接改、不入库）；新增非章节目录须同步加进 `collectMarkdownFiles` 排除清单，否则会被发布成侧栏章节 |
| 手册死链 | `pnpm build` 对手册页做死链检查，链接未发布文件（AGENTS.md 等）即构建失败并连带 CI 镜像构建失败——改任何手册 .md 后必须跑本仓 `pnpm build` 验证 |
| 官网硬编码 | 官网区硬编码 `/handbook/{章节}/{NN}` 链接 + 截图哈希名（md5(真源相对路径)[:8]）+ 首页 `stats` 手册篇数；手册改编号/删页/截图改名会静默失效，须手动核对 |
| 依赖自含 | 独立 package.json + pnpm-workspace.yaml + pnpm-lock.yaml，不与主仓 web/vue 共享依赖树；workspace yaml 必须留在仓内（否则 pnpm 向上查到 web/vue 当项目根）；vue-bits 动效依赖锁验证版：gsap ^3.13 / motion-v ^1.10.2（主工程是 2.x，勿混）/ ogl |
| 隔离边界 | 主工程已排除本仓：tsconfig exclude / biome files.includes / vitest coverage.exclude 均排除 `src/website`；本仓代码不受主工程类型检查/规范检查/测试约束 |
| 提交信息 | 中文，约定式提交（`类型(范围): 描述`） |
| 文档 | Markdown 中文撰写，配图用 Mermaid |

## 核心命令

| 命令 | 说明 |
|------|------|
| `pnpm install` | 安装依赖（独立 workspace） |
| `pnpm dev` | 本地开发，端口 5199（主应用占 5173） |
| `pnpm build` | 手册同步 + VitePress 构建（约 95s，含死链检查） |
| `node scripts/sync-handbook.mjs` | 仅同步手册（主仓 docs/handbook → 本仓 handbook/） |

## 构建与部署

官网镜像由**本仓 CI**（`.github/workflows/release.yml`，GitHub 侧 main push 触发）构建发布：流水线拉主仓 main（docs/handbook 手册真源）后把本仓内容装配至挂载点 `web/vue/src/website`，在主仓仓根上下文 docker build（容器内构建期执行手册同步）→ 镜像冒烟 → 推 ACR（tag `vue-YYYYMMDD.运行号`）→ deploy-master（Environment 审批）滚动 master website 容器（bump publish 仓 `.env.website`）→ GitHub Release。与主仓 platform 侧流水线独立，两线无依赖冲突。部署细节见 [README.md](README.md)。

主仓侧关联（跨仓，文本路径）：`docs/handbook/AGENTS.md` §11（手册同步纪律）、`web/vue/AGENTS.md`（主仓前端导航）。

## 目录速览

| 路径 | 说明 |
|------|------|
| `.vitepress/config.mts` | 站点配置（含 mermaid 链式 optimizeDeps、local search） |
| `.vitepress/theme/` | 自定义主题：双 Layout、营销页组件、vue-bits 动效（copy-paste 版）、九模块数据单一来源 `theme/data/modules.ts` |
| `.vitepress/sidebar.data.ts` | 手册侧栏生成物（入库，手册增删页/改标题后随改动提交） |
| `handbook/`、`public/handbook/` | 手册同步产物（不入库，sync 脚本生成） |
| `scripts/sync-handbook.mjs` | 手册同步脚本（剥 HTML 注释、slug 化、链接重写、侧栏生成） |
| `Dockerfile` | 官网镜像（构建上下文=主仓仓根） |
