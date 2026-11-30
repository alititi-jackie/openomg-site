export interface Category {
  slug: string;
  name: string;
  en: string;
  intro: string;
}

export const ARTICLE_CATEGORIES: Category[] = [
  { slug: 'trending', name: '新鲜事', en: 'Trending', intro: '全球正在发生的有趣新鲜事：新发现、新纪录和让人眼前一亮的新进展。' },
  { slug: 'amazing', name: '奇闻', en: 'Amazing', intro: '真实存在的奇闻趣事、罕见现象与人文奇观——每一件都经过可靠来源核实。' },
  { slug: 'nature', name: '自然', en: 'Nature', intro: '动物、植物、地理与宇宙：大自然远比我们想象的更神奇。' },
  { slug: 'technology', name: '科技', en: 'Technology', intro: '科学、机器人、巨型机械与超级工程，还有正在改变生活的创新技术与创意好物。' },
];

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/trending/', label: '新鲜事' },
  { href: '/amazing/', label: '奇闻' },
  { href: '/nature/', label: '自然' },
  { href: '/technology/', label: '科技' },
  { href: '/videos/', label: '视频' },
];

export function categoryName(slug: string): string {
  return ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
