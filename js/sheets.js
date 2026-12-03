"use strict";
/* ---------- sheets ---------- */
const stack=[];
const isOpen=id=>stack.includes(id),anySheet=()=>stack.length>0;
function openS(id){if(isOpen(id))return;closeMP();stack.push(id);const el=$('#'+id),bk=$('#back');el.style.zIndex=31+stack.length*2;bk.style.zIndex=30+stack.length*2;el.classList.add('on');bk.classList.add('on');const sb=el.querySelector('.shb');if(sb)sb.scrollTop=0}
function closeS(id){const i=stack.lastIndexOf(id);if(i<0)return;stack.splice(i,1);$('#'+id).classList.remove('on');const bk=$('#back');if(stack.length)bk.style.zIndex=30+stack.length*2;else bk.classList.remove('on')}
const closeTop=()=>stack.length&&closeS(stack[stack.length-1]);
function defDate(){if(U.tab==='calendar'&&U.day)return U.day;if(U.tab==='journal'&&U.cday)return U.cday;const t=today();return t.startsWith(ymS(U.y,U.m))?t:ymS(U.y,U.m)+'-01'}
function evalAmt(v){let s=String(v||'').replace(/,/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s/g,'');if(!s)return 0;if(!/^[\d.+\-*/()]+$/.test(s))return NaN;let i=0;
 const num=()=>{const m=s.slice(i).match(/^\d+(\.\d+)?|^\.\d+/);if(!m)throw 0;i+=m[0].length;return +m[0]};
 const fac=()=>{if(s[i]==='('){i++;const v=ex();if(s[i]!==')')throw 0;i++;return v}if(s[i]==='-'){i++;return -fac()}return num()};
 const term=()=>{let v=fac();while(s[i]==='*'||s[i]==='/'){const o=s[i++],r=fac();v=o==='*'?v*r:v/r}return v};
 const ex=()=>{let v=term();while(s[i]==='+'||s[i]==='-'){const o=s[i++],r=term();v=o==='+'?v+r:v-r}return v};
 try{const v=ex();return i===s.length&&isFinite(v)?v:NaN}catch(e){return NaN}}
const hasOp=v=>/[+\-−×÷*/()]/.test(String(v).trim().replace(/^-/,''));
const isFx=()=>E.cur&&E.cur!=='KRW';
const fmtAmt=n=>isFx()?(+n).toLocaleString('en-US',{maximumFractionDigits:2}):plain(n);
const curSym=c=>(CUR.find(x=>x[0]===c)||CUR[0])[1];
const fxTxt=f=>f&&f.c?curSym(f.c)+(+f.a).toLocaleString('en-US',{maximumFractionDigits:2}):'';
const payName=id=>{const p=(S.pays||[]).find(x=>x.id===id);if(!p)return '';const d=DPAY.find(x=>x[0]===p.id);return d&&p.name===d[1]&&ko()?d[2]:p.name};
function paintAmt(){const v=$('#amt').value,n=evalAmt(v),rate=+String($('#fxRate').value).replace(/,/g,'')||0;let t='';
 if(hasOp(v))t=isNaN(n)?k('Check the formula','계산식을 확인해 주세요'):'= '+(isFx()?fmtAmt(n)+' '+E.cur:won(n));
 if(isFx()&&!isNaN(n)&&n>0&&rate)t+=(t?'  ·  ':'')+'≈ '+won(Math.round(n*rate));
 $('#amtEq').textContent=t}
