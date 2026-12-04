export interface Category {
  slug: string;
  name: string;
  en: string;
  intro: string;
}

export const ARTICLE_CATEGORIES: Category[] = [
  { slug: 'trending', name: '热门发现', en: 'Trending', intro: '本站编辑精选的热门发现：最值得一看的新发现、新纪录与话题之作，持续更新。' },
  { slug: 'amazing', name: '奇闻惊奇', en: 'Amazing', intro: '真实存在的奇闻趣事、罕见现象与人文奇观——每一件都经过可靠来源核实。' },
  { slug: 'nature', name: '自然奇观', en: 'Nature', intro: '动物、植物、地理与宇宙：大自然远比我们想象的更神奇。' },
  { slug: 'technology', name: '科学科技', en: 'Technology', intro: '前沿科学的世界：宇宙探索、深空观测与实验室里的新发现，以及正在改变认知的科学进展。' },
  { slug: 'engineering', name: '超级工程', en: 'Engineering', intro: '巨型机械与超级工程：盾构机、轮斗挖掘机、海上风机与聚变实验堆——人类造出的大家伙如何运转。' },
  { slug: 'innovations', name: '创意发现', en: 'Innovations', intro: '正在改变生活的创新技术与创意发明：脑机接口、人形机器人、量子芯片与会发电的玻璃。' },
  { slug: 'culture', name: '世界文化', en: 'Culture', intro: '跨越千年的建筑与文明遗迹：古城、神庙、土楼与石像——人类留在大地上的文化印记。' },
];

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/trending/', label: '热门发现' },
  { href: '/amazing/', label: '奇闻惊奇' },
  { href: '/nature/', label: '自然奇观' },
  { href: '/technology/', label: '科学科技' },
  { href: '/engineering/', label: '超级工程' },
  { href: '/innovations/', label: '创意发现' },
  { href: '/culture/', label: '世界文化' },
  { href: '/videos/', label: '视频' },
];

export function categoryName(slug: string): string {
  return ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
