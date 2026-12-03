"use strict";
/* ---------- storage ---------- */
function migrate(){let ch=false;if(!S.prefs.bkStart){S.prefs.bkStart=Date.now();ch=true}if(!S.prefs.onbV){if(S.tx.length||S.profile.name||S.profile.book)S.prefs.onb=1;S.prefs.onbV=1;ch=true}if(!S.prefs.lockV2){S.prefs.lockAfter=300;S.prefs.lockV2=1;ch=true}if(!S.prefs.chartV2){S.prefs.chart='donut';S.prefs.chartV2=1;ch=true}if(!S.prefs.qszV1){if(S.prefs.qsz==='m')S.prefs.qsz='s';S.prefs.qszV1=1;ch=true}if(!S.prefs.fontV1){if(S.prefs.font==='jakarta')S.prefs.font='nunito';S.prefs.fontV1=1;ch=true}S.cats.forEach(c=>{if(!c.shape&&!c.emoji){c.shape='circle';ch=true}});return ch}
function lsLoad(){try{const v=JSON.parse(KV.get(K)||'null');if(v&&Array.isArray(v.tx)){const b=blank();S={...b,...v,budget:{...b.budget,...(v.budget||{})},profile:{...b.profile,...(v.profile||{})},prefs:{...b.prefs,...(v.prefs||{})},rec:Array.isArray(v.rec)?v.rec:[],dreams:Array.isArray(v.dreams)?v.dreams:[],quotes:Array.isArray(v.quotes)?v.quotes:[],events:Array.isArray(v.events)?v.events:[],todos:Array.isArray(v.todos)?v.todos:[],pays:Array.isArray(v.pays)?v.pays:defPays(),favs:Array.isArray(v.favs)?v.favs:[],qlib:Array.isArray(v.qlib)?v.qlib:null,log:Array.isArray(v.log)?v.log:[]};if(S.profile.book==='우리집 가계부')S.profile.book=''}
 P=JSON.parse(KV.get(KP)||'{}')||{};CI=JSON.parse(KV.get(KC)||'{}')||{};BG=KV.get(KB)||'';
 if(!(v&&v.prefs)){const md=localStorage.getItem(KM),fo=localStorage.getItem(KF),la=localStorage.getItem(KL);if(md)S.prefs.theme=md;if(fo)S.prefs.font=fo;if(la)S.prefs.lang=la}}catch(e){}if(migrate())lsSave()}
