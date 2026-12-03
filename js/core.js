"use strict";
const $=s=>document.querySelector(s);
/* ---------- constants ---------- */
const PAL=['#ff3b30','#ff9500','#ffcc00','#34c759','#00c7be','#30b0c7','#32ade6','#007aff','#5856d6','#af52de','#ff2d55','#a2845e','#8e8e93','#636366'];
const DEF=[['e_food','Food','exp','#ff9500','식비'],['e_cafe','Cafe & Snacks','exp','#a2845e','카페·간식'],['e_trans','Transport','exp','#007aff','교통'],['e_house','Housing & Bills','exp','#5856d6','주거·통신'],['e_life','Groceries & Living','exp','#00c7be','생활·마트'],['e_shop','Shopping','exp','#ff2d55','쇼핑'],['e_health','Health','exp','#34c759','의료·건강'],['e_fun','Culture & Leisure','exp','#af52de','문화·여가'],['e_event','Gifts & Events','exp','#ff3b30','경조사'],['e_etc','Others','exp','#8e8e93','기타'],
 ['i_salary','Salary','inc','#007aff','급여'],['i_side','Side Income','inc','#32ade6','부수입'],['i_allow','Allowance','inc','#34c759','용돈'],['i_fin','Interest & Finance','inc','#30b0c7','금융수입'],['i_etc','Others','inc','#636366','기타']];
