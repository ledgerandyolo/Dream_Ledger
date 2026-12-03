"use strict";
KV.ready.then(()=>{
/* ---------- start ---------- */
lsLoad();ledgerBoot();applyPrefs();applyBg();lockBoot();{const c=curYm();U.y=+c.slice(0,4);U.m=+c.slice(5)-1}
U.tab='home';try{history.replaceState(null,'','#home')}catch(e){}
splash();render();runRec();if(S.prefs.splash===false||SW)setTimeout(maybeOnb,500);if(SW)setTimeout(()=>toast(ko()?`‘${ledName(REG.list.find(x=>x.id===REG.cur))}’ 가계부로 바꿨어요`:`Switched to ${ledName(REG.list.find(x=>x.id===REG.cur))}`),400);
/* standalone: offline cache + ask the browser to keep our storage */
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
setTimeout(autoSnap,4000);
});