function lsSave(){if(mode!=='local')return;try{KV.set(K,JSON.stringify(S))}catch(e){toast(k('Browser storage is full','브라우저 저장 공간이 부족해요'))}}
function q(fn){wq=wq.then(fn).catch(e=>toast(e&&e.code==='quota_exceeded'?k('Storage is full','저장 공간이 가득 찼어요'):k('Could not save. Please try again.','저장하지 못했어요. 잠시 후 다시 시도해 주세요')));return wq}
const metaBody=()=>JSON.parse(JSON.stringify({pays:S.pays,favs:S.favs,cats:S.cats,budget:S.budget,rec:S.rec,dreams:S.dreams,quotes:S.quotes,events:S.events,todos:S.todos,profile:S.profile,prefs:S.prefs}));
const APPK=['theme','lang','ui','font','fontV1','splash','qf','qsz','qszV1','qbg','bgc','pin','pinR','lockAfter','lockV2','a80','aover','rem','remT','chart','chartV2','cnet'];
const pickApp=()=>{const o={};APPK.forEach(x=>{if(S.prefs[x]!==undefined)o[x]=S.prefs[x]});return o};
function regSave(remote,keep){REG.app=pickApp();if(!keep){const c=REG.list.find(x=>x.id===REG.cur);if(c&&!loading)c.name=S.profile.book||''}try{localStorage.setItem(KR,JSON.stringify(REG))}catch(e){}if(remote&&mode==='db'&&refs&&refs.reg){const b={list:REG.list.map(x=>({id:x.id,name:x.name||''}))};q(()=>refs.reg.set(b))}}
function saveMeta(){BUDC={};if(!loading)regSave();if(mode==='db'){const b=metaBody();q(()=>refs.meta.set(b))}else lsSave()}
function putTx(t){const i=S.tx.findIndex(x=>x.id===t.id);i<0?S.tx.push(t):S.tx[i]=t;if(mode==='db'){const b={...t};delete b.id;q(()=>refs.tx.doc(t.id).set(b))}else lsSave()}
function delTx(id){S.tx=S.tx.filter(x=>x.id!==id);if(mode==='db')q(()=>refs.tx.doc(id).delete());else lsSave()}
function putPhoto(id,img){if(mode==='db')q(()=>refs.ph.doc(id).set({img}));else{P[id]=img;try{KV.set(KP,JSON.stringify(P))}catch(e){delete P[id];toast(k('Browser storage is full — photo not saved','저장 공간이 부족해 사진을 저장하지 못했어요'))}}}
function delPhoto(id){if(mode==='db')q(()=>refs.ph.doc(id).delete());else{delete P[id];try{KV.set(KP,JSON.stringify(P))}catch(e){}}}
async function getPhoto(id){if(mode==='db'){try{const s=await refs.ph.doc(id).get();return s.exists&&okImg(s.data().img)?s.data().img:''}catch(e){return ''}}return okImg(P[id])?P[id]:''}
function putCI(id,img){if(img)CI[id]=img;else delete CI[id];if(mode==='db')q(()=>img?refs.ci.doc(id).set({img}):refs.ci.doc(id).delete());else try{KV.set(KC,JSON.stringify(CI))}catch(e){delete CI[id];toast(k('Browser storage is full — photo not saved','저장 공간이 부족해 사진을 저장하지 못했어요'))}}
function saveBg(img){BG=img;applyBg();if(mode==='db')q(()=>img?refs.bg.set({img}):refs.bg.delete());else try{img?KV.set(KB,img):KV.del(KB)}catch(e){toast(k('Browser storage is full','브라우저 저장 공간이 부족해요'))}}
function addLog(a,d,x){if(HIDE.includes(a))return;const e={t:Date.now(),a,d:String(d).slice(0,200),x:String(x||'').slice(0,1500)};S.log.unshift(e);
 if(mode==='db'){const id='m'+today().slice(0,7).replace('-','');const items=[e,...(logDocs[id]||[])].slice(0,800);logDocs[id]=items;q(()=>refs.log.doc(id).set({items}))}else{S.log=S.log.slice(0,1000);lsSave()}
 if(isOpen('logS'))paintLog()}
