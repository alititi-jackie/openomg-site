export interface Category {
  slug: string;
  name: string;
  en: string;
  intro: string;
}

export const ARTICLE_CATEGORIES: Category[] = [
  { slug: 'trending', name: '新鲜事', en: 'Trending', intro: '全球正在发生的有趣新鲜事：新发现、新纪录和让人眼前一亮的新进展。' },
  { slug: 'amazing', name: '奇闻', en: 'Amazing', intro: '真实存在的奇闻趣事与罕见现象——每一件都经过可靠来源核实。' },
  { slug: 'nature', name: '自然', en: 'Nature', intro: '动物、植物、地理与宇宙：大自然远比我们想象的更神奇。' },
  { slug: 'technology', name: '科技', en: 'Technology', intro: '科学、人工智能、机器人和正在改变生活的创新技术。' },
  { slug: 'engineering', name: '工业', en: 'Engineering', intro: '巨型机械、制造奇迹与超级工程：人类工程能力的极限展示。' },
  { slug: 'culture', name: '人文', en: 'Culture', intro: '历史、文化、建筑与风俗：人类文明留下的惊奇印记。' },
  { slug: 'innovations', name: '好物', en: 'Innovations', intro: '创意产品与创新设计：那些让你忍不住说「原来还能这样」的好点子。' },
];

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/trending/', label: '新鲜事' },
  { href: '/amazing/', label: '奇闻' },
  { href: '/nature/', label: '自然' },
  { href: '/technology/', label: '科技' },
  { href: '/engineering/', label: '工业' },
  { href: '/culture/', label: '人文' },
  { href: '/innovations/', label: '好物' },
  { href: '/videos/', label: '视频' },
];

export function categoryName(slug: string): string {
  return ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
