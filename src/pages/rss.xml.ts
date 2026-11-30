import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles', ({ data }) => data.status === 'published'))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
  const base = import.meta.env.BASE_URL || '/';
  return rss({
    title: 'OpenOMG - 全球新鲜事、奇闻趣事与精彩发现',
    description: '打开世界，发现惊奇。OpenOMG 最新文章更新。',
    site: context.site!,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.publishedAt,
      link: `${base}articles/${a.id}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
