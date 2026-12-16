'use strict';
/* ---------- 课程解析 ---------- */
const LANGS={es:{name:'西班牙语',tts:'es-ES',sound:'发音'},ja:{name:'日语',tts:'ja-JP',sound:'五十音'},fr:{name:'法语',tts:'fr-FR',sound:'发音'}};
const ART={es:/^(el|la|los|las) /,fr:/^(le |la |les |l')/};
const K1='かきくけこがぎぐげごさしすせそざじずぜぞたちつてとだぢづでどなにぬねのはひふへほばびぶべぼぱぴぷぺぽまみむめもやゆよらりるれろわをんあいうえおっぁぃぅぇぉ';
const R1='ka ki ku ke ko ga gi gu ge go sa shi su se so za ji zu ze zo ta chi tsu te to da ji zu de do na ni nu ne no ha hi fu he ho ba bi bu be bo pa pi pu pe po ma mi mu me mo ya yu yo ra ri ru re ro wa o n a i u e o * a i u e o'.split(' ');
const RO={};[...K1].forEach((k,i)=>RO[k]=R1[i]);
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const kata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
function romaji(k){
  if(k==='こんにちは')return 'konnichiwa'; if(k==='こんばんは')return 'konbanwa';
  let o='',dbl=false;const s=hira(k);
  for(let i=0;i<s.length;i++){
    const c=s[i],y='ゃゅょ'.indexOf(s[i+1]||' ');
    if(c==='ー'){o+=o.slice(-1);continue}
    if(c==='っ'){dbl=true;continue}
    let r=RO[c];if(r===undefined){o+=c;continue}
    const sv='ぁぃぅぇぉ'.indexOf(s[i+1]||' ');
    if(sv>=0&&'ふてでうちしじ'.includes(c)){r=({う:'w',て:'t',で:'d'}[c]||r.slice(0,-1))+'aiueo'[sv];i++;if(dbl){r=r[0]+r;dbl=false}o+=r;continue}
    if(y>=0){const st=r.slice(0,-1);r=(/(sh|ch|j)$/.test(st)?st:st+'y')+'auo'[y];i++}
    if(dbl){r=(r.startsWith('ch')?'t':r[0])+r;dbl=false}
    o+=r;
  }
  return o;
}
const jaSplit=t=>{const m=t.match(/^([^\[]+)\[([^\]]+)\]$/);return m?{s:m[1],r:m[2]}:{s:t,r:t}};
const stripP=s=>s.replace(/[¿?¡!.,;:。、？！]/g,'').trim();
function parse(lang,txt){
  const units=[];let u;
  for(const line of txt.split('\n')){
    const l=line.trim();if(!l)continue;
    if(l[0]==='#'){const [n,zh]=l.slice(2).split('|');u={i:units.length,n,zh,words:[],sents:[],gram:[],gt:''};units.push(u)}
    else if(l[0]==='!')u.gt=l.slice(2);
    else if(l[0]==='-')u.gram.push({p:l.slice(2)});
    else if(l[0]==='|')u.gram.push({row:l.slice(1).split('|').map(x=>x.trim())});
    else if(l[0]==='>'){
      const [n,zh,alt]=l.slice(2).split(' = ');
      const toks=n.split(' ').map(stripP2).filter(x=>x.s);
      u.sents.push({kind:'sent',lang,n,zh,toks,u:u.i,alts:alt?alt.split(' / ').map(flat):[]});
    }else{
      const [raw,zh,en,g]=l.split(';');u.words.push(mkWord(lang,raw,zh,en,g,u.i));
    }
  }
  return units;
}
function mkWord(lang,raw,zh,en,g,ui){
      const w={kind:'word',lang,raw,zh,en,u:ui};
      if(lang==='ja'){w.s=raw.replace(/\[[^\]]+\]/g,'');w.r=raw.replace(/[一-龯々]+\[([^\]]+)\]/g,'$1')}
      else{w.s=w.r=raw;const m=raw.match(ART[lang]);w.art=m?m[0]:'';
        w.g=g||(m?({el:'m',los:'m',le:'m',la:'f',las:'f'})[m[1].trim()]:'')||''}
      w.id=w.s;return w;
}
function stripP2(t){const j=jaSplit(t.replace(/[。、]$/,''));return {s:stripP(j.s),r:stripP(j.r)}}
const flat=s=>stripP(s).toLowerCase().replace(/[\s]/g,'').replace(/’/g,"'");
const STAGES=[['入门',0,12],['基础',12,30],['进阶',30,48]];
const stageOf=i=>STAGES.findIndex(x=>i<x[2]);
const ORD={es:0,fr:1,ja:2};
function parseMore(lang,units){
  const k=ORD[lang];let u;
  for(const line of window.MORE_WORDS.split('\n')){const l=line.trim();if(!l)continue;const b=l.slice(2);
    if(l[0]==='#'){const f=b.split('|');u={i:units.length,n:f[1+k],zh:f[0],words:[],sents:[],gram:[],gt:''};units.push(u)}
    else if(l[0]==='>'){const f=b.split(' = '),n=f[1+k];u.sents.push({kind:'sent',lang,n,zh:lang==='ja'?f[0].replace('（女性说）',''):f[0],toks:n.split(' ').map(stripP2).filter(x=>x.s),u:u.i,alts:[]})}
    else{const f=l.split(';');u.words.push(mkWord(lang,...(m=>[m[1],f[0],f[1],m[2]])(f[2+k].match(/^(.*?)(?::([mf]))?$/)),u.i))}
  }
  return units;
}
function parseD(){
  const out=[];let d;
  for(const line of window.DIALOGS.split('\n')){const l=line.trim();if(!l)continue;const b=l.slice(2);
    if(l[0]==='@'){const [id,n,sub]=b.split('|');d={i:out.length,id,n,sub,lines:[]};out.push(d)}
    else{const f=b.split(' = ');d.lines.push({who:l[0],zh:f[0],es:f[1],fr:f[2],ja:f[3]})}}
  return out;
}
const D=parseD();
function parseG(lang,txt){
  const out=[];let t;
  for(const line of txt.split('\n')){const l=line.trim();if(!l)continue;const b=l.slice(2);
    if(l[0]==='@'){const [id,n,sub]=b.split('|');t={i:out.length,id,n,sub,lang,p:[],rows:[],ex:[],bad:[],qs:[]};out.push(t)}
    else if(l[0]==='-')t.p.push(b);
    else if(l[0]==='|')t.rows.push(l.slice(1).split('|').map(x=>x.trim()));
    else if(l[0]==='*'){const [n,zh]=b.split(' = ');t.ex.push({n,zh})}
    else if(l[0]==='x'){const [a,c,why]=b.split(' = ');t.bad.push({a,c,why})}
    else if(l[0]==='?'){const [n,zh,o,why]=b.split(' = ');const a=o.split(' / ');t.qs.push({n,zh,right:a[0],o:a,why,g:t})}
  }
  return out;
}
const G={es:parseG('es',window.GRAM_ES),ja:parseG('ja',window.GRAM_JA),fr:parseG('fr',window.GRAM_FR)};
const C={};for(const l of ['es','ja','fr'])C[l]=parseMore(l,parse(l,window['COURSE_'+l.toUpperCase()]));
const V={es:window.VERBS_ES,ja:window.VERBS_JA,fr:window.VERBS_FR};
const AW={};const allWords=l=>AW[l]=AW[l]||C[l].flatMap(u=>u.words);

/* ---------- 进度 ---------- */
const KEY='language-study-app-v1';
const fresh=()=>({lang:'es',w:{es:{},ja:{},fr:{}},k:{},g:{},c:{},days:{},set:{accent:'es-ES',rate:.9,romaji:true,auto:true}});
function merge(d){const f=fresh();if(!d||typeof d!=='object'||!d.w)return null;
  const o={...f,...d,w:{...f.w,...d.w},set:{...f.set,...d.set}};if(!LANGS[o.lang])o.lang='es';return o}
