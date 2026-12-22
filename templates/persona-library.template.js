// persona-library.template.js — 群聊年度报告 · 人格原型库模板
//
// 用法：复制本文件改名为 persona-library.js，按你的群增删改原型，
// 再用 scoreAll() + assignUnique() 做匹配（见 references/02-persona-matching.md）。
//
// 框死规则（改库时不可违）：
//   1. 先立大众人设、再匹配人；一人一特质、不撞车（assignUnique 保证）。
//   2. 每个原型只抓一个可复用特质，名字好玩、抽象、字少；
//      不要把「时段+行为+对象」焊死成一次性组合名。
//   3. 每个匹配必须带证据链（计数 + 原话），证据撑不起就换原型/扩库。
//   4. 先文字库 → 判断逻辑 → 匹配 → 最后配小人图（image 字段后填）。
//
// 可自定义：原型增删改名、整套风格（动物/职业/武侠/游戏…）、信号与权重、
//          判语语气（roast 损 / warm 暖两版）、小人图风格或不用图。
//          库的规模建议 ≥ 人数 × 1.3，给抢位落选者留去处。
//
// 信号约定：person.signals 里是 ① 数据统计产出的行为信号，
//           建议先归一到 0–1（群内百分位或占比），人格看行为形状不看活跃度。
//           信号名可自定，但必须来自可复算指标，不用主观印象。

export const PERSONA_LIBRARY = [
  {
    id: "straight-man",          // 稳定 id，英文短横线，不随改名变化
    name: "捧哏",                 // 称号：单一特质、字少
    trait: "接话快、垫话准，群冷场时靠他续命", // 特质一句话（大众视角）
    signals: {                   // 信号 → 权重（权重可调，相对值即可）
      replySpeed: 3,             // 回复紧邻度/接话速度百分位
      shortMsgRatio: 2,          // 短句占比
      quoteOthers: 1,            // 引用他人次数百分位
    },
    tagline: {                   // 一句话判语，两版语气
      roast: "群里没有你的垫话，笑点能凉一半。",
      warm: "你是那种让每句话都有下文的人。",
    },
    evidenceTemplate: "接话速度群内前 {replySpeedPct}%，今年垫了 {replyCount} 句。", // {占位} 由数据填充
    image: "",                   // 小人图路径，匹配定稿后再配（一原型一张、跨年复用）
  },
  {
    id: "question-mark",
    name: "问号人",
    trait: "万事先打问号，疑问句是他的标点人格",
    signals: { questionRatio: 4, shortMsgRatio: 1 },
    tagline: {
      roast: "你的问号比句号多，群史学家都困惑。",
      warm: "你总在问，于是群里总有答案。",
    },
    evidenceTemplate: "今年发了 {questionCount} 个问号，占你发言的 {questionPct}%。",
    image: "",
  },
  {
    id: "night-owl",
    name: "猫头鹰",
    trait: "白天潜水、深夜上线，凌晨话题的常驻嘉宾",
    signals: { nightRatio: 4, daySilence: 1 },
    tagline: {
      roast: "太阳下山你上班，群聊的夜班保安。",
      warm: "深夜的群因为有你不那么安静。",
    },
    evidenceTemplate: "凌晨发言占你总量的 {nightPct}%，深夜最爱聊{nightTopic}。",
    image: "",
  },
  {
    id: "screaming-chicken",
    name: "尖叫鸡",
    trait: "情绪外放、感叹号管够，反应比事件本身还热闹",
    signals: { exclaimRatio: 3, stickerRatio: 2, capsOrRepeat: 1 },
    tagline: {
      roast: "还没看清发生了什么，先听见你了。",
      warm: "你的反应就是群里的气氛计。",
    },
    evidenceTemplate: "今年 {exclaimCount} 个感叹号，表情包发了 {stickerCount} 张。",
    image: "",
  },
  {
    id: "cat-servant",
    name: "猫奴",
    trait: "三句话不离猫，晒猫与云吸猫是日常",
    signals: { catTopicRatio: 4, petPhotoRatio: 2 },
    tagline: {
      roast: "群里一半的猫图是你供的，另一半是你催的。",
      warm: "你把日子过成了猫的形状，挺好。",
    },
    evidenceTemplate: "提到猫 {catCount} 次（已剔除昵称含「猫」的成员），晒图 {petPhotoCount} 张。",
    image: "",
  },
  {
    id: "hype-crew",
    name: "气氛组",
    trait: "不抢主角、专供反应，哈哈哈与表情包拉满存在感",
    signals: { laughRatio: 3, stickerRatio: 2, reactToOthers: 2 },
    tagline: {
      roast: "正事没你，笑声里全是你。",
      warm: "有你在，冷场活不过三秒。",
    },
    evidenceTemplate: "今年笑了 {laughCount} 次，平均每 {laughEvery} 条发言笑一次。",
    image: "",
  },
  {
    id: "rooster",
    name: "打鸣的",
    trait: "起得最早、开场最勤，群聊的晨间播报员",
    signals: { morningRatio: 4, firstMsgOfDay: 2 },
    tagline: {
      roast: "群还没醒，你已经播报完天气了。",
      warm: "每天的第一句话，常常是你。",
    },
    evidenceTemplate: "今年 {firstCount} 天由你发出群里第一条消息。",
    image: "",
  },
  {
    id: "long-wind",
    name: "莎翁",
    trait: "长句连篇、引经据典，一条消息顶别人十条",
    signals: { avgLength: 3, longMsgRatio: 3 },
    tagline: {
      roast: "别人聊天，你发表论文。",
      warm: "你认真说话的样子，群里都记得。",
    },
    evidenceTemplate: "平均每条 {avgChars} 字，最长一条 {maxChars} 字。",
    image: "",
  },
  // ↓ 在这里增删原型。新增时复制上面任意一条改字段；
  //   记住：单一特质、名字字少、signals 来自可复算指标、两版 tagline。
];

