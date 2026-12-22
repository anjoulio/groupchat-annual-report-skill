
const $=s=>document.querySelector(s), chat=$('#chat');
const V='20261222t';
const BANNED=new Set();
const cleanWords=a=>(a||[]).filter(w=>{const t=String(w.word||w).toLowerCase();return !BANNED.has(t)&&![...BANNED].some(b=>t.includes(b.toLowerCase()))});
let userScrolledUp=false;
chat.addEventListener('scroll',()=>{userScrolledUp=chat.scrollHeight-chat.scrollTop-chat.clientHeight>240},{passive:true});
const ALIAS={'团子':'tuanzi','阿哲':'azhe','柠檬':'ningmeng','老白':'laobai','可乐':'kele'};
const META={
 tuanzi:{kw:'好家伙',kwNote:'全年说了 88 次',title:'年度晚安失信者',persona:'嘴上睡了，手上开聊',letter:'团子，明年说睡了就真睡。鸡翅可以明天再研究。'}
};
const CODE_BG={tuanzi:'#e6f7ec'};
const SCENE={
 tuanzi:{type:'晚安名场面',quote:'空气炸锅炸鸡翅，180度到底几分钟？',time:'2026-08-15 00:12',note:'前一晚 23:47 他刚说完「睡了」，25 分钟后回来研究鸡翅。论据：「睡了」说了 47 次，39 次两小时内又回来。'}
};

const RANKINGS=[['👑 话痨之王','柠檬','8,642 条'],['🌙 熬夜之王','团子','凌晨占 20%'],['❓ 问号之王','阿哲','单字？167 次'],['😂 哈哈之王','柠檬','整条哈哈 863'],['🎭 表情包之王','老白','842 个'],['🐱 猫图之王','可乐','116 张'],['📜 长句之王','老白','平均 11.1 字'],['🧊 冷场救星','米线','59 次'],['🙀 好家伙之王','团子','88 次'],['🌙 晚安失信王','团子','睡了 47 次']];
function personaOf(p){return window.PersonaLibrary?PersonaLibrary.matchPersona(p).best:{code:'Long Question Daytime Heart',abbr:'LQDH',zh:'白天问号情感派',roast:'',evidence:[]}}
function personaHtml(p,m,compact){
 const best=personaOf(p);
 const ev=(best.evidence||[]).map(e=>`<div class="persona-ev"><span>${esc(e.axis)} · ${esc(e.label)}</span><b>${esc(String(e.evidence).split('（')[0])}</b>${e.quote?`<i>${esc(e.quoteLabel||'原话')}「${esc(e.quote)}」</i>`:''}</div>`).join('');
 return `<div class="persona-abbr">${esc(best.abbr||best.code.split(' ').map(w=>w[0]).join(''))}</div>
 <div class="persona-full">${esc(best.code)}</div>
 <div class="persona-zh">${esc(best.zh)}</div>
 <div class="persona-roast">${esc(best.roast||'')}</div>
 ${compact?'':`<div class="persona-verdict">判语「${esc(m?m.persona:'')}」<span>论据：${esc(best.titleEvidence||'')}</span></div><div class="persona-evidence">${ev}</div>`}`;
}
function mbtiCard(p,m){
 return `<div class="rolecard" style="background:${CODE_BG[p.key]||'#fff6dd'}"><img class="mbti-img" src="assets/mbti/${personaOf(p).img||p.key+'.png'}?v=${V}" alt="" onerror="this.remove()">
 <div style="color:#888;font-size:13px">你的微信语聊人格是</div>
 ${personaHtml(p,m)}</div>`;
}
function fauxShot(p,q){
 return `<div class="fauxshot"><div class="faux-time">${esc(q.time||'')}</div><div class="faux-row"><div class="faux-bubble">${esc(q.text)}</div><img class="avatar" src="assets/avatars/${p.key}.jpg" onerror="this.style.visibility='hidden'"></div></div>`;
}
function finalCardHtml(p,m){
 const top=p.stickers&&p.stickers.top5&&p.stickers.top5[0];
 return `<div class="final-top"><img class="final-avatar" src="assets/avatars/${p.key}.jpg" onerror="this.style.visibility='hidden'">
  <div><div class="final-name">${esc(p.name)}</div><div class="final-sub">2026 群聊年度总结</div></div>
  <div class="final-kw">「${esc(m.kw)}」</div></div>
 ${p.key==='aqian'?'<div class="persona-zh" style="font-size:42px;margin:36px 0">不来聊天<br>你看啥呢</div>':`<img class="final-mbti" src="assets/mbti/${personaOf(p).img||p.key+'.png'}?v=${V}" alt="" onerror="this.remove()">
 <div class="final-persona-label">你的微信语聊人格是</div>
 ${personaHtml(p,m,true)}`}
 <div class="final-stats">
  <div><b>${fmt(p.total)}</b><span>条消息</span></div>
  <div><b>${p.active_days}</b><span>天在场</span></div>
  <div><b>第${p.rank}</b><span>全群排名</span></div>
  <div><b>${p.peak_hour.hour}点</b><span>最爱聊天</span></div>
 </div>
 <div class="final-award">🏆 ${esc(m.title)}<span>${esc(m.persona)}</span></div>
 <div class="final-letter"><div class="final-letter-to">💌 写给 2027 年的${esc(p.name)}</div><p>${esc(m.letter)}</p><div class="final-sign">—— 群聊年度总结</div></div>
 <div class="final-foot">群聊 2026 年度总结</div>`;
}
function addFinal(p,m){
 const r=el(`<div class="row full"><div class="finalcard" style="background:linear-gradient(165deg,${CODE_BG[p.key]||'#fff6dd'},#ffffff 72%)">${finalCardHtml(p,m)}</div></div>`);
 chat.appendChild(r);animate(r);confettiBurst();return r;
}

