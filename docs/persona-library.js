/* 微信语聊人格库 v2（普适维度轴，可复用，未来做 skill 直接搬这个文件）
 * 原理（像 MBTI 一样普适）：四条互相独立的轴，每轴单独判定、互不绑死。
 *   轴1 表达长度 Length : Long 长句 / Short 短句        —— 平均句长
 *   轴2 符号习惯 Signal : Question 问号 / Laugh 哈哈 / Sticker 表情包 / Exclaim 感叹号
 *                          —— 各信号每千条速率归一化后取最突出者
 *   轴3 活跃时段 Clock  : Night 夜聊 / Morning 清晨 / Daytime 白天
 *                          —— 凌晨(0-5点)占比 / 5点占比
 *   轴4 话题偏好 Topic  : Cat 猫狗 / Heart 情感 / Work 工作 / Food 吃喝 / Music 音乐 / Screen 影视 / Money 消费 / Sport 运动 / Tech 数码
 *                          —— 话题命中条数居首者
 * 组合：四轴各取一词 = 四词英文全称，首字母 = 四字母代码（如 LQDW）。
 * 「深夜」和「问号」是两条轴：爱发问号的人可以是白天型，夜聊的人可以是哈哈型，任意组合都成立。
 * 每轴判定都带证据（条数/占比/原话），卡片展示证据链，判语不拍脑袋。
 * 用法：const r = matchPersona(personData); r.best = {code, abbr, zh, roast, axes[], evidence[]}
 * personData 字段约定见 persona-library.md；缺字段按 0 处理。
 */
