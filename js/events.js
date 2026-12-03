"use strict";
/* ---------- events ---------- */
function go(tab){const same=U.tab===tab;U.ced=false;if(tab==='home'){const all=qlib().length+S.quotes.length;if(all>1){let n;do{n=Math.floor(Math.random()*all)}while(n===qIdx);qIdx=n}}U.tab=TABS.includes(tab)?tab:'home';if(same&&tab==='journal')U.cv=null;U.sel=null;closeMP();if(location.hash.slice(1)!==U.tab)history.replaceState(null,'','#'+U.tab);window.scrollTo(0,0);render();anim()}
function shiftMonth(d){U.slide=d;const x=new Date(U.y,U.m+d,1);U.y=x.getFullYear();U.m=x.getMonth();U.sel=null;render()}
let lpFired=false,lp=null;
document.addEventListener('click',e=>{
 {const ds=e.target.closest('[data-dseg]');if(ds){const[kk,ii]=ds.dataset.dseg.split(':');DSEL[kk]=DSEL[kk]===+ii?undefined:+ii;render();return}}
 if(!$('#mpop').hidden&&!e.target.closest('#mpop,[data-mpick]'))closeMP();
 if(e.target.id==='dlg'){closeDlg();return}
 const b=e.target.closest('button,[data-view]');if(!b)return;const d=b.dataset;
 if(d.rs&&TYPED){const ok=($('#rsIn').value||'').trim().toUpperCase()===TYPED.word.toUpperCase();if(!ok){toast(ko()?`‘${TYPED.word}’를 정확히 입력해 주세요`:`Type ${TYPED.word} exactly to continue`);$('#rsIn').focus();return}const lg=$('#rsLog'),clr=lg?lg.checked:false,f=TYPED.fn;TYPED=null;closeDlg();f(clr);return}
 if(d.adm){if(($('#admPw').value||'')!=='0424'){toast(k('Wrong password','비밀번호가 맞지 않아요'));$('#admPw').value='';$('#admPw').focus();return}closeDlg();paintQL();return openS('qlS')}
 if(d.cd!==undefined&&!$('#dlg').hidden)closeDlg();
 if(d.dlg!==undefined){const x=dlgBtns[+d.dlg];closeDlg();if(x&&x.f)x.f();return}
 if(d.sn){const v=Math.max(0,Math.min(+$('#dlg').dataset.max||30,(+$('#snV').textContent||0)+(+d.sn)));$('#snV').textContent=v;return}
 if(d.tx&&d.tx.startsWith('v_')){openVirt(d.tx);return}
 if(d.tx){if(lpFired){lpFired=false;return}if(U.sel){U.sel.has(d.tx)?U.sel.delete(d.tx):U.sel.add(d.tx);paintRes();paintTool();return}return openTx(S.tx.find(x=>x.id===d.tx))}
 if('close' in d)return closeTop();
 if(d.tab)return go(d.tab);
 if(d.mon!==undefined)return shiftMonth(+d.mon);
 if('mpick' in d){$('#mpop').hidden?openMP():closeMP();return}
 if(d.py){PY+=+d.py;return paintMP()}
 if(d.mpm!==undefined){U.y=PY;U.m=+d.mpm;U.sel=null;closeMP();if(U.tab==='journal'&&S.prefs.jm==='list'&&S.prefs.lscope!=='month'){S.prefs.lscope='month';saveMeta()}return render()}
 if('mnow' in d){const c=curYm();U.y=+c.slice(0,4);U.m=+c.slice(5)-1;closeMP();if(U.tab==='journal'&&S.prefs.jm==='list'&&S.prefs.lscope!=='month'){S.prefs.lscope='month';saveMeta()}return render()}
 if('add' in d)return openTx();
 if('plus' in d){if(U.tab==='calendar'){if(S.prefs.cm==='todo')return openTd(null);if(S.prefs.cm==='ev')return openEv(null,today());return plusMenu()}return openTx()}
 if('ced' in d){U.ced=!U.ced;return render()}
 if(d.evdel){const e=S.events.find(x=>x.id===d.evdel);if(!e)return;S.events=S.events.filter(x=>x!==e);saveMeta();render();return toast(k('Event deleted','일정을 삭제했어요'),k('Undo','되돌리기'),()=>{S.events.push(e);saveMeta();render()})}
 if(d.tddel){const t=S.todos.find(x=>x.id===d.tddel);if(!t)return;S.todos=S.todos.filter(x=>x!==t);saveMeta();render();return toast(k('To-do deleted','할 일을 삭제했어요'),k('Undo','되돌리기'),()=>{S.todos.push(t);saveMeta();render()})}
 if(d.cm){U.ced=false;if(S.prefs.cm!==d.cm){S.prefs.cm=d.cm;saveMeta();window.scrollTo(0,0);render();anim()}return}
 if('addev' in d)return openEv(null,U.tab==='calendar'&&S.prefs.cm==='cal'?U.day:null);
 if('addtd' in d)return openTd(null,U.tab==='calendar'&&S.prefs.cm==='cal'?U.day:'');
 if(d.ev)return openEv(S.events.find(x=>x.id===d.ev));
 if(d.evc){EV.color=d.evc;return paintEvC()}
 if(d.evs){EV.shape=d.evs;return paintEvC()}
 if(d.tdck){const t=S.todos.find(x=>x.id===d.tdck);if(t){t.done=!t.done;t.doneAt=t.done?Date.now():0;saveMeta();render();if(t.done)toast(k('Done!','완료!'),k('Undo','되돌리기'),()=>{t.done=false;t.doneAt=0;saveMeta();render()})}return}
 if(d.td)return openTd(S.todos.find(x=>x.id===d.td));
 if('tdq' in d)return addQuickTd();
 if('tdclr' in d){const n=S.todos.filter(t=>t.done).length;return ask(k(`Remove ${n} completed to-do${n===1?'':'s'}?`,`완료한 할 일 ${n}개를 지울까요?`),k('Remove','지우기'),()=>{S.todos=S.todos.filter(t=>!t.done);saveMeta();render()})}
 if('lmore' in d){U.lim=(U.lim||40)+40;return paintRes()}
 if(d.ls){if(S.prefs.lscope!==d.ls){S.prefs.lscope=d.ls;U.sel=null;U.lim=40;saveMeta();render()}return}
 if(d.qle!==undefined)return openQE(+d.qle);
 if('qladd' in d)return openQE(-1);
 if('qlreset' in d)return ask(k('Restore the original quote list? Your edits to built-in quotes will be lost.','처음 명언 목록으로 되돌릴까요? 기본 명언에 한 수정은 사라져요.'),k('Restore','복원'),()=>{saveQlib(QUOTES.map(([t,p,s2])=>({t,p,s:s2})));paintQL();render()});
 if('addtoday' in d)return openTx(null,false,today());
 if('selstart' in d){U.sel=new Set();return render()}
 if('selend' in d){U.sel=null;return render()}
 if(d.jm){if(S.prefs.jm!==d.jm){S.prefs.jm=d.jm;U.sel=null;saveMeta();render();anim()}return}
 if(d.f!==undefined){U.filter=d.f||null;U.lim=40;paintRes();document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',(c.dataset.f||null)===U.filter));return}
 if(d.day){U.day=d.day;return render()}
 if(d.cday!==undefined){U.cday=d.cday&&U.cday!==d.cday?d.cday:null;return render()}
 if(d.st){U.st=d.st;return render()}
 if(d.ct){U.ct=d.ct;return render()}
 if(d.chart){if(S.prefs.chart!==d.chart){S.prefs.chart=d.chart;saveMeta();render()}return}
 if(d.cv){U.cv=d.cv;U.cday=null;window.scrollTo(0,0);render();return anim('push')}
 if(d.gocat){const c=cat(d.gocat);U.tab='journal';U.ct=c.type||'exp';U.cv=d.gocat;U.cday=null;history.replaceState(null,'','#journal');window.scrollTo(0,0);render();return anim('push')}
 if('cvback' in d){U.cv=null;render();return anim()}
 if(d.cat)return openCat(S.cats.find(c=>c.id===d.cat));
 if('newcat' in d)return openCat(null,U.ct);
 if('newcat2' in d)return openCat(null,E.type,true);
 if(d.tt){if(E.type!==d.tt){E.type=d.tt;E.cat=null}return paintTx()}
 if(d.pick){E.cat=d.pick;return paintTx()}
 if(d.cated)return openCat(S.cats.find(c=>c.id===d.cated));
 if('editrec' in d){const r=S.rec.find(x=>x.id===E.recId);if(r)openRec(r);return}
 if(d.qk!==undefined){const cur=evalAmt($('#amt').value)||0;const v=+d.qk?cur+(+d.qk):0;$('#amt').value=v?fmtAmt(v):'';return paintAmt()}
 if(d.op){const i=$('#amt');let v=i.value;if(d.op==='='){const n=evalAmt(v);if(isNaN(n)){toast(k('Check the formula','계산식을 확인해 주세요'));return}i.value=n>0?fmtAmt(isFx()?Math.round(n*100)/100:Math.round(n)):''}else if(d.op==='⌫')i.value=v.slice(0,-1);else{if(/[+−×÷]$/.test(v)&&'+−×÷'.includes(d.op))v=v.slice(0,-1);i.value=v+d.op;try{i.focus({preventScroll:true});const L=i.value.length;i.setSelectionRange(L,L)}catch(e){}}return paintAmt()}
 if(d.paysel!==undefined){E.pay=d.paysel;return paintTx()}
 if(d.drsel!==undefined){E.dream=d.drsel;return paintTx()}
 if('fe' in d){E.fe=!E.fe;return paintTx()}
 if(d.fav){const f=(S.favs||[]).find(x=>x.id===d.fav);if(!f)return;if(E.fe){S.favs=S.favs.filter(x=>x!==f);saveMeta();return paintTx()}return applyFav(f)}
 if(d.cur){E.cur=d.cur;$('#fxRate').value='';return paintCur()}
 if('fxget' in d){const c=E.cur;toast(k('Getting the latest rate…','최신 환율을 불러오는 중…'));fetch('https://open.er-api.com/v6/latest/'+c).then(r=>r.json()).then(j=>{const v=j&&j.rates&&+j.rates.KRW;if(!v)throw 0;if(E.cur===c){$('#fxRate').value=v>=100?v.toFixed(2):v.toFixed(4);paintAmt()}toast(k('Rate updated','환율을 불러왔어요'))}).catch(()=>toast(k('Couldn’t get the rate here — please type it in','여기서는 환율을 불러올 수 없어요. 직접 입력해 주세요')));return}
 if('paymng' in d){paintPay();return openS('payS')}
 if('payadd' in d){const cols=['#ff9500','#00c7be','#ff2d55','#5856d6','#a2845e'];S.pays.push({id:'p_'+uid(),name:k('New Card','새 카드'),color:cols[S.pays.length%cols.length]});saveMeta();paintPay();if(isOpen('txS'))paintTx();setTimeout(()=>{const l=[...document.querySelectorAll('[data-payn]')].pop();l&&(l.focus(),l.select())},60);return}
 if(d.paydel){const p=S.pays.find(x=>x.id===d.paydel);if(!p)return;return ask(ko()?`‘${payName(p.id)}’를 지울까요?`:`Delete “${payName(p.id)}”?`,k('Delete','삭제'),()=>{S.pays=S.pays.filter(x=>x!==p);if(E.pay===p.id)E.pay='';saveMeta();paintPay();if(isOpen('txS'))paintTx()})}
 if('favmng' in d){paintFavL();return openS('favS')}
 if(d.favdel){S.favs=(S.favs||[]).filter(x=>x.id!==d.favdel);saveMeta();return paintFavL()}
 if('afopen' in d)return openAF();
 if(d.aft!==undefined){AF.t=d.aft;return paintAF()}
 if(d.afp!==undefined){AF.pay=AF.pay===d.afp?undefined:d.afp;return paintAF()}
 if('afreset' in d){U.af={};U.lim=40;closeS('afS');return render()}
 if('afapply' in d){AF.min=+$('#afMin').value.replace(/\D/g,'')||0;AF.max=+$('#afMax').value.replace(/\D/g,'')||0;AF.from=$('#afFrom').value||'';AF.to=$('#afTo').value||'';if(AF.from&&AF.to&&AF.from>AF.to)[AF.from,AF.to]=[AF.to,AF.from];U.af={...AF};U.lim=40;closeS('afS');return render()}
 if('afclr' in d){U.af={};U.lim=40;return render()}
 if('remics' in d)return remIcs();
 if(d.share)return shareData(d.share);
 if('sharemenu' in d)return dialog(k('Share','공유하기'),`<p>${k('Send your ledger to another app — messenger, email or cloud drive.','메신저·이메일·클라우드 등 다른 앱으로 보낼 수 있어요.')}</p><div class="list" style="margin:10px 0 0;background:var(--fill)"><button class="it plain" data-cd data-share="sum" style="background:transparent"><span class="tx1"><b>${k('This Month’s Summary','이번 달 요약')}</b><small>${k('Short text with totals and top categories','합계와 주요 카테고리를 글로')}</small></span>${I.chev}</button><button class="it plain" data-cd data-share="csv" style="background:transparent"><span class="tx1"><b>${k('CSV File','CSV 파일')}</b><small>${k('Opens in Excel or Google Sheets','엑셀·구글 시트에서 열기')}</small></span>${I.chev}</button><button class="it plain" data-cd data-share="json" style="background:transparent"><span class="tx1"><b>${k('Backup File','백업 파일')}</b><small>${k('Can be imported on another phone','다른 휴대폰에서 가져오기 가능')}</small></span>${I.chev}</button></div>`,[{t:k('Close','닫기')}]);
 if(d.pst!==undefined){E.plan=d.pst==='1';E.stT=true;return paintTx()}
 if(d.dem){DE.em=d.dem;return paintDrEm()}
 if(d.demo){DE.emoji=d.demo;return paintDrEm()}
 if('play' in d){splash(true);return}
 if(d.ui){if(S.prefs.ui!==d.ui){S.prefs.ui=d.ui;applyPrefs();saveMeta();render()}return}
 if('qstyle' in d){paintQS();return openS('qsS')}
 if(d.qf){S.prefs.qf=d.qf;saveMeta();paintQS();return render()}
 if(d.qsz){S.prefs.qsz=d.qsz;saveMeta();paintQS();return render()}
 if(d.qbg){S.prefs.qbg=d.qbg;saveMeta();paintQS();return render()}
 if(d.sp){if(d.sp==='r'&&!(U.rf&&U.rt)){const[f]=spRange();U.rf=(+f.slice(0,4)-0)+'-01';U.rt=ymS(U.y,U.m);if(U.rf>U.rt)U.rf=U.rt}U.sp=d.sp;return render()}
 if(d.sy){U.y+=+d.sy;return render()}
 if('range' in d)return openRange();
 if(d.per){S.prefs.per=+d.per;U.poff=0;saveMeta();return render()}
 if(d.pshift){U.poff=Math.max(0,(U.poff||0)+(+d.pshift));return render()}
 if(d.rt){if(RE.type!==d.rt){RE.type=d.rt;RE.cat=null}return paintRec()}
 if(d.rpick){RE.cat=d.rpick;return paintRec()}
 if(d.pal){CE.color=d.pal;return paintCat()}
 if(d.mt){CE.mt=d.mt;if(d.mt==='shape')CE.emoji='';return paintCat()}
 if(d.shape){CE.shape=d.shape;CE.emoji='';return paintCat()}
 if(d.emo){CE.emoji=d.emo;$('#cem').value=d.emo;return paintCat()}
 if('cimg' in d)return pickImg('cat');
 if('cimgdel' in d){CE.img='';CE.imgCh=true;return paintCat()}
 if('view' in d){$('#imgVi').src=b.src;$('#imgV').classList.add('on');return}
 if('phdel' in d){E.photo='';E.thumb='';E.phChanged=true;return paintPh()}
 if('sampleq' in d)return sampleQ();
 if('clrsample' in d){const s=S.tx.filter(x=>x.sample);return ask(k(`Remove ${s.length} sample entries? Your own entries stay.`,`예시 데이터 ${s.length}건을 지울까요? 직접 입력한 기록은 그대로 남아요.`),k('Remove','지우기'),()=>{s.forEach(x=>delTx(x.id));addLog('Deleted',k(`${s.length} sample entries removed`,`예시 데이터 ${s.length}건 삭제`));render();toast(k('Sample entries removed','예시 데이터를 지웠어요'))})}
 if('budget' in d)return openBud();
 if(d.brep){BE.mode=d.brep;return paintBud(true)}
 if('bovdel' in d){const m=BE.m;return ask(k('Remove this month’s own budget? The repeating budget will apply again.','이 달 전용 예산을 지울까요? 다시 반복 예산이 적용돼요.'),k('Remove','지우기'),()=>{const ov={...(S.budget.ov||{})};delete ov[m];S.budget={...S.budget,ov};saveMeta();addLog('Budget',k('Month-only budget removed','이 달 전용 예산 삭제'),monY(+m.slice(0,4),+m.slice(5)-1));closeS('budS');render()})}
 if('balert' in d||'bstat' in d)return openBS();
 if('bsedit' in d){closeS('bsS');return setTimeout(openBud,250)}
 if('prof' in d)return openProf();
 if(d.rec)return openRec(S.rec.find(r=>r.id===d.rec));
 if('newrec' in d)return openRec(null);
 if(d.dream)return openDream(S.dreams.find(x=>x.id===d.dream));
 if('newdream' in d)return openDream(null);
 if('qshuf' in d){const all=qlib().length+S.quotes.length;if(all>1){let n;do{n=Math.floor(Math.random()*all)}while(n===qIdx);qIdx=n}return render()}
 if('qmine' in d){paintQ();return openS('qS')}
 if(d.qdel){S.quotes=S.quotes.filter(x=>x.id!==d.qdel);qIdx=null;saveMeta();paintQ();return render()}
 if(d.tset){setTheme(d.tset);return}
 if(d.mode){setTheme(d.mode);return}
 if(d.lang){if(S.prefs.lang!==d.lang){S.prefs.lang=d.lang;applyStatic();applyFont();saveMeta();render()}return}
 if('stylemenu' in d)return dialog(k('Style','스타일'),`<div class="list" style="margin:6px 0 0;background:var(--fill)"><button class="it plain" data-cd data-font style="background:transparent"><span class="tx1"><b>${k('Font','글씨체')}</b><small>${k('Letters across the whole app','앱 전체 글씨')}</small></span>${I.chev}</button><button class="it plain" data-cd data-qstyle style="background:transparent"><span class="tx1"><b>${k('Quote Style','명언 스타일')}</b><small>${k('Font, size and card on Home','홈 명언의 글씨·크기·배경')}</small></span>${I.chev}</button></div>`,[{t:k('Close','닫기')}]);
 if('bgmenu' in d)return dialog(k('Background','배경'),`<div class="list" style="margin:6px 0 0;background:var(--fill)"><button class="it plain" data-cd data-bgcolor style="background:transparent"><span class="tx1"><b>${k('Color','색')}</b><small>${esc(bgDesc(true))}</small></span><span class="bgsw" style="background:${bgSw()}"></span>${I.chev}</button><button class="it plain" data-cd data-bg style="background:transparent"><span class="tx1"><b>${k('Photo','사진')}</b><small>${BG?k('Change the photo','사진 바꾸기'):k('Choose from your photos','앨범에서 고르기')}</small></span>${I.chev}</button>${BG?`<button class="it plain" data-cd data-bgdel style="background:transparent;color:var(--exp);font-weight:600">${k('Remove Photo','사진 제거')}</button>`:''}<button class="it plain" data-cd data-bgdef style="background:transparent;color:var(--blue);font-weight:700">${k('Back to Default','기본 배경으로 되돌리기')}</button></div>`,[{t:k('Close','닫기')}]);
 if('bgcolor' in d){paintBgc();return openS('bgcS')}
 if('pinchg' in d)return pinFlow('change');
 if('rqset' in d)return askRecovery();
 if(d.lka!==undefined){S.prefs.lockAfter=+d.lka;saveMeta();return render()}
 if('font' in d){FONTS.forEach(loadFont);paintFonts();return openS('fontS')}
 if(d.fsel){S.prefs.font=d.fsel;applyFont();saveMeta();paintFonts();render();return}
 if('bg' in d)return pickImg('bg');
 if('bgdel' in d){saveBg('');return render()}
 if(d.bgc){S.prefs.bgc=d.bgc;applyBgc();saveMeta();if(isOpen('bgcS'))paintBgc();return render()}
 if('bgdef' in d){const go2=()=>{S.prefs.bgc='default';applyBgc();if(BG)saveBg('');saveMeta();render();toast(k('Background is back to default','기본 배경으로 돌아왔어요'))};return ask(BG?k('Go back to the default background? Your background photo will be removed too.','기본 배경으로 되돌릴까요? 배경 사진도 함께 지워져요.'):k('Go back to the default background color?','기본 배경 색으로 되돌릴까요?'),k('Continue','계속'),()=>typedDlg(k('Final check','마지막 확인'),k('RESET','초기화'),k('Back to Default','되돌리기'),()=>go2()),false,k('Back to Default','기본 배경으로 되돌리기'))}
 if('avpick' in d)return pickImg('av');
 if('avdel' in d){PE.avatar='';return paintAv()}
 if(d.exp)return doExport(d.exp);
 if('imp' in d){$('#fImp').value='';return $('#fImp').click()}
 if('reset' in d)return resetAll();
 if('log' in d){lf='all';paintLog();return openS('logS')}
 if('logclr' in d)return clearHist();
 if('bklater' in d){S.prefs.bkSnooze=Date.now();saveMeta();return render()}
 if('restart' in d)return ask(k('Restart Dream Ledger now?','Dream Ledger를 다시 시작할까요?'),k('Restart','다시 시작'),()=>location.reload(),false);
 if(d.lf){lf=d.lf;return paintLog()}
 if('ball' in d){const all=listVisible().filter(t=>!t.virt).map(t=>t.id);U.sel=U.sel.size===all.length?new Set():new Set(all);paintRes();return paintTool()}
 if('bdel' in d){const ids=[...U.sel];return ask(k(`Delete the ${ids.length} selected entr${ids.length===1?'y':'ies'}?`,`선택한 ${ids.length}건을 삭제할까요?`),k(`Delete ${ids.length}`,`${ids.length}건 삭제`),()=>{U.sel=null;removeTx(ids)})}
 if('bcat' in d)return openPick();
 if('bdate' in d){$('#bd').value=defDate();$('#bdHint').textContent=k(`Moves the ${U.sel.size} selected entr${U.sel.size===1?'y':'ies'} to one date.`,`선택한 ${U.sel.size}건의 날짜를 한 번에 바꿔요.`);return openS('dateS')}
 if(d.bpick){const c=cat(d.bpick),ids=[...U.sel],old=S.tx.filter(t=>ids.includes(t.id)),nw=old.map(t=>({...t,cat:c.id,type:c.type})),bb=snapB(nw);nw.forEach(putTx);addLog('Edited',k(`${old.length} entries → ${cname(c)}`,`${old.length}건 카테고리 → ${cname(c)}`),old.map(txDesc).join('\n'));closeS('pickS');U.sel=null;render();toast(k(`${old.length} moved to ${cname(c)}`,`${old.length}건을 ‘${cname(c)}’(으)로 바꿨어요`));return budgetCheck(bb)}
});
function setTheme(t){if(S.prefs.theme===t&&t!=='system')return;S.prefs.theme=t;applyTheme();saveMeta();if(U.tab==='settings')render()}
$('#txSave').onclick=saveTx;$('#catSave').onclick=saveCat;$('#budSave').onclick=saveBud;$('#recSave').onclick=saveRec;$('#profSave').onclick=saveProf;$('#drSave').onclick=saveDream;
$('#txDel').onclick=()=>{const id=E.id,g=E.inst&&E.inst.g;if(g){const grp=S.tx.filter(x=>x.inst&&x.inst.g===g).map(x=>x.id);return dialog(k('Delete Installment?','할부 내역을 삭제할까요?'),`<p>${ko()?`${E.inst.n}개월 할부 중 ${E.inst.i}회차예요.`:`This is payment ${E.inst.i} of ${E.inst.n}.`}</p>`,[{t:k('Cancel','취소')},{t:k('This One','이번 회차만'),c:'red',f:()=>{closeS('txS');removeTx([id])}},{t:ko()?`${grp.length}건 모두`:`All ${grp.length}`,c:'red',f:()=>{closeS('txS');removeTx(grp)}}])}ask(k('Delete this entry?','이 내역을 삭제할까요?'),k('Delete','삭제'),()=>{closeS('txS');removeTx([id])})};
$('#txDup').onclick=()=>{const t=S.tx.find(x=>x.id===E.id);closeS('txS');setTimeout(()=>openTx(t,true),220)};
$('#phBtn').onclick=()=>pickImg('tx');
$('#catDel').onclick=()=>{const n=S.tx.filter(x=>x.cat===CE.id).length,nm=CE.name,id=CE.id;ask(ko()?`‘${nm}’ 카테고리를 삭제할까요?${n?` 이 카테고리의 내역 ${n}건은 ‘미분류’로 남아요.`:''}`:`Delete “${nm}”?${n?` Its ${n} entr${n===1?'y':'ies'} will stay as Uncategorized.`:''}`,k('Delete','삭제'),()=>{S.cats=S.cats.filter(c=>c.id!==id);if(S.budget.cats)delete S.budget.cats[id];if(CI[id])putCI(id,'');if(U.filter===id)U.filter=null;if(U.cv===id)U.cv=null;saveMeta();addLog('Category',k(`${nm} deleted`,`${nm} 삭제`),n?k(`${n} entries kept as Uncategorized`,`내역 ${n}건은 미분류로 유지`):'');closeS('catS');if(isOpen('txS')){if(E.cat===id)E.cat=null;paintTx()}render()})};
$('#recDel').onclick=()=>{const r=S.rec.find(x=>x.id===RE.id);if(!r)return;ask(k('Delete this recurring item? Entries already recorded stay.','이 반복 항목을 삭제할까요? 이미 기록된 내역은 그대로 남아요.'),k('Delete','삭제'),()=>{S.rec=S.rec.filter(x=>x.id!==r.id);saveMeta();addLog('Recurring',k(`Recurring item deleted · ${r.memo||cname(cat(r.cat))}`,`반복 내역 삭제 · ${r.memo||cname(cat(r.cat))}`));closeS('recS');render()})};
$('#drDel').onclick=()=>{const d=S.dreams.find(x=>x.id===DE.id);if(!d)return;ask(k(`Delete the dream “${d.name}”?`,`‘${d.name}’ 꿈을 삭제할까요?`),k('Delete','삭제'),()=>{S.dreams=S.dreams.filter(x=>x.id!==d.id);saveMeta();addLog('Dream',k(`${d.name} deleted`,`${d.name} 삭제`));closeS('drS');render()})};
$('#qAdd').onclick=()=>{const t=$('#qT').value.trim();if(!t){toast(k('Write the quote first','명언을 먼저 입력해 주세요'));return}S.quotes.push({id:uid(),t:t.slice(0,200),p:$('#qP').value.trim().slice(0,40),s:$('#qSr').value.trim().slice(0,60)});$('#qT').value=$('#qP').value=$('#qSr').value='';qIdx=qlib().length+S.quotes.length-1;saveMeta();paintQ();render();toast(k('Quote added to Home','홈에 명언을 추가했어요'))};
$('#bdSave').onclick=()=>{const d=$('#bd').value;if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return toast(k('Pick a date','날짜를 골라 주세요'));const ids=[...U.sel],old=S.tx.filter(t=>ids.includes(t.id)),nw=old.map(t=>({...t,date:d})),bb=snapB(nw);nw.forEach(putTx);addLog('Edited',k(`${old.length} entries → ${fmtS(d)}`,`${old.length}건 날짜 → ${fmtS(d)}`),old.map(txDesc).join('\n'));closeS('dateS');U.sel=null;U.y=+d.slice(0,4);U.m=+d.slice(5,7)-1;render();toast(k(`Moved ${old.length} to ${fmtS(d)}`,`${old.length}건의 날짜를 바꿨어요`));budgetCheck(bb)};
$('#back').onclick=closeTop;
$('#imgV').onclick=()=>$('#imgV').classList.remove('on');
$('#banner').onclick=()=>{$('#banner').classList.remove('on');if(U.tab!=='stats')go('stats')};
$('#tBtn').onclick=()=>{const f=tAct;tAct=null;$('#toast').classList.remove('on');f&&f()};
$('#cn').addEventListener('input',paintCat);
$('#cgEdit').onclick=()=>{E.cge=!E.cge;paintTx()};
$('#curBtn').onclick=()=>dialog(k('Currency','통화'),`<div class="list" style="margin:6px 0 0;background:var(--fill);max-height:50vh;overflow:auto">${CUR.map(([c,y])=>`<button class="it plain" data-cd data-cur="${c}" style="background:transparent"><span class="tx1"><b>${esc(y)} ${c}</b></span>${(E.cur||'KRW')===c?'<span class="val" style="color:var(--blue)">✓</span>':''}</button>`).join('')}</div>`,[{t:k('Close','닫기')}]);
$('#favSave').onclick=()=>{if(!E.cat){toast(k('Pick a category first','먼저 카테고리를 골라 주세요'));return}const n=evalAmt($('#amt').value);S.favs=(S.favs||[]);if(S.favs.length>=12){toast(k('Up to 12 favorites — remove one first','자주 쓰는 내역은 12개까지예요. 하나를 먼저 지워 주세요'));return}S.favs.push({id:'f_'+uid(),type:E.type,cat:E.cat,amount:isFx()||isNaN(n)?0:Math.round(n),memo:$('#memo').value.trim().slice(0,30),pay:E.pay||''});saveMeta();paintTx();toast(k('Saved to Favorites','자주 쓰는 내역에 저장했어요'))};
$('#memo').addEventListener('focus',paintSug);$('#memo').addEventListener('blur',()=>setTimeout(()=>{$('#memoSug').hidden=true},180));
$('#memoSug').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-sug]');if(b){e.preventDefault();applySug(b.dataset.sug)}});
$('#fxRate').addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^\d.,]/g,'');paintAmt()});
$('#evSave').onclick=saveEv;$('#tdSave').onclick=saveTd;$('#qeSave').onclick=saveQE;
$('#evDel').onclick=()=>ask(k('Delete this event?','이 일정을 삭제할까요?'),k('Delete','삭제'),()=>{S.events=S.events.filter(x=>x.id!==EV.id);saveMeta();closeS('evS');render()});
$('#tdDel').onclick=()=>ask(k('Delete this to-do?','이 할 일을 삭제할까요?'),k('Delete','삭제'),()=>{S.todos=S.todos.filter(x=>x.id!==TD.id);saveMeta();closeS('tdS');render()});
$('#qeDel').onclick=()=>ask(k('Delete this quote from the built-in list?','기본 목록에서 이 명언을 삭제할까요?'),k('Delete','삭제'),()=>{const L=qlib().filter((_,i)=>i!==QE.i);saveQlib(L);closeS('qeS');paintQL();render()});
['qeT2','qeP','qeSr'].forEach(id=>$('#'+id).addEventListener('input',paintQE));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='tdq'&&!e.isComposing){e.preventDefault();addQuickTd()}if(e.key==='Enter'&&e.target.id==='admPw'){const b=$('[data-adm]');b&&b.click()}});
document.addEventListener('click',e=>{if(e.target.closest('#admT'))admTap()});
$('#drN').addEventListener('input',()=>{const s2=$('#drSug');if(s2)s2.textContent=suggestEmoji($('#drN').value)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='msdIn'){S.prefs.msd=+t.dataset.v||1;saveMeta();const c=curYm();U.y=+c.slice(0,4);U.m=+c.slice(5)-1;render();toast(ko()?`매월 ${dayTxt(msd())}부터 한 달로 계산해요`:`Months now start on the ${dayTxt(msd())}`);return}if(t.id==='remT'){S.prefs.remT=t.value||'21:00';saveMeta();return}if(t.matches&&t.matches('[data-remsw]')){S.prefs.rem=t.checked;if(t.checked&&!S.prefs.remT)S.prefs.remT='21:00';saveMeta();render();return}if(t.matches&&t.matches('[data-payn]')){const p=S.pays.find(x=>x.id===t.dataset.payn),v=t.value.trim().slice(0,20);if(p&&v){p.name=v;saveMeta();if(isOpen('txS'))paintTx()}}});
$('#dt').addEventListener('change',()=>{if(!E.stT){E.plan=$('#dt').value>today();paintTx()}});
document.addEventListener('input',e=>{if(e.target.id==='drE'){DE.emoji=oneEmoji(e.target.value);document.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.demo===DE.emoji))}});
function openVirt(id){const [,rid,yc]=id.split('_'),r=S.rec.find(x=>x.id===rid);if(!r)return;const ym=yc.slice(0,4)+'-'+yc.slice(4),ds=ym+'-'+pad(Math.min(+r.day||1,dim(ym)));
 dialog(r.memo||cname(cat(r.cat)),`<p>${ko()?`반복 내역에서 ${fmtD(ds)}에 예정된 ${tn(r.type)} ${won(r.amount)}이에요. 그날이 되면 자동으로 기록돼요.`:`A planned ${tn(r.type).toLowerCase()} of ${won(r.amount)} from a recurring item on ${fmtD(ds)}. It will be recorded automatically that day.`}</p>`,
 [{t:k('Close','닫기')},{t:k('Edit Recurring Item','반복 내역 편집'),f:()=>openRec(r)},{t:k('Record Now','지금 기록'),f:()=>{const t={id:'r'+r.id+'_'+yc,type:r.type,cat:r.cat,amount:+r.amount,date:ds,memo:r.memo||'',ts:Date.now(),recId:r.id},bb=snapB([t]);putTx(t);addLog('Added',txDesc(t),k('Recorded early from a recurring item','반복 내역을 미리 기록'));render();toast(k('Recorded','기록했어요'));budgetCheck(bb)}}])}
