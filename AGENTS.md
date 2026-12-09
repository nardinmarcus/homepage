# AGENTS.md

Namoo 个人主页（namooca.com），Astro 静态站。

## 命令
- Node 在 `/opt/homebrew/opt/node@26/bin`，先 `export PATH=/opt/homebrew/opt/node@26/bin:$PATH`。
- `pnpm dev --port 4321` 开发；`pnpm build` 构建；`pnpm preview` 预览 `dist/`。
- 构建时会抓 `https://blog.namooca.com/feed.xml`（`src/data/posts.ts`），抓取失败不报错，文章区显示空状态。

## 设计
- 视觉系统在 `DESIGN.md`，首页合同在 `.impeccable/surfaces/route.md`，方向稿与决策记录在 `design-packs/`。
- 所有内容必须真实：不放 Star、篇数等自夸数字；Pulse 里的基础设施项不得出现。
- 内容集中在 `src/data/site.ts`；经历时间线由 `features.timeline` 开关控制。

## 验证
- `pnpm build` 通过。
- 截图：`~/.config/devin/skills/impeccable/scripts/impeccable shot http://localhost:4322/ --viewport 1440x900,390x844 --full --out .impeccable/review`。
- 设计检测：`~/.config/devin/skills/impeccable/scripts/impeccable detect --json <改动的文件>`。
