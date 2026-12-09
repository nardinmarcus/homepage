# Design Foundation

## Authority state and evidence
- foundation_state：`implicit`。没有 `DESIGN.md`；原型提交 `9005f1f` 的 `src/styles/global.css` 有一套自洽 token：纸白 `#fff`、墨 `#141414`、朱红 `#c23a2b`、Noto Serif SC 700 标题、Newsreader 数字、系统无衬线正文、直角、1px 细线、无阴影、`.16s` 过渡；暗色主题已定义。
- 用户只认可「报纸式克制」这个大方向，没有认可原型的具体视觉。contract action：`codify`（选定方向后写 `DESIGN.proposed.md`）。

## Reference evidence and adaptation
见 `reference-brief.md`。主参考 `qiaomu-ai` 提供细线、宋体标题和克制气质；对照参考 `guizang-ai` 提供「每个项目都有真实去处」的信息设计。四个方向都拒绝 qiaomu 的口号加数字首屏和 guizang 的交互表演。

## Product character and principles
- 视觉主张：一个做工具的人的工作台账，安静、准确、可以核对。
- 情绪：可信、克制、有手艺感，不自夸。
- 记忆点：首屏要有一个只有 Namoo 才有的模块（线上状态、最新文章或目录），不能是数字。
- 反参考：qiaomu.ai 的换皮；guizang.ai 的动效和装饰；SaaS 落地页的居中 Hero 加三张卡片。

## Determined, provisional, and open elements
| 维度 | 状态 | 说明 |
|---|---|---|
| 北极星 | determined | 报刊式克制，作品先行 |
| 字体 | provisional | 标题用中文衬线已定；正文用衬线还是无衬线、是否用等宽承载元数据，由方向决定 |
| 颜色 | open | 纸色、明暗默认、强调色由方向决定；至多一个强调色 |
| 间距与密度 | provisional | density 6，首屏留白，列表区中等偏高 |
| 形状 | determined | 直角，1px 细线 |
| 深度 | determined | 平面，无阴影，无纹理 |
| 版式 | open | 四个方向的核心差异 |
| 组件 | provisional | 链接下划线、文字按钮、列表行；签名模块由方向决定 |
| 图像 | determined | 不用插图、照片和装饰图；只用文字和细线 |
| 动效 | determined | motion 2，只有颜色和下划线过渡，尊重 reduced-motion |
| 可访问性 | determined | 对比度 AA，触控 ≥ 44px，手机上不隐藏关键信息 |

## Candidate system matrix
| 维度 | A 原型打磨版 | B 值班台账 | C 对开书页 | D 目录页 |
|---|---|---|---|---|
| typography | Noto Serif SC 700 标题 + 系统无衬线正文 + Newsreader 日期；保持原型角色 | 衬线只用于名字和文章标题；所有元数据、状态、域名用等宽；正文无衬线 | 衬线主导阅读：文章标题、简介正文都用宋体，行高 1.85；无衬线只用于界面标签 | 超大衬线 900 目录行承担层级；正文细无衬线；不用等宽 |
| color | 纸白 + 墨 + 朱红小点，明色默认 | 深色仪表默认（近黑 + 暖白墨），只有「在线」用信号绿；明色为次主题 | 暖纸色 + 靛蓝墨作唯一强调，用于链接和当前位置 | 严格单色灰阶，不设强调色，靠字号、字重、细线分层 |
| spacing | 原型刻度 4–128，区块间距 72–128 | 紧凑 8px 节奏，行高 1.5，台账行 44px | 宽松左栏 + 正常右栏，段距 1.2em | 目录行超大留白，正文区正常 |
| shape | 直角、1px 细线 | 直角、1px 细线 + 列分隔竖线 | 直角、只用一根中缝竖线分栏 | 直角、粗线（2px）分章，细线分条目 |
| depth | 平面 | 平面，靠明度分层（行悬停提亮） | 平面，纸色与正文区同色 | 平面 |
| layout | 报纸式：报头 → 口号 + 双栏首屏 → 文章 → 项目 → 现在/关于 → 页脚 | 首屏即工具台账（全宽表格），其下文章台账和交接记录，无口号 | 固定 5/12 左栏（身份、导航、联系）+ 7/12 右栏滚动（文章 → 工具 → 现在） | 单栏目录首屏，其后各章带页边章号，结尾版权页 |
| components | 黑底主按钮、文字链接、编号列表、时间线、复制简介按钮 | 台账行（名称、用途、状态词、域名）、状态徽记、等宽命令式导航 | 竖向章节导航（当前态）、首篇导读、工具条目、复制简介 | 目录行（章号、章名、预览、箭头）、章节页眉、版权页 |
| imagery | 无图，只有文字和朱红小点 | 无图，状态点是唯一图形 | 无图，首字下沉可选 | 无图，章号即图形 |
| motion | 下划线与颜色过渡 .16s | 行悬停提亮 .16s | 导航当前态切换 .16s | 目录行悬停下划线 + 箭头位移 0（不位移，只变色） |
| accessibility | 原型已满足 | 深色下正文对比 ≥ 7:1；状态不只靠颜色，附文字 | 靛蓝在暖纸上 ≥ 7:1；左栏在窄屏不固定 | 单色天然高对比；超大目录在窄屏缩到 28px 并保持可点击 |

## Global versus surface decisions
- 全局（进入 `DESIGN.proposed.md`）：字体角色、纸色与强调色策略、细线与直角、动效语法、链接和按钮语言、明暗双主题。
- 首页专属（进入 `surface-brief.md`）：首屏签名模块、板块顺序、Pulse 状态的取数与降级、文章与项目的排序。
- 已在方向稿里证明：首屏排法、板块顺序、一个交互状态、窄屏变形。
- 待实现时校准：中文 webfont 子集与体积、Pulse 构建时取数还是客户端取数、精确字号。

## Accessibility, localization, and platform constraints
- 中文为主，`lang="zh-CN"`；拉丁衬线必须带中文衬线回退（`"Newsreader", "Songti SC", "Noto Serif SC", serif`）。
- 正文行高 ≥ 1.7；触控目标 ≥ 44px；手机上不隐藏关键信息。
- 状态不只靠颜色表达；Radio 未接入 Pulse，必须显示「未接入监测」。
- Astro 静态站；尊重 `prefers-reduced-motion`；明暗跟随系统并可手动切换。

## Decisions requiring approval
1. 选一个主方向（A、B、C、D），可附带组合意见。
2. 选定方向的配色与明暗默认值。
3. 首屏签名模块（随方向确定）。