// ── 判断逻辑骨架 ──────────────────────────────────────────────
// 输入 people: [{ id, displayName, signals: {信号名: 0..1}, raw: {原始计数…} }]
// 输出 Map<personId, { persona, score, runnersUp: [{persona, score}] }>
// 自定义点：权重（改原型 signals）、归一方式（在 ① 做）、分配策略（见下）。

export function scorePersona(person, persona) {
  let num = 0, den = 0;
  for (const [signal, weight] of Object.entries(persona.signals)) {
    const v = person.signals?.[signal];
    if (typeof v !== "number") continue; // 缺信号不惩罚、也不加分
    num += v * weight;
    den += weight;
  }
  return den === 0 ? 0 : num / den;
}

export function scoreAll(people, library = PERSONA_LIBRARY) {
  return people.map((person) => {
    const ranked = library
      .map((persona) => ({ persona, score: scorePersona(person, persona) }))
      .sort((a, b) => b.score - a.score);
    return { person, ranked };
  });
}

// 唯一分配：一人一原型、不撞车。
// 默认策略：按「最优与次优分差」从大到小贪心——分差大的人先锁定，
// 抢位输家自动落到其次优。可换全局最优指派，但结果须仍满足一人一特质，
// 且要输出每人前三候选供人工复核（用户问「为什么他是这个」时用）。
export function assignUnique(people, library = PERSONA_LIBRARY) {
  if (library.length < people.length) {
    throw new Error(`原型库只有 ${library.length} 个、人有 ${people.length} 个：先扩库，不许共用称号`);
  }
  const scored = scoreAll(people, library)
    .map(({ person, ranked }) => ({
      person,
      ranked,
      margin: (ranked[0]?.score ?? 0) - (ranked[1]?.score ?? 0),
    }))
    .sort((a, b) => b.margin - a.margin);

  const taken = new Set();
  const result = new Map();
  for (const { person, ranked } of scored) {
    const pick = ranked.find(({ persona }) => !taken.has(persona.id));
    taken.add(pick.persona.id);
    result.set(person.id, {
      persona: pick.persona,
      score: pick.score,
      runnersUp: ranked.filter((r) => r.persona.id !== pick.persona.id).slice(0, 2),
      // evidence 由调用方用 persona.evidenceTemplate + person.raw 填充，
      // 再附 1–2 句代表原话，写回该人的 JSON persona.evidence。
    });
  }
  return result;
}
