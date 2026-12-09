import { site, bioThirdPerson, projects, now } from '../data/site';
import { posts, ymd } from '../data/posts';

export const GET = () =>
  new Response(
    [
      `# ${site.name}`,
      '',
      `> ${bioThirdPerson}`,
      '',
      '## 主要页面',
      '',
      `- [首页](https://${site.domain}/): 文章、项目、现在`,
      `- [关于](https://${site.domain}/about/): 简介与联系方式`,
      `- [博客](${site.blog}): 全部文章`,
      '',
      '## 项目',
      '',
      ...projects.map((p) => `- [${p.name}](${p.href})（${p.cat}${p.tag ? ` · ${p.tag}` : ''}）: ${p.desc}`),
      '',
      '## 最近的文章',
      '',
      ...posts.slice(0, 10).map((p) => `- [${p.title}](${p.link})（${ymd(p.date)} · ${p.category}）`),
      '',
      `## 现在（更新于 ${now.updated}）`,
      '',
      ...now.items.map((t) => `- ${t}`),
      '',
      '## 联系',
      '',
      `- 邮箱: ${site.email}`,
      `- GitHub: ${site.github}`,
      `- X: ${site.x}`,
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
