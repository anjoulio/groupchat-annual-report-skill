# 人格小人画风提示词模板（固定版，可直接复制生图）

目的：任何人拿到这份模板，都能生出同一套画风的人格小人——十六型几何切面小人风。画风部分**固定不改**，每张只换 5 个变量：`{主色}`、`{发型}`、`{服装}`、`{道具}`、`{表情/姿势}`。变量从人格原型定稿后填（见 `references/02-persona-matching.md`），不要按真人长相画，不要写真实姓名。

## 画风锁定要素（为什么这样写）

- 几何切面折纸感：人物像纸折出来的，面与面之间是硬折线；
- 每种颜色只有 2–3 个平面色阶（亮面/暗面），靠色阶分体积；
- 直线硬边、无描边、无渐变、无阴影晕染；
- 约 3.5 头身：大头、梯形脸、平下巴、身体短；
- 单色系家族：整个人以一个主色为基调，同色系深浅搭配；
- 极简五官：小圆点/短线眼睛、一条线嘴，无鼻或极简鼻；
- 头发是整块几何 slab（一整块多边形），不画发丝；
- 3/4 侧身动态站姿 + 一件标志性道具，道具一眼能认出人格特质；
- 白底（或透明底）、全身居中、四周留白，方便抠图与排版。

## 中文版提示词（复制后只换变量）

```text
十六型人格小人风格插画，几何切面折纸感人物，全身居中，纯白背景。
约3.5头身，大头，梯形脸，平下巴，极简五官（小圆点眼睛、一条线嘴巴），
头发是一整块几何多边形、不画发丝。
全身以{主色}为单色系基调，每种颜色只有2-3个平面色阶，
直线硬边，无描边，无渐变，无阴影晕染，像折纸拼贴。
3/4侧身动态站姿，{表情/姿势}。
发型：{发型}。服装：{服装}。手持/身边标志性道具：{道具}，道具同样是几何切面平面色块。
画面干净，只有一个人物，无文字，无水印。
```

## 英文版提示词（多数生图工具更稳，复制后只换变量）

```text
Flat geometric low-poly paper-fold character illustration, 16-personalities mascot style,
full body, centered, plain white background.
About 3.5 heads tall, oversized head, trapezoid face with flat chin,
minimal facial features (small dot eyes, single line mouth),
hair as one solid geometric slab, no individual hair strands.
Monochrome color family based on {main color}, only 2-3 flat color steps per color,
straight hard edges, no outlines, no gradients, no soft shading, origami paper-craft look.
Three-quarter view, dynamic standing pose, {expression/pose}.
Hairstyle: {hairstyle}. Outfit: {outfit}. Signature prop: {prop},
the prop also rendered as flat geometric facets.
Clean composition, single character only, no text, no watermark.
```

变量填写示例（虚构原型，仅示范粒度）：

| 变量 | 例 1「猫头鹰」 | 例 2「捧哏」 |
|---|---|---|
| 主色 | 深蓝 | 墨绿 |
| 发型 | 整块深蓝短发 slab、头顶一撮呆毛 | 整块烫卷发 slab |
| 服装 | 深蓝长外套、同色系长裤 | 长衫、布鞋 |
| 道具 | 一杯咖啡 + 头顶小月亮 | 一把折扇 |
| 表情/姿势 | 半睁眼、抱臂、微微前倾 | 眯眼笑、一手摊开作捧哏状 |

## 负面提示词（工具支持时整段粘贴）

```text
写实, 照片, 3D渲染, CGI, 皮克斯风, 渐变, 描边, 水彩, 油画, 厚涂,
发丝细节, 复杂五官, 大眼睛, 腮红, 柔光阴影, 景深虚化, 背景场景,
多个人物, 文字, 水印, logo, 变形的手, 多余手指, 长腿, 正常头身比
```

```text
realistic, photo, 3d render, cgi, pixar style, gradient, outline, watercolor,
oil painting, detailed hair strands, complex facial features, big anime eyes,
blush, soft shadows, depth of field, background scenery, multiple characters,
text, watermark, logo, deformed hands, extra fingers, long legs, normal proportions
```

## 一致性技巧（同批小人像一家人）

1. **同批同设定**：同一批小人用同一工具、同一模型版本、同一尺寸（如正方形 1024×1024 或更高）、同一提示词骨架，只换 5 个变量；工具支持种子（seed）时固定同一种子，支持参考图/风格参考时把第一张定稿图作为后续每张的参考图。
2. **先定一张锚点**：先生成 1 张最满意的作为画风锚点，其余都对着它核对；锚点不满意就先改变量描述，不要九张一起抽卡。
3. **逐张核对再收图**（交付前自检，勿让用户当质检）：
   - 头身比约 3.5 头身，大头、梯形脸、平下巴；
   - 无描边、无渐变、每色 2–3 色阶；
   - 头发整块 slab、无发丝；五官极简；
   - 单色系成立，主色与原型登记一致；
   - 道具正确且一眼可认（道具错了整张重生，不要凑合）；
   - 全身完整不裁脚、居中、白底干净、无文字水印。
4. **跑偏就收紧变量**：出现写实/3D/渐变时，先加重负面提示词并把「平面色块、折纸、无描边」在提示词里提前；出现长腿小头时把「3.5 头身、大头」写得更靠前。一次只改一处，方便定位。
5. **抠图与底色**：白底图直接可用；需要透明底时用抠图工具去白底，边缘检查无白边残留；页面深色卡上用小人时优先透明底版。

## 九人合集排版说明

- 画布：正方形或 4:5 竖版（如 1080×1080 / 1080×1350），暖白或浅灰底，与报告页底色一致。
- 网格：3×3 等距排列，每格一个小人，全身等高（按头顶到脚底对齐缩放，不要按图片原始大小），格间留白均匀。
- 标注：每人下方只写人格称号（或称号 + 显示名，用户确认后）；公开演示版只写虚构称号、不写真实姓名。字号统一、居中，不加解释性长文。
- 顺序：按报告里出场顺序或封神榜顺序排，与正文一致；特殊/整蛊位可留空位或放剪影，须经用户确认。
- 导出：PNG 原图存档，另出压缩版供页面/社交平台使用；合集图与单人图同源，不要二次拉伸变形。