let S;try{S=merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}S=S||fresh();
let saveWarned=false;
const save=()=>{cloudSave();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!saveWarned){saveWarned=true;toast('这个浏览器没能保存进度，请不要用无痕模式')}}};
/* ---------- 在 Claude 里打开时：进度存到账号，多设备同步 ---------- */
const inClaude=!!(window.claude&&window.claude.use);
let cloud=null,cloudState='',cloudReady=false,cloudT=0,cloudBusy=false,cloudAgain=false,lastJSON='',ctts=null;
// 两份进度合并：每个词取最近一次练习的记录
// 存到账号前压缩：{l,d,t} 写成数组，时间取整到秒，词多了也放得下
function pack(x){const o={...x,v:2,w:{}};for(const l in x.w){o.w[l]={};for(const k in x.w[l]){const r=x.w[l][k];o.w[l][k]=[r.l,r.d,Math.floor((r.t||0)/1000)]}}return JSON.stringify(o)}
function unpack(j){const o=JSON.parse(j);if(o&&o.w)for(const l in o.w)for(const k in o.w[l]){const r=o.w[l][k];if(Array.isArray(r))o.w[l][k]={l:r[0],d:r[1],t:r[2]*1000}}return o}
function combine(a,b){
  const o=merge(JSON.parse(JSON.stringify(a)));
  for(const l in b.w)for(const k in b.w[l]){const x=o.w[l]&&o.w[l][k],y=b.w[l][k];if(o.w[l]&&(!x||(y.t||0)>(x.t||0)))o.w[l][k]=y}
  for(const f of ['g','c'])for(const k in b[f]||{}){const x=o[f][k],y=b[f][k];if(!x||(y.t||0)>(x.t||0))o[f][k]=y}
  for(const f of ['k','days'])for(const k in b[f])o[f][k]=Math.max(o[f][k]||0,b[f][k]);
  return o;
}
function cloudSave(){if(!cloudReady)return;clearTimeout(cloudT);cloudT=setTimeout(cloudPush,1500)}
async function cloudPush(){
  if(cloudBusy){cloudAgain=true;return}
  const j=pack(S);if(j===lastJSON)return;cloudBusy=true;
  try{await cloud.set({json:j});lastJSON=j;cloudState='ok'}catch(e){cloudState='err'}
  cloudBusy=false;if(cloudAgain){cloudAgain=false;cloudPush()}
}
async function connect(){
  window.claude.use('tts').then(t=>{ctts=t}).catch(()=>{});
  try{
    const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
    const id=db&&user&&await user.id();if(!id){cloudState='none';return}
    cloud=db.doc('data/users/'+id+'/progress');
    cloud.onSnapshot(sn=>{
      if(sn.metadata&&sn.metadata.fromCache)return;
      let n=null;if(sn.exists)try{const j=sn.data().json;if(j===lastJSON){return}n=merge(unpack(j));lastJSON=j}catch(e){}
      const first=!cloudReady;cloudReady=true;cloudState='ok';
      if(n){const keep={lang:S.lang,set:S.set};S=combine(S,n);if(!first)Object.assign(S,keep);else{S.set=n.set}
        try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
        if(!X&&!(document.activeElement&&document.activeElement.id==='paste'))render()}
      cloudSave();
    },()=>{cloudState='err'});
  }catch(e){cloudState='err'}
}
const dayNum=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const GAP=[0,1,2,4,7,15,30,60];
const rec=w=>S.w[w.lang][w.id];
const due=l=>allWords(l).filter(w=>{const r=rec(w);return r&&r.d<=dayNum()}).sort((a,b)=>rec(a).d-rec(b).d);
function mark(w,ok){
  const t=dayNum(),r=rec(w);
  if(!r){if(ok)S.w[w.lang][w.id]={l:1,d:t+1,t:Date.now()}}
  else if(!ok){r.l=1;r.d=t+1;r.t=Date.now()}
  else if(r.d<=t){r.l=Math.min(7,r.l+1);r.d=t+GAP[r.l];r.t=Date.now()}
}
function streak(){let t=dayNum(),n=0;if(!S.days[t])t--;while(S.days[t]){n++;t--}return n}

