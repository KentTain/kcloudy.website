# 企业产品网站镜像（VitePress 静态站，nginx 托管）
# 构建上下文=仓根（需 docs/handbook 真源与 website 工程；.dockerignore 已放行
# docs/handbook 与 web/vue/**，其余域剪除）。用法：
#   docker build -f web/vue/src/website/Dockerfile -t ai-frontend-website:<tag> .
#
# 说明：
#   - 手册内容同步在容器内构建期执行：COPY docs/handbook → /app/_handbook_src，
#     经 HANDBOOK_SRC 指向 sync-handbook.mjs（真源仍在仓库 docs/handbook，见
#     docs/handbook/AGENTS.md；website/handbook 为同步产物不进上下文——
#     .vitepress/dist 与 website/handbook 已在根 .dockerignore 剪除）
#   - 运行时 nginx 托管静态产物：cleanUrls（目录/无 .html 回退）、/health 健康检查、
#     gzip；镜像不含 mermaid 之外任何运行时服务

ARG NODE_VERSION=22
FROM registry.cn-zhangjiakou.aliyuncs.com/kcloudy-mirror/node:${NODE_VERSION}-bookworm-slim AS builder

WORKDIR /app

# corepack 走 npmmirror（容器内直连 npmjs 不通，本地实测；与 pnpm 镜像源口径一致）
ENV COREPACK_NPM_REGISTRY=https://registry.npmmirror.com
# pnpm run 隐式 install 的模块目录清理免 TTY 确认（CI 提示口径）
ENV CI=true

RUN corepack enable && corepack prepare pnpm@11.7.0 --activate && \
    pnpm config set registry https://registry.npmmirror.com

# 依赖清单先行拷贝（利用层缓存）
COPY web/vue/src/website/package.json web/vue/src/website/pnpm-lock.yaml web/vue/src/website/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# 工程文件 + 手册真源（放 srcDir 外，避免 VitePress 把 _handbook_src 当站点内容扫描）
COPY web/vue/src/website/ ./
COPY docs/handbook/ /handbook_src/
ENV HANDBOOK_SRC=/handbook_src

RUN pnpm build

# ---- 运行时：nginx 托管静态产物 ----
FROM registry.cn-zhangjiakou.aliyuncs.com/kcloudy-mirror/nginx:alpine

COPY --from=builder /app/.vitepress/dist /usr/share/nginx/html

COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    # 健康检查（compose healthcheck 探此端点）
    location = /health {
        access_log off;
        return 200 'ok';
    }

    # cleanUrls：/handbook/quickstart/02 → 02.html；目录 → index.html
    location / {
        try_files $uri $uri/ $uri.html =404;
        # HTML 必须协商缓存：无 Cache-Control 时浏览器启发式缓存旧 HTML，
        # 部署换版后引用已不存在的旧 chunk → 404/动态模块加载失败
        add_header Cache-Control "no-cache";
    }

    # 带 hash 的构建资产（Vite 产物）：内容不变可永久缓存
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    gzip on;
    gzip_types text/html text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;
}
EOF
