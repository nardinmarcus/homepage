// 站点内容集中在这里。文章来自 Blogman 的 RSS（见 posts.ts），其余为手写的真实信息。

export const site = {
  name: 'Namoo',
  domain: 'namooca.com',
  title: 'Namoo · 把手上的活，做成趁手的工具',
  description: '独立开发者 Namoo 的个人主页：自用的线上工具，以及用 AI 干活的文章。',
  slogan: ['把手上的活，', '做成趁手的工具。'],
  timeZone: 'Asia/Shanghai',
  email: 'namoocasas@gmail.com',
  github: 'https://github.com/nardinmarcus',
  x: 'https://x.com/nardinmarcus',
  blog: 'https://blog.namooca.com',
  feed: 'https://blog.namooca.com/feed.xml',
};

// 功能开关：经历时间线先不上，填好 timeline 后改成 true
export const features = { timeline: false };

export const bioThirdPerson =
  'Namoo，独立开发者，做了一组自己每天在用的线上工具：博客平台 Blogman、代码分享工具 QuickShare、RSS 阅读工作台 Namoo Reader、图标编译器 Icon、私人收音机 Radio 和中文词云工具 Wordcloud。在 blog.namooca.com 写用 AI 干活的经验。';

export type TimelineItem = { year: string; title: string; text: string };
export const timeline: TimelineItem[] = [];

export type Project = { name: string; cat: string; desc: string; href: string; tag?: string };
export const projects: Project[] = [
  { name: 'Blogman', cat: '博客平台', tag: '开源', href: 'https://blog.namooca.com', desc: '开源自托管博客平台，整套跑在 Cloudflare 上：所见即所得编辑器、AI 写作辅助、主题系统。' },
  { name: 'QuickShare', cat: '分享工具', tag: '开源', href: 'https://quickshare.namooca.com', desc: '粘贴代码，一键分享。' },
  { name: 'Namoo Reader', cat: '阅读', tag: '开源', href: 'https://rss.namooca.com', desc: '中文 RSS 阅读工作台：订阅源、双语翻译、风格改写。' },
  { name: 'Icon', cat: '图标', tag: '技术预览', href: 'https://icon.namooca.com', desc: '一张图或一段短文本，在浏览器里编译成 Android、iOS、Web 平台图标包。' },
  { name: 'Radio', cat: '收音机', href: 'https://radio.namooca.com', desc: '手机和电脑都能用的私人收音机：真实电台发现、播放、收藏与云同步。' },
  { name: 'Wordcloud', cat: '词云', href: 'https://wordcloud.namooca.com', desc: '做中文词云：放进词表或文章，挑个样子接着改，导出图片、网页或视频。' },
];
export const hostOf = (href: string) => new URL(href).host;

// 「现在」：正在重点做的项目，每个一句话，几个月更新一次
export const now = {
  updated: '2026-12-30',
  items: [
    'Blogman：一个整套跑在 Cloudflare 上的开源博客平台，写作、AI 辅助和主题都在里面。',
    'QuickShare：把一段代码或一个网页粘贴进去，马上得到一个能分享的链接。',
    'Namoo Reader：一个中文 RSS 阅读工作台，订阅、翻译、改写都在一处完成。',
    'Wordcloud：一个中文词云工具，放进词表或文章就能看到几十种样子，挑一张接着改。',
    '这个主页：把我做的工具和写的文章放在同一个地方。',
  ],
};

export const nav = [
  { href: '/', label: '首页' },
  { href: '/#posts', label: '文章' },
  { href: '/#projects', label: '项目' },
  { href: '/#now', label: '现在' },
  { href: '/about/', label: '关于' },
];
