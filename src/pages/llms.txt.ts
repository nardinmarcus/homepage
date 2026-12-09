import { site, bioThirdPerson, projects } from '../data/site';

export const GET = () =>
  new Response(
    [
      `# ${site.name}`,
      '',
      `> ${bioThirdPerson}`,
      '',
      '## 主要页面',
      '',
      `- [关于](https://${site.domain}/about/): 经历、简介与联系方式`,
      `- [项目](https://${site.domain}/#projects): 工具与开源项目`,
      '',
      '## 项目',
      '',
      ...projects.map((p) => `- ${p.name}（${p.cat}）: ${p.desc}`),
      '',
      `数据快照：${site.asOf}`,
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
