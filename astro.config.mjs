import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE = process.env.SITE_URL || 'https://openomg.com';
const BASE = process.env.BASE_PATH || '/';

// ---------- 内容扫描：标签条数（治理薄标签页）+ 内容页 lastmod ----------
// 口径：articles + facts + records 三个集合 + videos 已发布条目的 tags 合并计数
// （2026-12-04 起视频计入，与 tags/[tag].astro 的 noindex 判断同口径）。
const root = path.dirname(fileURLToPath(import.meta.url));

function parseFrontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = m[1];
  const get = (key) => {
    const mm = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
    return mm ? mm[1].trim().replace(/^["']|["']$/g, '') : undefined;
  };
  let tags = [];
  const flow = fm.match(/^tags:\s*\[(.*?)\]\s*$/m);
  if (flow) {
    tags = flow[1]
      .split(',')
      .map((s) => s.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  } else {
    const block = fm.match(/^tags:\s*\r?\n((?:\s*-\s*.+(?:\r?\n|$))+)/);
    if (block) {
      tags = block[1]
        .split('\n')
        .map((l) => l.replace(/^\s*-\s*/, '').trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    }
  }
  return {
    tags,
    status: get('status') || 'published',
    publishedAt: get('publishedAt'),
    updatedAt: get('updatedAt'),
  };
}

const tagCounts = new Map();
const lastmodByPath = new Map(); // "/articles/<slug>/" -> ISO datetime
for (const coll of ['articles', 'facts', 'records']) {
  const dir = path.join(root, 'src', 'content', coll);
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const d = parseFrontmatter(path.join(dir, name));
    if (!d || d.status !== 'published') continue;
    const slug = name.replace(/\.md$/, '');
    for (const t of d.tags) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
    const date = d.updatedAt || d.publishedAt;
    if (date) {
      const dt = new Date(date);
      if (!Number.isNaN(dt.getTime())) lastmodByPath.set(`/${coll}/${slug}/`, dt.toISOString());
    }
  }
}

// 视频标签计入同一计数（标签页本身也展示视频条目，口径一致）。
try {
  const videos = JSON.parse(readFileSync(path.join(root, 'src', 'data', 'videos.json'), 'utf8'));
  for (const v of videos) {
    if (v.status !== 'published') continue;
    for (const t of v.tags || []) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
  }
} catch {
  /* videos.json 缺失/损坏时退回三集合口径 */
}

// 只含 ≤1 条内容（articles+facts+records+videos 口径）的标签页视为薄页，移出 sitemap。
function isThinTagPage(page) {
  const m = page.match(/\/tags\/([^/]+)\/?$/);
  if (!m) return false;
  let tag = m[1];
  try {
    tag = decodeURIComponent(tag);
  } catch {
    /* keep raw */
  }
  return (tagCounts.get(tag) || 0) <= 1;
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search') &&
        !page.includes('/favorites') &&
        !page.includes('/discover') &&
        !page.includes('/404') &&
        !isThinTagPage(page),
      serialize: (item) => {
        let pathname = item.url;
        try {
          pathname = new URL(item.url).pathname;
        } catch {
          /* keep raw */
        }
        const lm = lastmodByPath.get(pathname);
        if (lm) item.lastmod = lm;
        return item;
      },
    }),
  ],
});
