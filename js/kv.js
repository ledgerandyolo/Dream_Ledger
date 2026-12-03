"use strict";
/* Dream Ledger 2.0 · storage
   Records live in IndexedDB (much larger than the ~5 MB browser storage used in 1.0).
   Everything is read into memory once at start, so the rest of the app reads synchronously.
   1.0 data in localStorage is copied over automatically the first time 2.0 opens. */
const KV=(()=>{
 const NAME='dream-ledger',ST='kv',mem=new Map();let db=null;
 const open=()=>new Promise(res=>{try{const r=indexedDB.open(NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);r.onblocked=()=>res(null)}catch(e){res(null)}});
 const put=(k,v)=>{if(!db)return;try{const os=db.transaction(ST,'readwrite').objectStore(ST);v===undefined?os.delete(k):os.put(v,k)}catch(e){}};
 const ready=(async()=>{
  db=await Promise.race([open(),new Promise(r=>setTimeout(()=>r(null),2500))]);if(!db)return;
  await new Promise(res=>{try{const rq=db.transaction(ST,'readonly').objectStore(ST).openCursor();rq.onsuccess=()=>{const c=rq.result;if(c){mem.set(c.key,c.value);c.continue()}else res()};rq.onerror=()=>res()}catch(e){res()}});
  if(!mem.has('__from10')){try{for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&key.startsWith('hanun-gagyebu-v1')&&!/-(ledgers|mode|font|lang)$/.test(key)&&!mem.has(key)){const v=localStorage.getItem(key);mem.set(key,v);put(key,v)}}}catch(e){}mem.set('__from10','1');put('__from10','1')}
 })();
 return{ready,
  get:k=>db?(mem.has(k)?mem.get(k):null):localStorage.getItem(k),
  set:(k,v)=>{if(!db){localStorage.setItem(k,v);return}mem.set(k,v);put(k,v)},
  del:k=>{if(!db){try{localStorage.removeItem(k)}catch(e){}return}mem.delete(k);put(k,undefined)},
  big:()=>!!db};
})();