/* ---------- 工具 ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
let toastT;function toast(m){$('#toast').textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').textContent='',3500)}
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
const sayBtn=(t,c='say')=>`<button class="${c}" data-say="${esc(t)}" aria-label="播放读音">${ICON}</button>`;
/* 注音：去掉首尾相同的假名，只给汉字标读音 */
function ruby(s,r){
  if(s===r||!/[一-龯々]/.test(s))return esc(s);
  let a=0,b=0;while(a<s.length&&a<r.length&&s[a]===r[a])a++;
  while(b<s.length-a&&b<r.length-a&&s[s.length-1-b]===r[r.length-1-b])b++;
  return esc(s.slice(0,a))+`<ruby>${esc(s.slice(a,s.length-b))}<rt>${esc(r.slice(a,r.length-b))}</rt></ruby>`+esc(s.slice(s.length-b));
}
const gk=t=>t.lang+':'+t.id,grec=t=>S.g[gk(t)];
const gdue=l=>G[l].filter(t=>grec(t)&&grec(t).d<=dayNum());
const unb=s=>s.replace(/\[[^\]]+\]/g,'');
const ktxt=s=>esc(s).replace(/([一-龯々]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
const nat=(h,l=S.lang,c='')=>`<span class="n ${c}" lang="${l}">${h}</span>`;
function wordHTML(w){
  if(w.lang==='ja')return esc(w.raw).replace(/([一-龯々]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
  if(w.g)return w.art?`<span class="art-${w.g}">${esc(w.art)}</span>${esc(w.s.slice(w.art.length))}`:esc(w.s);
  return esc(w.s);
}
const jaCell=t=>t.split(', ').map(x=>{const j=jaSplit(x);return ruby(j.s,j.r)}).join('、');
const sentHTML=s=>s.lang==='ja'?s.n.split(' ').map(t=>{const e=(t.match(/[。、]$/)||[''])[0];const j=jaSplit(e?t.slice(0,-1):t);return ruby(j.s,j.r)+e}).join(''):esc(s.n);
const sentSay=s=>s.lang==='ja'?s.n.replace(/\[[^\]]+\]/g,'').replace(/ /g,''):s.n;
const sentRoma=s=>s.toks.map((t,i)=>t.r==='は'&&i?'wa':romaji(t.r)).join(' ');
const romaOn=l=>l==='ja'&&S.set.romaji;
const genderNote=w=>w.g&&(/^(l'|les )/.test(w.s)||(w.art==='el '&&w.g==='f'))?(w.g==='f'?'，阴性':'，阳性'):'';

/* ---------- 朗读 ---------- */
const synth=window.speechSynthesis;let voices=[];
const loadV=()=>{voices=synth?synth.getVoices():[]};if(synth){loadV();synth.addEventListener&&synth.addEventListener('voiceschanged',loadV)}
const ttsLang=l=>l==='es'?S.set.accent:LANGS[l].tts;
const sysSay=l=>!!synth&&(voices.length?voices.some(v=>v.lang.slice(0,2).toLowerCase()===l):!ctts);
const canSay=l=>sysSay(l)||!!ctts; // 没有系统语音时，在 Claude 里改用 Claude 朗读
const hush=()=>{synth&&synth.cancel();ctts&&ctts.stop&&ctts.stop()};
function say(t,l=S.lang,slow){
  const rate=slow?.6:+S.set.rate;
  if(!canSay(l)){toast(`这台设备没有${LANGS[l].name}语音，请在系统设置里添加`);return}
  if(!sysSay(l)){ctts.speak(t,{language:l==='es'?S.set.accent:l,rate:Math.max(.7,rate)}).catch(e=>{if(e&&e.code==='not_granted')ctts=null});return}
  synth.cancel();const u=new SpeechSynthesisUtterance(t);
  u.lang=ttsLang(l);u.rate=rate;
  const n=v=>v.lang.replace('_','-').toLowerCase();
  const v=voices.find(v=>n(v)===u.lang.toLowerCase())||voices.find(v=>n(v).startsWith(l));if(v)u.voice=v;
  synth.speak(u);
}

/* ---------- 花砖 ---------- */
// 每块 20×20，圆心在左上角；相邻砖镜像后拼成完整花纹
const q=(r,v)=>`<path fill="var(--${v})" d="M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z"/>`;
const q2=(r,v)=>`<path fill="var(--${v})" d="M20 20H${20-r}A${r} ${r} 0 0 1 20 ${20-r}Z"/>`;
const M={
 es:[q(19,'tb')+q(13,'ta')+q(6,'tc'), '<path fill="var(--tb)" d="M0 0Q19 1 20 20Q1 19 0 0Z"/>'+q(6,'tc')+q2(6,'tc'),
  '<path fill="var(--tb)" d="M0 0H20L7 7L0 20Z"/>'+q2(9,'tc'), '<path fill="var(--tb)" d="M10 0L20 10L10 20L0 10Z"/><circle cx="10" cy="10" r="4" fill="var(--tc)"/>'],
 // 日本：青海波、七宝、麻叶、鳞纹
 ja:[[18,13,8].map((r,i)=>q(r,['tb','ta','tb'][i])).join('')+q(3.5,'tc'), '<path fill="var(--tb)" d="M0 0Q16 4 20 20Q4 16 0 0Z"/><path fill="var(--tc)" d="M20 0L16 4L12 0ZM0 20L4 16L0 12Z"/>',
  '<path fill="none" stroke="var(--tb)" stroke-width="2" d="M0 0L20 20M0 0L20 9M0 0L9 20M20 9L9 20M20 20V9M20 20H9"/><path fill="var(--tc)" d="M14.5 14.5L20 9V20H9Z"/>', '<path fill="var(--tb)" d="M0 0L20 0L10 10ZM0 10L10 10L0 20ZM10 10H20L10 20Z"/><path fill="var(--tc)" d="M20 20L10 20L20 10Z"/>'],
 // 法国：水泥花砖
 fr:['<path fill="var(--tb)" d="M0 0H12L20 8V12H12V20H8L0 12Z"/>'+q(5,'tc'), q(16,'tb')+q2(8,'tb')+'<path fill="var(--tc)" d="M0 0Q12 2 12 12Q2 12 0 0Z"/>',
  '<path fill="var(--tb)" d="M0 0H20V6H6V20H0Z"/><path fill="var(--tc)" d="M20 12V20H12Z"/>', '<path fill="var(--tb)" d="M0 0L20 4L12 12L4 20Z"/>'+q2(5,'tc')+q(4,'tc')]
};
function tile(l,ui,x,y,on,cls=''){
  return `<g class="tile ${on?'on ':''}${['','alt','warm'][ui%3]} ${cls}" transform="translate(${x*20+(x%2?20:0)} ${y*20+(y%2?20:0)}) scale(${x%2?-1:1} ${y%2?-1:1})"><rect width="20" height="20" fill="var(--ta)"/>${M[l][ui%4]}<rect x=".2" y=".2" width="19.6" height="19.6" fill="none" stroke="var(--grout)" stroke-width=".5"/></g>`;
}
const svg=(w,h,b,label)=>`<svg viewBox="0 0 ${w*20} ${h*20}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${b}</svg>`;
function wall(l,st){let b='';const [,a,z]=STAGES[st],n=z-a,cols=n>12?6:3;
  C[l].slice(a,z).forEach((u,i)=>u.words.forEach((w,j)=>b+=tile(l,u.i,(i%cols)*4+j%4,Math.floor(i/cols)*3+Math.floor(j/4),!!rec(w))));
  return svg(cols*4,n/cols*3,b,'单词墙：每学会一个词点亮一块砖')}
const rosette=(l,i,on)=>svg(2,2,[[1,1],[2,1],[1,2],[2,2]].map(([x,y])=>tile(l,i,x,y,on)).join('')).replace('0 0 40 40','20 20 40 40');
const strip=(u,news=[])=>svg(6,2,u.words.map((w,j)=>tile(u.words[0].lang,u.i,j%6,Math.floor(j/6),!!rec(w),news.includes(w)?'new':'')).join(''));

/* ---------- 页面 ---------- */
let view={tab:'home'};
const learned=u=>u.words.filter(rec).length;
function render(focus){
  const l=S.lang;document.documentElement.dataset.lang=l;
  $('meta[name=theme-color]').content={es:'#1C3FAA',fr:'#7F2440',ja:'#12594C'}[l];
  $('#top').innerHTML=`<div class="brand">花砖外语</div><div class="langs" role="group" aria-label="选择语言">${Object.keys(LANGS).map(k=>`<button data-lang-to="${k}" aria-pressed="${k===l}">${LANGS[k].name}</button>`).join('')}</div><button class="plain" data-go="set">设置</button>`;
  $('#nav').innerHTML=[['home','学习'],['gram','语法'],['talk','对话'],['words','词汇'],['verbs','变位'],['sound',LANGS[l].sound]].map(([k,n])=>`<button data-go="${k}" ${view.tab===k||(k==='home'&&view.tab==='unit')||(k==='gram'&&view.tab==='topic')||(k==='talk'&&view.tab==='scene')?'aria-current="page"':''}>${n}</button>`).join('');
  $('#main').innerHTML=({home,gram,topic,talk,scene,unit,words,verbs,sound,set:settings})[view.tab](l);
  if(view.tab==='words')listWords();
  if(focus){scrollTo(0,0);$('#main').focus({preventScroll:true})}
}
const stDone=(l,st)=>C[l].slice(STAGES[st][1],STAGES[st][2]).reduce((n,u)=>n+learned(u),0);
function home(l){
  const next0=C[l].find(u=>learned(u)<u.words.length);
  const st=view.st!==undefined?view.st:next0?stageOf(next0.i):2,us=C[l].slice(STAGES[st][1],STAGES[st][2]);
  const total=us.length*12,n=stDone(l,st),all=allWords(l).filter(rec).length,d=due(l).length,next=us.find(u=>learned(u)<u.words.length),sk=streak();
  const msg=n?`${STAGES[st][0]}已点亮 ${n} / ${total} 块砖`:'每学会一个词，点亮一块砖';
  const sub=(sk?`连续学习 ${sk} 天。`:'')+(gdue(l).length?`有 ${gdue(l).length} 个语法专题该复习了。`:'')+(d?`今天有 ${d} 个词该复习了。`:all?'今天没有要复习的词。':'先从 6 个词开始。');
  const learn=next?`<button class="btn ${d?'second':''}" data-start="learn" data-u="${next.i}">学习：${next.zh}</button>`:'';
  const main=d?`<button class="btn" data-start="review">复习 ${Math.min(d,20)} 个词</button>${learn}`:learn||`<button class="btn" data-start="mix">随机练习</button>`;
  return `<div class="home"><div class="left"><div class="chips stages" role="group" aria-label="课程阶段">${STAGES.map((x,i)=>`<button data-stage="${i}" aria-pressed="${i===st}">${x[0]}<small>${stDone(l,i)} / ${(x[2]-x[1])*12}</small></button>`).join('')}</div><div class="wall">${wall(l,st)}</div><div class="hero-text"><div><strong>${msg}</strong><span class="soft">${sub}</span></div>${main}</div></div>
  <div class="units">${us.map(u=>`<button class="unit" data-unit="${u.i}">${rosette(l,u.i,learned(u)>0)}<span>${nat(uname(u,l),l)}<span class="soft">${u.zh}</span></span><span class="count">${learned(u)} / ${u.words.length}</span></button>`).join('')}</div></div>`;
}
const uname=(u,l)=>l==='ja'?ktxt(u.n):esc(u.n);
const wordRow=w=>{const r=rec(w),k=r?r.l:0;return `<li><div class="w">${nat(wordHTML(w),w.lang)}<small>${esc(w.zh)}${genderNote(w)}　${nat(esc(w.en),'en')}${romaOn(w.lang)?`　${nat(romaji(w.r),'en')}`:''}</small></div><span class="lv" role="img" aria-label="记忆强度 ${k}，最高 7">${[1,3,5,7].map(x=>`<i class="${k>=x?'f':''}"></i>`).join('')}</span>${sayBtn(w.lang==='ja'&&w.s.length<2?w.r:w.s)}</li>`};
const bars=k=>`<span class="lv" role="img" aria-label="掌握程度 ${k}，最高 7">${[1,3,5,7].map(x=>`<i class="${k>=x?'f':''}"></i>`).join('')}</span>`;
function gram(l){
  const d=gdue(l).length,done=G[l].filter(grec).length,nx=G[l].find(t=>!grec(t));
  return `<div class="page"><h1>语法规则</h1><p class="soft">共 ${G[l].length} 个专题，从基础到进阶。先看讲解，再做 5 道题，每题都会说明原因。${done?`已学 ${done} 个。`:''}</p>
  <div class="acts" style="margin:16px 0">${d?`<button class="btn" data-start="greview">复习 ${d} 个专题</button>`:nx?`<button class="btn" data-topic="${nx.i}">${done?'下一个':'开始'}：${esc(nx.n)}</button>`:''}${done>1?`<button class="btn second" data-start="gmix">混合练习</button>`:''}</div>
  <div class="units">${G[l].map(t=>`${t.i===0?'<h2 class="sec">基础语法</h2>':t.i===12?'<h2 class="sec">进阶语法</h2>':''}<button class="unit topic" data-topic="${t.i}"><span class="num">${t.i+1}</span><span><b>${nat(esc(t.n),'zh')}</b><span class="soft">${esc(t.sub)}</span></span>${bars((grec(t)||{l:0}).l)}</button>`).join('')}</div></div>`;
}
function topic(l){
  const t=G[l][view.t]||G[l][0],nx=G[l][t.i+1],r=grec(t);
  return `<div class="page"><button class="plain" data-go="gram" style="margin-left:-8px">返回全部语法</button><div class="unit-head"><h1 style="font-size:30px">${esc(t.n)}</h1><p>${esc(t.sub)}</p></div>
  <section class="block gram"><h2>规则</h2><ul class="rules">${t.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
  <section class="block"><h2>对照表</h2><div class="tbl"><table>${t.rows.map(w=>`<tr>${w.map(c=>`<td>${nat(ktxt(c))}</td>`).join('')}</tr>`).join('')}</table></div></section>
  <section class="block"><h2>例句</h2><ul class="rows">${t.ex.map(e=>`<li><div class="w">${nat(ktxt(e.n))}<small>${esc(e.zh)}</small></div>${sayBtn(unb(e.n))}</li>`).join('')}</ul></section>
  <section class="block"><h2>容易错的地方</h2><ul class="rows fix">${t.bad.map(b=>`<li><div class="w"><span class="x">错</span>${nat(`<s>${esc(b.a)}</s>`)}<br><span class="v">对</span>${nat(esc(b.c))}<small>${esc(b.why)}</small></div></li>`).join('')}</ul></section>
  <div class="acts"><button class="btn" data-start="gram" data-t="${t.i}">${r?'再练一次':'做 5 道题'}</button>${r&&nx?`<button class="btn second" data-topic="${nx.i}">下一个：${esc(nx.n)}</button>`:''}</div>${r?`<p class="soft" style="margin-top:10px">上次答对 ${r.s} / 5 题。</p>`:''}</div>`;
}
/* ---------- 情景对话 ---------- */
const crec=(d,l)=>S.c[l+':'+d.id];
function talk(l){
  return `<div class="page"><h1>情景对话</h1><p class="soft">共 ${D.length} 个真实场景。先听懂对方说什么，再选出你该说的话，最后跟读。</p>
  <div class="units" style="margin-top:12px">${D.map(d=>`<button class="unit topic" data-scene="${d.i}"><span class="num">${d.i+1}</span><span><b>${esc(d.n)}</b><span class="soft">${esc(d.sub)}</span></span><span class="count">${crec(d,l)?'已完成':''}</span></button>`).join('')}</div></div>`;
}
function scene(l){
  const d=D[view.c]||D[0],nx=D[d.i+1];
  return `<div class="page"><button class="plain" data-go="talk" style="margin-left:-8px">返回全部对话</button><div class="unit-head"><h1 style="font-size:30px">${esc(d.n)}</h1><p>${esc(d.sub)}</p>
  <div class="acts" style="margin-top:16px"><button class="btn" data-start="role" data-c="${d.i}">开始对话</button><button class="btn second" data-start="shadow" data-c="${d.i}">跟读练习</button></div></div>
  <section class="block"><h2>完整对话</h2><div class="chat">${d.lines.map(x=>`<div class="bub ${x.who==='B'?'me':''}"><div>${nat(ktxt(x[l]))}<small>${esc(x.zh)}</small></div>${sayBtn(unb(x[l]))}</div>`).join('')}</div></section>
  ${crec(d,l)&&nx?`<button class="btn second" data-scene="${nx.i}">下一个：${esc(nx.n)}</button>`:''}</div>`;
}
function unit(l){
  const u=C[l][view.u],left=u.words.length-learned(u);
  const rows=u.gram.filter(g=>g.row).map(g=>`<tr>${g.row.map(c=>`<td lang="${l}"><span class="n" lang="${l}">${l==='ja'?jaCell(c):esc(c)}</span></td>`).join('')}</tr>`).join('');
  return `<div class="page"><button class="plain" data-go="home" style="margin-left:-8px">返回全部课程</button><div class="unit-head"><h1>${nat(uname(u,l),l)}</h1><p class="soft">${STAGES[stageOf(u.i)][0]}：${u.zh}</p><div class="strip">${strip(u)}</div>
  <div class="acts">${left?`<button class="btn" data-start="learn" data-u="${u.i}">学 ${Math.min(6,left)} 个新词</button>`:''}${learned(u)>=4?`<button class="btn ${left?'second':''}" data-start="unit" data-u="${u.i}">练习这一课</button>`:''}</div></div>
  ${!u.gt?'':`<section class="block gram"><h2>语法</h2><h3>${esc(u.gt)}</h3>${u.gram.filter(g=>g.p).map(g=>`<p>${esc(g.p)}</p>`).join('')}${rows?`<div class="tbl"><table>${rows}</table></div>`:''}</section>`}
  <section class="block"><h2>例句</h2><ul class="rows">${u.sents.map(s=>`<li><div class="w">${nat(sentHTML(s),l)}<small>${romaOn(l)?nat(sentRoma(s),'en')+'<br>':''}${esc(s.zh)}</small></div>${sayBtn(sentSay(s))}</li>`).join('')}</ul></section>
  <section class="block"><h2>单词</h2><ul class="rows">${u.words.map(wordRow).join('')}</ul></section></div>`;
}
function words(l){
  return `<div class="page"><h1>词汇</h1><input class="search" type="search" id="q" placeholder="搜索中文、英文或${LANGS[l].name}" aria-label="搜索词汇" value="${esc(view.q||'')}">
  <div class="chips">${[['all','全部'],['known','学过的'],['weak','还不牢的']].map(([k,n])=>`<button data-filter="${k}" aria-pressed="${(view.f||'all')===k}">${n}</button>`).join('')}</div><ul class="rows" id="list"></ul></div>`;
}
const bare=s=>s.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[̀-̄̆-ͯ]/g,'').normalize('NFC');
function listWords(){
  const k=bare((view.q||'').trim()),f=view.f||'all';
  const a=allWords(S.lang).filter(w=>{const r=rec(w);return (f==='all'||(r&&(f==='known'||r.l<=2)))&&(!k||[w.s,w.r,w.zh,w.en,S.lang==='ja'?romaji(w.r):''].some(x=>bare(x).includes(k)))});
  const cap=view.more||60;
  $('#list').innerHTML=a.length?a.slice(0,cap).map(wordRow).join('')+(a.length>cap?`<li><button class="btn second" data-act="more">再显示 60 个（共 ${a.length} 个）</button></li>`:''):`<li><span class="soft">${k?'没有找到，换个词试试。':f==='all'?'':'还没有这类单词，先去学一课。'}</span></li>`;
}
function verbs(l){
  const D=V[l];view.v=Math.min(view.v||0,D.list.length-1);const v=D.list[view.v],j=jaSplit(v[0]);
  const cell=x=>l==='ja'?ruby(...Object.values(jaSplit(x))):esc(x.split('/')[0]);
  const body=l==='ja'?D.persons.map((p,i)=>`<tr><td>${p}</td><td>${nat(cell(v[2][i]))}</td><td>${sayBtn(jaSplit(v[2][i]).s)}</td></tr>`).join('')
   :`<tr><td></td>${D.tenses.map(t=>`<td>${t}</td>`).join('')}</tr>`+D.persons.map((p,i)=>skipV(i)?'':`<tr><td>${nat(esc(p))}</td><td>${nat(cell(v[2][i]))}</td><td>${nat(cell(v[3][i]))}</td></tr>`).join('');
  return `<div class="page"><h1>动词变位</h1><p class="soft">${{es:'动词跟着“谁”和“什么时候”变。先练现在时。',fr:'动词跟着“谁”和“什么时候”变。先练现在时。',ja:'日语动词不分人称，跟着用途变。'}[l]}</p>
  <div class="acts" style="margin:16px 0">${D.tenses.map((t,i)=>`<button class="btn ${i?'second':''}" data-start="conj" data-t="${i}">练习${l==='ja'?'活用':t}</button>`).join('')}</div>
  <div class="chips">${D.list.map((x,i)=>`<button data-verb="${i}" aria-pressed="${i===view.v}">${nat(esc(jaSplit(x[0]).s))}</button>`).join('')}</div>
  <section class="block"><h2>${nat(ruby(j.s,j.r))} ${esc(v[1])}</h2><div class="tbl"><table>${body}</table></div></section></div>`;
}
const skipV=i=>S.lang==='es'&&i===4&&S.set.accent==='es-MX';
const kanaScript=()=>view.kata?kata:(x=>x);
function sound(l){
  if(l!=='ja'){const T=l==='es'?window.SOUNDS_ES:window.SOUNDS_FR;
    return `<div class="page"><h1>发音规则</h1><p class="soft">${l==='es'?'西班牙语几乎是看到就能读，记住这些就够了。':'法语拼写和读音差得多，但规则很固定。'}点喇叭听例词。</p><ul class="rows">${T.map(([a,b,e])=>`<li><div class="w">${nat(esc(a))}<small>${esc(b)}　${nat(esc(e))}</small></div>${sayBtn(e)}</li>`).join('')}</ul></div>`}
  const f=kanaScript();
  return `<div class="page"><h1>五十音</h1><p class="soft">点一个假名听读音。练习答对后，格子会变色。</p><div class="chips"><button data-kata="" aria-pressed="${!view.kata}">平假名</button><button data-kata="1" aria-pressed="${!!view.kata}">片假名</button></div>
  <div class="acts"><button class="btn" data-start="kana">练习 15 题</button></div><div class="kana">${window.KANA.rows.map(([n,s])=>[...s].map(k=>k==='　'?'<span></span>':`<button data-say="${k}" class="${kl(f(k))>=3?'top':kl(f(k))?'on':''}" lang="ja">${f(k)}<small lang="en">${k==='を'?'o':RO[k]}</small></button>`).join('')).join('')}</div>
  <section class="block gram" style="margin-top:22px"><h2>拼在一起的读法</h2><p>小写的 ゃ、ゅ、ょ 和前一个假名连读：き + ゃ = きゃ（kya），し + ょ = しょ（sho）。</p><p>小写的 っ 表示停顿一拍：きって（kitte，邮票）。</p><p>长音要拉长一拍，意思会不同：おばさん 是阿姨，おばあさん 是奶奶。片假名用 ー 表示长音：コーヒー。</p></section></div>`;
}
const kl=k=>S.k[k]||0;
function settings(){
  const s=S.set;
  return `<div class="page set"><h1>设置</h1>
  <label>西班牙语口音<select data-set="accent"><option value="es-ES" ${s.accent==='es-ES'?'selected':''}>西班牙</option><option value="es-MX" ${s.accent==='es-MX'?'selected':''}>拉丁美洲</option></select></label>
  <label>朗读速度<select data-set="rate">${[[.65,'慢'],[.9,'正常'],[1.1,'快']].map(([v,n])=>`<option value="${v}" ${+s.rate===v?'selected':''}>${n}</option>`).join('')}</select></label>
  <label>日语显示罗马字<input type="checkbox" data-set="romaji" ${s.romaji?'checked':''}></label>
  <label>练习时自动朗读<input type="checkbox" data-set="auto" ${s.auto?'checked':''}></label>
  <section class="block"><h2>进度</h2><p class="soft" style="margin-bottom:12px">${inClaude?{ok:'进度已保存到你的 Claude 账号，手机和电脑会同步。',err:'暂时连不上账号，进度先存在这台设备。',none:'没有登录账号，进度只存在这台设备。','':'正在连接你的账号…'}[cloudState]:'进度只保存在这台设备的浏览器里。换手机或清理浏览器之前，先保存一份备份。'}</p>
  <div class="acts">${inClaude?'':'<button class="btn" data-act="export">保存备份文件</button><button class="btn second" data-act="import">从文件恢复</button>'}</div><input type="file" id="file" accept=".json,application/json" hidden></section>
  <section class="block"><h2>在 Claude 版和 GitHub 版之间搬进度</h2><p class="soft" style="margin-bottom:12px">在一边点“复制进度”，到另一边粘贴，再点“合并进度”。两边学过的词都会保留。</p>
  <button class="btn second" data-act="copy">复制进度</button><textarea id="paste" class="search" rows="3" aria-label="粘贴进度" placeholder="在这里粘贴进度"></textarea><button class="btn second" data-act="paste">合并进度</button></section></div>`;
}

/* ---------- 练习 ---------- */
let X=null;
const others=(w,n,key,units)=>{ // 干扰项：优先同一课，答案不能重复
  const seen=new Set([key(w)]),out=[];
  for(const o of [...shuffle(C[w.lang][w.u].words),...shuffle(allWords(w.lang))]){const k=key(o);if(!k||seen.has(k)||o.zh===w.zh||o.r===w.r)continue;seen.add(k);out.push(o);if(out.length===n)break}
  return out};
const opts4=(w,key)=>shuffle([w,...others(w,3,key)]);
const hasKanji=w=>w.lang==='ja'&&w.s!==w.r;
const gq=w=>w.lang!=='ja'&&w.g&&w.art&&!/^(les |los |las )/.test(w.s)&&w.s.slice(w.art.length).indexOf(' ')<0&&!(w.art==='el '&&w.g==='f');
function makeQ(w,type){
  if(type==='any'){const l=(rec(w)||{l:0}).l;const c=['mean','rev'];if(canSay(w.lang)&&!X.mute)c.push('listen','listen');if(hasKanji(w))c.push('read','read');if(gq(w))c.push('gender');if(l>=2)c.push('type','type');type=pick(c)}
  if(type==='listen'&&(!canSay(w.lang)||X.mute))type='rev';
  return {type,w};
}
function start(kind,d={}){
  const l=S.lang;X={kind,lang:l,q:[],i:0,ok:0,bad:0,news:[],mute:false,seen:new Set()};
  if(kind==='learn'){
    const u=C[l][+d.u],nw=u.words.filter(w=>!rec(w)).slice(0,6);X.u=u;
    for(let i=0;i<nw.length;i+=3){const g=nw.slice(i,i+3);g.forEach(w=>X.q.push({type:'card',w}));shuffle(g).forEach(w=>X.q.push(makeQ(w,'mean')))}
    shuffle(nw).forEach((w,i)=>X.q.push(makeQ(w,hasKanji(w)?pick(['read','listen']):gq(w)&&i%2?'gender':i%3?'listen':'rev')));
    const sn=learned(u)>=6?u.sents.slice(2):u.sents.slice(0,2);
    sn.forEach(s=>X.q.push({type:'scard',s},{type:'build',s}));
  }else if(kind==='unit'){
    X.u=C[l][+d.u];const sn=shuffle(X.u.sents).slice(0,3);
    shuffle(X.u.words.filter(rec)).slice(0,10).forEach((w,i)=>{X.q.push(makeQ(w,'any'));if(i%3===2&&sn.length)X.q.push({type:'build',s:sn.pop()})});
  }else if(kind==='review'||kind==='mix'){
    (kind==='review'?due(l):shuffle(allWords(l).filter(rec))).slice(0,20).forEach(w=>X.q.push(makeQ(w,'any')));
  }else if(kind==='conj'){
    const D=V[l],all=[];X.t=+d.t;D.list.forEach(v=>v[2+X.t].forEach((a,p)=>{if(!skipV(p))all.push({type:'conj',v,p,a,t:X.t})}));
    const seen=new Set();shuffle(all).forEach(c=>{if(!seen.has(c.v[0])&&X.q.length<12){seen.add(c.v[0]);X.q.push(c)}});
  }else if(kind==='role'){X.scene=D[+d.c];X.scene.lines.forEach((x,i)=>X.q.push({type:x.who==='A'?'hear':'reply',x,i}));
  }else if(kind==='shadow'){X.scene=D[+d.c];X.scene.lines.forEach((x,i)=>X.q.push({type:'shadow',x,i}));
  }else if(kind==='gram'){X.topic=G[l][+d.t];X.q=shuffle(X.topic.qs).map(g=>({type:'gram',g}));
  }else if(kind==='greview'){X.q=gdue(l).slice(0,4).flatMap(t=>shuffle(t.qs).map(g=>({type:'gram',g})));
  }else if(kind==='gmix'){X.q=shuffle(G[l].filter(grec).flatMap(t=>t.qs)).slice(0,12).map(g=>({type:'gram',g}));
  }else if(kind==='kana'){
    const f=kanaScript(),all=window.KANA.rows.flatMap(r=>[...r[1]]).filter(k=>k!=='　'&&!'をぢづ'.includes(k));
    shuffle(all).sort((a,b)=>kl(f(a))-kl(f(b))).slice(0,15).forEach((k,i)=>X.q.push({type:'kana',k,f,rev:i%2===1,all}));
    X.q=shuffle(X.q);
  }
  if(!X.q.length){X=null;toast('这里暂时没有可以练的内容');return}
  document.body.style.overflow='hidden';$('#session').hidden=false;$('#main').inert=$('#nav').inert=$('#top').inert=true;show();
}
function close(){X=null;hush();document.body.style.overflow='';$('#session').hidden=true;$('#main').inert=$('#nav').inert=$('#top').inert=false;render(true)}
const wSay=w=>w.lang==='ja'&&hasKanji(w)?w.r:w.s;
const ANSW={es:'áéíóúñü',fr:'éèêëàâçùûîïôœ'};
function show(){
  const it=X.q[X.i],l=X.lang;X.done=false;X.sel=[];if(!it)return finish();
  const w=it.w,pct=Math.round(X.i/X.q.length*100);let b='',foot='',auto='';
  const roma=w&&romaOn(l)?`<div class="roma" lang="en">${romaji(w.r)}</div>`:'';
  const opt=(list,html,right)=>{it.o=list;it.right=right;return `<div class="opts">${list.map((o,i)=>`<button data-opt="${i}">${html(o)}</button>`).join('')}</div>`};
  const kanaOnly=o=>nat(l==='ja'?esc(o.r):wordHTML(o),l);
  if(it.type==='card'){auto=wSay(w);
    b=`<p class="ask">新单词</p><div class="big n" lang="${l}">${wordHTML(w)}</div>${roma}${sayBtn(auto,'bigsay')}<p style="font-size:24px;font-weight:700">${esc(w.zh)}</p><p class="soft n">${esc(w.en)}${genderNote(w)?`（${genderNote(w).slice(1)}）`:''}</p>`;foot='记住了';
  }else if(it.type==='scard'){auto=sentSay(it.s);
    b=`<p class="ask">看一个句子</p><div class="big n" lang="${l}" style="font-size:32px">${sentHTML(it.s)}</div>${romaOn(l)?`<div class="roma" lang="en">${sentRoma(it.s)}</div>`:''}${sayBtn(auto,'bigsay')}<p style="font-size:20px;font-weight:600">${esc(it.s.zh)}</p>`;foot='继续';
  }else if(it.type==='mean'){auto=wSay(w);
    b=`<p class="ask">这个词是什么意思？</p><div class="big n" lang="${l}">${l==='ja'?esc(w.r):wordHTML(w)}</div>${roma}`+opt(opts4(w,o=>o.zh),o=>esc(o.zh),w);
  }else if(it.type==='rev'){
    b=`<p class="ask">${LANGS[l].name}怎么说？</p><div class="big zh">${esc(w.zh)}</div>`+opt(opts4(w,o=>o.r),kanaOnly,w);
  }else if(it.type==='listen'){auto=wSay(w);
    b=`<p class="ask">听一听，是哪个意思？</p>${sayBtn(auto,'bigsay')}`+opt(opts4(w,o=>o.zh),o=>esc(o.zh),w)+`<button class="plain" data-act="mute" style="margin-top:10px">现在不方便听</button>`;
  }else if(it.type==='read'){
    b=`<p class="ask">这个词怎么读？</p><div class="big n" lang="ja">${esc(w.s)}</div>`+opt(opts4(w,o=>o.r),kanaOnly,w);
  }else if(it.type==='gender'){
    const a=l==='es'?['el','la']:['un','une'];
    b=`<p class="ask">选对的冠词</p><div class="big n" lang="${l}">${esc(w.s.slice(w.art.length))}</div><p class="soft">${esc(w.zh)}</p>`+opt(['m','f'],o=>`<span class="n art-${o}">${a[o==='m'?0:1]}</span>　${o==='m'?'阳性':'阴性'}`,w.g).replace('"opts"','"opts two"');
  }else if(it.type==='type'||it.type==='conj'){
    const c=it.type==='conj',j=c&&jaSplit(it.v[0]);
    b=c?`<p class="ask">${l==='ja'?'变成 '+V[l].persons[it.p]:V[l].tenses[it.t]+'，写出动词变位'}</p><div class="big n" lang="${l}">${l==='ja'?ruby(j.s,j.r):esc(it.v[0])}</div><p class="soft">${esc(it.v[1])}</p>${l==='ja'?'':`<p style="font-size:24px;margin-top:14px;font-weight:700">${nat(esc(V[l].persons[it.p]))} …</p>`}`
     :`<p class="ask">写出${LANGS[l].name}${w.art?'，连冠词一起写':''}</p><div class="big zh">${esc(w.zh)}</div><p class="soft n">${esc(w.en)}</p>`;
    b+=`<input class="type" id="type" lang="${l}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="你的答案" placeholder="${l==='ja'?'假名或罗马字都可以':''}">`;
    if(ANSW[l])b+=`<div class="keys">${[...ANSW[l]].map(k=>`<button data-key="${k}">${k}</button>`).join('')}</div>`;foot='检查';
  }else if(it.type==='build'){
    const s=it.s;let t=s.toks.map(x=>x);
    if(t.length<5){const have=new Set(t.map(x=>x.s.toLowerCase()));const ex=shuffle(C[l][s.u].sents.filter(o=>o!==s).flatMap(o=>o.toks)).filter(x=>!have.has(x.s.toLowerCase())&&x.s.length>1);if(ex[0])t=[...t,ex[0]]}
    it.t=shuffle(t);b=`<p class="ask">把词排成句子</p><div class="big zh" style="font-size:25px">${esc(s.zh)}</div><div class="line" id="line" aria-label="你的句子"></div><div class="bank" id="bank"></div>`;foot='检查';
  }else if(it.type==='hear'){const t=unb(it.x[l]),quiet=X.mute||!canSay(l);auto=t;
    b=`<p class="ask">对方说</p>${quiet?'':sayBtn(t,'bigsay')}<div id="txt" ${quiet?'':'hidden'}><div class="big n stem" lang="${l}">${ktxt(it.x[l])}</div><p style="font-size:19px;font-weight:600">${esc(it.x.zh)}</p></div>${quiet?'':'<button class="btn second" data-act="reveal">没听懂，看文字</button>'}`;foot='继续';
  }else if(it.type==='reply'){
    const same=shuffle(X.scene.lines.filter(x=>x.who==='B'&&x!==it.x))[0],far=pick(D.filter(d=>d!==X.scene).flatMap(d=>d.lines.filter(x=>x.who==='B')));
    b=`<p class="ask">你想说</p><div class="big zh" style="font-size:25px">${esc(it.x.zh)}</div>`+opt(shuffle([it.x,same,far]),o=>nat(ktxt(o[l]),l),it.x);
  }else if(it.type==='shadow'){const t=unb(it.x[l]);auto=t;
    b=`<p class="ask">听一遍，跟着大声读</p><div class="big n stem" lang="${l}">${ktxt(it.x[l])}</div><p style="font-size:19px;font-weight:600">${esc(it.x.zh)}</p>${canSay(l)?`<div class="acts" style="margin-top:20px"><button class="btn second" data-say="${esc(t)}">正常速度</button><button class="btn second" data-say="${esc(t)}" data-slow="1">慢速</button></div>`:'<p class="soft" style="margin-top:16px">这台设备没有这种语言的语音，可以自己先读一遍。</p>'}`;foot='读好了，下一句';
  }else if(it.type==='gram'){const g=it.g;
    b=`<p class="ask">选出正确的填空</p><div class="big n stem" lang="${l}">${ktxt(g.n).replace('___','<span class="gap" aria-label="空格"></span>')}</div><p class="soft">${esc(g.zh)}</p>`+opt(shuffle(g.o),o=>nat(ktxt(o),l),g.right);
  }else if(it.type==='kana'){
    const k=it.k,c=shuffle([k,...shuffle(it.all.filter(x=>RO[x]!==RO[k])).slice(0,3)]);if(!it.rev)auto=k;
    b=`<p class="ask">${it.rev?'哪个假名读这个音？':'这个假名怎么读？'}</p><div class="big n" style="font-size:72px;line-height:1.3" lang="${it.rev?'en':'ja'}">${it.rev?RO[k]:it.f(k)}</div>`+opt(c,o=>it.rev?nat(it.f(o),'ja'):nat(RO[o],'en'),k).replace('"opts"','"opts two"');if(!it.rev)auto='';
  }
  $('#session').innerHTML=`<div class="s-top"><button class="plain" data-act="quit">退出</button><div class="bar" role="progressbar" aria-label="进度" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div><div class="s-body">${b}</div><div class="s-foot" id="foot" aria-live="polite" ${foot?'':'hidden'}><div><button class="btn" data-act="next">${foot}</button></div></div>`;
  $('#session').scrollTop=0;
  if(it.type==='build')drawBuild();
  if($('#type'))$('#type').focus();
  if(auto&&(S.set.auto||it.type==='listen'||it.type==='hear')&&canSay(l)&&!X.mute)say(auto,l);
}
function drawBuild(){const it=X.q[X.i],h=t=>nat(X.lang==='ja'?ruby(t.s,t.r):esc(t.s),X.lang);
  $('#line').innerHTML=X.sel.map((k,i)=>`<button class="tok" data-un="${i}">${h(it.t[k])}</button>`).join('');
  $('#bank').innerHTML=it.t.map((t,k)=>`<button class="tok" data-tok="${k}" ${X.sel.includes(k)?'disabled':''}>${h(t)}</button>`).join('');
  $('#foot .btn').disabled=!X.sel.length;
}
// 判断输入：2 全对，1 小差别，0 错
const roNorm=s=>s.replace(/shi/g,'si').replace(/chi/g,'ti').replace(/tsu/g,'tu').replace(/fu/g,'hu').replace(/ji/g,'zi').replace(/sh/g,'sy').replace(/ch/g,'ty').replace(/jy?/g,'zy').replace(/nn(?![aiueoy])/g,'n').replace(/n'/g,'n').replace(/di/g,'zi').replace(/du/g,'zu').replace(/tch/g,'tt');
const roLoose=s=>roNorm(s).replace(/-/g,'').replace(/ou/g,'o').replace(/([aiueo])\1+/g,'$1').replace(/nn/g,'n');
function judge(inp,l,surf,read){
  if(l==='ja'){const s=inp.toLowerCase().replace(/[\s。、]/g,'');if(!s)return 0;if(s===surf||hira(s)===hira(read))return 2;
    const ro=x=>romaji(x).replace(/[^a-z'-]/g,'#');const a=ro(s),b=ro(read);
    const strictB=romaji(read);if(roNorm(a)===roNorm(strictB)||roNorm(a.replace(/([aiueo])-/g,'$1$1'))===roNorm(strictB))return 2;
    return roLoose(a)===roLoose(strictB)?1:0}
  const f=x=>x.toLowerCase().replace(/[’‘´`]/g,"'").replace(/œ/g,'oe').replace(/[.!?¿¡]/g,'').replace(/\s+/g,' ').trim();
  const a=f(inp),b=f(surf);if(a===b)return 2;if(!a)return 0;const d=x=>bare(x).replace(/ñ/g,'n');return d(a)===d(b)?1:0;
}
function check(val){
  const it=X.q[X.i],l=X.lang;if(X.done)return;let ok=false,note='',full='',zh='',voice='',why='';
  const w=it.w;
  if(it.type==='build'){const s=it.s,got=X.sel.map(k=>it.t[k].s).join(''),want=s.toks.map(t=>t.s).join('');
    const g=flat(got),sv=flat("s'il vous plaît"),set=[flat(want),...s.alts];
    for(const p of [flat('por favor'),sv])set.slice().forEach(x=>{if(x.endsWith(p))set.push(p+x.slice(0,-p.length))});
    ok=set.includes(g);if(!ok&&X.sel.length===s.toks.length&&[...g].sort().join('')===[...flat(want)].sort().join(''))it.order=true;full=sentHTML(s);zh=s.zh;voice=sentSay(s);
    if(romaOn(l))note=sentRoma(s);
  }else if(it.type==='type'){
    let r=judge(val,l,w.s,w.r);
    if(!r&&w.art){const r2=judge(val,l,w.s.slice(w.art.length),'');if(r2){r=1;note='别忘了冠词'}}
    ok=r>0;if(r===1&&!note)note=l==='ja'?'注意长音':'注意重音符号和特殊字母';full=wordHTML(w);zh=w.zh;voice=wSay(w);
  }else if(it.type==='conj'){
    const list=it.a.split('/');let r=0;list.forEach(a=>{const j=jaSplit(a);const v=l==='ja'?val:val.trim().replace(/^(yo|tú|tu|él|ella|usted|nosotros|vosotros|ellos|ellas|ustedes|je|j['’]|il|elle|nous|vous|ils|elles)\s*(?=\S)/i,(m,p)=>/['’]$/.test(m)||/\s$/.test(m)?'':m);r=Math.max(r,judge(v,l,j.s,j.r))});
    ok=r>0;if(r===1)note=l==='ja'?'注意长音':'注意重音符号，写错可能变成别的时态';const j=jaSplit(list[0]);full=ruby(j.s,j.r);zh=`${jaSplit(it.v[0]).s}　${V[l].persons[it.p]}`;voice=j.s;
    if(list.length>1&&l==='fr')note+=(note?'。':'')+'主语是女性时，过去分词要加 e';
  }else if(it.type==='kana'){ok=val===it.k;full=it.f(it.k)+'　'+RO[it.k];voice=it.k;const k=it.f(it.k);if(!it.again)S.k[k]=ok?kl(k)+1:0;
  }else if(it.type==='reply'){ok=val===it.x;full=ktxt(it.x[l]);zh=it.x.zh;voice=unb(it.x[l]);
  }else if(it.type==='gram'){const g=it.g,sep=g.right.endsWith("'")?/___ ?/:'___';ok=val===g.right;full=ktxt(g.n.replace(sep,g.right));voice=unb(g.n.replace(sep,g.right));why=g.why;
    if(!it.again){const o=X.gs=X.gs||{},k=gk(g.g);(o[k]=o[k]||{t:g.g,n:0,ok:0}).n++;if(ok)o[k].ok++}
  }else if(it.type==='gender'){ok=val===w.g;full=wordHTML(w);zh=w.zh+(w.g==='m'?'，阳性':'，阴性');voice=w.s;
  }else{ok=val===w;full=wordHTML(w);zh=w.zh;voice=wSay(w);if(romaOn(l))note=romaji(w.r)}
  X.done=true;
  // 每个词每次练习只按第一次作答记录一次
  if(w&&!it.again){const known=!!rec(w);if(X.kind==='learn'){if(ok&&!known){mark(w,true);X.news.push(w)}}else if(!X.seen.has(w.id)){X.seen.add(w.id);mark(w,ok)}}
  else if(w&&X.kind==='learn'&&ok&&!rec(w)){mark(w,true);X.news.push(w)}
  if(!it.again){ok?X.ok++:X.bad++}
  if(!ok&&it.type!=='reply')X.q.push({...it,order:false,again:true});
  S.days[dayNum()]=(S.days[dayNum()]||0)+1;save();
  if(it.o)document.querySelectorAll('[data-opt]').forEach((b,i)=>{b.disabled=true;if(it.o[i]===it.right)b.classList.add('right');else if(it.o[i]===val)b.classList.add('wrong')});
  if($('#type'))$('#type').readOnly=true;
  document.querySelectorAll('.tok,.keys button').forEach(b=>b.disabled=true);
  const f=$('#foot');f.hidden=false;f.className='s-foot '+(ok?'ok':'bad');
  f.innerHTML=`<div><div class="fb"><div><b>${ok?'答对了':it.order?'词都选对了，常用语序是':'正确答案'}</b><br>${nat(full,it.type==='kana'?'ja':l)}<br>${why?`<span class="why">${esc(why)}</span>`:`<span class="soft">${esc(zh)}${note?`　${nat(esc(note),'zh')}`:''}</span>`}</div>${canSay(l)?sayBtn(voice):''}</div><button class="btn" data-act="next">继续</button></div>`;
  f.querySelector('.btn').focus({preventScroll:true});
  if(S.set.auto&&!X.mute&&canSay(l)&&it.type!=='listen'&&it.type!=='mean')say(voice,l);
}
function next(){
  const it=X.q[X.i];
  if(!X.done&&(it.type==='type'||it.type==='conj')){const v=$('#type').value;if(!v.trim()){$('#type').focus();return}return check(v)}
  if(!X.done&&it.type==='build')return X.sel.length?check():0;
  if(it.type==='shadow'||it.type==='hear')S.days[dayNum()]=(S.days[dayNum()]||0)+1;
  X.i++;show();
}
function finish(){
  // 语法专题：完整做完 5 题才记录；答对 4 题以上进入下一个复习间隔
  if(X.gs&&X.kind!=='gmix')for(const k in X.gs){const o=X.gs[k];if(o.n<5)continue;const r=S.g[k],t=dayNum(),good=o.ok>=4;
    const lv=!good?1:!r?1:r.d<=t?Math.min(7,r.l+1):r.l;S.g[k]={l:lv,d:good&&r&&r.d>t?r.d:t+GAP[lv],s:o.ok,t:Date.now()}}
  if(X.kind==='role')S.c[X.lang+':'+X.scene.id]={s:X.ok,t:Date.now()};
  const n=X.ok+X.bad,u=X.u,d=due(X.lang).length;save();
  const news=X.news.length;
  $('#session').innerHTML=`<div class="s-top"></div><div class="s-body done"><h1 style="font-size:30px;line-height:1.3">${news?`墙上多了 ${news} 块砖`:'练习完成'}</h1><p class="soft" style="margin-top:6px">${n?`第一次就答对 ${X.ok} / ${n} 题。`:''}${news?'明天复习时再见到它们。':''}</p>${X.kind==='role'?'<p style="margin-top:16px">再做一次跟读，把这些句子说顺。</p>':''}${u?`<div class="strip" style="margin:24px 0">${strip(u,X.news)}</div>`:''}${X.topic?`<p style="margin-top:16px">${S.g[gk(X.topic)].s>=4?'这条规则掌握得不错，过几天会提醒你复习。':'建议回到讲解再看一遍，明天复习。'}</p>`:''}${X.kind==='review'&&d?`<p>还有 ${d} 个词等着复习。</p>`:''}</div><div class="s-foot"><div><button class="btn" data-act="quit">完成</button></div></div>`;
  $('#session .btn').focus({preventScroll:true});X.over=true;
}

/* ---------- 操作 ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.say!==undefined)return say(d.say,X?X.lang:S.lang,d.slow);
  if(d.langTo){S.lang=d.langTo;save();view={tab:view.tab==='topic'?'gram':view.tab==='scene'?'talk':['unit','set'].includes(view.tab)?'home':view.tab};return render(true)}
  if(d.go){view={tab:d.go};return render(true)}
  if(d.unit){view={tab:'unit',u:+d.unit};return render(true)}
  if(d.stage){view.st=+d.stage;return render()}
  if(d.scene){view={tab:'scene',c:+d.scene};return render(true)}
  if(d.topic){view={tab:'topic',t:+d.topic};return render(true)}
  if(d.start)return start(d.start,d);
  if(d.filter){view.more=0;view.f=d.filter;return render()}
  if(d.verb){view.v=+d.verb;return render()}
  if(d.kata!==undefined){view.kata=d.kata;return render()}
  if(d.opt!==undefined)return check(X.q[X.i].o[+d.opt]);
  if(d.tok!==undefined){X.sel.push(+d.tok);return drawBuild()}
  if(d.un!==undefined){X.sel.splice(+d.un,1);return drawBuild()}
  if(d.key){const t=$('#type'),a=t.selectionStart,z=t.selectionEnd;t.setRangeText(d.key,a,z,'end');return t.focus()}
  if(d.act==='more'){view.more=(view.more||60)+60;return listWords()}
  if(d.act==='next')return next();
  if(d.act==='quit')return close();
  if(d.act==='reveal'){$('#txt').hidden=false;b.hidden=true;return}
  if(d.act==='mute'){X.mute=true;hush();X.q=X.q.map((x,i)=>i>=X.i&&x.type==='listen'?{...x,type:'rev'}:x);return show()}
  if(d.act==='export'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));const t=new Date();a.download=`花砖外语备份-${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return toast('备份已保存')}
  if(d.act==='copy'){const t=pack(S),fb=()=>{const p=$('#paste');p.value=t;p.select();toast('请长按上面的文字手动复制')};return navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast('进度已复制'),fb):fb()}
  if(d.act==='paste'){let n=null;try{n=merge(unpack($('#paste').value.trim()))}catch(_){}if(!n)return toast('粘贴的内容不是花砖外语的进度');S=combine(S,n);save();render();return toast('进度已合并')}
  if(d.act==='import')return $('#file').click();
});
document.addEventListener('input',e=>{if(e.target.id==='q'){view.q=e.target.value;view.more=0;listWords()}});
document.addEventListener('change',e=>{
  const t=e.target;if(t.dataset.set){S.set[t.dataset.set]=t.type==='checkbox'?t.checked:t.dataset.set==='rate'?+t.value:t.value;return save()}
  if(t.id==='file'&&t.files[0])t.files[0].text().then(x=>{let n=null;try{n=merge(JSON.parse(x))}catch(_){}
    if(!n)return toast('这个文件不是花砖外语的备份');S=n;save();render();toast('进度已恢复')});
});
document.addEventListener('keydown',e=>{
  if(!X||e.isComposing)return;
  if(e.key==='Escape')return close();if(X.over)return;
  if(e.key==='Enter'&&e.target.id==='type'){e.preventDefault();return next()}
  const it=X.q[X.i];if(it&&it.o&&!X.done&&/^[1-4]$/.test(e.key)&&it.o[+e.key-1]!==undefined)check(it.o[+e.key-1]);
});
render();
if(inClaude)connect();
else if('serviceWorker' in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
