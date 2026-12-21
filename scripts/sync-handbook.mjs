/**
 * docs/handbook → website/handbook 同步脚本。
 *
 * docs/handbook 是使用手册唯一内容真源（docs/handbook/AGENTS.md）；
 * 本脚本在 dev/build 前把真源拷贝为站点内容：
 *  1. 剥离 HTML 注释（走查状态/截图占位等内部信息不外泄）
 *  2. 章节 README.md 改写为 index.md（VitePress 目录索引）
 *  3. 页面与截图资产统一 slug 化（中文文件名在部分静态服务下不可靠），
 *     并全量重写站内链接与图片引用
 *  4. 逃逸 handbook 根的开发文档链接（../../features/...）降级为纯文本
 *  5. assets 拷贝到 public/handbook/assets（与站点 URL /handbook/assets 一致）
 *  6. 生成 .vitepress/sidebar.data.ts（15 章分组侧栏，标题取自各页 H1）
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const websiteRoot = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
// 真源目录：本地开发取仓根 docs/handbook；Docker 构建经 HANDBOOK_SRC 指向镜像内拷贝
const handbookSrc = process.env.HANDBOOK_SRC
  ? path.resolve(process.env.HANDBOOK_SRC)
  : path.resolve(websiteRoot, '../../../../docs/handbook');
const handbookDest = path.join(websiteRoot, 'handbook');
const assetsPublic = path.join(websiteRoot, 'public', 'handbook', 'assets');
const sidebarDest = path.join(websiteRoot, '.vitepress', 'sidebar.data.ts');

// 章节展示顺序；未列出的新章节自动追加在末尾。
// 与真源 docs/handbook/AGENTS.md「侧栏菜单顺序」节保持一致，变更须两处同步
const CHAPTER_ORDER = [
  'quickstart',
  'scene',
  'agent',
  'library',
  'knowledge',
  'tools',
  'batch',
  'conversion',
  'metadata',
  'ontology',
  'workflow',
  'hr',
  'admin',
  'platform',
  'help',
  'release',
];

function stripHtmlComments(text) {
  return text.replace(/<!--[\s\S]*?-->\n?/g, '');
}

function firstHeading(text) {
  const m = text.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

function slug8(text) {
  return crypto.createHash('md5').update(text, 'utf-8').digest('hex').slice(0, 8);
}

function relPosix(fromDir, target) {
  return path.relative(fromDir, target).split(path.sep).join('/');
}

function collectMarkdownFiles(srcRoot) {
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        // assets 是资产、scripts 是录屏脚本等维护材料，均不作为手册页面发布
        if (entry.name === 'assets' || entry.name === 'scripts') continue;
        walk(full);
      } else if (entry.name.endsWith('.md') && entry.name !== 'AGENTS.md') {
        files.push(full);
      }
    }
  };
  walk(srcRoot);
  return files;
}

function main() {
  if (!fs.existsSync(handbookSrc)) {
    console.error(`[sync-handbook] 真源目录不存在: ${handbookSrc}`);
    process.exit(1);
  }

  fs.rmSync(handbookDest, { recursive: true, force: true });
  fs.rmSync(assetsPublic, { recursive: true, force: true });

  // ---- 第一遍：页面映射与内容收集 ----
  // oldKey：真源相对路径（不含 .md，posix）；newRel：产物相对路径（不含 .md）
  const pageMap = new Map();
  const contents = new Map();
  for (const srcFile of collectMarkdownFiles(handbookSrc)) {
    const rel = relPosix(handbookSrc, srcFile);
    const parts = rel.split('/');
    const chapter = parts.length > 1 ? parts[0] : '';
    const base = parts[parts.length - 1].replace(/\.md$/, '');

    let newBase;
    if (base === 'README') {
      newBase = 'index';
    } else if (/[^\x20-\x7e]/.test(base)) {
      // 含非 ASCII（中文标题）→ 章内用序号，无序号用 hash
      const num = base.match(/^(\d+)\./);
      newBase = num ? num[1] : slug8(rel);
    } else {
      newBase = base;
    }

    const newRel = chapter ? `${chapter}/${newBase}` : newBase;
    const oldKey = rel.replace(/\.md$/, '');
    pageMap.set(oldKey, newRel);
    contents.set(oldKey, stripHtmlComments(fs.readFileSync(srcFile, 'utf-8')));
  }

  // ---- 资产同步：双目标原文拷贝 ----
  // ① handbook/assets（srcDir 内，md 相对引用由 Vite 自动打包哈希）
  const assetsSrc = path.join(handbookSrc, 'assets');
  const hasAssets = fs.existsSync(assetsSrc);

  // ---- 链接重写 ----

  /**
   * 站内页面链接改写为新 slug；逃逸 handbook 根的开发文档链接降级为纯文本。
   * depth 为当前文件所在目录层级（根 README=0，章节内=1）。
   */
  function rewritePageLinks(text, depth, depthDir) {
    // 链接字面量 → 产物相对路径（不含 /handbook 前缀）
    const literalMap = new Map();
    for (const [oldKey, newRel] of pageMap) {
      const base = oldKey.split('/').pop();
      literalMap.set('../'.repeat(depth) + oldKey + '.md', newRel);
      literalMap.set('./' + base + '.md', newRel);
      literalMap.set('./' + oldKey + '.md', newRel);
      literalMap.set(base + '.md', newRel);
    }

    return text.replace(/\[([^\]]+)\]\(([^)#\s]+)\)/g, (m, label, link) => {
      if (/^(https?:|mailto:|tel:|#|\/)/.test(link)) return m;
      if (depth > 0 && (link === 'README.md' || link === './README.md')) {
        return `[${label}](/handbook/${depthDir}/index)`;
      }
      const hit = literalMap.get(link);
      if (hit) return `[${label}](/handbook/${hit})`;
      const upCount = (link.match(/\.\.\//g) || []).length;
      if (upCount > depth) return `**${label}**`;
      return m;
    });
  }

  // ---- 第二遍：写产物 ----
  for (const [oldKey, content] of contents) {
    const newRel = pageMap.get(oldKey);
    const dirParts = oldKey.includes('/') ? oldKey.split('/').slice(0, -1) : [];
    const depth = dirParts.length;
    const depthDir = dirParts.join('/');
    const destFile = path.join(handbookDest, `${newRel}.md`);
    fs.mkdirSync(path.dirname(destFile), { recursive: true });
    fs.writeFileSync(destFile, rewritePageLinks(stripHtmlComments(content), depth, depthDir), 'utf-8');
  }

  // ② public/handbook/assets（官网首页绝对引用 /handbook/assets/{rel}/h{hash}.webp，
  //    哈希与 .vitepress/theme/pages/HomePage.vue 中硬编码一致；中文原名在部分
  //    静态服务（vite preview/sirv）下不解码 percent-encoding，故统一 slug 化）
  if (hasAssets) {
    fs.cpSync(assetsSrc, path.join(handbookDest, 'assets'), { recursive: true });
    fs.cpSync(assetsSrc, assetsPublic, { recursive: true });
    const copyPublic = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          copyPublic(full);
          continue;
        }
        const rel = relPosix(assetsSrc, full);
        const ext = path.extname(rel);
        // 哈希口径 = md5(真源相对路径含扩展名)，与 HomePage.vue 中的硬编码一致；幂等
        const dest = path.join(assetsPublic, path.dirname(rel), `h${slug8(rel)}${ext}`);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(full, dest);
      }
    };
    copyPublic(assetsSrc);
  }

  // ---- 侧栏 ----
  const allChapters = fs
    .readdirSync(handbookDest, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name !== 'assets')
    .map((e) => e.name);
  const ordered = [
    ...CHAPTER_ORDER.filter((c) => allChapters.includes(c)),
    ...allChapters.filter((c) => !CHAPTER_ORDER.includes(c)).sort(),
  ];

  const groups = [
    { text: '手册首页', link: '/handbook/' },
    ...ordered.map((chapter) => {
      const chapterDir = path.join(handbookDest, chapter);
      const indexPath = path.join(chapterDir, 'index.md');
      const pages = fs
        .readdirSync(chapterDir)
        .filter((f) => f.endsWith('.md') && f !== 'index.md')
        .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
        .map((f) => {
          const c = fs.readFileSync(path.join(chapterDir, f), 'utf-8');
          return {
            text: firstHeading(c) || f.replace(/\.md$/, ''),
            link: `/handbook/${chapter}/${f.replace(/\.md$/, '')}`,
          };
        });
      return {
        text: fs.existsSync(indexPath) ? firstHeading(fs.readFileSync(indexPath, 'utf-8')) || chapter : chapter,
        link: `/handbook/${chapter}/`,
        items: pages,
      };
    }),
  ];

  const dataTs = `/**
 * 本文件由 scripts/sync-handbook.mjs 生成，勿手工编辑。
 * 真源：docs/handbook（结构见 docs/handbook/AGENTS.md）
 */

export interface SidebarItem {
  text: string;
  link?: string;
  items?: SidebarItem[];
}

export const handbookSidebar: SidebarItem[] = ${JSON.stringify(groups, null, 2)};
`;
  fs.mkdirSync(path.dirname(sidebarDest), { recursive: true });
  fs.writeFileSync(sidebarDest, dataTs, 'utf-8');

  console.log(
    `[sync-handbook] 完成：${contents.size} 篇文档 + assets 双目标拷贝 → website/handbook/，侧栏 ${groups.length - 1} 章`
  );
}

main();