function clearLog(){const ids=Object.keys(logDocs);S.log=[];logDocs={};if(mode==='db')ids.forEach(id=>q(()=>refs.log.doc(id).delete()));else lsSave()}
async function initDb(){
 if(!window.claude||typeof claude.use!=='function')return;
 try{
  const [d,u,dl]=await Promise.all([claude.use('db'),claude.use('user'),claude.use('downloads')]);
  DL=dl;const id=u?await u.id():null;
  if(!d||!id){render();return}
  const local=S,localP=P,localBG=BG,localCI=CI,keep={...S.prefs};let asked=false,gm=false,gt=false;
  const meta=d.doc('data/users/'+id+'/ledger'+(REG.cur==='main'?'':'_'+REG.cur));DBH=d;DBU=id;
  refs={reg:d.doc('data/users/'+id+'/ledgers'),cfg:d.doc('config/quotes'),meta,tx:meta.collection('tx'),ph:meta.collection('photo'),log:meta.collection('log'),ci:meta.collection('catimg'),bg:meta.collection('meta').doc('bg')};
  mode='db';loading=true;S=blank();S.prefs={...S.prefs,theme:keep.theme,font:keep.font,lang:keep.lang};P={};BG='';CI={};applyBg();render();
  const tm=setTimeout(()=>{if(loading){loading=false;render();toast(k('Still connecting to your storage…','저장소 연결이 늦어지고 있어요'))}},10000);
  const ready=()=>{if(gm&&gt&&!recRan){recRan=true;runRec()}};
  meta.onSnapshot(s=>{if(s.exists){const v=s.data()||{},b=blank();if(Array.isArray(v.cats))S.cats=v.cats.map(c=>({...c}));if(v.budget)S.budget={total:+v.budget.total||0,cats:{...(v.budget.cats||{})},rep:v.budget.rep||'every',from:v.budget.from||'',until:v.budget.until||'',ov:{...(v.budget.ov||{})}};S.rec=Array.isArray(v.rec)?v.rec.map(r=>({...r})):[];S.dreams=Array.isArray(v.dreams)?v.dreams.map(r=>({...r})):[];S.quotes=Array.isArray(v.quotes)?v.quotes.map(r=>({...r})):[];S.events=Array.isArray(v.events)?v.events.map(r=>({...r})):[];S.todos=Array.isArray(v.todos)?v.todos.map(r=>({...r})):[];S.pays=Array.isArray(v.pays)?v.pays.map(r=>({...r})):defPays();S.favs=Array.isArray(v.favs)?v.favs.map(r=>({...r})):[];S.profile={...b.profile,...(v.profile||{})};if(S.profile.book==='우리집 가계부')S.profile.book='';S.prefs={...b.prefs,...(v.prefs||{}),...(REG.app||{})};applyPrefs()}else if(!s.metadata.fromCache&&REG.cur!=='main'&&REG.carry&&!S.profile.name){S.profile={...S.profile,name:REG.carry.name||'',avatar:REG.carry.avatar||'',book:(REG.list.find(x=>x.id===REG.cur)||{}).name||''};saveMeta()}
   if(!s.metadata.fromCache){gm=true;if(migrate()){saveMeta();applyFont()}ready();lockBoot()}if(!anySheet())render()},()=>{gm=true;ready()});
  refs.tx.onSnapshot(qs=>{S.tx=qs.docs.map(x=>({...x.data(),id:x.id}));
   if(!qs.metadata.fromCache){clearTimeout(tm);loading=false;gt=true;
    if(!asked&&qs.empty&&local.tx.length){asked=true;ask(k(`Move ${local.tx.length} entries saved only in this browser to your account? Then they'll show on your other devices too.`,`이 브라우저에만 저장된 기록 ${local.tx.length}건을 계정으로 옮길까요? 옮기면 다른 기기에서도 보여요.`),k('Move','옮기기'),()=>{S.cats=local.cats;S.budget=local.budget;S.rec=local.rec;S.dreams=local.dreams;S.quotes=local.quotes;S.profile=local.profile;saveMeta();local.tx.forEach(putTx);Object.entries(localP).forEach(([a,v])=>putPhoto(a,v));Object.entries(localCI).forEach(([a,v])=>putCI(a,v));if(localBG)saveBg(localBG);addLog('Import',k(`Moved ${local.tx.length} browser entries to the account`,`이 브라우저 기록 ${local.tx.length}건을 계정으로 옮김`));render()},false)}
    ready()}
   if(!anySheet())render()},()=>{clearTimeout(tm);loading=false;render();toast(k('Could not load your entries','기록을 불러오지 못했어요'))});
  refs.log.onSnapshot(qs=>{logDocs={};qs.docs.forEach(x=>{const it=x.data().items;if(Array.isArray(it))logDocs[x.id]=it.slice()});S.log=Object.values(logDocs).flat().sort((a,b)=>b.t-a.t);if(U.tab==='settings'&&!anySheet())render();if(isOpen('logS'))paintLog()},()=>{});
  refs.ci.onSnapshot(qs=>{CI={};qs.docs.forEach(x=>{const im=x.data().img;if(okImg(im))CI[x.id]=im});if(U.tab==='journal'&&!anySheet())render()},()=>{});
  refs.reg.onSnapshot(s=>{const v=s.exists?s.data():null;if(v&&Array.isArray(v.list)&&v.list.length){const L=v.list.filter(x=>x&&x.id).slice(0,LMAX);if(!L.some(x=>x.id===REG.cur))L.unshift({id:REG.cur,name:''});REG.list=L.slice(0,LMAX);regSave();if(U.tab==='settings'||U.tab==='home')if(!anySheet())render()}else if(!s.metadata||!s.metadata.fromCache)regSave(true)},()=>{});
  refs.cfg.onSnapshot(s=>{SQ=s.exists&&Array.isArray(s.data().items)?s.data().items.filter(x=>x&&typeof x.t==='string').map(x=>({t:x.t,p:String(x.p||''),s:String(x.s||'')})):null;qIdx=null;if(U.tab==='home'&&!anySheet())render();if(isOpen('qlS'))paintQL()},()=>{});
  refs.bg.onSnapshot(s=>{BG=s.exists&&okImg(s.data().img)?s.data().img:'';applyBg()},()=>{});
 }catch(e){render()}
}
/* ---------- recurring & budget ---------- */
function runRec(){
 const td=today(),cur=td.slice(0,7),made=[];let ch=false;
 S.rec.forEach(r=>{if(!r.active||!r.start)return;let m=r.last?nextYm(r.last):r.start,g=0;
  while(m<=cur&&g++<60){const ds=m+'-'+pad(Math.min(+r.day||1,dim(m)));if(ds>td)break;const id='r'+r.id+'_'+m.replace('-','');
   if(!S.tx.some(x=>x.id===id)){const t={id,type:r.type,cat:r.cat,amount:+r.amount,date:ds,memo:r.memo||'',ts:Date.now()+made.length,recId:r.id};putTx(t);made.push(t)}
   r.last=m;ch=true;m=nextYm(m)}});
 if(ch)saveMeta();
 if(made.length){const msg=k(`${made.length} recurring item${made.length>1?'s':''} recorded automatically`,`반복 내역 ${made.length}건을 자동으로 기록했어요`);addLog('Recurring',msg,made.map(txDesc).join('\n'));toast(msg);render()}
}
function snapB(list){const o={};list.forEach(t=>{if(t.type!=='exp')return;const m=t.date.slice(0,7);o[m]=o[m]||{total:spent(m),cats:{}};if(!(t.cat in o[m].cats))o[m].cats[t.cat]=spent(m,t.cat)});return o}
function budgetCheck(before){const al=[];
 for(const m in before){const B=bud(m);const lb=monN(+m.slice(5)-1);
  const chk=(b,a,lim,name)=>{if(!lim)return;if(a>lim&&b<=lim){if(S.prefs.aover)al.push(ko()?[`${name||'월'} 예산 초과`,`${lb} ${name?name+' ':''}예산 ${won(lim)}을 ${won(a-lim)} 넘었어요`]:[`${name||'Monthly'} budget exceeded`,`${won(a-lim)} over the ${won(lim)} ${name?name+' ':''}budget for ${lb}`])}else if(a>=lim*.8&&b<lim*.8&&S.prefs.a80){const p=Math.floor(a/lim*100);al.push(ko()?[`${name||'월'} 예산 ${p}% 사용`,`${lb} ${name?name+' ':''}남은 예산 ${won(lim-a)}`]:[`${name||'Monthly'} budget ${p}% used`,`${won(lim-a)} left in the ${name?name+' ':''}budget for ${lb}`])}};
  chk(before[m].total,spent(m),+B.total,'');
  for(const c in before[m].cats)chk(before[m].cats[c],spent(m,c),+(B.cats||{})[c],cname(cat(c)))}
 if(al.length)banner(al[0][0],al[0][1]+(al.length>1?k(` · +${al.length-1} more`,` · 외 ${al.length-1}건`):''))}