const DPAY=[['p_cash','Cash','현금','#34c759'],['p_debit','Debit Card','체크카드','#007aff'],['p_credit','Credit Card','신용카드','#af52de']];
const defPays=()=>DPAY.map(([id,name,,color])=>({id,name,color}));
const CUR=[['KRW','₩'],['USD','$'],['EUR','€'],['JPY','¥'],['CNY','CN¥'],['GBP','£'],['VND','₫'],['THB','฿'],['PHP','₱'],['TWD','NT$'],['HKD','HK$'],['SGD','S$'],['AUD','A$'],['CAD','C$'],['INR','₹'],['TRY','₺'],['AED','AED']];
const defCats=()=>DEF.map(([id,name,type,color])=>({id,name,type,color,shape:'circle'}));
const SH={circle:'<circle cx="12" cy="12" r="7"/>',square:'<rect x="5" y="5" width="14" height="14" rx="3"/>',triangle:'<path d="M12 4.5l8 14H4z"/>',diamond:'<path d="M12 3.5l8.5 8.5-8.5 8.5L3.5 12z"/>',star:'<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.2 6L12 16.9l-5.5 2.9 1.2-6-4.5-4.2 6.1-.8z"/>',heart:'<path d="M12 20s-7.8-4.8-7.8-10.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.8 2.3C19.8 15.2 12 20 12 20z"/>',hex:'<path d="M12 3.5l7.4 4.25v8.5L12 20.5l-7.4-4.25v-8.5z"/>',moon:'<path d="M17.5 16.5A7.5 7.5 0 0 1 8.6 4.2a8 8 0 1 0 8.9 12.3z"/>',drop:'<path d="M12 3.5s6.5 7 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 10.5 12 3.5 12 3.5z"/>',leaf:'<path d="M4.5 19.5C4.5 10 10.5 4.5 19.5 4.5c0 9-5.5 15-15 15z"/>',bolt:'<path d="M13.5 2.5L5.5 13.5h5.5l-1 8 8-11h-5.5z"/>',plus:'<path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"/>'};
const MKS={circle:'<circle cx="12" cy="12" r="10"/>',star:'<path d="M12 1.5l3.2 6.7 7.3.9-5.4 5 1.4 7.3L12 17.8l-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z"/>',square:'<rect x="2.5" y="2.5" width="19" height="19" rx="4"/>',triangle:'<path d="M12 2l10.5 19h-21z"/>',heart:'<path d="M12 22S1.5 15.4 1.5 8.3A5.6 5.6 0 0 1 12 5.4a5.6 5.6 0 0 1 10.5 2.9C22.5 15.4 12 22 12 22z"/>',clover:'<circle cx="12" cy="6.6" r="5"/><circle cx="6.6" cy="12" r="5"/><circle cx="17.4" cy="12" r="5"/><circle cx="12" cy="17.4" r="5"/>',diamond:'<path d="M12 1.5L22.5 12 12 22.5 1.5 12z"/>',moon:'<path d="M20 15.5A9 9 0 0 1 8.5 4a9.5 9.5 0 1 0 11.5 11.5z"/>'};
const mkS=(sh,c,cls)=>`<svg viewBox="0 0 24 24"${cls?` class="${cls}"`:''} style="--c:${safeC(c)}" aria-hidden="true">${MKS[sh]||MKS.circle}</svg>`;
const EMO=['🍚','🍜','☕','🧋','🚌','🚕','🏠','💡','📱','🛒','🧺','🛍️','👕','💊','🏥','🏋️','🎬','🎮','📚','🎁','💐','💸','💰','💼','🐶','👶','✈️','🎓'];
const QUOTES=[["Beware of little expenses;\na small leak will sink a great ship.", "Benjamin Franklin", "The Way to Wealth"], ["The first wealth is health.", "Ralph Waldo Emerson", "The Conduct of Life"], ["He who knows he has enough is rich.", "Lao Tzu", "Tao Te Ching"], ["A journey of a thousand miles begins with a single step.", "Lao Tzu", "Tao Te Ching"], ["If one advances confidently in the direction of his dreams,\nand endeavors to live the life which he has imagined,\nhe will meet with a success unexpected in common hours.", "Henry David Thoreau", "Walden"], ["Our life is frittered away by detail.\nSimplify, simplify.", "Henry David Thoreau", "Walden"], ["Very little is needed to make a happy life.", "Marcus Aurelius", "Meditations"], ["It is not the man who has too little,\nbut the man who craves more, that is poor.", "Seneca", "Letters to Lucilius"], ["Early to bed and early to rise, makes a man healthy, wealthy, and wise.", "Benjamin Franklin", "Poor Richard's Almanack"], ["Well begun is half done.", "Aristotle", "Politics"], ["배우고 때때로 익히면 또한 기쁘지 아니한가.", "공자", "논어"], ["하루라도 책을 읽지 않으면 입안에 가시가 돋는다.", "안중근", "유묵"], ["천 리 길도 한 걸음부터.", "한국 속담", ""], ["티끌 모아 태산.", "한국 속담", ""]];
const FONTS=[['nunito','Nunito (Default) · Nunito (기본)',"'Nunito','Gowun Dodum'",'Nunito:wght@400;500;600;700;800&family=Gowun+Dodum'],['jakarta','Plus Jakarta Sans',"'Plus Jakarta Sans','Noto Sans KR'",'Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;700'],['system','System · 시스템',"-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',system-ui",''],['plex','IBM Plex Sans KR',"'IBM Plex Sans KR'",'IBM+Plex+Sans+KR:wght@400;500;600;700'],['gowun','Gowun Dodum · 고운돋움',"'Gowun Dodum'",'Gowun+Dodum'],['nanum','Nanum Gothic · 나눔고딕',"'Nanum Gothic'",'Nanum+Gothic:wght@400;700;800'],['jua','Jua · 주아',"'Jua'",'Jua'],['serif','Noto Serif KR · 본명조',"'Noto Serif KR'",'Noto+Serif+KR:wght@400;600;700']];
const K0='hanun-gagyebu-v1',KR=K0+'-ledgers',KM=K0+'-mode',KF=K0+'-font',KL=K0+'-lang',LMAX=3;
let REG={list:[{id:'main',name:''}],cur:'main',app:null,carry:null};try{const v=JSON.parse(localStorage.getItem(KR)||'null');if(v&&Array.isArray(v.list)&&v.list.length)REG={list:v.list.filter(x=>x&&x.id).slice(0,LMAX),cur:v.cur||'main',app:v.app||null,carry:v.carry||null}}catch(e){}if(!REG.list.some(x=>x.id===REG.cur))REG.cur=REG.list[0].id;
const lsuf=id=>id==='main'?'':'-L-'+id,K=K0+lsuf(REG.cur),KP=K+'-photos',KB=K+'-bg',KC=K+'-catimg';
let SW=false;try{SW=!!sessionStorage.getItem('dl-sw');sessionStorage.removeItem('dl-sw')}catch(e){}
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MONL=['January','February','March','April','May','June','July','August','September','October','November','December'],WDL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],KWD=['일','월','화','수','목','금','토'];
const TABS=['journal','calendar','home','stats','settings'];
const LMAP={'추가':'Added','수정':'Edited','삭제':'Deleted','반복':'Recurring','카테고리':'Category','예산':'Budget','가져오기':'Import','초기화':'Reset','설정':'Settings','내보내기':'Export','사진':'Photo'};
const LKO={Added:'추가',Edited:'수정',Deleted:'삭제',Recurring:'반복',Category:'카테고리',Budget:'예산',Import:'가져오기',Dream:'꿈 저축'};
const LC={Added:'#2f7bf5',Edited:'#ff9500',Deleted:'#f0443a',Recurring:'#00c7be',Category:'#af52de',Budget:'#26b865',Import:'#5856d6',Dream:'#ff2d55'};
const TXA=['Added','Edited','Deleted','Recurring'],HIDE=['Settings','Export','Photo','Reset'];
const blank=()=>({cats:defCats(),tx:[],budget:{total:0,cats:{}},rec:[],dreams:[],quotes:[],profile:{name:'',book:'',intro:'',remarks:'',avatar:''},prefs:{theme:'system',a80:true,aover:true,chart:'donut',chartV2:1,cnet:false,lockAfter:300,lockV2:1,splash:true,jm:'cat',font:'nunito',lang:'en',ui:'ios',lscope:'all',per:12,qf:'serif',qsz:'s',qbg:'dawn',cm:'cal',recOpen:true},events:[],todos:[],qlib:null,log:[],pays:defPays(),favs:[]});
let SQ=null,S=blank(),P={},BG='',CI={},mode='local',loading=false,refs=null,wq=Promise.resolve(),logDocs={},recRan=false,DL=null;
let E={},CE={},RE={},PE={},DE={},imgFor='',lf='all',PY=0,qIdx=null,dlgBtns=[];
const n0=new Date();
const U={tab:'home',y:n0.getFullYear(),m:n0.getMonth(),filter:null,qs:'',sel:null,day:null,st:'exp',ct:'exp',cv:null,cday:null};
/* ---------- language ---------- */
const ko=()=>S.prefs.lang==='ko';
const k=(en,kr)=>ko()?kr:en;
function applyStatic(){document.documentElement.lang=ko()?'ko':'en';document.querySelectorAll('[data-t]').forEach(el=>{const[a,b]=el.dataset.t.split('|');el.textContent=ko()?b:a});document.querySelectorAll('[data-ph]').forEach(el=>{const[a,b]=el.dataset.ph.split('|');el.placeholder=ko()?b:a})}
/* ---------- helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=n=>Math.round(+n||0).toLocaleString('en-US');
const won=n=>ko()?plain(Math.abs(+n||0))+'원':'₩'+plain(Math.abs(+n||0));
const short=n=>{n=Math.abs(n);if(ko())return n>=1e8?(Math.round(n/1e7)/10)+'억':n>=1e4?(Math.round(n/1e3)/10)+'만':plain(n);return n>=1e6?(Math.round(n/1e4)/100)+'M':n>=1000?(Math.round(n/100)/10)+'K':String(Math.round(n))};
const pad=n=>String(n).padStart(2,'0');
const ymS=(y,m)=>y+'-'+pad(m+1);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const curYm=()=>{const t=today(),d=msd();return d>1&&+t.slice(8)>=d?nextYm(t.slice(0,7)):t.slice(0,7)};
const nextYm=s=>{let[y,m]=s.split('-').map(Number);m++;if(m>12){m=1;y++}return y+'-'+pad(m)};
const prevYm=s=>{let[y,m]=s.split('-').map(Number);m--;if(m<1){m=12;y--}return y+'-'+pad(m)};
const dim=s=>new Date(+s.slice(0,4),+s.slice(5,7),0).getDate();
const isoD=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const msd=()=>Math.min(28,Math.max(1,+S.prefs.msd||1));
function pRange(ym){const y=+ym.slice(0,4),m=+ym.slice(5,7)-1,d=msd();if(d<=1)return[ym+'-01',ym+'-'+pad(dim(ym))];return[isoD(new Date(y,m-1,d)),isoD(new Date(y,m,d-1))]}
function pDays(ym){const[a,b]=pRange(ym),o=[];for(let t=new Date(a+'T00:00');isoD(t)<=b;t.setDate(t.getDate()+1))o.push(isoD(t));return o}
const daysLeft=ym=>{const td=today();return Math.max(1,pDays(ym).filter(x=>x>=td).length)};
const pLbl=ym=>{if(msd()<=1)return '';const[a,b]=pRange(ym);return fmtS(a)+' – '+fmtS(b)};
const addMon=(ds,i)=>{const y=+ds.slice(0,4),m=+ds.slice(5,7)-1+i,x=new Date(y,m,1),d=Math.min(+ds.slice(8),new Date(x.getFullYear(),x.getMonth()+1,0).getDate());return isoD(new Date(x.getFullYear(),x.getMonth(),d))};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const safeC=h=>/^#[0-9a-fA-F]{6}$/.test(h||'')?h:'#8e8e93';
const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s);
const ordN=n=>n+(n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th');
const fmtD=d=>{const t=new Date(d+'T00:00');return ko()?`${t.getMonth()+1}월 ${t.getDate()}일 ${KWD[t.getDay()]}요일`:`${MON[t.getMonth()]} ${ordN(t.getDate())}, ${WDL[t.getDay()]}`};
const fmtS=d=>{const t=new Date(d+'T00:00');return ko()?`${t.getMonth()+1}월 ${t.getDate()}일`:`${MON[t.getMonth()]} ${ordN(t.getDate())}`};
const monY=(y,m)=>ko()?`${y}년 ${m+1}월`:`${MONL[m]} ${y}`;
const monN=m=>ko()?`${m+1}월`:MONL[m];
const dayLbl=n=>n>=31?k('last day','말일'):ko()?n+'일':ordN(n);
const tn=t=>t==='inc'?k('Income','수입'):k('Expense','지출');
const sgn=t=>(t.type==='inc'?'+':'−')+won(t.amount);
const cnt=n=>ko()?n+'건':`${n} entr${n===1?'y':'ies'}`;
const oneEmoji=s=>{s=String(s||'').trim();if(!s)return '';try{if(window.Intl&&Intl.Segmenter){const it=new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)[Symbol.iterator]().next();return it.value?it.value.segment:''}}catch(e){}return [...s].slice(0,2).join('')};
const cat=id=>S.cats.find(c=>c.id===id)||{id:'',name:'',color:'#8e8e93',type:'',shape:'circle',none:1};
const cname=c=>{if(c.none)return k('Uncategorized','미분류');const d=DEF.find(x=>x[0]===c.id);if(d&&(c.name===d[1]||c.name===d[4]))return ko()?d[4]:d[1];return c.name};
const cats=t=>S.cats.filter(c=>c.type===t);
const inMonth=(y,m)=>{const[a,b]=pRange(ymS(y,m));return S.tx.filter(t=>typeof t.date==='string'&&t.date>=a&&t.date<=b)};
const calMonth=(y,m)=>S.tx.filter(t=>typeof t.date==='string'&&t.date.startsWith(ymS(y,m))).concat(virtRec(y,m));
const monthTx=()=>inMonth(U.y,U.m);
/* recurring items that haven't been recorded yet show up as planned entries */
function virtRec(y,m){const ym=ymS(y,m),td=today(),o=[];S.rec.forEach(r=>{if(!r.active||!r.start||ym<r.start||(r.last&&ym<=r.last))return;const yc=ym.replace('-','');if(S.tx.some(x=>x.id==='r'+r.id+'_'+yc))return;const ds=ym+'-'+pad(Math.min(+r.day||1,dim(ym)));if(ds<=td)return;o.push({id:'v_'+r.id+'_'+yc,virt:true,plan:true,recId:r.id,type:r.type,cat:r.cat,amount:+r.amount,date:ds,memo:r.memo||'',ts:0})});return o}
const monthAll=()=>monthTx().concat(virtRec(U.y,U.m));
const QF=[['serif','Noto Serif KR · 본명조',"'Noto Serif KR'",'Noto+Serif+KR:wght@500'],['batang','Gowun Batang · 고운바탕',"'Gowun Batang'",'Gowun+Batang:wght@400;700'],['myeong','Nanum Myeongjo · 나눔명조',"'Nanum Myeongjo'",'Nanum+Myeongjo:wght@400;700'],['hahmlet','Hahmlet · 함렛',"'Hahmlet'",'Hahmlet:wght@400;500'],['playfair','Playfair Display',"'Playfair Display','Noto Serif KR'",'Playfair+Display:ital,wght@0,500;1,500'],['pen','Nanum Pen Script · 나눔손글씨 펜',"'Nanum Pen Script'",'Nanum+Pen+Script'],['gaegu','Gaegu · 개구',"'Gaegu'",'Gaegu:wght@400;700'],['app','App font · 앱 글씨체','inherit','']];
const QSZ={s:'17px',m:'clamp(19px,5vw,21px)',l:'25px'},QBG=[['dawn','linear-gradient(135deg,#ffe9d6,#e9e4ff 60%,#dff3ff)'],['mint','linear-gradient(135deg,#d6f5ea,#dff0ff)'],['paper','#fbf6ec'],['lilac','linear-gradient(135deg,#efe4ff,#ffe4f1)'],['night','linear-gradient(135deg,#1f2340,#3b2d5c)'],['plain','var(--card)']];
const DEMO=['✈️','🏠','🚗','💍','👶','🎓','☂️','💻','📱','📷','🚲','🎁','🐶','💪','🌅','📈','📚','🎸','🏝️','🐷','💝','⛺','🎮','✨'];
const DKW=[['trip|travel|vacation|holiday|jeju|japan|europe|여행|제주|휴가|해외|일본|유럽','✈️'],['house|home|apartment|deposit|집|아파트|전세|월세 보증금|내 집','🏠'],['car|vehicle|차|자동차','🚗'],['wedding|marriage|ring|결혼|웨딩|반지','💍'],['baby|child|kid|아기|출산|육아|아이','👶'],['study|school|tuition|course|degree|공부|학비|대학|유학|자격증|학원','🎓'],['emergency|rainy|safety|비상|예비|비상금','☂️'],['laptop|computer|macbook|노트북|컴퓨터|맥북','💻'],['phone|iphone|galaxy|폰|휴대폰|아이폰|갤럭시','📱'],['camera|카메라','📷'],['bike|bicycle|자전거','🚲'],['gift|present|선물','🎁'],['pet|dog|cat|puppy|강아지|고양이|반려','🐶'],['health|gym|fitness|운동|건강|헬스|필라테스','💪'],['retire|pension|노후|은퇴|연금','🌅'],['invest|stock|fund|주식|투자|펀드','📈'],['book|책|독서','📚'],['music|guitar|piano|instrument|음악|기타|피아노|악기','🎸'],['beach|island|바다|섬|해변','🏝️'],['save|saving|저축|적금|목돈','🐷'],['parent|mom|dad|부모|엄마|아빠|효도','💝'],['camp|캠핑','⛺'],['game|console|게임|닌텐도|플스','🎮']];
const suggestEmoji=n=>{const s=String(n||'').toLowerCase();for(const [re,e] of DKW)if(new RegExp(re).test(s))return e;return '✨'};
const mL=m=>ko()?(m+1)+'월':MON[m];
function perMonths(){const per=+S.prefs.per===6?6:12,off=U.poff||0,a=[];for(let i=per-1;i>=0;i--){const d=new Date(U.y,U.m-off*per-i,1);a.push([d.getFullYear(),d.getMonth()])}return a}
function perBlock(key,series){const per=+S.prefs.per===6?6:12,off=U.poff||0,pm=perMonths(),f=pm[0],l=pm[pm.length-1];
 const title=off?(per===6?k('6 Months','6개월'):k('1 Year','1년')):(per===6?k('Last 6 Months','최근 6개월'):k('Last One Year','최근 1년'));
 const range=ko()?`${f[0]}.${pad(f[1]+1)} – ${l[0]}.${pad(l[1]+1)}`:`${MON[f[1]]} ${f[0]} – ${MON[l[1]]} ${l[0]}`;
 return `<div class="per"><span class="lb">${title}</span><span class="pmini" role="group" aria-label="Period"><button data-per="6" aria-pressed="${per===6}">${k('6M','6개월')}</button><button data-per="12" aria-pressed="${per===12}">${k('1Y','1년')}</button></span></div><div class="card"><div class="pnav"><button class="nb" data-pshift="1" aria-label="Earlier period">${I.l}</button><b>${range}</b><button class="nb" data-pshift="-1" aria-label="Later period"${off?'':' disabled'}>${I.r}</button></div>${chartBox(key,pm.map(([,m])=>mL(m)),series(pm),series.lbl||0,series.donut?()=>series.donut(pm):null)}`}
