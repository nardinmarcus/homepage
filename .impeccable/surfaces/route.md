---
version: 1
slug: "route"
primary_target: "route:/"
related_targets: ["route:/about"]
---

# Surface Brief
Selected direction: A — 原型，打磨版
Structural archetype: incumbent-shell

Structural fingerprint:
- opening: 报头日期线与吸顶导航，下接两行衬线口号，再分左右两栏：左为自我介绍与主按钮，右为最新一篇文章
- body: 电脑端双栏文章列表（日期与分类在上、标题在下），然后是三列项目行，然后是现在与关于并排
- navigation: 吸顶横向导航：首页、文章、项目、现在、关于
- ending: 联系页脚：邮箱、GitHub、X 与复制第三人称简介
- responsive: 双栏首屏、双栏文章列表和并排区块按源码顺序堆成单栏，项目行变成两行

## Scope and visitor mode
- 目标：`route:/`（首页）。关联：`route:/about/` 继承同一系统，不另起结构。
- visitor mode：`persuade` 为主，项目区带 `experience` 性质。
- 选择记录：`selection.json`，用户选 A，附调整「整体来看，A 和 B 还不错。文章列表在电脑端可以参考 B 里面的双栏布局方式。」该调整已体现在方向稿和上面的结构指纹里。

## Audience, job, and action
- 读者：同行开发者、潜在合作方或雇主、内容读者，三类并重；桌面与手机各半，停留时间短。
- 任务：一屏内知道 Namoo 是谁、做了什么，能点进线上工具、读最新文章或联系本人。
- 主行动：「看看我做的工具 →」（主按钮）。次行动：首屏右栏的最新文章、页脚联系方式。

## Evidence and real content
- 文章：`https://blog.namooca.com/feed.xml`（RSS 2.0），构建时抓取。2026-12-09 实测 6 篇，首屏右栏放最新 1 篇，文章区双栏放最近 6 篇（含首屏那篇，保持双栏偶数）。日期按北京时间显示。分类原样使用（AI工具、AI教程、AI资讯）。
- 精选项目（按此顺序，只放这 6 个；Wordcloud 由用户 2026-12-30 加入）：
  - Blogman · blog.namooca.com · 开源（公开仓库 nardinmarcus/blogman）· 开源自托管博客平台，整套跑在 Cloudflare 上：所见即所得编辑器、AI 写作辅助、主题系统。
  - QuickShare · quickshare.namooca.com · 开源 · 粘贴代码，一键分享。
  - Namoo Reader · rss.namooca.com · 开源（nardinmarcus/rssreader）· 中文 RSS 阅读工作台：订阅源、双语翻译、风格改写。
  - Icon · icon.namooca.com · 私有仓库，只给站点 · 一张图或一段短文本，在浏览器里编译成 Android、iOS、Web 平台图标包；标「技术预览」。
  - Radio · radio.namooca.com · 私有仓库，只给站点 · 手机和电脑都能用的私人收音机：真实电台发现、播放、收藏与云同步。
  - Wordcloud · wordcloud.namooca.com · 私有仓库，只给站点 · 做中文词云：放进词表或文章，挑个样子接着改，导出图片、网页或视频。
- 其余 9 个对外站点不出现。私有仓库不给 GitHub 链接。
- 联系：GitHub `nardinmarcus`、X `nardinmarcus`、邮箱 `namoocasas@gmail.com`（用户 2026-12-09 确认公开）。
- 口号：「把手上的活，做成趁手的工具。」（用户 2026-12-09 确认保留）。
- 「现在」：按 2026-11 至 12 月的 GitHub 提交起草，用户可改；Wordcloud 由用户 2026-12-30 加入。
- 经历时间线：功能保留但先不上，由 `src/data/site.ts` 的 `features.timeline` 开关控制，数据为空时不渲染。

## Fidelity and calibration
- 实测值，原样保留：`src/styles/global.css` 的全部颜色、字体栈、间距刻度、`.16s` 过渡与缓动、按钮高度 48px。
- 方向稿已证明、按意图实现：首屏左右栏比例约 1.1:1、右栏最新文章块、双栏文章列表（日期分类在上，标题在下，栏距约 24–32px）、三列项目行、现在与关于并排、联系页脚。
- 待实现校准：中文 webfont 子集与预加载（目标是首屏不闪字）；首屏右栏标题字号在 17–22px 之间取值；双栏文章列表的切换断点在 760–960px 之间，和其他区块的 860px 断点尽量统一。

