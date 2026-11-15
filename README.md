# website/ — 鑫亚企业产品网站（VitePress）

面向访客的产品官网与操作手册文档区，部署于 www.kcloudy.com。

## 结构

- 官网区：`/`（首页）、`/about/`（关于我们）——内容在 `.vitepress/theme/pages/`，营销壳在 `MarketingLayout.vue`（自绘 header/footer）
- 手册文档区：`/handbook/`——**同步产物**（`.gitignore` 已忽略），真源在 `docs/handbook/`（结构见 docs/handbook/AGENTS.md）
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

- 真源：`docs/handbook/` → 产物：`website/handbook/`（页面）与 `website/public/handbook/assets/`（截图，官网首页绝对引用用哈希名）
- 处理：剥 HTML 注释；README.md → index.md；页面/资产 slug 化（中文文件名在 vite preview/sirv 下不解码 percent-encoding）；站内链接全量重写为站点绝对路径；逃逸 handbook 根的开发文档链接降级为纯文本；生成 `.vitepress/sidebar.data.ts`
- 新增章节目录：同步脚本自动发现；展示顺序在 `CHAPTER_ORDER` 常量维护

## 部署

**自动化（已接入发布线）**：main push 触发 `.github/workflows/release.yml`——compose 构建 `website` 镜像（同 TAG）、冒烟（/health + 产物结构断言）、推 ACR，随后 SSH master 重启 `docker-compose.website.yml`（publish 仓，`.env.website` 的 VERSION 自动 bump）并纳入健康检查。

**手动构建**：仓根 `docker build -f web/vue/src/website/Dockerfile -t <tag> .`（构建上下文=仓根，手册真源 docs/handbook 在容器内同步）。

部署编排：publish 仓 `deploy/docker-compose.website.yml`（master 8092）+ 网关 `deploy/nginx/conf.d/20-website.conf`（www.kcloudy.com）：

```nginx
location / {
    try_files $uri $uri/ $uri.html =404;
}
```

注意 CSP（docker/nginx/proxy_params）：只放行 `*.kcloudy.com`，本站无任何 CDN 外链资源，兼容。

## 与主工程的隔离

主工程（web/vue）三处已排除本目录：`tsconfig.json` exclude、`biome.jsonc` files.includes、`vitest.config.ts` coverage.exclude。本目录有独立 `package.json` + `pnpm-workspace.yaml`，依赖与主工程互不影响。