const sum=(a,t)=>a.reduce((s,x)=>s+(x.type===t&&!x.plan?+x.amount||0:0),0);
const psum=(a,t)=>a.reduce((s,x)=>s+(x.type===t&&x.plan?+x.amount||0:0),0);
const spent=(m,c)=>{const[a,b]=pRange(m);return S.tx.filter(t=>t.type==='exp'&&!t.plan&&t.date>=a&&t.date<=b&&(!c||t.cat===c)).reduce((s,t)=>s+(+t.amount||0),0)};
const glyph=c=>c.emoji?`<span class="em">${esc(c.emoji)}</span>`:`<svg viewBox="0 0 24 24" aria-hidden="true">${SH[c.shape]||SH.circle}</svg>`;
const mk=c=>`<span class="mk" style="--c:${safeC(c.color)}">${glyph(c)}</span>`;
const txDesc=t=>`${cname(cat(t.cat))} ${sgn(t)}${t.memo?' · '+t.memo:''} (${fmtS(t.date)})${t.plan?k(' · planned',' · 예정'):''}`;
const sv=(p,s,w)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={l:sv('<path d="M15 5l-7 7 7 7"/>',17,2.6),r:sv('<path d="M9 5l7 7-7 7"/>',17,2.6),back:sv('<path d="M15 4l-8 8 8 8"/>',22,2.6),aback:sv('<path d="M20 12H5M11 5l-7 7 7 7"/>',22,2.2),play:sv('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',12,1),plus:sv('<path d="M12 5v14M5 12h14"/>',23,2.4),plusS:sv('<path d="M12 5v14M5 12h14"/>',18,2.6),chev:'<span class="chev">'+sv('<path d="M9 5l7 7-7 7"/>',16,2.4)+'</span>',search:sv('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',17,2.3),rep:sv('<path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h16M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4"/>',12,2.4),person:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',30,1.8),cal:sv('<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',16,2.3),check:sv('<path d="M4 6.5l2 2 3.5-3.5M4 15.5l2 2 3.5-3.5M13 7h7M13 16h7"/>',24,2.2),barI:sv('<path d="M5 20V11M10 20V5M15 20v-6M20 20V9"/>',15,2.6),lineI:sv('<path d="M3 17l5-6 4 4 8-9"/>',15,2.4),donutI:sv('<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5V12l6.5 3.8"/>',15,2.4),pen:sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',20,2.2),calI:sv('<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',20,2.2),shuf:sv('<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',14,2.3)};
/* last 12 months ending at the viewed month, kept only where `has` finds data */
const year12=has=>{const a=[];for(let k2=11;k2>=0;k2--){const d=new Date(U.y,U.m-k2,1),y=d.getFullYear(),m=d.getMonth();if(has(y,m))a.push([y,m])}return a};
const mLbl=(y,m)=>ko()?(y!==U.y?`’${String(y).slice(2)}.${m+1}`:`${m+1}월`):(y!==U.y?`${MON[m]} ’${String(y).slice(2)}`:MON[m]);
/* ---------- feedback ---------- */
let tt,tAct=null;
function toast(m,act,fn){$('#tMsg').textContent=m;const b=$('#tBtn');b.hidden=!act;b.textContent=act||'';tAct=fn||null;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{$('#toast').classList.remove('on');tAct=null},act?5500:2400)}
let bt;function banner(t,b){$('#bnT').textContent=t;$('#bnB').textContent=b;$('#banner').classList.add('on');clearTimeout(bt);bt=setTimeout(()=>$('#banner').classList.remove('on'),4800)}
function dialog(title,body,btns){$('#dlgT').textContent=title||'';$('#dlgT').hidden=!title;$('#dlgB').innerHTML=body||'';dlgBtns=btns;$('#dlgA').innerHTML=btns.map((b,i)=>`<button data-dlg="${i}" class="${b.c||''}">${esc(b.t)}</button>`).join('');$('#dlg').hidden=false}
const closeDlg=()=>{$('#dlg').hidden=true};
function ask(msg,ok,fn,danger=true,title){dialog(title||'',`<p>${esc(msg)}</p>`,[{t:k('Cancel','취소')},{t:ok,c:danger?'red':'',f:fn}])}
/* ---------- theme, font, background ---------- */
const mq=matchMedia('(prefers-color-scheme: dark)');
function scheme(){const t=S.prefs.theme,r=document.documentElement,host=r.dataset.theme==='dark'||r.dataset.theme==='light'?r.dataset.theme:null;return t==='light'||t==='dark'?t:(host||(mq.matches?'dark':'light'))}
const BGC=[['default','Default · 기본',null,null],['cream','Cream · 크림','#fbf6ee','#17140f'],['mint','Mint · 민트','#eaf7f1','#0d1714'],['sky','Sky · 하늘','#eaf2fc','#0b121b'],['lavender','Lavender · 라벤더','#f2eefb','#14111c'],['blush','Blush · 블러시','#fbeef1','#1b1114'],['sand','Sand · 샌드','#f3eee3','#17140e'],['graphite','Graphite · 그래파이트','#e6e8ec','#18191d']];
const darkOf=h=>{const v=parseInt(h.slice(1),16),f=x=>Math.round(x*.12+8).toString(16).padStart(2,'0');return '#'+f(v>>16&255)+f(v>>8&255)+f(v&255)};
function applyBgc(){const r=document.documentElement,c=S.prefs.bgc||'default',d=r.dataset.scheme==='dark';let v=null;if(/^#[0-9a-fA-F]{6}$/.test(c))v=d?darkOf(c):c;else{const o=BGC.find(x=>x[0]===c);if(o&&o[2])v=d?o[3]:o[2]}if(v){r.style.setProperty('--bg',v);r.style.setProperty('--sbg',v)}else{r.style.removeProperty('--bg');r.style.removeProperty('--sbg')}}
function applyTheme(){const s=scheme(),r=document.documentElement;if(r.dataset.scheme!==s)r.dataset.scheme=s;applyBgc();document.querySelectorAll('.tt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===s));try{localStorage.setItem(KM,S.prefs.theme)}catch(e){}}
mq.addEventListener?mq.addEventListener('change',applyTheme):mq.addListener&&mq.addListener(applyTheme);
const fontLoaded={};
function loadFont(f){if(!f||!f[3]||fontLoaded[f[0]])return;fontLoaded[f[0]]=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[3]+'&display=swap';document.head.appendChild(l)}
function applyFont(){let f=FONTS.find(x=>x[0]===S.prefs.font)||FONTS[0];loadFont(f);document.body.style.setProperty('--font',f[2]+",'Noto Sans KR',-apple-system,system-ui,sans-serif");try{localStorage.setItem(KF,f[0]);localStorage.setItem(KL,S.prefs.lang)}catch(e){}}
function bgSw(){const c=S.prefs.bgc||'default',o=BGC.find(x=>x[0]===c);return /^#/.test(c)?c:o&&o[2]?o[2]:'#f3f4f8'}
function bgDesc(colorOnly){const c=S.prefs.bgc||'default',o=BGC.find(x=>x[0]===c),cn=o?o[1].split(' · ')[ko()?1:0]:k('Custom','직접 고른 색');return !colorOnly&&okImg(BG)?k('Photo','사진')+' · '+cn:cn}
function paintBgc(){const cur=S.prefs.bgc||'default',cus=/^#/.test(cur);$('#bgcG').innerHTML=BGC.map(([id,n,l])=>`<div><button data-bgc="${id}" aria-label="${esc(n)}" aria-pressed="${cur===id}" style="background:${l||'#f3f4f8'}">${id==='default'?'<span style="font-size:12px;font-weight:800;color:#7d808a">A</span>':''}</button><div class="bgcn">${esc(n.split(' · ')[ko()?1:0])}</div></div>`).join('')+`<div><label aria-pressed="${cus}" style="background:conic-gradient(#ff3b30,#ffcc00,#34c759,#32ade6,#5856d6,#ff2d55,#ff3b30)" aria-label="${k('Custom color','직접 고르기')}"><input type="color" id="bgcIn" value="${cus?cur:'#f3f4f8'}" style="opacity:0;position:absolute;inset:0;width:100%;height:100%;cursor:pointer"></label><div class="bgcn">${k('Custom','직접')}</div></div>`}
function applyBg(){const ok=okImg(BG);document.body.classList.toggle('hasbg',ok);if(ok)document.body.style.setProperty('--bgimg',`url("${BG}")`);else document.body.style.removeProperty('--bgimg')}
function applyPrefs(){document.documentElement.dataset.ui=S.prefs.ui==='android'?'android':'ios';applyTheme();applyFont();applyStatic()}
