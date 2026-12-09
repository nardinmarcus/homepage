# Design Read

状态：已确认关键事实，进入方向稿阶段。

## Target and job
- 目标：`route:/`（个人主页首页），关联 `route:/about/`。
- 任务：让访客在一屏内知道 Namoo 是谁、做了哪些工具，并能点进线上工具或联系本人。
- visitor mode：`persuade` 为主（了解并采取行动），项目列表部分带 `experience` 性质（作品先行）。

## Audience and usage scene
- 三类读者并重（用户确认）：同行开发者（看项目、试用工具）、潜在合作方或雇主（了解是谁、怎么联系）、内容读者（读 blog.namooca.com 上的文章）。
- 场景：从 GitHub 主页、工具页脚、社交平台简介点进来，桌面与手机各半，停留时间短。

## Incumbent evidence
- 原型提交 `9005f1f`：Astro 7 静态站，`src/styles/global.css` 一套 token（纸白 `#fff`、墨 `#141414`、朱红 `#c23a2b`、Noto Serif SC 700 标题、Newsreader 数字、系统无衬线正文、直角、1px 细线、无阴影、`.16s` 过渡）。
- 渲染截图（2026-12-09，1280 宽）：报头日期线 + 吸顶导航 → 两行宋体口号 + 三个大数字 → A1 目录 → A2 项目列表 → A3 现在/关于 → 联系页脚。
- 研究笔记：`research/qiaomu-ai-teardown.md`、`research/guizang-ai-teardown.md`、`research/borrow-from-guizang.md`。
- 原型的问题：整体与 qiaomu.ai 高度同构（报头、口号句式、数字列、区块模板都一样）；内容全部是占位。

## Design authority state
- foundation_state：`implicit`。没有 `DESIGN.md`，但原型的 token、组件和页面是一套自洽的视觉世界。
- 这套原型一小时前才做出来，用户尚未认可其视觉，只认可了「报纸式克制」这个大方向。
- contract action：`codify`（选定方向后写 `DESIGN.proposed.md`）。

## Determined and missing elements
- 已定：克制的报刊气质；黑白灰为主 + 至多一个强调色；细线分栏而非卡片；几乎无动效；明暗双主题；中文为主；Astro 静态站；`llms.txt`、复制简介、联系入口、快照日期等信息设计细节保留。
- 已定（第 3 轮）：首页必须有「文章」板块，内容来自 Blogman（blog.namooca.com）。叫「文章」，不叫「笔记」。
- 待方向稿解决：首屏排法；纸色与强调色；签名模块是什么、放哪；去掉数字后首屏的重心；文章与项目谁在前；标题字体是否更换。

## Reference intent
- `named`（已在前序会话完成）：主参考 qiaomu.ai（骨架与气质），对照参考 guizang.ai（只借信息设计，不借交互表演）。两者均有本地拆解笔记，不在 skill 自带目录中。
- 本轮不再引入新参考。

## Preserve, extend, replace, or create
- `extend` 偏 `replace`：保留气质与信息架构，但首屏排法、配色、签名模块要与 qiaomu.ai 明显拉开。方向 A 为现有原型的完整版基线，B/C/D 探索变化。

## Functional and content invariants
- 名字 Namoo，域名 namooca.com（用户确认）。GitHub：`nardinmarcus`，X：`nardinmarcus`。
- 首屏不放数字（用户确认）。实测公开仓库 Star 均为 0–1，任何 Star 数字都不得出现。
- 文章板块必须有（用户第 3 轮更正）。数据源：`https://blog.namooca.com/feed.xml`（RSS 2.0，构建时抓取）。2026-12-09 实测 6 篇公开文章（2026-08-23 至 2026-09-20），分类为 AI工具、AI教程、AI资讯。方向稿只用这 6 个真实标题，不编文章。
- 首页板块：文章、项目、现在、关于、联系。
- 精选项目（用户第 4 轮指定，按此顺序）：blog、quickshare、rss、icon、radio（均为 `.namooca.com`）。描述取自各仓库真实简介，链接指向线上地址；私有仓库只给站点，不给仓库链接。
- 精选项目真实简介（2026-12-09 取自仓库 README / GitHub 简介 / 站点 meta）：
  - Blogman · blog.namooca.com · 公开仓库 · 开源自托管博客平台，整套跑在 Cloudflare 上：所见即所得编辑器、AI 写作辅助、主题系统。
  - QuickShare · quickshare.namooca.com · 公开仓库 · 「粘贴代码，一键分享」。
  - Namoo Reader · rss.namooca.com · 公开仓库 · 中文 RSS 阅读工作台：订阅源、双语翻译、风格改写与公开阅读资产。
  - Icon · icon.namooca.com · 私有仓库（只给站点）· 一张图、一个图标或一段短文本，在浏览器里编译成 Android、iOS、Web 平台图标包；仓库自述为技术预览。
  - Radio · radio.namooca.com · 私有仓库（只给站点）· 手机和电脑都能用的私人收音机：真实电台发现、播放、收藏整理与云同步。
