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

## 部署
- 线上：https://namooca.com（Cloudflare Pages 项目 `namoo-homepage`，账号 nardinmarcus）。`www.namooca.com` 由 Redirect Rule 301 跳转到根域名。
- `.github/workflows/deploy.yml`：推送到 main、每 6 小时、手动触发，或收到 `repository_dispatch: blog-published` 时，构建后用 wrangler 部署。
- GitHub 密钥：`CLOUDFLARE_API_TOKEN`（只有 Account → Cloudflare Pages → Edit）、`CLOUDFLARE_ACCOUNT_ID`。本机副本在 `~/.config/namoo/cloudflare-homepage.token`，不要打印或提交。
- namooca.com 根域名上的 MX 与 SPF 是 Cloudflare 邮件路由，改 DNS 时保留。改动前的完整 DNS 备份：`~/.config/namoo/namooca.com-dns-backup-2026-12-09.*`。