## Design foundation binding
- 全局系统见 `DESIGN.proposed.md`（codify 自原型 `9005f1f`）。
- 从参考迁移的关系：`references/qiaomu-ai/DESIGN.reference.md` 提供细线分栏和宋体标题；`references/guizang-ai/DESIGN.reference.md` 提供「每个项目给真实去处」。拒绝的特征见 `reference-brief.md`。
- 从方向 B 借入：只借电脑端文章列表的双栏排法，不借 B 的深色、等宽和台账。

## System lock and allowed variation
- 字体角色：衬线标题、Newsreader 日期、系统无衬线正文、等宽只用于编号，锁定。
- 颜色与材质：纸白与墨，朱红只用于小点、悬停箭头、序号和焦点，明暗双主题，锁定。
- 间距、形状、深度：原型刻度，直角，1px 细线，平面，锁定。
- 组件与状态：主按钮、次按钮、下划线链接、条目行、复制按钮，锁定。
- 图像：不用图，锁定。
- 动效：只有颜色与下划线过渡，锁定。
- 文案语气：第一人称，平实，不夸张，不用感叹号；「更多」用 `→`，外链用 `↗`。
- 允许的结构变化：子页面可以去掉首屏口号，直接以区块标题开头；关于页可以单栏长文。不允许改导航位置、页脚形式或加入卡片网格。

## Chosen direction and memorable moment
记忆点是首屏右栏用「最新文章」代替 qiaomu 式的数字列：首屏不放一个数字，靠一篇真实的文章证明这个人在持续工作。双栏文章列表让 6 篇文章在电脑端一屏扫完。

## Structure and responsive behavior
顺序：报头日期线 → 吸顶导航（首页、文章、项目、现在、关于）→ 口号 → 首屏两栏（左介绍与主按钮，右最新文章）→ 文章（双栏）→ 项目（三列行）→ 现在与关于（两栏）→ 联系页脚。
- 860px 以下：首屏两栏、文章双栏、现在与关于两栏全部变单栏，按源码顺序；项目行变为「名称+箭头 / 描述」两行。
- 导航在窄屏保持横向，项目多了允许横向滚动，不折叠成汉堡菜单。
- 长标题自然换行，不截断；CJK 行高 ≥ 1.5（标题）和 1.75（正文）。
- 不隐藏任何内容，触控目标 ≥ 44px。

## Components, states, and motion
- 文章条目：悬停 → 标题出现下划线 → 颜色过渡 crisp .16s → 可随时打断 → reduced-motion 下即时切换。焦点态为 2px 朱红描边。
- 项目行：悬停 → 名称下划线、箭头变朱红 → crisp .16s → reduced-motion 下即时切换。整行可点，外链新标签打开。
- 复制简介按钮：点击 → 文本写入剪贴板 → 按钮文字变「已复制，可直接粘贴」→ 2 秒后恢复 → reduced-motion 无影响。剪贴板不可用时显示「复制失败，请手动选择」。
- 主题切换：点击 → 切换 `data-theme` 并记住选择 → 即时，不做过渡动画。
- 空状态：RSS 抓取失败时构建不中断，文章区显示「文章暂时取不到，去 blog.namooca.com 看看 →」，首屏右栏退回显示博客入口。
- 无加载、禁用、校验状态（静态页无表单）。

## Assets and implementation consequences
- 无图片资产。需要的只有字体子集（Noto Serif SC 700、Newsreader 400）。
- 构建时抓 RSS，数据进 `src/data/`，替换原型里的占位 `posts`、`projects`、`stats`、`notes`。删除 `stats` 和「随想」板块。
- 导航文案「笔记」改为「文章」；域名 `namoo.dev` 改为 `namooca.com`。
- `llms.txt` 同步更新为真实内容。

## Constraints and anti-goals
- 首屏不放任何数字；任何位置都不放 Star 数。
- 不出现未选中的 9 个站点，也不出现 Pulse 里的基础设施项。
- 不用卡片、阴影、圆角、插图、入场动画。
- 不照搬 qiaomu.ai 的 A1/A2/A3 区块编号和「口号 + 三个大数字」。

## Unresolved decisions
- 「现在」条目是按 GitHub 起草的，等用户审阅。
- 经历时间线的内容，等用户需要时再填。

## Handoff notes
- 阅读顺序：`design-read.md`（事实与约束）→ `DESIGN.proposed.md`（全局系统）→ 本文件（首页合同）→ `index.html` 里的方向 A（视觉参照，在目标代码库里重建，不是可复制的代码）。
- 全局合同发布后在项目根 `DESIGN.md`；本文件发布到 `.impeccable/surfaces/`。
- 已在 2026-12-09 实现；口号、邮箱已确认，「现在」为草稿，时间线待填。
- 实现时如果发现某个值无法落地（例如字体子集体积过大），在交接里写出冲突，不要私自换值。