function paintCur(){const fx=isFx(),c=E.cur||'KRW';$('#curBtn').innerHTML=fx?`${esc(curSym(c))}<small>${c}</small>`:'₩';$('#amtSuf').style.visibility=fx?'hidden':'';$('#fxRow').hidden=!fx;$('#fxL').textContent=`1 ${c} =`;if(fx&&!$('#fxRate').value){const r=(S.prefs.fxr||{})[c];$('#fxRate').value=r?String(r):''}$('#fxRate').placeholder=k('Rate','환율');paintAmt()}
function dreamAdd(id,v){const d=S.dreams.find(x=>x.id===id);if(!d)return;d.saved=Math.max(0,(+d.saved||0)+v);saveMeta()}
function memoSugs(q){q=q.trim().toLowerCase();if(!q)return[];const seen=new Map();S.tx.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).forEach(t=>{if(!t.memo)return;const m=t.memo.toLowerCase(),cn=cname(cat(t.cat)).toLowerCase();if(!m.includes(q)&&!cn.includes(q))return;const key=t.memo+'|'+t.cat;if(!seen.has(key))seen.set(key,{t,n:0,st:m.startsWith(q)?2:m.includes(q)?1:0});seen.get(key).n++});return[...seen.values()].sort((a,b)=>b.st-a.st||b.n-a.n).slice(0,4)}
function paintSug(){const box=$('#memoSug'),inp=$('#memo'),L=memoSugs(inp.value);if(!L.length||document.activeElement!==inp||L.length===1&&L[0].t.memo===inp.value&&L[0].t.cat===E.cat){box.hidden=true;return}box.hidden=false;box.innerHTML=L.map(({t})=>`<button type="button" data-sug="${esc(t.id)}">${mk(cat(t.cat))}<span class="tx1"><b>${esc(t.memo)}</b><small>${esc(cname(cat(t.cat)))}${t.pay?' · '+esc(payName(t.pay)):''}</small></span><span class="num ${t.type==='inc'?'inc':'exp'}">${t.fx?esc(fxTxt(t.fx)):won(t.amount)}</span></button>`).join('')}
function applySug(id){const t=S.tx.find(x=>x.id===id);if(!t)return;$('#memo').value=t.memo;E.type=t.type;E.cat=S.cats.some(c=>c.id===t.cat)?t.cat:E.cat;if(t.pay)E.pay=t.pay;if(!evalAmt($('#amt').value)){if(t.fx){E.cur=t.fx.c;$('#fxRate').value=String(t.fx.r);$('#amt').value=fmtAmt(t.fx.a)}else{E.cur='KRW';$('#amt').value=plain(t.amount)}}$('#memoSug').hidden=true;paintTx();paintCur()}
function applyFav(f){E.type=f.type;if(S.cats.some(c=>c.id===f.cat))E.cat=f.cat;E.pay=f.pay||E.pay;E.cur='KRW';$('#amt').value=f.amount?plain(f.amount):'';if(f.memo)$('#memo').value=f.memo;paintTx();paintCur();toast(k('Filled from Favorites','자주 쓰는 내역으로 채웠어요'))}
function openTx(t,dup,date){
 E=t?{...t}:{type:U.tab==='stats'?U.st:U.tab==='journal'&&S.prefs.jm!=='list'?U.ct:'exp',cat:null,date:date||defDate(),amount:0,memo:''};
 if(dup){delete E.id;delete E.recId;delete E.ts;delete E.sample;E.hasPhoto=false;E.thumb='';E.date=today()}
 if(!t){const f=cat(U.tab==='journal'?(U.cv||U.filter):null);if(f.type){E.type=f.type;E.cat=f.id}}
 E.photo=undefined;E.phChanged=false;E.cge=false;
 $('#txT').textContent=E.id?k('Edit Entry','내역 편집'):k('New Entry','새 내역');E.plan=t&&!dup?!!t.plan:E.date>today();E.stT=!!(t&&!dup);
 E.cur=E.fx?E.fx.c:'KRW';$('#fxRate').value=E.fx?String(E.fx.r):'';E.pay=E.id||dup?(E.pay||''):(t&&t.pay)||S.prefs.lastPay||'';E.dream=E.dream||'';E.fe=false;{const ii=$('#instIn');ii.dataset.v='0';ii.value=k('None','없음')}$('#memoSug').hidden=true;
 $('#amt').value=E.fx?fmtAmt(E.fx.a):E.amount?plain(E.amount):'';$('#dt').value=E.date;$('#memo').value=E.memo||'';$('#txMore').hidden=!E.id;
 const r=$('#rep');r.checked=!!E.recId;r.disabled=!!E.recId;$('#repHint').innerHTML=E.recId?`${k('Repeats every month','매월 반복 중')} · <button class="nb mini" data-editrec style="min-height:0;padding:0">${k('Edit repeat','반복 설정 편집')}</button>`:esc(k('Records automatically on this day every month','이 날짜에 매달 자동으로 기록'));
 $('#memoL').innerHTML=[...new Set(S.tx.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).map(x=>x.memo).filter(Boolean))].slice(0,30).map(m=>`<option value="${esc(m)}">`).join('');
 paintTx();paintPh();paintCur();openS('txS');
}
let mCtx=null;
function txtW(t){try{mCtx=mCtx||document.createElement('canvas').getContext('2d');mCtx.font='600 14px '+getComputedStyle(document.body).fontFamily;return mCtx.measureText(t).width}catch(e){return t.length*8}}
function cgSpan(t,ed){const W=Math.min(window.innerWidth,640)-28,col=(W-16)/3,room=n=>n*col+(n-1)*8-58-(ed?22:0),w=txtW(t);return w<=room(1)?1:w<=room(2)?2:3}
const nameW=t=>[...t].reduce((a,ch)=>a+(/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(ch)?2:1),0);
const fitName=t=>{let o='';for(const ch of t){if(nameW(o+ch)>20)break;o+=ch}return o};
function catGrid(type,sel,attr,addAttr,ed){const W=Math.min(window.innerWidth,640)-28,col=(W-16)/3,bs=sp=>Math.floor(sp*col+(sp-1)*8)+'px';return cats(type).map(c=>{const n=cname(c),sp=cgSpan(n,ed);return `<button class="cg" style="--b:${bs(1)};--c:${safeC(c.color)}" data-${ed?'cated':attr}="${esc(c.id)}" aria-pressed="${!ed&&sel===c.id}" title="${esc(n)}">${mk(c)}<span class="cgn">${esc(n)}</span>${ed?`<span class="ped">${sv('<path d="M4 20h4L19 9l-4-4L4 16z"/>',14,2.4)}</span>`:''}</button>`}).join('')+(addAttr?`<button class="cg add" style="--b:${bs(1)}" data-${addAttr}>${k('+Category','+ 카테고리')}</button>`:'')}
function paintTx(){document.querySelectorAll('[data-pst]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.pst==='1')===!!E.plan));document.querySelectorAll('[data-tt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tt===E.type));$('#amtw').style.setProperty('--ex',E.type==='inc'?'var(--inc)':'var(--exp)');$('#cgrid').innerHTML=catGrid(E.type,E.cat,'pick','newcat2',E.cge);$('#cgrid').classList.toggle('edit',!!E.cge);$('#cgEdit').textContent=E.cge?k('Done','완료'):k('Edit','편집');
 $('#payRow').innerHTML=`<button class="chip" data-paysel="" aria-pressed="${!E.pay}">${k('Not Set','선택 안 함')}</button>`+(S.pays||[]).map(p=>`<button class="chip" data-paysel="${esc(p.id)}" aria-pressed="${E.pay===p.id}"><span class="dot" style="--c:${safeC(p.color||'#8e8e93')}"></span>${esc(payName(p.id))}</button>`).join('');
 $('#drWrap').hidden=!S.dreams.length||E.type!=='exp'&&!E.dream;$('#drRow').innerHTML=`<button class="chip" data-drsel="" aria-pressed="${!E.dream}">${k('None','안 함')}</button>`+S.dreams.map(d=>`<button class="chip" data-drsel="${esc(d.id)}" aria-pressed="${E.dream===d.id}">${esc(d.emoji||'✨')} ${esc(d.name)}</button>`).join('');
 const fv=(S.favs||[]);$('#favRow').hidden=!fv.length||!!E.id;$('#favRow').innerHTML=fv.map(f=>{const c=cat(f.cat);return `<button class="chip" data-fav="${esc(f.id)}"><span class="dot" style="--c:${safeC(c.color)}"></span>${esc(f.memo||cname(c))}${f.amount?` <span class="num" style="color:var(--sub)">${short(f.amount)}</span>`:''}${E.fe?'<span class="x">×</span>':''}</button>`}).join('')+(fv.length?`<button class="chip" data-fe style="color:var(--blue)">${E.fe?k('Done','완료'):k('Edit','편집')}</button>`:'');
 $('#instRow').hidden=!!E.id||E.type!=='exp';$('#instHint').textContent=k('Split into monthly payments','매달 나눠서 기록');
 $('#favSave').hidden=!!E.id}
function paintPh(){const has=E.photo||(!E.phChanged&&E.hasPhoto);$('#phLbl').textContent=has?k('Change','변경'):k('Add','추가');
 $('#phPrev').innerHTML=okImg(E.photo)?`<div class="ph"><img src="${E.photo}" alt="Attached photo" data-view><button class="phx" data-phdel aria-label="Remove photo">×</button></div>`:(has?`<p class="note">${k('Loading photo…','사진 불러오는 중…')}</p>`:'')}