function overNow(){const m=curYm(),B=bud(m);if(+B.total&&spent(m)>+B.total)return true;return Object.entries(B.cats||{}).some(([c,v])=>+v&&spent(m,c)>+v)}
let BUDC={};
function bud(m){if(BUDC[m])return BUDC[m];const b=budBase(m);if(!b.ov&&(S.budget||{}).roll&&+b.total){const c=carry(m,0);if(c>0){b.total=+b.total+c;b.carry=c}}return BUDC[m]=b}
function carry(m,dep){if(dep>11)return 0;const pm=prevYm(m),B=S.budget||{};if(B.from&&pm<B.from)return 0;const first=S.tx.reduce((a,t)=>!a||t.date<a?t.date:a,'');if(!first||pRange(pm)[1]<first)return 0;const pb=budBase(pm);if(!+pb.total)return 0;return Math.max(0,+pb.total+(pb.ov?0:carry(pm,dep+1))-spent(pm))}
function budBase(m){const B=S.budget||{},ov=(B.ov||{})[m];if(ov)return{total:+ov.total||0,cats:{...(ov.cats||{})},ov:1};const rp=B.rep||'every',f=B.from||'',u=B.until||'';const on=rp==='once'?m===f:((!f||m>=f)&&(!u||m<=u));return on?{total:+B.total||0,cats:{...(B.cats||{})}}:{total:0,cats:{}}}
function budNote(m){const B=S.budget||{};if((B.ov||{})[m])return k('This month only','이번 달만 적용');if(B.rep==='once')return k('This month only','이번 달만 적용');const f=B.from,u=B.until,fm=x=>ko()?`${x.slice(0,4)}.${x.slice(5)}`:`${MON[+x.slice(5)-1]} ${x.slice(0,4)}`;return ko()?`매월 반복${f?` · ${fm(f)}부터`:''}${u?` ${fm(u)}까지`:''}`:`Repeats monthly${f?` from ${fm(f)}`:''}${u?` until ${fm(u)}`:''}`}
const pc=p=>p>100?'var(--exp)':p>=80?'var(--org)':'var(--grn)';
