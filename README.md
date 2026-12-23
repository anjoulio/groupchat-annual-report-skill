# 微信群聊年终总结 Skill | WeChat Group Chat Annual Report Skill

从引导解密自己的微信聊天数据开始，把群聊全年记录做成每人一份的年度总结网页：模拟聊天界面点一下出一段，年度关键词、凌晨话题、表情包榜、人格小人一应俱全。

An AI agent skill (for Muse / Muse and similar tools) that turns a year of WeChat group chat history into a personal annual report page for each friend — guided WeChat database decryption, chat statistics, persona matching with illustrated persona cards, and a tap-to-reveal chat-style web page. No NAS or server needed; a plain Windows PC is enough.

**▶ 在线试玩（演示版）：https://anjoulio.github.io/groupchat-annual-report-skill/** 打开输入名字发送，点一下出一段。

## 实机截图

演示数据为虚构人物，界面是真实程序跑出来的截图（小米 17 机身框）。

| 模拟群聊钩子 | 年度成绩单 | 凌晨话题 |
|---|---|---|
| ![模拟群聊](assets/screenshots/01-chat-hook.jpg) | ![成绩单](assets/screenshots/02-report-card.jpg) | ![凌晨话题](assets/screenshots/03-midnight.jpg) |
| **表情包 Top 5** | **名场面回溯** | **收官寄语** |
| ![表情包](assets/screenshots/04-stickers.jpg) | ![名场面](assets/screenshots/05-moment.jpg) | ![收官](assets/screenshots/06-finale.jpg) |

**默认环境：一台普通 Windows 电脑（加手机确认登录）就够，不需要 NAS、服务器或域名。** 数据在本机微信目录，产物存本机文件夹；分发默认本地打开 HTML 或打包 zip 逐人发文件，想要链接可用免费静态托管（GitHub Pages / Cloudflare Pages 等，随机不可猜路径）。

## 五组流程

| 组 | 做什么 | 文档 |
|---|---|---|
| ⓪ 引导解密 | 授权确认、环境探查、开源工具审计、密钥安全获取、解密守卫、验证 | [references/00-guided-decrypt.md](references/00-guided-decrypt.md) |
| ① 数据统计 | 指标、词云、名场面、证据链，按人拆 JSON | [references/01-data-stats.md](references/01-data-stats.md) |
| ② 人格匹配 | 单一特质原型库、一人一特质、固定画风小人图 | [references/02-persona-matching.md](references/02-persona-matching.md) |
| ③ 页面生成 | 微信聊天流界面、点一下出一段、移动端优先 | [references/03-page-generation.md](references/03-page-generation.md) |
| ④ 部署分发 | 本地文件/zip 默认，免费静态托管专属链接可选 | [references/04-deploy-distribution.md](references/04-deploy-distribution.md) |

人格小人画风已固定成可复制提示词（中英双版，只换主色/发型/服装/道具/表情姿势）：[templates/persona-image-prompt.md](templates/persona-image-prompt.md)。

## 怎么用

把本目录放进你的 AI 工具的 skills 目录（或直接把 `SKILL.md` 交给 AI），然后说：「用 groupchat-annual-report skill，给我群里朋友做微信年终总结」。一页说明见 [USAGE.md](USAGE.md)。

## 安全须知

- 只解密**你自己账号、自己设备**的数据；不要拿别人的备份来跑。
- 密钥不要发到任何聊天窗口，只存本机仅本人可读位置。
- 解密产物含全部私人对话，不要传公开仓库/公开链接；本仓库 `.gitignore` 已排除密钥/数据/产物类文件，但提交前仍须自查。
- 专属链接即钥匙：谁拿到谁能看对应报告，逐人私发，未经确认不外发。
- 公开演示用虚构数据灌真实程序截图，不要截真实报告出镜。

## License

GPL-3.0，见 [LICENSE](LICENSE)。
