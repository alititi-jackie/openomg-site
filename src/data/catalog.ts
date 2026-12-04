import { getCollection } from 'astro:content';
import videosData from './videos.json';

export interface CatalogItem {
  type: 'article' | 'video' | 'fact' | 'record';
  id: string;
  title: string;
  href: string;
  cover: string;
  kind: string;
  /** 一句话简介，用于随机发现卡片展示 */
  desc: string;
  /** 文章/视频所属栏目 slug；知识与纪录为空字符串 */
  cat: string;
  /** 已看记录的统一键，与各详情页 data-viewed 的取值完全一致（如 articles/<id>、videos/<stableId>） */
  key: string;
}

export async function getCatalog(): Promise<CatalogItem[]> {
  const items: CatalogItem[] = [];
  const articles = await getCollection('articles', ({ data }) => data.status === 'published');
  for (const a of articles) items.push({ type: 'article', id: a.id, title: a.data.title, href: `articles/${a.id}/`, cover: a.data.coverImage, kind: '文章', desc: a.data.description, cat: a.data.category, key: `articles/${a.id}` });
  const facts = await getCollection('facts', ({ data }) => data.status === 'published');
  for (const f of facts) items.push({ type: 'fact', id: f.id, title: f.data.title, href: `facts/${f.id}/`, cover: '', kind: '趣味知识', desc: f.data.summary, cat: '', key: `facts/${f.id}` });
  const records = await getCollection('records', ({ data }) => data.status === 'published');
  for (const r of records) items.push({ type: 'record', id: r.id, title: r.data.title, href: `records/${r.id}/`, cover: r.data.coverImage, kind: '世界之最', desc: r.data.description, cat: '', key: `records/${r.id}` });
  for (const v of (videosData as any[]).filter((x) => x.status === 'published')) {
    items.push({ type: 'video', id: v.stableId, title: v.title, href: `videos/watch/${v.stableId}/`, cover: v.thumbnail, kind: '视频', desc: v.description, cat: v.category, key: `videos/${v.stableId}` });
  }
  return items;
}
