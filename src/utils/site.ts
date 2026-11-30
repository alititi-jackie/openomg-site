export const SITE_NAME = 'OpenOMG';
export const SITE_URL = 'https://openomg.com';
export const SITE_SLOGAN_EN = 'Open the World. Say OMG!';
export const SITE_SLOGAN_CN = '打开世界，发现惊奇。';
export const CONTACT_EMAIL = '323748@gmail.com';

const B = import.meta.env.BASE_URL || '/';
export function u(path: string): string {
  const base = B.endsWith('/') ? B : B + '/';
  return base + path.replace(/^\//, '');
}

export function fmtDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
}

export function readingMinutes(text: string): number {
  return Math.max(1, Math.round(text.replace(/\s/g, '').length / 400));
}