- Pulse 覆盖：`/api/brief` 当前监测 blog、quickshare、rss、icon 四个，**radio 未接入**。任何状态模块都必须把 radio 显示为「未接入监测」，不能伪造在线状态。
- 首屏「不放数字」同样约束状态模块：首屏只显示状态文字，可用率与延迟只能出现在首屏以下或详情里。
- 其余 9 个对外站点不在首页出现，也不做「全部工具」次级列表。
- 站点清单的事实来源：Pulse（`https://pulse.namooca.com/api/status`，29 项检查）加逐个域名实测。对外产品站点 14 个：blog、quickshare、image、layout、pulse、rss、newsnow、icon、radio、hub、taste（均为 `.namooca.com`），以及 `prompt-optimizer.nardinmarcus.top`、`nav.nardinmarcus.top`、`nardinmarcus.github.io/image-layout`。
- Pulse 里的基础设施项（API 网关、n8n、Umami、DERP、VPN、隧道、VPS 面板与端口）不得出现在主页任何位置。
- 口号「把手上的活，做成趁手的工具。」与经历时间线是上一轮编的占位，方向稿里标注「待确认」。

## Visual opportunity
用一个只有 Namoo 才有的签名模块取代 qiaomu 式的「口号 + 三个数字」首屏，同时保留细线、宋体标题和大量留白。最强候选：由自己的 Pulse 驱动的「线上工具状态栏」，`/api/brief` 公开且 `access-control-allow-origin: *`，返回每个站点的状态、延迟和 90 天可用率，只取产品站点子集。

## Constraints and anti-goals
- 不要：打字机 Hero、3D 物件、数字滚动、音效、纸纹、大圆角卡片、视频封面网格、拉灯绳开关（guizang 的「花哨」部分，用户明确不喜欢）。
- 不要：被同圈子的人一眼认成 qiaomu.ai 的换皮。
- 不要：编造数字、Star、文章标题、用户评价。
- 手机上不隐藏关键信息；触控目标 ≥ 44px。

## Clarification record
| 轮次 | 问题 | 回答 | 影响 |
|---|---|---|---|
| 1 | 方向稿在哪些维度拉开差异 | 签名模块、配色与强调色、版式骨架 | 字体不作为主变量：四个方向标题都用中文衬线，差异集中在这三项 |
| 1 | 与 qiaomu.ai 的距离 | 同气质，明显不同 | variance 定为 5；基线 A 之外的方向必须改首屏排法 |
| 1 | 主要读者 | 同行开发者、合作方/雇主、内容读者 | 首屏要同时回答「做了什么」和「是谁、怎么联系」 |
| 1 | 方向稿内容 | 我来提供真实信息 | 从 GitHub 拉取真实仓库数据后进入第 2 轮 |
| 2 | 名字与域名 | Namoo · namooca.com | 替换原型里的 namoo.dev |
| 2 | 精选项目 | 我来指定 | 待用户列出 |
| 2 | 首屏数字 | 不放数字 | 删除数字列；首屏右侧空间留给签名模块或项目 |
| 2 | 笔记板块 | 暂时不做 | 已被第 3 轮更正取代 |
| 3 | （用户更正）「笔记」说法不准 | 应该叫「文章」，发在 Blogman，这个板块肯定要有 | 恢复文章板块，数据取自 blog.namooca.com 的 RSS；「随想」仍不做；导航为 首页/文章/项目/现在/关于 |
| 3 | （用户要求）再查 GitHub，含私有但有网站的仓库 | 已查 38 个仓库（22 公开、16 私有）、Pulse 29 项检查并逐个域名实测 | 候选从 12 个扩到 14 个对外站点；私有仓库的站点可以作为「产品」出现，但不给仓库链接 |
| 4 | 精选项目 | 1,2,6,8,9：blog、quickshare、rss、icon、radio | 项目区只放这 5 个；blog 同时作为项目和文章板块的数据源 |
| 4 | 未选中的站点 | 不出现 | 不做次级工具列表；Pulse 状态栏如采用，也只取这 5 个 |

## Open facts
- 口号已确认保留原句；邮箱 namoocasas@gmail.com 公开；「现在」按 GitHub 起草；经历时间线先不上（2026-12-09 用户确认）。

## Initial dials
- variance 5：同气质但首屏和配色要明显不同于参考站。
- motion 2：只保留颜色和下划线过渡，尊重 reduced-motion。
- density 6：列表式项目区信息量中等偏高，首屏留白。