function diff(a,b){const o=[],ca=cname(cat(a.cat)),cb=cname(cat(b.cat));if(a.type!==b.type)o.push(`${k('Type','구분')} ${tn(a.type)} → ${tn(b.type)}`);if(a.cat!==b.cat)o.push(`${k('Category','카테고리')} ${ca} → ${cb}`);if(+a.amount!==+b.amount)o.push(`${k('Amount','금액')} ${won(a.amount)} → ${won(b.amount)}`);if(a.date!==b.date)o.push(`${k('Date','날짜')} ${fmtS(a.date)} → ${fmtS(b.date)}`);if((a.memo||'')!==(b.memo||''))o.push(`${k('Memo','메모')} “${a.memo||''}” → “${b.memo||''}”`);if(!!a.hasPhoto!==!!b.hasPhoto)o.push(b.hasPhoto?k('Photo added','사진 추가'):k('Photo removed','사진 삭제'));else if(b.phNew)o.push(k('Photo changed','사진 변경'));if(!!a.plan!==!!b.plan)o.push(b.plan?k('Status → Planned','상태 → 예정'):k('Status → Confirmed','상태 → 확정'));return o.join('\n')}
function saveTx(){
 const raw=evalAmt($('#amt').value);if(isNaN(raw)||raw<=0){toast(isNaN(raw)?k('Check the formula','계산식을 확인해 주세요'):k('Enter an amount','금액을 입력해 주세요'));return}
 let a=Math.round(raw),fx=null;if(isFx()){const r=+String($('#fxRate').value).replace(/,/g,'');if(!(r>0)){toast(k('Enter the exchange rate','환율을 입력해 주세요'));$('#fxRate').focus();return}fx={c:E.cur,a:Math.round(raw*100)/100,r};a=Math.max(1,Math.round(raw*r));S.prefs.fxr={...(S.prefs.fxr||{}),[E.cur]:r}}
 if(!E.cat||!S.cats.some(c=>c.id===E.cat)){toast(k('Pick a category','카테고리를 골라 주세요'));return}
 const d=/^\d{4}-\d{2}-\d{2}$/.test($('#dt').value)?$('#dt').value:today(),old=E.id?S.tx.find(x=>x.id===E.id):null;
 const t={id:E.id||uid(),type:E.type,cat:E.cat,amount:a,date:d,memo:$('#memo').value.trim().slice(0,60),ts:E.ts||Date.now()};
 if(E.recId)t.recId=E.recId;if(E.plan)t.plan=true;if(fx)t.fx=fx;if(E.pay&&(S.pays||[]).some(p=>p.id===E.pay)){t.pay=E.pay;S.prefs.lastPay=E.pay}if(E.dream&&S.dreams.some(x=>x.id===E.dream))t.dream=E.dream;if(E.inst&&old)t.inst=E.inst;
 const instN=!old&&t.type==='exp'&&!$('#rep').checked?(+$('#instIn').dataset.v||0):0;
 if(instN>=2){const g=uid(),base=Math.floor(a/instN),list=[];for(let i=0;i<instN;i++){const x={...t,id:i?uid():t.id,amount:i?base:a-base*(instN-1),date:addMon(d,i),ts:t.ts+i,inst:{g,i:i+1,n:instN,total:a}};delete x.dream;delete x.fx;if(i)delete x.plan;list.push(x)}const bb=snapB(list);list.forEach(putTx);addLog('Added',txDesc(list[0]),ko()?`${instN}개월 할부 · 총 ${won(a)}`:`${instN}-month installment · ${won(a)} in total`);closeS('txS');U.y=+d.slice(0,4);U.m=+d.slice(5,7)-1;render();toast(ko()?`${instN}개월로 나눠 기록했어요`:`Split into ${instN} monthly payments`);budgetCheck(bb);return}if(E.sample&&old&&+old.amount===a)t.sample=true;
 if(E.phChanged){if(okImg(E.photo)){t.hasPhoto=true;t.thumb=E.thumb||''}}else if(E.hasPhoto){t.hasPhoto=true;t.thumb=E.thumb||''}
 let nr=null;if($('#rep').checked&&!E.recId){nr={id:uid(),type:t.type,cat:t.cat,amount:a,day:+d.slice(8),memo:t.memo,start:d.slice(0,7),last:d.slice(0,7),active:true};S.rec.push(nr);t.recId=nr.id;saveMeta()}
 const bb=snapB([t]);putTx(t);if(old&&old.dream)dreamAdd(old.dream,-(+old.amount||0));if(t.dream)dreamAdd(t.dream,+t.amount);
 if(E.phChanged){if(okImg(E.photo))putPhoto(t.id,E.photo);else if(old&&old.hasPhoto)delPhoto(t.id)}
 if(old){const df=diff(old,{...t,phNew:E.phChanged&&okImg(E.photo)});if(df)addLog('Edited',txDesc(t),df)}else addLog('Added',txDesc(t),t.hasPhoto?k('With photo','사진 첨부'):'');
 if(old&&old.plan&&!t.plan)toast(k('Confirmed','확정했어요'));
 if(nr)addLog('Recurring',ko()?`반복 내역 추가 · ${cname(cat(nr.cat))} 매월 ${nr.day}일 ${won(a)}`:`New recurring item · ${cname(cat(nr.cat))}, monthly on the ${ordN(nr.day)}, ${won(a)}`);
 closeS('txS');U.y=+d.slice(0,4);U.m=+d.slice(5,7)-1;if(U.tab==='calendar')U.day=d;render();toast(old?k('Updated','수정했어요'):k('Saved','기록했어요'));budgetCheck(bb);if(nr)runRec();
}
function removeTx(ids){
 const gone=S.tx.filter(x=>ids.includes(x.id));if(!gone.length)return;gone.forEach(t=>{if(t.dream)dreamAdd(t.dream,-(+t.amount||0))});
 gone.forEach(t=>delTx(t.id));addLog('Deleted',gone.length===1?txDesc(gone[0]):k(`${gone.length} entries deleted`,`${gone.length}건 삭제`),gone.length>1?gone.map(txDesc).join('\n'):'');
 const ph=gone.filter(t=>t.hasPhoto).map(t=>t.id);let undone=false;setTimeout(()=>{if(!undone)ph.forEach(delPhoto)},7000);
 render();toast(k(`${gone.length} deleted`,`${gone.length}건을 삭제했어요`),k('Undo','실행 취소'),()=>{undone=true;gone.forEach(t=>{putTx(t);if(t.dream)dreamAdd(t.dream,+t.amount)});addLog('Edited',k(`Undo delete · ${gone.length} restored`,`삭제 취소 · ${gone.length}건 복원`),gone.map(txDesc).join('\n'));render()});
}
function openCat(c,type,fromTx){
 CE=c?{...c,fromTx:false}:{id:null,type,name:'',color:PAL[(cats(type).length*5+2)%PAL.length],shape:'circle',emoji:'',fromTx:!!fromTx};
 if(c)CE.name=cname(c);
 CE.mt=CE.emoji?'emoji':'shape';CE.img=c?CI[c.id]||'':'';CE.imgCh=false;
 $('#catT').textContent=c?k('Edit Category','카테고리 편집'):ko()?`${tn(type)} 카테고리 추가`:'New '+tn(type)+' Category';$('#cn').value=CE.name;$('#cem').value=CE.emoji||'';$('#catMore').hidden=!c;
 $('#cbRow').hidden=CE.type!=='exp';const b=+(S.budget.cats||{})[CE.id]||0;$('#cb').value=b?plain(b):'';
 paintCat();openS('catS');
}
function paintCat(){const col=safeC(CE.color);
 document.querySelectorAll('[data-mt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mt===CE.mt));
 $('#shp').style.setProperty('--c',col);
 $('#shp').innerHTML=CE.mt==='shape'?Object.keys(SH).map(a=>`<button data-shape="${a}" aria-label="${a}" aria-pressed="${!CE.emoji&&CE.shape===a}"><svg viewBox="0 0 24 24">${SH[a]}</svg></button>`).join(''):EMO.map(e=>`<button data-emo="${e}" aria-pressed="${CE.emoji===e}"><span class="em">${e}</span></button>`).join('');
 $('#emIn').hidden=CE.mt!=='emoji';
 $('#pal').innerHTML=PAL.map(p=>`<button data-pal="${p}" style="--c:${p}" aria-label="Color ${p}" aria-pressed="${col.toLowerCase()===p}"></button>`).join('');
 $('#cc').value=col;$('#ciLbl').textContent=CE.img?k('Change','변경'):k('Add','추가');$('#ciDel').hidden=!CE.img;
 const pv=$('#cprev'),im=okImg(CE.img);pv.className='it'+(im?' ph':'');pv.style.setProperty('--img',im?`url('${CE.img}')`:'none');
 {const cn=$('#cn'),f=fitName(cn.value);if(f!==cn.value)cn.value=f;$('#cnCnt').textContent=nameW(cn.value.trim())+'/20'}
 pv.innerHTML=`${mk({color:col,shape:CE.shape,emoji:CE.mt==='emoji'?CE.emoji:''})}<span class="tx1"><b>${esc($('#cn').value||k('Category name','카테고리 이름'))}</b><small>${k('Preview','미리 보기')}</small></span><span class="am num" style="color:${im?'#fff':CE.type==='inc'?'var(--inc)':'var(--exp)'}">${CE.type==='inc'?'+':'−'}${won(12000)}</span>`}
function saveCat(){
 const name=fitName($('#cn').value.trim());if(!name){toast(k('Enter a name','이름을 입력해 주세요'));return}
 if(S.cats.some(c=>c.type===CE.type&&cname(c)===name&&c.id!==CE.id)){toast(k('That name is already used','같은 이름의 카테고리가 이미 있어요'));return}
 const color=safeC(CE.color),emoji=CE.mt==='emoji'?oneEmoji(CE.emoji):'',shape=SH[CE.shape]?CE.shape:'circle';let id=CE.id;
 if(id){const c=S.cats.find(x=>x.id===id),o=[];if(c){const old=cname(c);if(old!==name){o.push(`${k('Name','이름')} ${old} → ${name}`);c.name=name}if(c.color!==color)o.push(k('Color changed','색상 변경'));if((c.emoji||'')!==emoji||(c.shape||'circle')!==shape)o.push(k('Mark changed','표시 변경'));Object.assign(c,{color,emoji,shape})}if(o.length)addLog('Category',k(`${name} edited`,`${name} 수정`),o.join('\n'))}
 else{id='c_'+uid();S.cats.push({id,name,type:CE.type,color,emoji,shape});addLog('Category',ko()?`${tn(CE.type)} 카테고리 추가 · ${name}`:`New ${tn(CE.type).toLowerCase()} category · ${name}`);if(CE.fromTx){E.cat=id;paintTx()}}
 if(CE.type==='exp'){const nb=+$('#cb').value.replace(/\D/g,''),ob=+(S.budget.cats||{})[id]||0;if(nb!==ob){S.budget.cats={...(S.budget.cats||{})};if(nb)S.budget.cats[id]=nb;else delete S.budget.cats[id];addLog('Budget',`${name} ${k('budget','예산')} ${ob?won(ob):k('none','없음')} → ${nb?won(nb):k('none','없음')}`)}}
 if(CE.imgCh)putCI(id,okImg(CE.img)?CE.img:'');
 saveMeta();closeS('catS');render();if(isOpen('txS'))paintTx();toast(k('Saved','저장했어요'));
}
let BE={};
function openBud(){const m=U.tab==='home'||U.tab==='settings'?curYm():ymS(U.y,U.m),B=S.budget||{};BE={m,mode:(B.ov||{})[m]||B.rep==='once'&&B.from===m?'once':'every'};
 $('#bOnceB').textContent=ko()?`${+m.slice(5)}월만`:`Only ${MON[+m.slice(5)-1]}`;paintBud(true);openS('budS')}
function paintBud(fill){const m=BE.m,B=S.budget||{},ov=(B.ov||{})[m],once=BE.mode==='once';
 document.querySelectorAll('[data-brep]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.brep===BE.mode));
 $('#bEvery').hidden=once;$('#bOvDel').hidden=!(once&&ov);$('[data-bovdel]').textContent=k(`Remove ${MONL[+m.slice(5)-1]}'s own budget`,`${+m.slice(5)}월 전용 예산 삭제`);
 $('#bNote').textContent=once?(ko()?`${monY(+m.slice(0,4),+m.slice(5)-1)}에만 적용돼요. 다른 달은 반복 예산을 그대로 써요.`:`Applies to ${monY(+m.slice(0,4),+m.slice(5)-1)} only. Other months keep the repeating budget.`):k('The same budget repeats every month between these months.','정한 기간 동안 매달 같은 예산이 반복돼요.');
 if(!fill)return;const src=once?(ov||{total:B.total,cats:B.cats}):{total:B.total,cats:B.cats};
 $('#bFrom').value=B.rep==='once'?(B.from||curYm()):(B.from||'');$('#bUntil').value=B.until||'';
 $('#bt').value=+src.total?plain(src.total):'';$('#broll').checked=!!B.roll;
 $('#bcl').innerHTML=cats('exp').map(c=>{const v=+((src.cats||{})[c.id])||0;return `<label class="it">${mk(c)}<span style="flex:none;font-weight:600">${esc(cname(c))}</span><input class="rin money num" data-bc="${esc(c.id)}" inputmode="numeric" placeholder="${k('None','없음')}" value="${v?plain(v):''}"></label>`}).join('')}
function saveBud(){const m=BE.m,nt=+$('#bt').value.replace(/\D/g,''),nc={};document.querySelectorAll('[data-bc]').forEach(i=>{const v=+i.value.replace(/\D/g,'');if(v)nc[i.dataset.bc]=v});
 const B={...S.budget,ov:{...((S.budget||{}).ov||{})}},desc=[`${k('Monthly Total','월 전체')} ${nt?won(nt):k('none','없음')}`,...Object.entries(nc).map(([c,v])=>`${cname(cat(c))} ${won(v)}`)].join('\n');
 if(BE.mode==='once'){B.ov[m]={total:nt,cats:nc};addLog('Budget',ko()?`${monY(+m.slice(0,4),+m.slice(5)-1)} 전용 예산`:`Budget for ${monY(+m.slice(0,4),+m.slice(5)-1)} only`,desc)}
 else{const f=/^\d{4}-\d{2}$/.test($('#bFrom').value)?$('#bFrom').value:'',u=/^\d{4}-\d{2}$/.test($('#bUntil').value)?$('#bUntil').value:'';if(f&&u&&u<f){toast(k('The end month is before the start month','종료 월이 시작 월보다 빨라요'));return}Object.assign(B,{total:nt,cats:nc,rep:'every',from:f,until:u,roll:$('#broll').checked});addLog('Budget',k('Repeating budget changed','반복 예산 변경'),desc+'\n'+budNote(curYm()))}
 S.budget=B;saveMeta();closeS('budS');render();if(U.tab==='home'||U.tab==='settings')setTimeout(openBS,300);toast(k('Budget saved','예산을 저장했어요'))}
function openRec(r){RE=r?{...r}:{id:null,type:'exp',cat:null,amount:0,day:new Date().getDate(),memo:'',start:curYm(),active:true};
 $('#recT').textContent=r?k('Edit Recurring Journal','반복 내역 편집'):k('New Recurring Journal','반복 내역 추가');$('#ramt').value=RE.amount?plain(RE.amount):'';$('#rmemo').value=RE.memo||'';$('#rstart').value=RE.start;$('#ract').checked=RE.active!==false;$('#recMore').hidden=!r;
 {const rd=$('#rday'),dv=Math.min(31,Math.max(1,+RE.day||1));rd.dataset.v=dv;rd.value=dayTxt(dv)}paintRec();openS('recS')}
function paintRec(){document.querySelectorAll('[data-rt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rt===RE.type));$('#ramtw').style.setProperty('--ex',RE.type==='inc'?'var(--inc)':'var(--exp)');$('#rgrid').innerHTML=catGrid(RE.type,RE.cat,'rpick')}
function saveRec(){const a=+$('#ramt').value.replace(/\D/g,'');if(!a){toast(k('Enter an amount','금액을 입력해 주세요'));return}if(!RE.cat||!S.cats.some(c=>c.id===RE.cat)){toast(k('Pick a category','카테고리를 골라 주세요'));return}
 const st=/^\d{4}-\d{2}$/.test($('#rstart').value)?$('#rstart').value:curYm();
 const r={id:RE.id||uid(),type:RE.type,cat:RE.cat,amount:a,day:+$('#rday').dataset.v||1,memo:$('#rmemo').value.trim().slice(0,60),start:st,active:$('#ract').checked,last:RE.last||prevYm(st)};
 if(r.last<prevYm(st))r.last=prevYm(st);
 const i=S.rec.findIndex(x=>x.id===r.id);i<0?S.rec.push(r):S.rec[i]=r;saveMeta();
 const nm=r.memo||cname(cat(r.cat));addLog('Recurring',ko()?`${i<0?'반복 내역 추가':'반복 내역 수정'} · ${nm} 매월 ${dayLbl(r.day)} ${won(a)}${r.active?'':' (일시정지)'}`:`${i<0?'New recurring item':'Recurring item edited'} · ${nm}, monthly on the ${dayLbl(r.day)}, ${won(a)}${r.active?'':' (paused)'}`);
 closeS('recS');render();toast(k('Saved','저장했어요'));runRec()}
function openProf(){PE={...S.profile};$('#pName').value=PE.name||'';$('#pBook').value=PE.book||'';$('#pIntro').value=PE.intro||'';$('#pRem').value=PE.remarks||'';paintAv();openS('profS')}
function paintAv(){$('#pAv').innerHTML=okImg(PE.avatar)?`<img src="${PE.avatar}" alt="">`:I.person}
function saveProf(){S.profile={name:$('#pName').value.trim().slice(0,24),book:$('#pBook').value.trim().slice(0,28),intro:$('#pIntro').value.trim().slice(0,80),remarks:$('#pRem').value.trim().slice(0,400),avatar:okImg(PE.avatar)?PE.avatar:''};{const l=REG.list.find(x=>x.id===REG.cur);if(l){l.name=S.profile.book;regSave(true)}}saveMeta();closeS('profS');render();toast(k('Saved','저장했어요'))}
function openDream(d){DE=d?{...d}:{id:null,name:'',emoji:'',target:0,saved:0};if(!DE.em)DE.em=d&&d.emoji&&d.emoji!==suggestEmoji(d.name)?'pick':'auto';$('#drT').textContent=d?k('Edit Dream','꿈 편집'):k('New Dream','새 꿈');$('#drN').value=DE.name;$('#drTg').value=+DE.target?plain(DE.target):'';$('#drSv').value=+DE.saved?plain(DE.saved):'';$('#drMore').hidden=!d;paintDrEm();openS('drS')}
function paintDrEm(){document.querySelectorAll('[data-dem]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dem===DE.em));
 $('#drEm').innerHTML=DE.em==='auto'?`<div class="list"><div class="it plain"><span class="em" style="font-size:30px;width:42px;text-align:center;flex:none" id="drSug">${esc(suggestEmoji($('#drN').value))}</span><span class="tx1"><b>${k('Picked from the dream name','꿈 이름에 맞춰 골라 드려요')}</b><small>${k('Changes as you type the name','이름을 바꾸면 함께 바뀌어요')}</small></span></div></div>`:`<div class="shp" style="--c:var(--blue)">${DEMO.map(e=>`<button data-demo="${e}" aria-pressed="${DE.emoji===e}"><span class="em">${e}</span></button>`).join('')}</div><div class="list" style="margin-top:10px"><label class="it plain"><span style="flex:none;font-weight:600">${k('Your own','직접 입력')}</span><input id="drE" class="rin" maxlength="8" placeholder="${k('Type any emoji','이모지를 입력하세요')}" value="${esc(DE.emoji||'')}"></label></div>`}
function saveDream(){const name=$('#drN').value.trim();if(!name){toast(k('Name your dream','꿈 이름을 입력해 주세요'));return}const tg=+$('#drTg').value.replace(/\D/g,''),sv2=+$('#drSv').value.replace(/\D/g,'');if(!tg){toast(k('Enter a target amount','목표 금액을 입력해 주세요'));return}
 const d={id:DE.id||uid(),name:name.slice(0,30),emoji:DE.em==='auto'?suggestEmoji(name):(oneEmoji(DE.emoji)||'✨'),em:DE.em,target:tg,saved:sv2},i=S.dreams.findIndex(x=>x.id===d.id),old=S.dreams[i];i<0?S.dreams.push(d):S.dreams[i]=d;saveMeta();
 addLog('Dream',i<0?k(`New dream · ${d.name}, target ${won(tg)}`,`새 꿈 · ${d.name}, 목표 ${won(tg)}`):k(`${d.name} updated`,`${d.name} 수정`),old?[old.saved!==sv2?`${k('Saved','모은 금액')} ${won(old.saved)} → ${won(sv2)}`:'',old.target!==tg?`${k('Target','목표')} ${won(old.target)} → ${won(tg)}`:''].filter(Boolean).join('\n'):'');
 closeS('drS');render();toast(sv2>=tg?k('Dream reached — well done!','목표 달성! 축하해요'):k('Saved','저장했어요'))}
function paintQ(){$('#qL').innerHTML=S.quotes.map(x=>`<div class="it plain"><span class="tx1"><b style="white-space:normal;font-weight:500">${esc(x.t)}</b><small>— ${esc(x.p||'')}${x.s?', '+esc(x.s):''}</small></span><button class="nb" data-qdel="${esc(x.id)}" style="color:var(--exp)">${k('Delete','삭제')}</button></div>`).join('')||`<div class="it plain"><span class="val">${k('Your own quotes appear on Home too','내 명언도 홈에 함께 나와요')}</span></div>`}
function paintTool(){const n=U.sel.size,all=listVisible().filter(t=>!t.virt).length;document.querySelector('[data-ball]').textContent=n&&n===all?k('Deselect','선택 해제'):k('Select all','전체 선택');['bcat','bdate','bdel'].forEach(a=>document.querySelector(`[data-${a}]`).disabled=!n);document.querySelector('[data-bdel]').textContent=n?k(`Delete ${n}`,`삭제 ${n}`):k('Delete','삭제')}
function openPick(){const ids=[...U.sel],ty=new Set(S.tx.filter(t=>ids.includes(t.id)).map(t=>t.type));
 $('#pickB').innerHTML=(ty.size>1?`<p class="note">${k('Your selection mixes income and expense. They will all take the type of the category you pick.','수입과 지출이 섞여 있어요. 고른 카테고리의 구분으로 함께 바뀌어요.')}</p>`:'')+['exp','inc'].map(t=>`<div class="lbl">${tn(t)}</div><div class="list">${cats(t).map(c=>`<button class="it" data-bpick="${esc(c.id)}">${mk(c)}<span class="tx1"><b>${esc(cname(c))}</b></span></button>`).join('')}</div>`).join('');openS('pickS')}
function readImg(file,max,limit){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const s=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);URL.revokeObjectURL(u);let qy=.85,out=cv.toDataURL('image/jpeg',qy);while(out.length>limit&&qy>.35){qy-=.1;out=cv.toDataURL('image/jpeg',qy)}let f=.75;while(out.length>limit&&f>.2){const c2=document.createElement('canvas');c2.width=Math.round(w*f);c2.height=Math.round(h*f);c2.getContext('2d').drawImage(cv,0,0,c2.width,c2.height);out=c2.toDataURL('image/jpeg',.6);f-=.15}res(out)};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u})}
function pickImg(f){imgFor=f;$('#fImg').value='';$('#fImg').click()}
/* ---------- data ---------- */
function csvText(){const rows=[[k('Date','날짜'),k('Type','구분'),k('Category','카테고리'),k('Amount','금액'),k('Memo','메모'),k('Status','상태'),k('Paid With','결제 수단')],...S.tx.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(t=>[t.date,tn(t.type),cname(cat(t.cat)),t.amount,t.memo||'',t.plan?k('Planned','예정'):k('Confirmed','확정'),t.pay?payName(t.pay):''])];return rows.map(r=>r.map(v=>/[",\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':v).join(',')).join('\n')}
const needBk=()=>{if(mode==='db'||S.tx.filter(t=>!t.sample).length<5)return false;const now=Date.now(),D=864e5,base=S.prefs.lastBk||S.prefs.bkStart||now;return now-base>30*D&&now-(S.prefs.bkSnooze||0)>7*D};
function buildExport(kind){const st=today().replace(/-/g,'');if(kind==='json')return{name:`dream-ledger-backup-${st}.json`,mime:'application/json',data:JSON.stringify({app:'dream-ledger',version:4,exported:new Date().toISOString(),profile:{...S.profile,avatar:''},cats:S.cats,pays:S.pays,favs:S.favs,budget:S.budget,rec:S.rec,dreams:S.dreams,quotes:S.quotes,events:S.events,todos:S.todos,prefs:{...S.prefs,pin:undefined,pinR:undefined},tx:S.tx.map(t=>{const r={...t};delete r.thumb;delete r.hasPhoto;return r})})};return{name:`dream-ledger-${st}.csv`,mime:'text/csv;charset=utf-8',data:'﻿'+csvText()}}
async function saveFile(name,data,mime){
 if(DL){try{await DL.save({filename:name,data});toast(k('File saved','파일을 저장했어요'));return true}catch(e){const c=String(e&&(e.code||e.message)||'');if(/declin|cancel|abort|denied/i.test(c)){toast(k('Save canceled','저장을 취소했어요'));return false}}}
 if(!window.claude){try{const bl=new Blob([data],{type:mime}),u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(k('File saved','파일을 저장했어요'));return true}catch(e){}}
 try{await navigator.clipboard.writeText(data);toast(k('Files can’t be saved here, so the contents were copied','파일 저장이 안 되는 화면이라 내용을 복사했어요'))}catch(e){toast(k('Export is blocked on this screen','이 화면에서는 내보내기가 막혀 있어요'))}return false}
async function doExport(kind){const x=buildExport(kind);const ok=await saveFile(x.name,x.data,x.mime);if(ok&&kind==='json'){S.prefs.lastBk=Date.now();saveMeta();if(U.tab==='home'||U.tab==='settings')render()}}
function sumText(){const m=curYm(),y=+m.slice(0,4),mo=+m.slice(5)-1,L=inMonth(y,mo),I2=sum(L,'inc'),X=sum(L,'exp'),by={};L.forEach(x=>{if(x.type==='exp'&&!x.plan)by[x.cat]=(by[x.cat]||0)+(+x.amount||0)});const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,3),B=bud(m);
 return [`Dream Ledger · ${monY(y,mo)}${pLbl(m)?` (${pLbl(m)})`:''}`,`${tn('inc')} ${won(I2)}`,`${tn('exp')} ${won(X)}`,`${k('Balance','합계')} ${X>I2?'−':''}${won(I2-X)}`,...(+B.total?[`${k('Budget','예산')} ${Math.round(X/B.total*100)}% (${won(B.total)})`]:[]),...(top.length?['',k('Top spending','많이 쓴 곳')+':',...top.map(([c,v],i)=>`${i+1}. ${cname(cat(c))} ${won(v)}`)]:[])].join('\n')}
async function shareData(kind){
 if(kind==='sum'){const txt=sumText();if(navigator.share){try{await navigator.share({title:'Dream Ledger',text:txt});return}catch(e){if(e&&e.name==='AbortError')return}}try{await navigator.clipboard.writeText(txt);toast(k('Summary copied — paste it anywhere','요약을 복사했어요. 원하는 곳에 붙여 넣으세요'))}catch(e){toast(k('Sharing isn’t available here','여기서는 공유할 수 없어요'))}return}
 const x=buildExport(kind);try{const f=new File([x.data],x.name,{type:x.mime});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:x.name});if(kind==='json'){S.prefs.lastBk=Date.now();saveMeta()}return}}catch(e){if(e&&e.name==='AbortError')return}
 toast(k('This browser can’t share files, so it was saved instead','이 브라우저는 파일 공유가 안 돼서 저장했어요'));doExport(kind)}
function remIcs(){const t=(S.prefs.remT||'21:00').replace(':',''),d=today().replace(/-/g,'');const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AndYolo//Dream Ledger//EN','BEGIN:VEVENT','UID:dream-ledger-daily-reminder','DTSTAMP:'+d+'T000000Z','DTSTART:'+d+'T'+t+'00','DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:'+k('Log today in Dream Ledger','Dream Ledger 오늘 기록하기'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Dream Ledger','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');saveFile('dream-ledger-reminder.ics',ics,'text/calendar').then(ok=>{if(ok)setTimeout(()=>toast(k('Open the file to add the daily alarm to your calendar','파일을 열면 캘린더에 매일 알림이 추가돼요')),1800)})}
function remCheck(){if(!S.prefs.rem||loading||!$('#lock').hidden||anySheet())return;const n=new Date(),hm=pad(n.getHours())+':'+pad(n.getMinutes()),td=today();if(hm<(S.prefs.remT||'21:00')||S.prefs.remShown===td)return;if(S.tx.some(t=>t.date===td&&!t.sample&&!t.recId))return;S.prefs.remShown=td;saveMeta();toast(k('You haven’t logged anything today','오늘 아직 기록이 없어요'),k('Add','기록하기'),()=>openTx(null,false,td))}
setInterval(remCheck,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(remCheck,1500)});
const validTx=t=>t&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)&&+t.amount>0&&(t.type==='inc'||t.type==='exp');
const cleanId=s=>String(s||'').replace(/[^A-Za-z0-9_-]/g,'').slice(0,60);
function impJson(o){if(!o||!Array.isArray(o.tx))throw 0;const tx=o.tx.filter(validTx),cs=(Array.isArray(o.cats)?o.cats:[]).filter(c=>c&&cleanId(c.id)&&c.name&&(c.type==='inc'||c.type==='exp'));
 ask(k(`Import ${tx.length} entries and ${cs.length} categories from this backup? Matching entries are overwritten; everything else stays.`,`백업 파일에서 내역 ${tx.length}건, 카테고리 ${cs.length}개를 가져올까요? 같은 내역은 덮어쓰고 나머지 기록은 그대로 둬요.`),k('Import','가져오기'),()=>{
  cs.forEach(c=>{const id=cleanId(c.id);if(!S.cats.some(x=>x.id===id))S.cats.push({id,name:String(c.name).slice(0,16),type:c.type,color:safeC(c.color),shape:SH[c.shape]?c.shape:'circle',emoji:oneEmoji(c.emoji)})});
  if(o.budget&&!+S.budget.total&&!Object.keys(S.budget.cats||{}).length)S.budget={total:+o.budget.total||0,cats:{...(o.budget.cats||{})}};
  if(Array.isArray(o.rec))o.rec.forEach(r=>{if(r&&cleanId(r.id)&&!S.rec.some(x=>x.id===r.id)&&(r.type==='inc'||r.type==='exp'))S.rec.push({id:cleanId(r.id),type:r.type,cat:cleanId(r.cat),amount:+r.amount||0,day:+r.day||1,memo:String(r.memo||'').slice(0,60),start:/^\d{4}-\d{2}$/.test(r.start)?r.start:curYm(),last:/^\d{4}-\d{2}$/.test(r.last)?r.last:'',active:r.active!==false})});
  if(Array.isArray(o.dreams))o.dreams.forEach(d=>{if(d&&cleanId(d.id)&&!S.dreams.some(x=>x.id===d.id))S.dreams.push({id:cleanId(d.id),name:String(d.name||'').slice(0,30),emoji:oneEmoji(d.emoji)||'✨',target:+d.target||0,saved:+d.saved||0})});
  if(Array.isArray(o.events))o.events.forEach(e=>{if(e&&cleanId(e.id)&&e.title&&!S.events.some(x=>x.id===e.id))S.events.push({id:cleanId(e.id),title:String(e.title).slice(0,60),date:/^\d{4}-\d{2}-\d{2}$/.test(e.date)?e.date:today(),time:/^\d{2}:\d{2}$/.test(e.time||'')?e.time:'',color:safeC(e.color),memo:String(e.memo||'').slice(0,80)})});
  if(Array.isArray(o.todos))o.todos.forEach(t=>{if(t&&cleanId(t.id)&&t.title&&!S.todos.some(x=>x.id===t.id))S.todos.push({id:cleanId(t.id),title:String(t.title).slice(0,160),due:/^\d{4}-\d{2}-\d{2}$/.test(t.due||'')?t.due:'',memo:String(t.memo||'').slice(0,80),done:!!t.done,doneAt:+t.doneAt||0,ct:+t.ct||Date.now()})});
  if(Array.isArray(o.pays))o.pays.forEach(p=>{if(p&&cleanId(p.id)&&p.name&&!S.pays.some(x=>x.id===p.id))S.pays.push({id:cleanId(p.id),name:String(p.name).slice(0,20),color:safeC(p.color)})});
  if(Array.isArray(o.favs))o.favs.forEach(f=>{if(f&&cleanId(f.id)&&!S.favs.some(x=>x.id===f.id)&&S.favs.length<12)S.favs.push({id:cleanId(f.id),type:f.type==='inc'?'inc':'exp',cat:cleanId(f.cat),amount:Math.round(+f.amount)||0,memo:String(f.memo||'').slice(0,30),pay:cleanId(f.pay)})});
  saveMeta();tx.forEach(t=>putTx({id:cleanId(t.id)||uid(),type:t.type,cat:cleanId(t.cat),amount:Math.round(+t.amount),date:t.date,memo:String(t.memo||'').slice(0,60),ts:+t.ts||Date.now(),...(t.recId?{recId:cleanId(t.recId)}:{}),...(t.plan?{plan:true}:{}),...(t.pay?{pay:cleanId(t.pay)}:{}),...(t.dream?{dream:cleanId(t.dream)}:{}),...(t.fx&&t.fx.c&&+t.fx.r>0?{fx:{c:String(t.fx.c).slice(0,3),a:+t.fx.a||0,r:+t.fx.r}}:{}),...(t.inst&&+t.inst.n?{inst:{g:cleanId(t.inst.g),i:+t.inst.i||1,n:+t.inst.n,total:+t.inst.total||0}}:{})}));
  addLog('Import',k(`Backup file · ${tx.length} entries`,`백업 파일 · 내역 ${tx.length}건`));render();toast(k(`${tx.length} entries imported`,`${tx.length}건을 가져왔어요`));runRec()},false)}
