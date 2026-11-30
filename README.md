# OpenOMG.com — 惊奇世界

全球新鲜事 · 奇闻趣事 · 精彩发现
Open the World. Say OMG!

OpenOMG 是一个独立的全球精彩内容发现及知识分享平台：真实奇闻、自然奇观、科技发现、工业奇观、人文文化、创意好物与精彩视频。

## 技术栈

- Astro 5（静态生成）+ TypeScript 内容集合（Markdown）
- Pagefind 静态搜索（支持中文）
- GitHub Actions → GitHub Pages 部署
- 内容数据：`src/content/`（articles / facts / records）+ `src/data/videos.json`

## 本地开发

```bash
npm install
npm run dev     # 开发预览
npm run build   # 构建 + 生成搜索索引（dist/）
```

## 部署说明

- 仓库根目录**没有** `public/CNAME` 时，CI 按项目预览模式构建（`alititi-jackie.github.io/openomg-site/`）。
- 绑定正式域名时：把只含 `openomg.com` 一行的 `public/CNAME` 放入仓库，并完成 Cloudflare DNS 与 GitHub Pages 设置，CI 会自动切换为正式域名构建（根路径）。

## 内容规范

- 只收录 `status: published` 的内容进入站点、搜索与 Sitemap。
- 文章必须注明来源与图片授权；视频只通过 YouTube 官方播放器嵌入，不下载转载。
- 候选内容先进 `candidates/` 或以 `pending` 状态保存，人工审核后才发布。
