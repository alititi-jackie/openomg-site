import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import videosData from '../data/videos.json';
import { categoryName } from '../data/site';

export async function GET(context: APIContext) {
  const base = import.meta.env.BASE_URL || '/';
  const abs = (p: string) => new URL(`${base}${p}`, context.site).toString();
  const guid = (p: string) => `<guid isPermaLink="true">${abs(p)}</guid>`;
  const items: {
    title: string;
    description: string;
    pubDate: Date;
    link: string;
    categories: string[];
    customData: string;
  }[] = [];

  const articles = await getCollection('articles', ({ data }) => data.status === 'published');
  for (const a of articles) {
    const p = `articles/${a.id}/`;
    items.push({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.publishedAt,
      link: `${base}${p}`,
      categories: [categoryName(a.data.category), ...a.data.tags],
      customData: guid(p),
    });
  }

  const videos = (videosData as any[]).filter((v) => v.status === 'published');
  for (const v of videos) {
    const p = `videos/watch/${v.stableId}/`;
    items.push({
      title: v.title,
      description: v.description,
      pubDate: new Date(v.publishedAt),
      link: `${base}${p}`,
      categories: [categoryName(v.category), ...(v.tags || [])],
      customData: guid(p),
    });
  }

  const facts = await getCollection('facts', ({ data }) => data.status === 'published');
  for (const f of facts) {
    const p = `facts/${f.id}/`;
    items.push({
      title: f.data.title,
      description: f.data.summary,
      pubDate: f.data.publishedAt,
      link: `${base}${p}`,
      categories: [f.data.category, ...f.data.tags],
      customData: guid(p),
    });
  }

  const records = await getCollection('records', ({ data }) => data.status === 'published');
  for (const r of records) {
    const p = `records/${r.id}/`;
    items.push({
      title: r.data.title,
      description: r.data.description,
      pubDate: r.data.publishedAt,
      link: `${base}${p}`,
      categories: [r.data.category, ...r.data.tags],
      customData: guid(p),
    });
  }

  items.sort((x, y) => y.pubDate.getTime() - x.pubDate.getTime());

  return rss({
    title: 'OpenOMG - 全球新鲜事、奇闻趣事与精彩发现',
    description: '打开世界，发现惊奇。OpenOMG 最新文章、视频、趣味知识与世界之最。',
    site: context.site!,
    items,
    customData: '<language>zh-CN</language>',
  });
}