$('#cem').addEventListener('input',e=>{CE.emoji=oneEmoji(e.target.value);CE.mt='emoji';paintCat()});
$('#cc').addEventListener('input',e=>{CE.color=e.target.value;paintCat()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='rsIn'){const b=$('[data-rs]');b&&b.click();return}if(e.key!=='Escape')return;if($('#imgV').classList.contains('on'))$('#imgV').classList.remove('on');else if(!$('#dlg').hidden)closeDlg();else if(!$('#mpop').hidden)closeMP();else closeTop()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='amt'){let v=t.value.replace(/[^\d.,+\-−×÷*/()]/g,'').replace(/\*/g,'×').replace(/\//g,'÷');if(!hasOp(v)){const dot=isFx()?v.replace(/,/g,'').match(/^(\d*)(\.\d{0,2})?/):null;v=isFx()?(dot&&dot[1]?(+dot[1]).toLocaleString('en-US'):'')+(dot&&dot[2]||''):(()=>{const x=v.replace(/\D/g,'').replace(/^0+/,'').slice(0,12);return x?plain(+x):''})()}t.value=v;return paintAmt()}if(t.id==='memo'){paintSug();if(!E.cat){const hit=S.tx.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).find(x=>x.memo&&x.memo===t.value.trim()&&x.type===E.type);if(hit&&S.cats.some(c=>c.id===hit.cat)){E.cat=hit.cat;paintTx()}}return}if(t.id==='bgcIn'){S.prefs.bgc=t.value;applyBgc();return}if(t.classList.contains('money')){const v=t.value.replace(/\D/g,'').replace(/^0+/,'').slice(0,12);t.value=v?plain(+v):''}if(t.id==='evq'){U.eq=t.value;$('#evres').innerHTML=evRes();return}if(t.id==='qs'){U.qs=t.value;U.lim=40;paintRes()}});
document.addEventListener('change',e=>{if(e.target.id==='bgcIn'){S.prefs.bgc=e.target.value;applyBgc();saveMeta();if(isOpen('bgcS'))paintBgc();render();return}if(e.target.matches('[data-pinsw]')){const on=e.target.checked;e.target.checked=!on;pinFlow(on?'set':'off');return}const p=e.target.dataset&&e.target.dataset.pref;if(p){S.prefs[p]=e.target.checked;saveMeta();if(p==='cnet')render()}});
$('#fImg').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;
 try{if(imgFor==='tx'){const [full,th]=await Promise.all([readImg(f,1280,230000),readImg(f,120,14000)]);E.photo=full;E.thumb=th;E.phChanged=true;paintPh()}
  else if(imgFor==='bg'){saveBg(await readImg(f,1600,240000));render();toast(k('Background updated','배경을 바꿨어요'))}
  else if(imgFor==='av'){PE.avatar=await readImg(f,360,40000);paintAv()}
  else if(imgFor==='cat'){CE.img=await readImg(f,720,110000);CE.imgCh=true;paintCat()}}catch(err){toast(k('Couldn’t open that photo','사진을 열지 못했어요'))}});