(function (root) {
  'use strict';
  var clamp = function (v) { return Math.max(0, Math.min(1, v || 0)); };
  var r1 = function (v) { return Math.round(v * 10) / 10; };

  var TOPIC_WORD = {
    '猫狗宠物': ['Cat', '猫派'], '情感关系': ['Heart', '情感派'], '工作学习': ['Work', '工作派'],
    '吃喝': ['Food', '吃货派'], '音乐': ['Music', '音乐派'], '影视动漫': ['Screen', '追剧派'],
    '钱与消费': ['Money', '消费派'], '运动健康': ['Sport', '运动派'], '数码科技': ['Tech', '数码派'],
    '天气季节': ['Weather', '天气派']
  };
  /* 话题分类收紧规则（证据原话须真属该话题）：
   * - 「老师」多为群内尊称（怒了老师/拷老师/毛毛星老师…），不算工作学习；
   * - WBGG=伟博哥哥张伟博（南青/赞诗主唱），属音乐，不算情感关系；
   * - 「喜欢」+歌曲/食物/地点/照片、「猫妈妈」「妈妈酱」「宝宝」自称，不算情感关系；
   * - 比喻猫狗（猫鼠队/看狗叫/别的狗）、品牌名含公司（红茶公司），不算对应话题。
   * 证据校验不过就不展示原话，宁缺毋滥。 */
  var TOPIC_ALIAS = {};
  var EVIDENCE_REJECT = [];
  function validEvidence(topic, text) {
    if (!text) return false;
    if (topic !== '音乐' && /wbgg/i.test(text)) return false;
    return !EVIDENCE_REJECT.some(function (s) { return text.indexOf(s) >= 0; });
  }
  var SIGNAL = {
    Question: ['问号', '问号不要钱是吧？'], Laugh: ['哈哈', '你的笑点是焊死在群里了吗？'],
    Sticker: ['表情包', '打字是犯法吗？'], Exclaim: ['感叹号', '情绪浓度这么高，不累吗？']
  };

  function features(p) {
    p = p || {};
    var text = p.text || {}, night = p.night_info || {}, gn = p.goodnight || {};
    var topics = {};
    (p.topics || []).forEach(function (t) { topics[t.topic] = t.messages || 0; });
    var total = p.total || 0;
    return {
      volume: clamp(total / 13000), presence: clamp((p.active_days || 0) / 300),
      ghost: clamp(1 - (p.active_days || 0) / 300) * clamp(1 - total / 6000),
      night: clamp((night.share || 0) / 16), early: clamp(((p.hours || [])[5] || 0) / 250),
      longwinded: clamp(((text.avg_len || 0) - 5) / 6),
      question: clamp((text.single_question_count || 0) / 60),
      laugh: clamp(((p.haha || {}).whole_msg_count || 0) / 600),
      sticker: clamp(((p.stickers || {}).total || 0) / Math.max(total, 1) * 6),
      breaker: clamp(((p.break_silence || {}).count || 0) / 50),
      selftalk: clamp(((p.self_talk || {}).count || 0) / 30),
      goodnightLie: clamp((gn.continued_within_2h || 0) / 4),
      catdog: clamp((topics['猫狗宠物'] || 0) / 250), food: clamp((topics['吃喝'] || 0) / 150),
      work: clamp((topics['工作学习'] || 0) / 350), emotion: clamp((topics['情感关系'] || 0) / 250),
      music: clamp((topics['音乐'] || 0) / 120)
    };
  }

  /* 原话池：话题证据/深夜原话/节日原话/首末句/巅峰日代表句/短句榜，全部来自本人真实消息 */
  function quotePool(p) {
    var pool = [];
    var push = function (text, time) {
      text = String(text || '').trim();
      if (text && !/^\[(图片|表情包|视频|语音|文件|链接)\]$/.test(text))
        pool.push({ text: text, time: time || '' });
    };
    (p.topics || []).forEach(function (t) { (t.evidence || []).forEach(function (e) { push(e.text, e.time); }); });
    ((p.night_info || {}).cats2 || []).forEach(function (c) { (c.quotes || []).forEach(function (q) { push(q.text, q.time); }); });
    ((p.holiday_info || {}).items2 || []).forEach(function (h) { (h.quotes || []).forEach(function (q) { push(q.text, q.time); }); });
    if (p.first && p.first.self) push(p.first.self.text, p.first.self.time);
    if (p.last && p.last.self) push(p.last.self.text, p.last.self.time);
    ((p.peak_day || {}).representative || []).forEach(function (m) { push(m.text, m.time); });
    (p.short || []).forEach(function (s) { push(s.text, ''); });
    if (p.silence && p.silence.return_first) push(p.silence.return_first.text, p.silence.return_first.datetime);
    return pool;
  }
  function pickQuote(pool, pred, longest) {
    var c = pool.filter(pred || function () { return true; });
    if (!c.length) return '';
    c.sort(function (a, b) { return longest ? b.text.length - a.text.length : a.text.length - b.text.length; });
    var t = c[0].text;
    return t.length > 72 ? t.slice(0, 72) + '…' : t;
  }

  function axes(p) {
    p = p || {};
    var text = p.text || {}, night = p.night_info || {};
    var total = Math.max(p.total || 0, 1), perK = function (n) { return (n || 0) / total * 1000; };
    var pool = quotePool(p);

    /* 轴1 表达长度：平均句长 >=7.6 字/条为长句型（绝对阈值，不跟同群比） */
    var avg = text.avg_len || 0;
    var a1 = {
      axis: '表达长度', word: avg >= 7.6 ? 'Long' : 'Short', label: avg >= 7.6 ? '长句型' : '短句型',
      evidence: '平均 ' + r1(avg) + ' 字/条（阈值 7.6）· ' + (text.count || 0) + ' 条文本共 ' + (text.chars || 0) + ' 字',
      quote: avg >= 7.6
        ? pickQuote(pool, function (q) { return q.text.length >= 18; }, true) || pickQuote(pool, null, true)
        : pickQuote(pool, function (q) { return q.text.length <= 8 && !/哈{3,}/.test(q.text); }) || pickQuote(pool)
    };

    /* 轴2 符号习惯：四种信号速率各自归一化，取最突出者（与时段/话题无关） */
    var topSticker = ((p.stickers || {}).top5 || [])[0] || {};
    var sig = [
      { word: 'Question', score: Math.max(perK(text.single_question_count) / 10, perK(text.question_marks) / 25),
        evidence: '问号 ' + (text.question_marks || 0) + ' 个 · 单字「？」' + (text.single_question_count || 0) + ' 次（每千条 ' + r1(perK(text.single_question_count)) + ' 次单字问号）',
        quote: pickQuote(pool, function (q) { return q.text === '？' || q.text === '?'; }) || pickQuote(pool, function (q) { return /[？?]/.test(q.text) && q.text.length <= 30; }) },
      { word: 'Laugh', score: perK((p.haha || {}).whole_msg_count) / 40,
        evidence: '整条哈哈 ' + ((p.haha || {}).whole_msg_count || 0) + ' 条（每千条 ' + r1(perK((p.haha || {}).whole_msg_count)) + ' 条）· 最长一串 ' + ((p.haha || {}).longest_ha_anywhere || 0) + ' 个哈',
        quote: pickQuote(pool, function (q) { return /^哈+$/.test(q.text); }, true) || pickQuote(pool, function (q) { return /哈哈/.test(q.text); }) },
      { word: 'Sticker', score: ((p.stickers || {}).total || 0) / total * 100 / 15,
        evidence: '表情包 ' + ((p.stickers || {}).total || 0) + ' 个 · 占全部消息 ' + r1(((p.stickers || {}).total || 0) / total * 100) + '% · 用过 ' + ((p.stickers || {}).distinct || 0) + ' 种',
        quote: topSticker.count ? '最爱那张一年发了 ' + topSticker.count + ' 次（见最爱表情包段）' : '', quoteLabel: '例' },
      { word: 'Exclaim', score: perK(text.exclamation_marks) / 30,
        evidence: '感叹号 ' + (text.exclamation_marks || 0) + ' 个（每千条 ' + r1(perK(text.exclamation_marks)) + ' 个）',
        quote: pickQuote(pool, function (q) { return /[！!]/.test(q.text) && q.text.length <= 40; }) }
    ].sort(function (x, y) { return y.score - x.score; });
    var a2 = { axis: '符号习惯', word: sig[0].word, label: SIGNAL[sig[0].word][0] + '型', evidence: sig[0].evidence, quote: sig[0].quote || '', quoteLabel: sig[0].quoteLabel || '', score: r1(sig[0].score * 100) / 100 };

    /* 轴3 活跃时段：凌晨占比>=9% 夜聊；5点占比>=2% 清晨；否则白天 */
    var nightShare = night.share != null ? night.share : (p.night || 0) / total * 100;
    var h5 = (p.hours || [])[5] || 0, h5share = h5 / total * 100;
    var clock = nightShare >= 9 ? ['Night', '夜聊型'] : (h5share >= 2 ? ['Morning', '清晨型'] : ['Daytime', '白天型']);
    var hourOf = function (q) { var m = /(\d{1,2}):\d{2}/.exec(q.time || ''); return m ? +m[1] : -1; };
    var clockQuote = clock[0] === 'Night'
      ? pickQuote(pool, function (q) { var h = hourOf(q); return h >= 0 && h <= 5; })
      : clock[0] === 'Morning'
        ? pickQuote(pool, function (q) { return hourOf(q) === 5; })
        : pickQuote(pool, function (q) { var h = hourOf(q); return h >= 8 && h <= 18; });
    if (!clockQuote) { /* 深夜原话兜底（夜聊型）/任意原话兜底 */
      var nc = (night.cats2 || []).filter(function (c) { return c.quotes && c.quotes[0]; })[0];
      clockQuote = clock[0] === 'Night' && nc ? nc.quotes[0].text : pickQuote(pool);
    }
    var a3 = {
      axis: '活跃时段', word: clock[0], label: clock[1],
      evidence: '凌晨 0–5 点 ' + (night.total != null ? night.total : (p.night || 0)) + ' 条占 ' + r1(nightShare) + '% · 5 点 ' + h5 + ' 条 · 最爱 ' + ((p.peak_hour || {}).hour != null ? p.peak_hour.hour + ' 点（' + (p.peak_hour.count || 0) + ' 条）' : '—'),
      quote: clockQuote
    };

    /* 轴4 话题偏好：命中条数居首的话题（带原话证据） */
    var tops = (p.topics || []).slice().sort(function (x, y) { return (y.messages || 0) - (x.messages || 0); });
    var top = tops[0] || { topic: '情感关系', messages: 0 };
    var tw = TOPIC_WORD[top.topic] || ['Heart', '情感派'];
    var quote = ''; (top.evidence || []).forEach(function (e) { if (!quote && validEvidence(top.topic, e.text)) quote = e.text; });
    if (!quote) { /* 深夜话题榜同名类原话兜底 */
      (night.cats2 || []).forEach(function (c) {
        if (!quote && c.label && c.label.indexOf(top.topic.slice(0, 2)) >= 0 && c.quotes && c.quotes[0] && validEvidence(top.topic, c.quotes[0].text)) quote = c.quotes[0].text;
      });
    }
    var a4 = {
      axis: '话题偏好', word: tw[0], label: tw[1],
      evidence: '「' + top.topic + '」' + (top.messages || 0) + ' 次居首' + (tops[1] ? '（次席「' + tops[1].topic + '」' + tops[1].messages + ' 次）' : ''),
      quote: quote
    };
    return [a1, a2, a3, a4];
  }

  /* 特质原型库 v4（抽象名版）：先立大众都懂的人设，再做匹配；每个原型只讲一个特质，
   * 绝不兼顾拼盘。中文名、英文四词、缩写、小人图四者对齐，同一特质同图。
   * 某人「捧哏」配图致敬于谦老师的 MBTI 版小人（烫头+圆眼镜+长衫+折扇）。
   * 某人不用「早起者」，替代定名「打鸣的」。酒计数先剔人名「某人」。 */
  var ARCHETYPES = {
    drunk:   { zh: '酒鬼', code: 'Drunk Every Single Night', img: 'drunk.png', roast: '一天到晚喝酒，肝还好吗？' },
    shakespeare:{ zh: '莎翁', code: 'Shakespeare Writing Long Sentences', img: 'shakespeare.png', roast: '你是莎翁看多了吗？' },
    penggen: { zh: '捧哏', code: 'Crosstalk Sidekick Perfect Timing', img: 'penggen.png', roast: '逗哏还没说完，你已经接上了？' },
    question:{ zh: '问号人', code: 'Question Mark Human Being', img: 'question-collector.png', roast: '你本人就是个问号？' },
    rooster: { zh: '打鸣的', code: 'Rooster Crowing At Dawn', img: 'early-bird.png', roast: '鸡还没叫，你先叫了？' },
    cat:     { zh: '猫奴', code: 'Full Time Cat Servant', img: 'cat-servant.png', roast: '主子已阅，退下吧。' },
    atmosphere:{ zh: '气氛组', code: 'Atmosphere Crew Hype Leader', img: 'atmosphere.png', roast: '冷场？不存在的。' },
    screaming:{ zh: '尖叫鸡', code: 'Screaming Chicken Noise Machine', img: 'shock.png', roast: '有事没事先喊一嗓子？' },
    owl:     { zh: '猫头鹰', code: 'Night Owl Wide Awake', img: 'owl.png', roast: '白天装死，半夜精神？' },
    why:     { zh: '十万个为什么', code: 'Why Why Why Why', img: 'question-wholesale.png', roast: '什么都想问清楚？' },
    sticker: { zh: '表情包本包', code: 'Sticker First Words Later', img: 'sticker-first.png', roast: '打字是犯法吗？' },
    ghost:   { zh: '潜水艇', code: 'Silent Ghost Occasional Visitor', img: 'owl.png', roast: '你是在群里装了隐身插件吗？' }
  };
  function titleOf(p, ax) {
    var text = p.text || {}, total = Math.max(p.total || 0, 1);
    var alc = 0; ((p.night_info || {}).cats2 || []).forEach(function (c) { if (c.key === 'alcohol') alc = c.count || 0; });
    var q1 = text.single_question_count || 0;
    var wocao = (((p.phrases || {})['卧槽'] || {}).messages) || 0;
    var catImg = (p.cat_dog || {}).cat_images || 0;
    var nightShare = (p.night_info || {}).share != null ? p.night_info.share : (p.night || 0) / total * 100;
    var pick = function (key, evidence) { var a = ARCHETYPES[key]; return [a.zh, a.roast, evidence, a]; };
    if (alc >= 15) return pick('drunk', '凌晨聊酒 ' + alc + ' 次（已剔除人名某人）');
    if ((text.avg_len || 0) >= 10) return pick('shakespeare', '平均 ' + r1(text.avg_len) + ' 字/条 · 全年 ' + (text.chars || 0) + ' 字');
    if (((p.haha || {}).whole_msg_count || 0) / total * 1000 >= 60) return pick('penggen', '整条哈哈 ' + p.haha.whole_msg_count + ' 条 · 每千条 ' + r1((p.haha.whole_msg_count || 0) / total * 1000) + ' 条，接话从不冷场');
    if (q1 >= 100) return pick('question', '单字「？」' + q1 + ' 次，不问内容，纯质疑');
    if (((p.hours || [])[5] || 0) >= 150) return pick('rooster', '凌晨 5 点发了 ' + p.hours[5] + ' 条，别人还没醒你已开嗓');
    if (catImg >= 100) return pick('cat', '含猫图片 ' + catImg + ' 张 · 提猫 ' + ((p.cat_dog || {}).cat_mentions || 0) + ' 次');
    if (((p.break_silence || {}).count || 0) >= 50) return pick('atmosphere', '群冷场时第一个开口 ' + p.break_silence.count + ' 次');
    if (wocao >= 40) return pick('screaming', '「卧槽」说了 ' + wocao + ' 次，群里有事你先惊为敬');
    if (nightShare >= 12) return pick('owl', '凌晨 0–5 点占 ' + r1(nightShare) + '%，越夜越精神');
    if (((p.stickers || {}).total || 0) / total >= 0.2) return pick('sticker', '表情包 ' + p.stickers.total + ' 个占全部消息 ' + r1(p.stickers.total / total * 100) + '%');
    if ((p.active_days || 0) <= 90 && total <= 1000) return pick('ghost', '全年 ' + total + ' 条 · 活跃 ' + (p.active_days || 0) + ' 天');
    var clockZh = { Night: '夜聊', Morning: '清晨', Daytime: '白天' }[ax[2].word];
    var words = ax.map(function (a) { return a.word; });
    return [clockZh + SIGNAL[ax[1].word][0] + ax[3].label, SIGNAL[ax[1].word][1],
      ax[1].evidence + '；' + ax[2].evidence + '；' + ax[3].evidence,
      { code: words.join(' '), img: { Question: 'question-collector.png', Laugh: 'penggen.png', Sticker: 'sticker-first.png', Exclaim: 'shock.png' }[ax[1].word] }];
  }

  function matchPersona(p) {
    var ax = axes(p || {});
    var t = titleOf(p || {}, ax);
    var arch = t[3] || {};
    var best = {
      code: arch.code, abbr: arch.code.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase(),
      zh: t[0], roast: t[1], titleEvidence: t[2] || '', img: arch.img, axes: ax,
      evidence: ax.map(function (a) { return { axis: a.axis, label: a.label, word: a.word, evidence: a.evidence, quote: a.quote || '', quoteLabel: a.quoteLabel || '原话' }; })
    };
    return { best: best, candidates: [best], features: features(p), axes: ax };
  }

  var api = { ARCHETYPES: ARCHETYPES, TOPIC_ALIAS: TOPIC_ALIAS, validEvidence: validEvidence, AXES: ['表达长度', '符号习惯', '活跃时段', '话题偏好'], features: features, axes: axes, matchPersona: matchPersona };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PersonaLibrary = api;
})(typeof window !== 'undefined' ? window : globalThis);