const NIGHT_PROFILE={
 tuanzi:{title:'说睡了又回来的夜聊主理人',read:'',close:'所以凌晨的你：嘴上说晚安，手上研究鸡翅。',dims:[]}
};

const BOOKS=[[3000,'孔乙己','kongyiji'],[9000,'狂人日记','kuangrenriji'],[15000,'药','yao'],[24000,'棋王','qiwang'],[30000,'妻妾成群','qiqiechengqun'],[36000,'小王子','xiaowangzi'],[43000,'变形记','bianxingji'],[50000,'老人与海','laorenyuhai'],[60000,'朝花夕拾','zhaohuaxishi'],[68000,'动物农场','dongwunongchang'],[76000,'了不起的盖茨比','gaicibi'],[85000,'城南旧事','chengnanjiushi'],[95000,'呐喊','nahan'],[120000,'活着','huozhe'],[200000,'骆驼祥子','luotuoxiangzi'],[250000,'围城','weicheng']];
let DATA=null,person=null,segments=[],segIdx=0,busy=false,started=false;
const fmt=n=>Number(n).toLocaleString('zh-CN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function scrollDown(force){if(userScrolledUp&&!force)return;requestAnimationFrame(()=>chat.scrollTo({top:chat.scrollHeight,behavior:'auto'}))}
function el(html){const d=document.createElement('div');d.innerHTML=html;return d.firstElementChild}
function animate(node){if(window.gsap)gsap.from(node,{y:14,opacity:0,duration:.45,ease:'power3.out'})}
function botAvatar(){return '<div class="avatar bot">总结</div>'}
const EXTRA_AVATARS={};
const AV_COLORS=['#07c160','#f59e0b','#3b82f6','#ec4899','#8b5cf6','#14b8a6','#f97316','#64748b'];
function initAvatar(name){let h=0;for(const c of name)h=(h*31+c.codePointAt(0))>>>0;return `<div class="avatar init" style="background:${AV_COLORS[h%AV_COLORS.length]}">${esc(name.slice(0,1))}</div>`}
function avatarFor(name,selfName,selfKey){
 if(name===selfName)return `<img class="avatar" src="assets/avatars/${selfKey}.jpg" onerror="this.outerHTML=initAvatar('${esc(name)}')">`;
 if(ALIAS[name])return `<img class="avatar" src="assets/avatars/${ALIAS[name]}.jpg" onerror="this.outerHTML=initAvatar('${esc(name)}')">`;
 if(EXTRA_AVATARS[name])return `<img class="avatar" src="assets/avatars/${EXTRA_AVATARS[name]}" onerror="this.outerHTML=initAvatar('${esc(name)}')">`;
 return initAvatar(name);
}
function addEvent(text,label='📌 当天在聊'){if(!text)return;const steps=String(text).split(/[。；]/).map(x=>x.trim()).filter(x=>x.length>3).slice(0,4);const icons=['🌅','💬','🔥','🌙'];const r=el(`<div class="row">${botAvatar()}<div class="eventcard"><div class="ev-title">${label}</div>${steps.map((x,i)=>`<div class="ev-step"><span>${icons[i]||'•'}</span><p>${esc(x)}</p></div>`).join('')}</div></div>`);chat.appendChild(r);animate(r)}
function statCard(p){
 return `<h3>📊 这一年的你</h3>
 <div style="text-align:center;padding:6px 0 2px"><div class="big" data-count="${p.total}" style="color:#07a050">${fmt(p.total)}</div><div style="font-size:12px;color:#888">条消息 · 全群 ${fmt(68420)} 条</div></div>
 <div class="statgrid">
  <div class="stat"><div class="v">${p.active_days} 天</div><div class="l">活跃天数</div><div class="meter"><i style="width:${p.active_share}%"></i></div><div class="l">占全年 ${p.active_share}%</div></div>
  <div class="stat"><div class="v">第 ${p.rank} 名</div><div class="l">全群发言排名</div><div class="l" style="margin-top:10px">贡献占比</div><div class="v" style="font-size:19px">${p.share}%</div></div>
  <div class="stat"><div class="v">${p.streak.days} 天</div><div class="l">最长连续打卡</div></div>
  <div class="stat"><div class="v">${Math.round(p.total/Math.max(p.active_days,1))} 条</div><div class="l">活跃日均发言</div></div>
 </div>`;
}
function addBot(html,cls=''){const r=el(`<div class="row">${botAvatar()}<div class="bubble ${cls}">${html}</div></div>`);chat.appendChild(r);animate(r);return r}
function addMe(text,avatarKey){const r=el(`<div class="row me"><img class="avatar" src="assets/avatars/${avatarKey}.jpg" onerror="this.style.visibility='hidden'"><div class="bubble">${esc(text)}</div></div>`);chat.appendChild(r);animate(r);return r}
function addSys(text,focus){const r=el(`<div class="sys ${focus?'focus':''}">${text}</div>`);chat.appendChild(r);animate(r)}
function addTime(t){const r=el(`<div class="time">${esc(t)}</div>`);chat.appendChild(r)}
function addCard(html,cls='card'){const r=el(`<div class="row">${botAvatar()}<div class="${cls}">${html}</div></div>`);chat.appendChild(r);animate(r);return r}
function replay(ctx,selfName,selfKey,highlightSelf=true){
 addTime(ctx.self.time);
 const all=[...ctx.before.map(m=>({...m})),{...ctx.self,_anchor:true},...ctx.after.map(m=>({...m}))];
 all.forEach(m=>{
  const isSelf=m._anchor||m.sender===selfName;
  if(m.sender==='[系统]')return;
  if(/^\[(图片|表情包|视频|语音|文件|链接)\]$/.test(String(m.text).trim()))return;
  const anchor=m._anchor&&highlightSelf;
  const body=`<div class="bubble ${anchor?'anchor':''}">${esc(m.text)}${anchor?'<span class="anchor-tag">这一条</span>':''}</div>`;
  const r=el(`<div class="row ${isSelf?'me':''}">${avatarFor(m.sender,selfName,selfKey)}<div class="msgwrap"><div class="msgname">${esc(m.sender)}</div>${body}</div></div>`);
  chat.appendChild(r);animate(r);
 });
}
function chart(id,option,h){setTimeout(()=>{const n=document.getElementById(id);if(!n||!window.echarts)return;const c=echarts.init(n);c.setOption(option);},60)}
function peakDayEvent(date){
   return '那天群里话题密集、接话不断，你是全程在场的主力之一。';
}
function weekdayName(i){return ['周一','周二','周三','周四','周五','周六','周日'][i]}
function buildSegments(p){
 const m=META[p.key],segs=[];
 const peakWeekday=p.weekday.indexOf(Math.max(...p.weekday));
 const book=BOOKS.reduce((best,b)=>Math.abs(Math.log(p.text.chars/b[0]))<Math.abs(Math.log(p.text.chars/best[0]))?b:best,BOOKS[0]);
 const bookRatio=p.text.chars/book[0];
 const bookTimes=bookRatio>0.85&&bookRatio<1.18?'一整':bookRatio.toFixed(2);
 if(p.key==='aqian'){
  segs.push(()=>{addCard(`<img src="assets/avatars/${p.key}.jpg"><div class="kw">不来聊天<br>你看啥呢</div><p>${p.name} · 2026 年度总结（整蛊版）</p>`,'cover');});
  segs.push(()=>{addBot('你的成绩单，短得令人发指 👇');addCard(statCard(p));addBot('别人是群聊股东，你是群聊游客。');countUp()});
  segs.push(()=>{addBot('你的开年第一句，现场重演 👇');replay(p.first,p.senderName||p.name,p.key);addEvent(p.first.event)});
  segs.push(()=>{addBot(`你最爱在 <b>${p.peak_hour.hour} 点</b> 冒泡，那个点发了 ${fmt(p.peak_hour.count)} 条。`);addBot('冒完就走，深藏功与名。')});
  segs.push(()=>{addBot(`表情包你发了 ${p.stickers.total} 个，最爱这个，发了 ${p.stickers.top5[0].count} 次：`);addCard(stickerHtml(p));});
  segs.push(()=>{addBot('全年你没有发过带「哈」的文本。');addBot('一次都没有。你的快乐，藏得很深。');});
  segs.push(()=>{const n=p.night_info;addBot(`凌晨你一共冒泡 ${n?n.total:39} 条，其中 17 条挤在 2 点。`);addBot('不来则已，一来就是后半夜。神出鬼没。')});
  segs.push(()=>{addBot('这些人最爱陪你聊天——虽然你不常来：');addCard(partnerHtml(p))});
  segs.push(()=>{addCard(`<div>🏆 年度颁奖</div><div class="t">${m.title}</div><p>获奖理由：${p.total} 条，${p.active_days} 天，潜得深，冒得准。</p>`,'award');confettiBurst()});
  segs.push(()=>{addBot('最后，一页收官 👇');addFinal(p,m);addSys('— 完 —')});
  return segs;
 }
 segs.push(()=>{addCard(`<img src="assets/avatars/${p.key}.jpg"><p style="opacity:.85">${p.name} · 2026 群聊年度总结</p><div class="cover-kw-label">你的年度关键词</div><div class="kw">「${m.kw}」</div><p class="cover-kw-note">${m.kwNote||''}</p>`,'cover');});
 segs.push(()=>{addBot('先看你的年度成绩单 👇');addCard(statCard(p));countUp()});
 segs.push(()=>{addBot('还记得你的开年第一句吗？现场重演 👇');replay(p.first,p.senderName||p.name,p.key);addEvent(p.first.event);});
 segs.push(()=>{addBot(`你与时间的关系：最爱 <b>${p.peak_hour.hour} 点</b> 聊天，这个点你发了 <b>${fmt(p.peak_hour.count)} 条</b>。最爱${weekdayName(peakWeekday)}。`);
  const periods=[['凌晨 0–6',p.hours.slice(0,6)],['上午 6–12',p.hours.slice(6,12)],['下午 12–18',p.hours.slice(12,18)],['晚上 18–24',p.hours.slice(18,24)]].map(([l,a])=>[l,a.reduce((x,y)=>x+y,0)]);
  const pmax=Math.max(...periods.map(x=>x[1]),1);
  addCard(`<h3>🕐 24 小时作息图</h3><div id="hours" class="chart"></div>
   <p style="font-size:13px;margin:4px 0 8px">峰值 <b style="color:#07a050">${p.peak_hour.hour} 点 · ${fmt(p.peak_hour.count)} 条</b>。</p>
   ${periods.map(([l,v])=>`<div class="bar-row"><span class="lb">${l}</span><div class="bar"><i style="width:${v/pmax*100}%"></i></div><b>${fmt(v)}</b><span style="color:#999;font-size:12px">${(v/p.total*100).toFixed(0)}%</span></div>`).join('')}
   <p class="note">周几最爱聊：${p.weekday.map((v,i)=>`${weekdayName(i)} ${fmt(v)}`).join(' · ')}</p>`);
  chart('hours',{tooltip:{formatter:q=>`${q.name} 点 · ${fmt(q.value)} 条`},grid:{left:36,right:8,top:26,bottom:24},
   xAxis:{type:'category',data:[...Array(24).keys()].map(h=>h+''),axisLabel:{interval:2,fontSize:10}},
   yAxis:{type:'value'},
   series:[{type:'bar',data:p.hours.map((v,h)=>({value:v,itemStyle:{color:h===p.peak_hour.hour?'#ff9800':'#07c160',borderRadius:[4,4,0,0]}})),
    markPoint:{data:[{coord:[p.peak_hour.hour,p.peak_hour.count],value:p.peak_hour.hour+'点 '+fmt(p.peak_hour.count)+'条'}],label:{fontSize:11,fontWeight:'bold'},itemStyle:{color:'#ff9800'}},
    animationDuration:900}]});
  addBot(p.peak_hour.hour>=17?'那个点你大概刚下班/吃完饭，手机一掏，群就热闹了。':'那个点你大概在摸鱼和认真生活之间反复横跳。');
  });
 segs.push(()=>{addBot(`你聊得最投入的一天是 <b>${p.peak_day.date}</b>，一个人发了 <b>${p.peak_day.count} 条</b>，那天全群 ${fmt(p.peak_day.group_total)} 条。`);
  if(p.peak_day.keywords?.length)addBot('那天你嘴里反复出现：'+cleanWords(p.peak_day.keywords).slice(0,4).map(k=>`「${esc(k.word)}」`).join(''));
  addBot('现场长这样：');const _gs=p.peak_day.group_sample;const _mid=Math.floor(_gs.length/2);const ctx={before:_gs.slice(0,_mid),self:p.peak_day.representative[0]||_gs[_mid],after:_gs.slice(_mid+1)};
  if(ctx.self)replay(ctx,p.senderName||p.name,p.key,false);
  addEvent(p.peak_day.event||peakDayEvent(p.peak_day.date),'📌 那天发生了什么');
  });
 segs.push(()=>{addBot(`你的巅峰月是 <b>${p.peak_month.month}</b>，发了 ${fmt(p.peak_month.count)} 条。`);
  addCard(`<h3>📈 月度走势</h3><div id="monthly" class="chart small"></div><div class="eggstrip">${p.haha&&p.haha.longest_ha_anywhere?`<span>😂 笑得最开心：一口气 ${p.haha.longest_ha_anywhere} 个哈</span>`:''}${p.break_silence&&p.break_silence.count?`<span>🧊 冷场第一个开口 ${p.break_silence.count} 次</span>`:''}${p.goodnight&&p.goodnight.count?`<span>🌙 说晚安 ${p.goodnight.count} 次${p.goodnight.continued_within_2h?`，${p.goodnight.continued_within_2h} 次又回来`:''}</span>`:''}${p.self_talk&&p.self_talk.count>=8?`<span>💬 一个人聊出群聊感 ${p.self_talk.count} 条</span>`:''}</div><p style="margin-top:8px">巅峰月关键词</p><div class="chips" style="margin-top:6px">${cleanWords(p.peak_month.keywords).map(k=>`<span class="chip">${esc(k.word)} ×${k.messages}</span>`).join('')}</div>`);
  chart('monthly',{tooltip:{trigger:'axis'},grid:{left:34,right:8,top:14,bottom:22},xAxis:{type:'category',data:p.monthly.map(x=>x.month.slice(5)+'月'),axisLabel:{fontSize:10}},yAxis:{type:'value'},series:[{type:'bar',data:p.monthly.map(x=>x.count),itemStyle:{color:'#07c160',borderRadius:[5,5,0,0]},animationDuration:900}]});
  });
 segs.push(()=>{addBot(`你的语言指纹：平均每条 ${p.text.avg_len} 个字，单个「？」${p.text.single_question_count} 次。`);
  const wm=new Map();
  const addW=(w,n)=>{w=String(w||'').trim();if(!w||!n)return;if(/^哈+$/.test(w))w='哈哈';if(w.startsWith('@')||/^\[/.test(w))return;wm.set(w,Math.max(wm.get(w)||0,n))};
  (p.distinctive||[]).forEach(w=>addW(w.word,w.messages));
  (p.short||[]).forEach(w=>addW(w.text,w.count));
  Object.entries(p.phrases||{}).forEach(([w,v])=>addW(w,v.messages));
  addW('？',p.text.single_question_count);addW('哈哈',p.haha?p.haha.whole_msg_count:0);
  const words=cleanWords([...wm].map(([word,messages])=>({word,messages}))).sort((a,b)=>b.messages-a.messages).slice(0,18);
  addCard(`<h3>🖋 专属词汇</h3><div id="wc" class="wordcloud"></div><div class="chips">${words.slice(0,10).map(w=>`<span class="chip">${esc(w.word)} ×${w.messages}</span>`).join('')}</div>`);
  setTimeout(()=>{const n=document.getElementById('wc');if(!n||!window.WordCloud)return;const max=Math.max(...words.map(w=>w.messages),1);const list=words.slice(0,14).map(w=>[w.word,Math.round(13+29*Math.sqrt(w.messages/max))]);WordCloud(n,{list,gridSize:6,weightFactor:1,minSize:12,shrinkToFit:true,drawOutOfBound:false,ellipticity:.78,shuffle:false,color:(w,s)=>s>=34?'#ff9800':s>=24?'#07c160':'#333',backgroundColor:'transparent',rotateRatio:0})},80);
  addCard(`<div class="bookcard"><img src="assets/books/${book[2]}.jpg?v=${V}" alt="《${book[1]}》" onerror="this.outerHTML='<div class=bookcover>${book[1]}</div>'"><div><div style="font-size:12px;color:#b07d3c">你打的字，够出一本书</div><div class="bt">《${book[1]}》</div><p>全年 <b class="big" style="color:#07a050">${fmt(p.text.chars)}</b> 字</p><p>≈ <b>${bookTimes} 部</b>这本书</p></div></div>`);
  });
segs.push(()=>{addBot('这一年，你最常聊这些 👇');
  addCard(`<h3>你最常聊的</h3>${p.topics.map((t,i)=>`<div class="topic-row">
    <div class="topic-rank">${i+1}</div>
    <div style="flex:1;min-width:0"><b>${esc(t.topic)}</b> <span style="color:#07a050;font-weight:700">${t.messages} 次</span>
    ${(t.evidence||[]).slice(0,1).map(q=>`<div class="fauxshot"><div class="faux-time">${esc(q.time)}</div><div class="faux-row"><div class="faux-bubble">${esc(q.text)}</div><img class="avatar" src="assets/avatars/${p.key}.jpg" onerror="this.style.visibility='hidden'"></div></div>`).join('')}
    </div></div>`).join('')}`);
  });
 segs.push(()=>{addBot('猫猫狗狗专场 🐱🐶');addCard(catDogHtml(p))});
 segs.push(()=>{addBot(`你发了 ${fmt(p.stickers.total)} 个表情包，用过 ${p.stickers.distinct} 种。最爱的是这个，发了 <b>${p.stickers.top5[0].count} 次</b>：`);
  addCard(stickerHtml(p));
  
  });
 segs.push(()=>{const sc=SCENE[p.key];
  if(sc){addBot('金句吐槽专场 🔥');addCard(`<div class="scenecard"><div class="scene-type">🔥 ${esc(sc.type)}</div><div class="scene-before"><span>前因</span>${esc(sc.note.split('论据')[0])}</div>${fauxShot(p,{time:sc.time,text:sc.quote})}<div class="scene-after"><span>后果</span>这一句当年最炸，群里当场接话刷屏。${sc.note.includes('论据')?'论据：'+esc(sc.note.split('论据：')[1]||sc.note.split('论据')[1]||''):''}</div><div class="cd-egg">🎁 彩蛋：这句建议裱起来，明年群庆朗诵。</div></div>`);}
  });
 segs.push(()=>{addBot('你最喜欢参与谁的话题？这些人最爱陪你聊天：');addCard(partnerHtml(p));
  addBot('谁跟谁最能聊，一眼看穿。')});
 segs.push(()=>{const n=p.night_info;if(!n){addBot(`凌晨 0–6 点，你发了 <b>${fmt(p.night)} 条</b>。`);return}
  const prof=NIGHT_PROFILE[p.key]||{title:n.label,close:''};
  const cats=(n.cats2||[]).filter(c=>c.count>0);
  const top=cats.slice(0,5), emo=cats.find(c=>c.key==='emo_insomnia');
  const maxTop=top.length?top[0].count:1;
  addBot('深夜专场 🌙');
  addCard(`<div class="nightcard">
   <div class="night-head"><span>🌙</span><div><div class="big">${fmt(n.total)} 条</div><p>凌晨 0–6 点 · 占你全年 ${n.share}% · 其中文本 ${fmt(n.text_total||0)} 条</p><p>九人里排第 ${n.rank_total} · 占比排第 ${n.rank_share}</p></div></div>
   <div class="night-profile">${esc(prof.title)}</div>
   <p class="night-read">凌晨文本里你聊得最多的是${top.slice(0,3).map(c=>`<b>${esc(c.label)} ${c.count} 条</b>`).join('、')}${emo?`；emo/失眠只有 ${emo.count} 条`:'；emo/失眠 0 条'}。所以你的深夜主要在聊这些，不是凭感觉猜的。</p>
   <div class="night-dims">${top.map(c=>`<div class="night-dim"><span>${esc(c.label)}</span><div class="bar"><i style="width:${Math.round(c.count/maxTop*100)}%"></i></div><b>${c.count}</b><small>占凌晨文本 ${c.pct}% · 九人第 ${c.rank}${c.quotes&&c.quotes[0]?` · 「${esc(c.quotes[0].text)}」`:''}</small></div>`).join('')||'<p class="night-read">凌晨文本太少，聊什么都构不成规律。</p>'}</div>
   <div class="night-hours">${n.hours.map((v,i)=>`<div><div class="nh-bar"><i style="height:${Math.max(4,v/Math.max(...n.hours)*100)}%"></i></div><b>${v}</b><span>${i}点</span></div>`).join('')}</div>
   <div class="statgrid">
    <div class="stat"><div class="v">${n.active_nights} 夜</div><div class="l">凌晨出现过的夜晚</div></div>
    <div class="stat"><div class="v">${n.after2} 条</div><div class="l">2 点以后还没睡</div></div>
    <div class="stat"><div class="v">${n.deep} 条</div><div class="l">3–5 点真·后半夜</div></div>
    <div class="stat"><div class="v">${n.peak_hour.hour} 点</div><div class="l">最活跃的深夜时刻 · ${n.peak_hour.count} 条</div></div>
   </div></div>`,'card nightwrap')});
 segs.push(()=>{const n=p.night_info;if(!n||!n.cats2)return;
  const prof=NIGHT_PROFILE[p.key]||{close:''};
  const cats=n.cats2.filter(c=>c.count>0);
  if(cats.length<2)return;
  addBot('凌晨你都在聊这些 👇');
  addCard(`<div class="nightcard"><h3 style="color:#ffd66e">🌙 深夜话题榜</h3>
   ${cats.map(c=>`<div class="night-cat"><span>${esc(c.label)}</span><div class="bar"><i style="width:${Math.round(c.count/cats[0].count*100)}%"></i></div><b>${c.count}</b></div>`).join('')}
   ${cats.slice(0,2).map(c=>c.quotes&&c.quotes[0]?`<p class="night-read" style="margin-top:12px">${esc(c.label)}原话 👇</p>${fauxShot(p,c.quotes[0])}`:'').join('')}
   <p class="night-read">${esc(prof.close)}</p>
  </div>`,'card nightwrap')});
 segs.push(()=>{const h=p.holiday_info;if(!h||!h.items2||!h.items2.length)return;
  addBot('节日里的你 🎉');
  addCard(`<h3>🎉 节日原话</h3>
  <div class="holidays">${h.items2.map(x=>`<div class="holiday"><span>${esc(x.name)}</span>${(x.quotes||[]).map(q=>fauxShot(p,q)).join('')||'<p>聊到了，没留下原话。</p>'}</div>`).join('')}</div>`)});
 segs.push(()=>{addBot('你的微信语聊人格 👇');const r=el(`<div class="row">${botAvatar()}${mbtiCard(p,m)}</div>`);chat.appendChild(r);animate(r)});
 segs.push(()=>{addBot('群内封神榜 🏆');addCard(`<h3>🏆 2026 群内封神榜</h3>${RANKINGS.map(r=>`<div class="rank-row ${r[1]===p.senderName||r[1]===p.name?'me-rank':''}"><span>${r[0]}</span><b>${r[1]}</b><i>${r[2]}</i>${r[1]===p.senderName||r[1]===p.name?'<em>就是你！</em>':''}</div>`).join('')}`)});
 segs.push(()=>{addCard(`<div>🏆 年度颁奖典礼</div><div class="t">${m.title}</div><p>获奖理由：${fmt(p.total)} 条 · ${p.active_days} 天</p><p>论据：${esc(personaOf(p).titleEvidence||m.persona)}</p><p style="margin-top:8px;color:#8a6d00">颁奖词：实至名归，别谦虚。</p>`,'award');confettiBurst()});
 segs.push(()=>{addBot('最后，一页收官 👇');addFinal(p,m);addSys('— 完 —')});
 return segs;
}

function catDogHtml(p){
 const c=p.cat_dog||{},ci=c.cat_images||0,di=c.dog_images||0,cm=c.cat_mentions||0,dm=c.dog_mentions||0;
 if(p.key==='penguin')return `<div class="catdog penguin"><div class="cd-title">🦜 花鸟鱼虫之王</div><div class="cd-big">猫图 ${ci} 张</div><p>提猫 ${cm} 次 · 含狗图片 ${di} 张 · 提狗 ${dm} 次</p><p class="cd-line">别人养猫，你是开动物园的。玄凤鹦鹉是家人，猫是老板，群是你的每日汇报群。</p><p class="cd-egg">猫、狗、鸟：我全都要。</p></div>`;
 if(!ci&&!di&&!cm&&!dm)return `<div class="catdog"><div class="cd-title">🐱🐶 猫狗专场</div><div class="cd-big">查无猫狗</div><p class="cd-line">全年没提猫没提狗。你是群里罕见的无宠人士。</p></div>`;
 const catWin=(ci+cm)>=(di+dm);
 const title=catWin?(ci>=80?'🐱 猫图批发商':cm>=100?'🐱 猫奴':'🐱 猫派代表'):(di>=50?'🐶 狗图大户':dm>=40?'🐶 狗奴':'🐶 狗派代表');
 const egg=catWin?'<p class="cd-egg">主子已阅，退下吧。</p>':`<div class="cd-egg cd-yuumi"><img src="assets/misc/yuumi.jpg?v=${V}" alt="悠米"><span>更喜欢狗是吗？</span></div>`;
 return `<div class="catdog"><div class="cd-title">${title}</div>
 <div class="cd-grid"><div><b>${ci}</b><span>含猫图片</span></div><div><b>${di}</b><span>含狗图片</span></div><div><b>${cm}</b><span>提猫次数</span></div><div><b>${dm}</b><span>提狗次数</span></div></div>
 <p class="cd-line">${catWin?'猫赢了。嘴上可能不承认，相册和聊天记录已经招了。':'狗赢了。猫派在群里声势浩大，你一个人守住了狗派的尊严。'}</p>
 ${egg}</div>`;
}
function stickerHtml(p){return `<h3>😂 最爱表情包 Top 5</h3><div class="stickers">${p.stickers.top5.map((s,i)=>`<div><img src="${s.file}?v=${V}" loading="lazy" onerror="this.parentElement.style.display='none'"><div>#${i+1} ×${s.count}</div></div>`).join('')}</div><p class="note">全年共发 ${fmt(p.stickers.total)} 个 · 用过 ${p.stickers.distinct} 种</p>`}
function partnerHtml(p){return `<h3>🤝 聊天搭子</h3>${p.partners.map(a=>`<div class="partner">${a.key?`<img src="assets/avatars/${a.key}.jpg">`:'<div class="avatar"></div>'}<div><div class="n">${esc(a.name.replace(' 0415',''))}</div><div class="d">你接对方 ${fmt(a.i_after_them)} 次 · 对方接你 ${fmt(a.they_after_me)} 次</div></div></div>`).join('')}`}
function posterHtml(p,m){return `<p style="opacity:.7">${p.name} · 2026</p><div class="big">${fmt(p.total)} 条</div><p>${p.active_days} 天在场 · 全群第 ${p.rank} · 关键词「${m.kw}」</p><p style="margin-top:10px">🏆 ${m.title}</p><p style="opacity:.6;font-size:12px;margin-top:12px">群聊 2026 年度总结</p>`}
function addLetter(p,m){const r=el(`<div class="row">${botAvatar()}<div class="lettercard"><div class="to">💌 写给 2027 年的${esc(p.name)}</div><div>${esc(m.letter)}</div><div class="sign">—— 群聊年度总结</div></div></div>`);chat.appendChild(r);animate(r)}
function confettiBurst(){if(window.confetti)setTimeout(()=>confetti({particleCount:110,spread:75,origin:{y:.65}}),250)}
function countUp(){document.querySelectorAll('[data-count]').forEach(n=>{const target=+n.dataset.count;if(window.gsap){const o={v:0};gsap.to(o,{v:target,duration:1.1,ease:'power2.out',onUpdate:()=>n.textContent=fmt(Math.round(o.v))})}})}
const AUTO=new URLSearchParams(location.search).has('auto');
async function typing(ms=550){if(AUTO)ms=0;$('#subtitle').textContent='对方正在输入…';const r=el(`<div class="row">${botAvatar()}<div class="bubble typing"><i></i><i></i><i></i></div></div>`);chat.appendChild(r);requestAnimationFrame(()=>chat.scrollTo({top:r.offsetTop-12,behavior:'smooth'}));await new Promise(res=>setTimeout(res,matchMedia('(prefers-reduced-motion: reduce)').matches?60:ms));r.remove();$('#subtitle').textContent=''}
let segEndY=0;
async function nextSegment(){
 if(!started||busy||segIdx>=segments.length)return;
 // 长段还没读完：先往下翻一屏，读完再出下一段
 if(segEndY&&chat.scrollTop+chat.clientHeight<segEndY-48){
  chat.scrollBy({top:Math.round(chat.clientHeight*0.85),behavior:'smooth'});return;
 }
 busy=true;await typing(420+Math.random()*380);
 const startIdx=chat.children.length;
 segments[segIdx++]();
 $('#progress').style.width=(segIdx/segments.length*100)+'%';
 if(segIdx>=segments.length)$('#hint').textContent='看完了，截图留念吧 📸';
 busy=false;
 // 新段从顶部开始读，不跳底部
 const first=chat.children[startIdx];
 if(first)requestAnimationFrame(()=>chat.scrollTo({top:Math.max(0,first.offsetTop-12),behavior:'smooth'}));
 segEndY=chat.scrollHeight;
 setTimeout(()=>{segEndY=chat.scrollHeight},450);
}
let pendingKey=null,pendingTyped='';
async function startPerson(key,typed,display,skipAdd){
 person={...DATA.people[key]};person.senderName=DATA.people[key].name;
 if(display)person.name=display;
 segments=buildSegments(person);segIdx=0;started=true;
 if(!skipAdd)addMe(typed,key);$('#nameInput').value='';$('#nameInput').placeholder='点一下继续';$('#nameInput').disabled=true;$('#sendBtn').disabled=true;$('#sendBtn').style.opacity=.4;
 await typing(650);
 addBot(`好，<b>${esc(person.name)}</b>，就这么叫你。`);
 addBot('你这一年，我都记着呢。一句一句说给你听，点一下我继续。');
 addSys('👆 点屏幕任意处，下一段');
 segEndY=chat.scrollHeight;setTimeout(()=>{segEndY=chat.scrollHeight},450);
}
async function handleSend(){
 const v=$('#nameInput').value.trim();if(!v||started)return;
 if(pendingKey){
  const key=pendingKey,typed=pendingTyped;pendingKey=null;
  addMe(v,key);$('#nameInput').value='';
  await typing(450);
  startPerson(key,typed,v===typed?'':v,true);
  return;
 }
 const key=ALIAS[v]||ALIAS[v.toLowerCase()];
 if(!key){addMe(v,'tuanzi');$('#nameInput').value='';await typing(500);addBot('查无此人。你是不是打错了？试试：团子。');return}
 pendingKey=key;pendingTyped=v;
 addMe(v,key);$('#nameInput').value='';
 $('#nameInput').placeholder='想在报告里叫什么？';
 await typing(550);
 addBot(`认出来了，<b>${esc(DATA.people[key].name)}</b>。`);
 addBot('最后一个问题：你想在报告里叫什么？随便起，发送就行。不想改就再发一次你的名字。');
}
$('#sendBtn').onclick=e=>{e.stopPropagation();handleSend()};
$('#nameInput').addEventListener('keydown',e=>{if(e.key==='Enter')handleSend()});
document.addEventListener('click',e=>{if(e.target.closest('#inputbar')||e.target.closest('canvas'))return;nextSegment()});
(async()=>{
 const q=new URLSearchParams(location.search);
 const token=q.get('u')||'demo';
 addTime('2026年12月21日 晚上');
 if(!token){
  await typing(600);addBot('这是专属链接版。');
  addBot('请用发给你的那个链接打开，里面只有你自己的 2026。');
  $('#hint').textContent='请用专属链接打开';
  $('#nameInput').disabled=true;$('#sendBtn').disabled=true;
  return;
 }
 try{DATA=await (await fetch('data/'+encodeURIComponent(token)+'.json?v='+V)).json()}
 catch(e){addBot('链接好像不对，找发你链接的人确认一下。');return}
 const key=Object.keys(DATA.people)[0];
 pendingKey=key;pendingTyped=DATA.people[key].name;
 await typing(700);
 addBot(`<b>${esc(DATA.people[key].name)}</b>，等你好久了。`);
 addSys('演示版 · 人物与数据均为虚构，界面为真实程序');
 addBot('开始之前：你想在报告里叫什么？随便起，发送就行。不想改就发你的名字。');
 $('#hint').textContent='在下面输入你想叫的名字，点发送';
 $('#nameInput').placeholder='想在报告里叫什么？';
 $('#nameInput').focus();
})();
