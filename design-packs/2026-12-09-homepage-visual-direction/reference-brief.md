# Design References

## Selection basis
用户在前序会话里点名了两个参考站：qiaomu.ai（向阳乔木）和 guizang.ai（歸藏）。两者都是中文独立创作者的个人主页，产品工作（一个人、多个线上工具、一个博客）和受众（同行开发者、合作方、内容读者）都和 Namoo 主页重合。本轮不引入新参考。

- `qiaomu-ai`：主参考（primary）。提供骨架和气质：报纸头版式、黑白灰、宋体大标题、细线分栏、几乎零动效。
- `guizang-ai`：对照参考（contrast）。只借信息设计细节，不借交互表演。

## Recommendation and rationale
推荐 `qiaomu-ai` 作为主参考，`guizang-ai` 作为对照参考。理由：Namoo 的内容是一组列表（文章、工具），qiaomu 的细线列表和克制排版能直接装下，而且用户已经认可「报纸式克制」这个方向。主要代价：两个站骨架太像，容易被认成换皮，所以 B、C、D 三个方向都必须改首屏排法，A 也要换掉数字列。
用户处置：已接受（前序会话点名两站，确认「同气质，明显不同」）。

## Transferable traits
- qiaomu-ai：宋体标题配系统无衬线正文；1px 细线分组，不用卡片；整页只有一种强调手段；明暗双主题；`llms.txt`、复制第三人称简介、快照日期这些信息设计细节。
- guizang-ai：每个项目都给出真实去处（线上地址）；分类、日期这类元数据写清楚；联系方式在页尾直接给出。

## Rejected traits and collision risks
- qiaomu-ai：拒绝「两行口号 + 三个大数字」首屏、「A1/A2/A3」区块编号模板和报头日期线照搬，这三样是它最容易被认出来的特征。拒绝用 Star 或篇数撑专业感，Namoo 的公开 Star 是 0 到 1。
- guizang-ai：拒绝打字机 Hero、3D 物件、数字滚动、音效、纸纹、大圆角卡片、视频封面网格、拉灯绳开关（用户明确不喜欢）。

## Project adaptation
- 用 Namoo 自己才有的东西取代 qiaomu 的数字首屏：Pulse 的线上状态（B）、对开书页（C）、目录页（D），或者把最新文章放进首屏（A）。
- 字体不是主要差异：四个方向标题都用中文衬线。差异放在签名模块、配色和版式骨架上。
- 只用真实内容：6 篇 Blogman 文章、5 个精选工具及其仓库简介、Pulse 实测状态。口号和经历时间线标「待确认」。

## Applied supplements and exclusions
两个都是 extracted 参考，没有 supplement。没有使用 skill 自带目录里的任何参考包。

## Provenance and known gaps
- 两份冻结文件来自本仓库 `research/qiaomu-ai-teardown.md` 和 `research/guizang-ai-teardown.md`，2026-12-09 由前序会话用内置浏览器实测 DOM、计算样式和子页面写成。
- 已知差距：这两份是本地拆解笔记，不是 `$namoo-extract-designmd` 的标准产物，没有经过它的 schema 校验。里面的 token 值是实测值，不是对方官方设计规范。
