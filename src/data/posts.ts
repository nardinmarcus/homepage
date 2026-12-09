// 构建时从 Blogman 抓取 RSS。抓取失败不让构建中断，页面显示空状态。
import { site } from './site';

export type Post = { title: string; link: string; date: Date; category: string };

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
    .trim();
const tag = (xml: string, name: string) => decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

async function load(): Promise<Post[]> {
  try {
    const res = await fetch(site.feed, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, it]) => ({ title: tag(it, 'title'), link: tag(it, 'link'), date: new Date(tag(it, 'pubDate')), category: tag(it, 'category') }))
      .filter((p) => p.title && p.link && !Number.isNaN(p.date.getTime()))
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  } catch (err) {
    console.warn(`[posts] 抓取 ${site.feed} 失败，文章区显示空状态：${err}`);
    return [];
  }
}

export const posts = await load();

const fmt = new Intl.DateTimeFormat('zh-CN', { timeZone: site.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
export const ymd = (d: Date) => fmt.format(d).replace(/\//g, '.');