function parseCsv(s){const rows=[];let r=[],f='',qt=false;s=s.replace(/^﻿/,'');for(let i=0;i<s.length;i++){const ch=s[i];if(qt){if(ch==='"'){if(s[i+1]==='"'){f+='"';i++}else qt=false}else f+=ch}else if(ch==='"')qt=true;else if(ch===','){r.push(f);f=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&s[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=ch}if(f||r.length){r.push(f);rows.push(r)}return rows.filter(x=>x.some(v=>v.trim()))}
function impCsv(txt){const rows=parseCsv(txt);if(!rows.length)throw 0;const h=rows[0].map(x=>x.trim().toLowerCase()),fi=(...a)=>h.findIndex(x=>a.includes(x));let ix={d:fi('date','날짜'),t:fi('type','구분'),c:fi('category','카테고리'),a:fi('amount','금액'),m:fi('memo','메모')},body=rows.slice(1);
 if(ix.d<0||ix.a<0){ix={d:0,t:1,c:2,a:3,m:4};body=rows}
 const out=[],nc=[];
 body.forEach(r=>{const mm=(r[ix.d]||'').trim().replace(/[./]/g,'-').match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(!mm)return;const d=mm[1]+'-'+pad(+mm[2])+'-'+pad(+mm[3]);
  const a=Math.abs(+(r[ix.a]||'').replace(/[^\d-]/g,''));if(!a)return;const ty=/수입|inc/i.test(r[ix.t]||'')?'inc':'exp';
  const cn=((ix.c>=0?r[ix.c]:'')||k('Others','기타')).trim().slice(0,16)||k('Others','기타');let c=S.cats.find(x=>x.type===ty&&(x.name===cn||cname(x)===cn))||nc.find(x=>x.type===ty&&x.name===cn);
  if(!c){c={id:'c_'+uid()+nc.length,name:cn,type:ty,color:PAL[((S.cats.length+nc.length)*5)%PAL.length],shape:'circle',emoji:''};nc.push(c)}
  const st=fi('status','상태'),pl=st>=0&&/planned|예정/i.test(r[st]||'');out.push({id:uid()+out.length,type:ty,cat:c.id,amount:a,date:d,memo:(ix.m>=0?r[ix.m]||'':'').trim().slice(0,60),ts:Date.now()+out.length,...(pl?{plan:true}:{})})});
 if(!out.length)throw 0;
 ask(ko()?`CSV에서 내역 ${out.length}건을 가져올까요?${nc.length?` 새 카테고리 ${nc.length}개도 만들어져요.`:''}`:`Import ${out.length} entries from this CSV?${nc.length?` ${nc.length} new categor${nc.length===1?'y':'ies'} will be created.`:''}`,k('Import','가져오기'),()=>{if(nc.length){S.cats.push(...nc);saveMeta()}out.forEach(putTx);addLog('Import',k(`CSV · ${out.length} entries`,`CSV · 내역 ${out.length}건`),nc.length?k('New categories: ','새 카테고리: ')+nc.map(c=>c.name).join(', '):'');render();toast(k(`${out.length} entries imported`,`${out.length}건을 가져왔어요`))},false)}
function samplePool(){
 const R=(a,b)=>Math.round((a+Math.random()*(b-a))/100)*100,td=today(),out=[],K2=ko();
 for(let i=2;i>=0;i--){const d0=new Date(n0.getFullYear(),n0.getMonth()-i,1),y=d0.getFullYear(),m=d0.getMonth(),n=new Date(y,m+1,0).getDate();
  const add=(day,c,amount,en,kr,type='exp')=>{if(!S.cats.some(x=>x.id===c))return;const ds=ymS(y,m)+'-'+pad(Math.min(day,n));if(ds>td)return;out.push({type,cat:c,amount,date:ds,memo:K2?kr:en})};
  add(25,'i_salary',3200000,'Salary','월급','inc');add(12,'i_side',R(150000,400000),'Freelance payout','외주 정산','inc');add(3,'i_fin',R(8000,20000),'Interest','예금 이자','inc');
  add(1,'e_house',650000,'Rent','월세');add(5,'e_house',R(120000,180000),'Maintenance fee','관리비');add(10,'e_house',R(52000,60000),'Phone bill','휴대폰 요금');
  [['Lunch · kimchi stew','점심 김치찌개'],['Team lunch','팀 점심'],['Delivery dinner','저녁 배달'],['Convenience store','편의점'],['Pho','점심 쌀국수'],['Weekend dinner','주말 외식'],['Gimbap','김밥'],['Tonkatsu','점심 돈까스'],['Bibimbap','비빔밥'],['Tteokbokki','떡볶이']].forEach((x,j)=>add(1+j*3,'e_food',R(6000,38000),x[0],x[1]));
  [['Americano','아메리카노'],['Latte','라떼'],['Bakery','빵'],['Americano','아메리카노'],['Dessert','디저트'],['Bubble tea','버블티']].forEach((x,j)=>add(2+j*5,'e_cafe',R(3500,9000),x[0],x[1]));
  add(4,'e_trans',50000,'Transit card top-up','교통카드 충전');add(13,'e_trans',R(9000,20000),'Taxi','택시');add(22,'e_trans',R(48000,60000),'KTX','KTX');
  add(8,'e_life',R(60000,120000),'Groceries','마트 장보기');add(22,'e_life',R(15000,40000),'Household items','생활용품');add(27,'e_life',R(20000,60000),'Groceries','마트 장보기');
  add(14,'e_shop',R(30000,150000),'Clothes','옷');add(28,'e_shop',R(15000,60000),'Online order','온라인 주문');add(19,'e_fun',R(14000,45000),'Movie','영화');add(9,'e_fun',R(9000,20000),'Books','책');
  add(17,'e_health',R(8000,30000),'Pharmacy','약국');add(6,'e_health',R(50000,80000),'Gym','헬스장');add(21,'e_event',100000,'Wedding gift','친구 결혼식 축의금')}
 return out}
function sampleQ(){const max=Math.min(30,samplePool().length);
 dialog(k('Add Sample Entries','예시 데이터 넣기'),`<p>${k('See how Dream Ledger looks with data. Sample entries are spread over the last three months (up to 30).','데이터가 있을 때 어떻게 보이는지 확인해 보세요. 예시는 최근 3개월에 나눠 들어가요 (최대 30건).')}</p><div class="stp"><button data-sn="-5" aria-label="−5">−5</button><b class="num" id="snV">0</b><button data-sn="5" aria-label="+5">+5</button></div>`,[{t:k('Cancel','취소')},{t:k('Next','다음'),f:()=>{const c=Math.min(+$('#snV').textContent||0,max);if(!c){toast(k('Choose at least 5','5건 이상 골라 주세요'));return sampleQ()}dialog(k(`Add ${c} sample entries?`,`예시 ${c}건을 넣을까요?`),`<p>${k('They’re marked as samples, so you can remove them all at once in Settings → Data.','예시로 표시돼서 설정 → 데이터에서 한 번에 지울 수 있어요.')}</p>`,[{t:k('Back','이전'),f:()=>sampleQ()},{t:k('Add','넣기'),f:()=>addSample(c)}])}}]);
 $('#dlg').dataset.max=max;
}
function addSample(n){const pool=samplePool();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 const out=pool.slice(0,n).map((t,i)=>({...t,id:'s'+uid()+i,ts:Date.now()+i,sample:true}));out.forEach(putTx);addLog('Added',k(`${out.length} sample entries`,`예시 데이터 ${out.length}건`));
 render();toast(k(`${out.length} sample entries added`,`예시 내역 ${out.length}건을 넣었어요`))}
function resetAll(){
 dialog(k('Reset All Data?','모든 기록을 초기화할까요?'),`<p>${k('Every entry, recurring item, budget, dream, event, to-do, category, your own quotes, Keeper info and background will go back to a fresh start. App settings like language, theme and passcode stay. This can’t be undone, so export a backup first.','모든 내역·반복 내역·예산·꿈 저축·일정·할 일·카테고리·내 명언·작성자 정보·배경이 처음 상태로 돌아가요. 언어·테마·암호 같은 앱 설정은 그대로예요. 되돌릴 수 없으니 먼저 백업 파일을 내보내 두세요.')}</p>`,[{t:k('Cancel','취소')},{t:k('Export Backup','백업 내보내기'),f:()=>doExport('json')},{t:k('Continue','계속'),c:'red',f:resetStep2}]);
}
let TYPED=null;
function typedDlg(title,word,ok,fn,extra){TYPED={word,fn};dialog(title,`<p>${ko()?`정말 진행하려면 아래 칸에 <b style="color:var(--exp)">${word}</b>를 입력하세요.`:`To confirm, type <b style="color:var(--exp)">${word}</b> below.`}</p><input class="typein" id="rsIn" autocomplete="off" aria-label="${word}">${extra||''}`,[{t:k('Cancel','취소')},{t:ok,c:'red',f:()=>{}}]);dlgBtns[1].f=null;setTimeout(()=>{const i=$('#rsIn');i&&i.focus()},50);$('#dlgA').querySelector('[data-dlg="1"]').dataset.rs='1'}
function resetStep2(){typedDlg(k('Final check','마지막 확인'),k('RESET','초기화'),k('Reset Everything','모두 초기화'),clr=>doReset(clr),`<label class="ckl"><input type="checkbox" id="rsLog">${k('Also clear Update History','업데이트 내역도 비우기')}</label>`)}
function clearHist(){dialog(k('Clear Update History?','업데이트 내역을 비울까요?'),`<p>${k('Every record of what changed and when will be removed. Your entries stay as they are. This can’t be undone.','언제 무엇이 바뀌었는지에 대한 기록이 모두 지워져요. 가계부 내역은 그대로 남고, 되돌릴 수 없어요.')}</p>`,[{t:k('Cancel','취소')},{t:k('Continue','계속'),c:'red',f:()=>typedDlg(k('Final check','마지막 확인'),k('DELETE','삭제'),k('Clear History','내역 비우기'),()=>{clearLog();if(isOpen('logS'))paintLog();render();toast(k('Update History cleared','업데이트 내역을 비웠어요'))})}])}
function doReset(clr){const n=S.tx.length;S.tx.filter(t=>t.hasPhoto).forEach(t=>delPhoto(t.id));if(mode!=='db'){P={};try{KV.del(KP)}catch(e){}}Object.keys(CI).forEach(a=>putCI(a,''));S.tx.slice().forEach(t=>delTx(t.id));S.cats=defCats();S.budget={total:0,cats:{}};S.rec=[];S.dreams=[];S.quotes=[];S.events=[];S.todos=[];S.profile=blank().profile;if(BG)saveBg('');S.prefs.bgc='default';applyBgc();qIdx=null;saveMeta();regSave(true);if(clr)clearLog();U.filter=null;U.cv=null;render();toast(k(`Everything was reset (${n} entries removed)`,`모두 초기화했어요 (내역 ${n}건 삭제)`))}
