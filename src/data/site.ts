// 站点内容集中在这里。⚠️ 原型阶段：文案、项目描述、数字均为占位，替换成你自己的即可。

export const site = {
  name: 'Namoo',
  domain: 'namoo.dev',
  title: 'Namoo · 把手上的活，做成趁手的工具',
  description: '独立开发者 Namoo 的个人主页：开源工具、Agent Skills、实践笔记与近况。',
  slogan: ['把手上的活，', '做成趁手的工具。'],
  city: '北京',
  timeZone: 'Asia/Shanghai',
  email: 'hello@example.com',
  github: 'https://github.com/',
  x: 'https://x.com/',
  // 数据快照日期：上线后改为构建时自动生成
  asOf: '2026-12-09',
};

export const stats = [
  { value: '24', label: '个上线的工具与开源项目' },
  { value: '38', label: '篇实践笔记' },
  { value: '1,280', label: '颗 GitHub Star' },
];

export const bioThirdPerson =
  'Namoo，独立开发者，专注把重复劳动做成可复用的工具：Agent Skills、MCP 服务与一组效率小工具，均开源在 GitHub。长期记录 AI 编程与工作流实践。';

export const timeline = [
  { year: '2016', title: '入行', text: '从后端开发起步，做了几年业务系统。' },
  { year: '2021', title: '转向工具', text: '开始把团队里的重复流程做成内部工具。' },
  { year: '2024', title: '开源', text: '把自用的工具整理开源，开始写实践笔记。' },
  { year: '今', title: '独立开发', text: '全职做 Agent Skills、MCP 与效率工具。' },
];

export type Project = { name: string; cat: string; desc: string; href: string; tag?: string };
export const projects: Project[] = [
  { name: 'QuickShare', cat: '开发者工具', desc: '把 HTML、Markdown、SVG 一键变成可分享的链接，支持密码保护、版本历史与回滚。', href: '#', tag: '开源' },
  { name: 'Namoo 图床', cat: '开发者工具', desc: '图片、视频、PDF、文档批量上传，返回直链与 Markdown，命令行和 Agent 都能调用。', href: '#' },
  { name: 'Namoo Skills', cat: 'Agent Skills', desc: '一组开源 Agent Skills：设计、部署、研究、写作、README，每个都有评测。', href: '#', tag: '开源' },
  { name: 'Project MCP', cat: 'MCP', desc: '让 Agent 读取并推进项目状态的 MCP 服务，任务、决策与交接都有据可查。', href: '#', tag: '开源' },
  { name: 'RSS Reader', cat: '阅读与资讯', desc: '安静的 RSS 阅读器，只做订阅、阅读和摘录三件事。', href: '#' },
  { name: 'Repo Radar', cat: '开发者工具', desc: '追踪关注仓库的发布、Issue 与 Star 变化，每天一份摘要。', href: '#' },
];
export const projectTotal = 24;

export type Post = { title: string; tag: string; date: string; chars: number; href: string; excerpt: string };
export const posts: Post[] = [
  { title: '一个人维护 24 个开源项目，我靠这三条规矩', tag: '实践', date: '2026-12-05', chars: 4200, href: '#', excerpt: '版本、文档、Issue 模板，三件小事决定了维护成本。' },
  { title: '把 MCP 当成接口而不是插件来设计', tag: 'MCP', date: '2026-11-27', chars: 3100, href: '#', excerpt: '先想清楚谁来调用、调用失败怎么办，再写工具清单。' },
  { title: 'Agent Skill 的评测，比写 Skill 本身更重要', tag: 'Agent', date: '2026-11-18', chars: 5600, href: '#', excerpt: '没有评测的 Skill 只是一段提示词。' },
];
export const readMinutes = (chars: number) => Math.max(1, Math.round(chars / 450));

export const notes = [
  { date: '2026-12-08', text: '给图床加了一个批量上传后自动生成 Markdown 的开关，省了不少复制粘贴。' },
  { date: '2026-12-06', text: '重新读了一遍 nownownow.com 的倡议，决定给主页也加一页「现在」。' },
  { date: '2026-12-03', text: '发现很多工具的瓶颈不在功能，在于第一次打开时的那三秒。' },
];

export const now = {
  updated: '2026-12-09',
  items: [
    '搭这个个人主页，骨架参考报纸头版。',
    '给 QuickShare 做版本对比视图。',
    '整理 Agent Skills 的评测集。',
  ],
};

export const nav = [
  { href: '/', label: '首页' },
  { href: '/#contents', label: '笔记' },
  { href: '/#projects', label: '项目' },
  { href: '/#now', label: '现在' },
  { href: '/about/', label: '关于' },
];
