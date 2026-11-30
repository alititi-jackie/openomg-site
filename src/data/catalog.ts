import { getCollection } from 'astro:content';
import videosData from './videos.json';

export interface CatalogItem {
  type: 'article' | 'video' | 'fact' | 'record';
  id: string;
  title: string;
  href: string;
  cover: string;
  kind: string;
}

export async function getCatalog(): Promise<CatalogItem[]> {
  const items: CatalogItem[] = [];
  const articles = await getCollection('articles', ({ data }) => data.status === 'published');
  for (const a of articles) items.push({ type: 'article', id: a.id, title: a.data.title, href: `articles/${a.id}/`, cover: a.data.coverImage, kind: '文章' });
  const facts = await getCollection('facts', ({ data }) => data.status === 'published');
  for (const f of facts) items.push({ type: 'fact', id: f.id, title: f.data.title, href: `facts/${f.id}/`, cover: '', kind: '趣味知识' });
  const records = await getCollection('records', ({ data }) => data.status === 'published');
  for (const r of records) items.push({ type: 'record', id: r.id, title: r.data.title, href: `records/${r.id}/`, cover: r.data.coverImage, kind: '世界之最' });
  for (const v of (videosData as any[]).filter((x) => x.status === 'published')) {
    items.push({ type: 'video', id: v.stableId, title: v.title, href: `videos/watch/${v.stableId}/`, cover: v.thumbnail, kind: '视频' });
  }
  return items;
}