$('#fImp').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const txt=await f.text();if(/\.json$/i.test(f.name)||txt.trim().startsWith('{'))impJson(JSON.parse(txt));else impCsv(txt)}catch(err){toast(k('Couldn’t read that file. Check its format.','파일을 읽지 못했어요. 형식을 확인해 주세요'))}});
document.addEventListener('pointerdown',e=>{const r=e.target.closest('.it[data-tx]');if(!r||U.tab!=='journal'||S.prefs.jm!=='list'||U.sel)return;lpFired=false;lp={x:e.clientX,y:e.clientY,t:setTimeout(()=>{lpFired=true;lp=null;U.sel=new Set([r.dataset.tx]);render();navigator.vibrate&&navigator.vibrate(10)},480)}});
document.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>8){clearTimeout(lp.t);lp=null}});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(lp){clearTimeout(lp.t);lp=null}}));
let dr=null,swp=null;
document.addEventListener('touchstart',e=>{const t0=e.touches[0];const h=e.target.closest('.grab,.shh');if(h&&!e.target.closest('button')){const s=h.closest('.sheet');dr={s,y:t0.clientY,dy:0};s.style.transition='none'}const c=e.target.closest('#view .cal');swp=c?{x:t0.clientX,y:t0.clientY,el:c,ax:null,dx:0}:null},{passive:true});
document.addEventListener('touchmove',e=>{if(swp){const t=e.touches[0],dx=t.clientX-swp.x,dy=t.clientY-swp.y;if(!swp.ax&&Math.hypot(dx,dy)>8)swp.ax=Math.abs(dx)>Math.abs(dy)?'h':'v';if(swp.ax==='h'){swp.dx=dx;swp.el.style.transition='none';swp.el.style.transform=`translateX(${dx*.9}px)`;swp.el.style.opacity=String(1-Math.min(Math.abs(dx)/500,.45))}}if(!dr)return;dr.dy=Math.max(0,e.touches[0].clientY-dr.y);dr.s.style.transform=`translateY(${dr.dy}px)`},{passive:true});
document.addEventListener('touchend',e=>{if(dr){const{s,dy}=dr;dr=null;s.style.transition='';s.style.transform='';if(dy>110)closeS(s.id)}
 if(swp){const{el,ax,dx}=swp;swp=null;if(ax!=='h')return;if(Math.abs(dx)>60){const dir=dx<0?1:-1;el.style.transition='transform .18s ease-in,opacity .18s';el.style.transform=`translateX(${dir>0?-60:60}%)`;el.style.opacity='0';setTimeout(()=>shiftMonth(dir),170)}else{el.style.transition='transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s';el.style.transform='';el.style.opacity=''}}});
function onScroll(){const y=window.scrollY;$('#nav').classList.toggle('sc',y>4);$('#nav').classList.toggle('sc2',y>50)}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('hashchange',()=>{let h=location.hash.slice(1);if(h==='list'||h==='categories')h='journal';if(TABS.includes(h)&&h!==U.tab){U.tab=h;U.sel=null;render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!loading&&(mode==='local'||recRan))runRec()});
new MutationObserver(applyTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
/* ---------- opening: a pixel house built in ~3 s ---------- */
let spRun=0,spDone=true;
function splash(force){
 const sp=$('#splash');if(!sp)return;if(!force&&(S.prefs.splash===false||SW)){sp.classList.add('gone');return}
 const run=++spRun;spDone=false;sp.classList.remove('gone','out','quick');const st=$('.spt');st.classList.remove('on');
 const cv=$('#spcv'),x=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();
 const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},cl=v=>Math.max(0,Math.min(1,v));
 function frame(now){if(run!==spRun)return;const t=RM?9:(now-t0)/1000/2.6;x.globalAlpha=1;
  R(0,0,64,48,'#bfe6ff');R(0,0,64,8,'#a9dcff');R(0,8,64,4,'#b4e1ff');
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(dx*dx+dy*dy<=17)R(53+dx,9+dy,1,1,'#ffd45c');
  R(52,7,2,2,'#ffe79a');
  const c1=((t*4)%84)-14;[[c1,7],[c1+34,14]].forEach(([a,b])=>{const ax=Math.round(((a%84)+84)%84-14);R(ax,b,9,2,'#fff');R(ax+2,b-1,5,1,'#fff')});
  R(0,38,64,10,'#7fd18b');R(0,38,64,1,'#62bf70');for(let i=0;i<14;i++)R((i*9+3)%64,41+(i%3)*2,1,1,'#5cae68');
  if(t>.15){const g=cl((t-.15)/.3);R(9,37-Math.round(6*g),2,Math.round(6*g),'#8a5a3b');if(g>.6){R(6,26,8,6,'#4fae5a');R(7,24,6,2,'#4fae5a');R(8,27,3,2,'#6ccb72')}}
  if(t>.2){for(let i=0;i<6;i++){R(1+i*2.5|0,35,1,3,'#fff4dc');R(50+i*2.4|0,35,1,3,'#fff4dc')}R(0,36,16,1,'#fff4dc');R(49,36,15,1,'#fff4dc')}
  if(t>1.75){R(38,11,3,7,'#c0504d');R(37,10,5,2,'#8e3b39')}
  for(let r=0;r<14;r++){const s=.3+r*.058;if(t<s)continue;const p=cl((t-s)/.06),y=37-r,w=Math.round(28*p);for(let bx=0;bx<w;bx++){const q2=((bx+(r%2?2:0))>>2)%2;R(18+bx,y,1,1,q2?'#f2a27c':'#f8bc99')}}
  for(let rr=0;rr<12;rr++){const s=1.15+rr*.05;if(t<s)continue;const y=23-rr,hw=17-rr*1.42;R(Math.round(31.5-hw),y,Math.round(hw*2),1,rr===0?'#5b4bd1':rr%2?'#8f80ff':'#7c6cf0')}
  if(t>1.85){const g=cl((t-1.85)/.2),h=Math.round(8*g);R(29,38-h,6,h,'#8a5a3b');R(29,38-h,6,1,'#6b4428');if(g>=1)R(33,34,1,1,'#ffd166')}
  if(t>2){const lit=t>2.3;[[21,27],[37,27]].forEach(([a,b])=>{R(a,b,6,5,'#fff');R(a+1,b+1,4,3,lit?'#ffe08a':'#3b4a6b');R(a+3,b+1,1,3,'#fff');R(a+1,b+2,4,1,'#fff')})}
  if(t>1.95){R(30,38,4,10,'#f3dfb6');R(31,38,2,10,'#f8ead0')}
  if(t>2.15)for(let i=0;i<3;i++){const ph=((t-2.15)*.9+i/3)%1,yy=Math.round(9-ph*9),xx=Math.round(39+ph*5+i);x.globalAlpha=1-ph;R(xx,yy,2,2,'#ffffff');x.globalAlpha=1}
  if(t>2.45){const tw=Math.sin(t*12)>0;[[13,15],[50,20],[26,5],[44,4]].forEach(([a,b],i)=>{if(tw===(i%2===0)){R(a,b,1,1,'#fff');R(a-1,b,3,1,'rgba(255,255,255,.7)');R(a,b-1,1,3,'rgba(255,255,255,.7)')}});
   R(30,8,2,2,'#ff6b81');R(33,8,2,2,'#ff6b81');R(30,10,5,1,'#ff6b81');R(31,11,3,1,'#ff6b81');R(32,12,1,1,'#ff6b81')}
  if(!spDone&&t<3.6)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
 setTimeout(()=>{if(run===spRun)st.classList.add('on')},RM?0:4400);
 const end=q=>{if(spDone||run!==spRun)return;spDone=true;if(q===true||RM)sp.classList.add('quick');sp.classList.add('out');setTimeout(()=>{if(run===spRun){sp.classList.add('gone');maybeOnb()}},q===true||RM?650:3050)};
 setTimeout(end,RM?1000:7000);let lastTap=0;sp.onclick=()=>{const n=Date.now();if(n-lastTap<450)end(true);lastTap=n};
}
