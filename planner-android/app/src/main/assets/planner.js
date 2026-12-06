
'use strict';
const $=i=>document.getElementById(i),A={},NA=window.Android||null;
/* ---------- helpers ---------- */
const z=n=>String(n).padStart(2,'0'),fs=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const en=s=>String(s).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
const ymd=d=>d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate()),TD=()=>ymd(new Date());
const addD=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return ymd(d)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%2000000000+1};
const nowHM=()=>{const d=new Date();return z(d.getHours())+':'+z(d.getMinutes())};
const hm2m=s=>{const p=s.split(':');return +p[0]*60+ +p[1]};
const m2hm=m=>{m=((m%1440)+1440)%1440;return z(Math.floor(m/60))+':'+z(m%60)};
const fm=m=>m<60?fs(m)+' دقیقه':fs(Math.floor(m/60))+' ساعت'+(m%60?' و '+fs(m%60)+' دقیقه':'');
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],WD=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'],WL=['ش','ی','د','س','چ','پ','ج'];
const JF=new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'}),JC={};
const jp=iso=>JC[iso]||(JC[iso]=(()=>{const o={};JF.formatToParts(new Date(iso+'T12:00:00')).forEach(x=>{o[x.type]=x.value});return{y:+(o.year||o.relatedYear),m:+o.month,d:+o.day}})());
const dow=iso=>(new Date(iso+'T12:00:00').getDay()+1)%7;
const jf=(iso,w)=>{const j=jp(iso);return(w?WD[dow(iso)]+'، ':'')+fs(j.d)+' '+MN[j.m-1]};
const mfirst=iso=>addD(iso,-(jp(iso).d-1)),wstart=iso=>addD(iso,-((dow(iso)+7)%7)),ym=iso=>{const j=jp(iso);return j.y+'-'+j.m};
const mlen=iso=>{const f=mfirst(iso),m=jp(f).m;let n=28;while(jp(addD(f,n)).m===m)n++;return n};
const IC={undo:"<path d='M9 14L4 9l5-5'/><path d='M4 9h10.5a5.5 5.5 0 0 1 0 11H11'/>",redo:"<path d='M15 14l5-5-5-5'/><path d='M20 9H9.5a5.5 5.5 0 0 0 0 11H13'/>",zin:"<circle cx='11' cy='11' r='7'/><path d='M21 21l-4.3-4.3M11 8v6M8 11h6'/>",zout:"<circle cx='11' cy='11' r='7'/><path d='M21 21l-4.3-4.3M8 11h6'/>",zrst:"<path d='M3 12a9 9 0 1 0 3-6.7L3 8'/><path d='M3 3v5h5'/>",tsize:"<path d='M3 20l5.5-14L14 20M5 15h7M16 20l2.5-7 2.5 7M17 18h3'/>",bul:"<path d='M9 6h12M9 12h12M9 18h12'/><circle cx='4' cy='6' r='1'/><circle cx='4' cy='12' r='1'/><circle cx='4' cy='18' r='1'/>",num:"<path d='M10 6h11M10 12h11M10 18h11M4 4.5l1.5-1V9M3.5 14.5h3l-3 3.5h3'/>",alr:"<path d='M3 6h18M9 12h12M6 18h15'/>",all:"<path d='M3 6h18M3 12h12M3 18h15'/>",alj:"<path d='M3 6h18M3 12h18M3 18h18'/>",tcol:"<path d='M5 18l5.5-14L16 18M7 13h7'/><path d='M4 22h16' stroke-width='3'/>",cal:"<rect x='3' y='4' width='18' height='18' rx='2'/><path d='M16 2v4M8 2v4M3 10h18'/>",repeat:"<path d='M17 1l4 4-4 4'/><path d='M3 11V9a4 4 0 0 1 4-4h14'/><path d='M7 23l-4-4 4-4'/><path d='M21 13v2a4 4 0 0 1-4 4H3'/>",chart:"<path d='M18 20V10M12 20V4M6 20v-6'/>",plus:"<path d='M12 5v14M5 12h14'/>",check:"<path d='M20 6L9 17l-5-5'/>",x:"<path d='M18 6L6 18M6 6l12 12'/>",back:"<path d='M9 6l6 6-6 6'/>",clock:"<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>",note:"<path d='M4 6h16M4 12h16M4 18h10'/>",pause:"<path d='M8 5v14M16 5v14'/>",play:"<path d='M7 4l13 8-13 8z'/>",down:"<path d='M6 9l6 6 6-6'/>",up:"<path d='M18 15l-6-6-6 6'/>",bell:"<path d='M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'/><path d='M13.73 21a2 2 0 0 1-3.46 0'/>",alert:"<circle cx='12' cy='12' r='9'/><path d='M12 8v5M12 16h.01'/>",bold:"<path d='M6 4h8a4 4 0 0 1 0 8H6z'/><path d='M6 12h9a4 4 0 0 1 0 8H6z'/>",list:"<path d='M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'/>",center:"<path d='M4 6h16M7 12h10M5 18h14'/>",pin:"<path d='M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1V4H8v2h1z'/>",palette:"<circle cx='13.5' cy='6.5' r='.5' fill='currentColor'/><circle cx='17.5' cy='10.5' r='.5' fill='currentColor'/><circle cx='8.5' cy='7.5' r='.5' fill='currentColor'/><circle cx='6.5' cy='12.5' r='.5' fill='currentColor'/><path d='M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.04-.23-.3-.38-.65-.38-1.06 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.97-4.03-9-10-9z'/>",checklist:"<path d='M9 11l3 3L22 4'/><path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'/>",dots:"<circle cx='12' cy='5' r='1.5' fill='currentColor'/><circle cx='12' cy='12' r='1.5' fill='currentColor'/><circle cx='12' cy='19' r='1.5' fill='currentColor'/>",gear:"<circle cx='12' cy='12' r='3'/><path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'/>"};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
/* ---------- state ---------- */
const ACC=[.2,.4];
const LATE_CREDIT=daysLate=>.5;
const MOVE_NEEDS_EDIT=false;
const MISSED_KEEP=2;

let S={v:4,tasks:[],habits:[],R:{},HR:{},theme:'',accent:'',tm:null,ws:0,fz:1},NS={},DAY=TD(),CAL_M=mfirst(TD()),CAL_WK=false,TAB='days',SP={mode:'w',off:0},F=null,DP=null,AD=null,ASK=null,curDay=TD(),OD={v:'list',id:'',k:''},OM=null;
const task=id=>S.tasks.find(t=>t.id===id)||S.habits.find(t=>t.id===id);
const isHabit=t=>!!(t&&t.kind==='habit');
const canTimer=t=>!!t&&!isHabit(t)&&t.est>0;
const allEntities=()=>S.tasks.concat(S.habits);
const PC=['#53C168','#FEC54E','#FD645D'],PC_NONE='#7651F4';
const priColor=t=>(t&&t.pri!==undefined&&t.pri!==null&&t.pri!=='')?(PC[t.pri]||PC_NONE):PC_NONE;

const history=t=>isHabit(t)?S.HR:S.R;
const rec=(t,k)=>(history(t)[t.id]||{})[k]||null,isD=(t,k)=>{const r=rec(t,k);return!!(r&&r.d)};
const setRec=(t,k,o)=>{const H=history(t),m=H[t.id]=H[t.id]||{};if(o)m[k]=o;else delete m[k]};
const inProgress=(t,k)=>canTimer(t)&&!isD(t,k)&&!!(S.tm&&S.tm.id===t.id&&S.tm.k===k);
const isIso=k=>/^\d{4}-\d\d-\d\d$/.test(k),lockedKey=(k,t)=>isIso(k)&&k!==TD()&&(k>TD()||(isHabit(t)?daysAgo(k)>=7:!S.allowPastEdit));
const daysAgo=iso=>Math.round((new Date(TD()+'T12:00:00')-new Date(iso+'T12:00:00'))/864e5);
const cleanHTML=h=>{try{const d=new DOMParser().parseFromString('<body>'+h,'text/html');d.querySelectorAll('script,style,iframe,object,embed,link,meta,form,input,button,svg,math,base,img,video,audio').forEach(n=>n.remove());d.body.querySelectorAll('*').forEach(el=>{[...el.attributes].forEach(a=>{const n=a.name.toLowerCase();if(n.startsWith('on')||n==='srcdoc'||/^(javascript|data|vbscript):/i.test(a.value.trim()))el.removeAttribute(a.name);else if(n==='style'){const ok=[];String(a.value).split(';').forEach(d=>{const k=d.indexOf(':');if(k<0)return;const p=d.slice(0,k).trim().toLowerCase(),v=d.slice(k+1).trim().toLowerCase();if(p==='color'&&/^(#[0-9a-f]{3,8}|rgba?\([\d\s,.%]+\))$/.test(v))ok.push('color:'+v);else if(p==='font-size'&&/^[\d.]+(em|%|px)$/.test(v))ok.push('font-size:'+v);else if(p==='font-weight'&&/^(bold|normal|[1-9]00)$/.test(v))ok.push('font-weight:'+v);else if(p==='text-align'&&/^(left|right|center|justify)$/.test(v))ok.push('text-align:'+v)});if(ok.length)el.setAttribute('style',ok.join(';'));else el.removeAttribute(a.name)}})});return d.body.innerHTML}catch(e){return''}};
function purgeStale(){let n=0;S.tasks=S.tasks.filter(t=>{if(t.rep||!t.date)return true;if(daysAgo(t.date)<=MISSED_KEEP)return true;if(Object.values(S.R[t.id]||{}).some(r=>r&&r.d))return true;n++;delete S.R[t.id];if(S.tm&&S.tm.id===t.id)S.tm=null;return false});if(n){S.lost=(S.lost||0)+n;save()}return n}
let LASTDAY=TD();
function dayTick(){const d=TD();if(d!==LASTDAY){LASTDAY=d;if(DAY<d&&!$('noteEditor')){DAY=d;CAL_M=mfirst(d)}}if(purgeStale()&&!document.querySelector('.ov'))render()}
setInterval(dayTick,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)dayTick()});
/* ---------- occurrences ---------- */
function occ(D){const out=[];S.habits.forEach(h=>{if(isDue(h,D))out.push([h,D])});
S.tasks.forEach(t=>{if(t.date){let ok=D===t.date;if(!ok&&t.rep&&D>t.date)ok=t.type==='w'?dow(D)===dow(t.date):jp(D).d===jp(t.date).d;if(ok)out.push([t,D])}});return out}
const ukey=(t,D)=>!t.rep?'once':t.type==='w'?'w'+wstart(D):'m'+ym(D);
function dayItems(D){const a=occ(D).filter(([t])=>!isHabit(t)).map(([t,k])=>({t,k,d:isD(t,k)}));
if(D===TD())S.tasks.filter(t=>!t.date).forEach(t=>{const k=ukey(t,D),d=isD(t,k);if(d&&!t.rep&&(rec(t,k)||{}).dt!==D)return;a.push({t,k,d,u:1})});return a}
function missed(n){const td=TD(),a=[];for(let i=1;i<=n;i++){const D=addD(td,-i);occ(D).forEach(([t,k])=>{if(!isHabit(t)&&!t.rep&&!isD(t,k))a.push({t,k,D})})}return a}
const tm=s=>s||'99:99',srt=(a,b)=>(b.t.pri??-1)-(a.t.pri??-1)||(tm(a.t.time)<tm(b.t.time)?-1:tm(a.t.time)>tm(b.t.time)?1:0)||a.t.title.localeCompare(b.t.title,'fa');
const srtDone=(a,b)=>((rec(a.t,a.k)||{}).t||0)-((rec(b.t,b.k)||{}).t||0);
function streak(t){let s=0;for(let i=0;i<400;i++){const D=addD(TD(),-i);if(!isDue(t,D))continue;if(isD(t,D))s++;else if(i===0)continue;else break}return s}
const cmpC=(e,a)=>{const d=Math.abs(a-e)/e;return d<=ACC[0]?'g':d<=ACC[1]?'y':'r'};
const cmp=(e,a)=>`<span class="cp ${cmpC(e,a)}">تخمین ${fm(e)} · واقعی ${fm(a)}</span>`;
/* ---------- views ---------- */
const isDue=(t,D)=>isHabit(t)&&t.days.includes(dow(D))&&D>=t.from&&!(t.ps||[]).some(r=>D>=r[0]&&(!r[1]||D<=r[1]));
const cellS=(t,D)=>{if(!isDue(t,D))return'off';if(isD(t,D))return'ok';return D<TD()?'no':'pd'};
const DESC={};
function rowH(it){const t=it.t,r=rec(t,it.k),meta=[];
 const typLabel=isHabit(t)?'عادت':(!t.date?'بدون تاریخ':(t.type==='m'?'ماهانه':(t.rep?'هفتگی':'روزانه')));
 meta.push(typLabel);
 if(!it.d&&!t.rep&&t.date&&t.date<TD())meta.push('<span style="font-weight:700;text-decoration:underline">عقب‌افتاده</span>');
 if(t.time){const eM=toM(t.time)+(t.est>0?t.est:0);meta.push(ic('clock',12)+' '+fs(t.time)+(t.est>0?' – '+fs(hm(eM)):''))}
 if(t.est&&!(r&&r.a))meta.push((isHabit(t)?'هدف ':'')+fm(t.est));
 if(inProgress(t,it.k))meta.push('در حال انجام');
 if(t.subs&&t.subs.length){const dn=t.subs.filter(s=>s.done).length;meta.push(fs(dn)+'/'+fs(t.subs.length)+' مرحله')}
 const hasNote=!!(t.note&&t.note.trim()),open=!!DESC[t.id+'|'+it.k],col=priColor(t);
 return `<div class="tw"><div class="tact"><button class="ta red" data-a="tdel" data-t="${t.id}">${ic('x',17)}حذف</button><button class="ta" data-a="tedit" data-t="${t.id}">${ic('note',17)}اصلاح کار</button></div><div class="t${it.d?' d':''}${lockedKey(it.k,t)?' lk':''}" data-a="cb" data-t="${t.id}" data-k="${it.k}" style="--pc:${col}"><span class="cb${it.d?' on':''}">${it.d?ic('check',15):''}</span><div class="n"><b>${esc(t.title)}</b>${meta.length?`<small>${meta.join(' · ')}</small>`:''}${open&&hasNote?`<div class="tdesc">${esc(t.note)}</div>`:''}${it.d&&r&&r.a&&t.est?cmp(t.est,r.a):''}</div>${hasNote?`<button class="dbt${open?' on':''}" data-a="tdesc" data-t="${t.id}" data-k="${it.k}" aria-label="توضیحات">${ic('note',15)}</button>`:''}</div></div>`}
function listH(a){const out=[],pos={};a.forEach(it=>{const nid=it.t.nid;if(!nid){out.push(rowH(it));return}if(pos[nid]!==undefined){out[pos[nid]].rows.push(it);return}pos[nid]=out.length;out.push({nid,rows:[it]})});
 return out.map(o=>{if(typeof o==='string')return o;const n=noteById(o.nid),dn=o.rows.filter(i=>i.d).length;return`<div class="g ckgrp"><h4>${ic('checklist',16)}<span>${esc((n&&n.title)||'چک‌لیست')}</span><em>${fs(dn)}/${fs(o.rows.length)}</em></h4>${o.rows.map(rowH).join('')}</div>`}).join('')}

/* ---------- Smart Collapsible Persian Calendar ---------- */
function calCardH(){
 const td=TD(),j=jp(CAL_M),len=mlen(CAL_M),lead=dow(CAL_M);
 let cells='';
 if(CAL_WK){
  const w0=wstart(DAY);
  for(let i=0;i<7;i++){
   const D=addD(w0,i),has=dayItems(D).length>0,out=jp(D).m!==j.m;
   cells+=`<button class="cal-cell${D===DAY?' sel':''}${D===td?' td':''}${has?' has':''}${out?' out':''}" data-a="day" data-v="${D}"><span>${fs(jp(D).d)}</span><i></i></button>`;
  }
 }else{
  for(let i=lead-1;i>=0;i--){
   const D=addD(CAL_M,-(i+1)),has=dayItems(D).length>0;
   cells+=`<button class="cal-cell out${D===DAY?' sel':''}${D===td?' td':''}${has?' has':''}" data-a="day" data-v="${D}"><span>${fs(jp(D).d)}</span><i></i></button>`;
  }
  for(let n=1;n<=len;n++){
   const D=addD(CAL_M,n-1),has=dayItems(D).length>0;
   cells+=`<button class="cal-cell${D===DAY?' sel':''}${D===td?' td':''}${has?' has':''}" data-a="day" data-v="${D}"><span>${fs(n)}</span><i></i></button>`;
  }
  const rem=(7-(lead+len)%7)%7;
  for(let i=0;i<rem;i++){
   const D=addD(CAL_M,len+i),has=dayItems(D).length>0;
   cells+=`<button class="cal-cell out${D===DAY?' sel':''}${D===td?' td':''}${has?' has':''}" data-a="day" data-v="${D}"><span>${fs(jp(D).d)}</span><i></i></button>`;
  }
 }
 const showToday=DAY!==td||ym(CAL_M)!==ym(td);
 return `<section class="cal-card${CAL_WK?' wkmode':''}">
  <div class="cal-top">
   <div class="cal-nav">
    <button class="cal-btn" data-a="calprev" aria-label="ماه قبل">${ic('back',16)}</button>
    <b>${MN[j.m-1]} ${fs(j.y)}</b>
    <button class="cal-btn" data-a="calnext" style="transform:scaleX(-1)" aria-label="ماه بعد">${ic('back',16)}</button>
   </div>
   <div class="cal-tools">
    ${showToday?`<button class="cal-today" data-a="gotoday">امروز</button>`:''}
    <button class="cal-tog" data-a="caltog" aria-label="${CAL_WK?'باز کردن تقویم ماهانه':'جمع کردن تقویم'}">${ic('up',16)}</button>
   </div>
  </div>
  <div class="cal-wd">${WL.map(w=>`<span>${w}</span>`).join('')}</div>
  <div class="cal-body"><div class="cal-grid">${cells}</div></div>
 </section>`;
}

/* ---------- Schedule (timeline) — Gesture Controlled ---------- */
let FX=false,CALFX=false,DFX=false,MFX=0;let SCH=false,ANIM='';const HPX=64,toM=s=>{const m=/^(\d{1,2}):(\d\d)$/.exec(s||'');return m?+m[1]*60+ +m[2]:null},hm=m=>z(Math.floor(m/60)%24)+':'+z(m%60),nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
function schedH(){const td=TD(),isT=DAY===td,now=nowM();
 let its=dayItems(DAY).filter(i=>toM(i.t.time)!==null).map(i=>{const s=toM(i.t.time),d=i.t.est>0?i.t.est:30;return{...i,s,e:Math.min(s+d,1440),dur:d}});
 if(isT)its=its.filter(i=>i.e>now);
 its.sort((a,b)=>a.s-b.s||(b.t.pri??-1)-(a.t.pri??-1));
 const s0=Math.min(6,Math.floor((its.length?Math.min(...its.map(i=>i.s)):360)/60))*60,H=(1440-s0)*HPX/60;
 let cl=[],cur=null;its.forEach(i=>{if(!cur||i.s>=cur.e){cur={e:i.e,c:[],n:0};cl.push(cur)}let c=cur.c.findIndex(x=>x<=i.s);if(c<0){c=cur.c.length;cur.c.push(0)}cur.c[c]=i.e;i.col=c;cur.e=Math.max(cur.e,i.e);cur.n=Math.max(cur.n,c+1);i.cl=cur});
 let hs='',lines='';for(let m=s0;m<=1440;m+=60){const y=(m-s0)*HPX/60;hs+=`<span style="top:${y}px">${fs(z(m/60%24))}:۰۰</span>`;lines+=`<i class="ln" style="top:${y}px"></i>`}
 const cards=its.map(i=>{const h=Math.max((i.e-i.s)*HPX/60-3,28),w=100/i.cl.n,t=i.t,col=priColor(t),hasN=t.note&&t.note.trim();
  return`<div class="sc-card${i.d?' d':''}${lockedKey(i.k,t)?' lk':''}" data-a="cb" data-t="${t.id}" data-k="${i.k}" style="top:${(i.s-s0)*HPX/60+1}px;height:${h}px;inset-inline-start:auto;left:calc(${i.col*w}% + 2px);width:calc(${w}% - 4px);background:${col}"><b>${esc(t.title)}</b>${h>=46?`<small>${ic('clock',11)} ${fs(t.time)} – ${fs(hm(i.e))}${h>=64?' · '+fm(i.dur):''}${inProgress(t,i.k)?' · در حال انجام':''}</small>`:''}${h>=84&&hasN?`<div class="dd">${esc(t.note.split('\n')[0])}</div>`:''}</div>`}).join('');
 const nl=isT&&now>=s0?`<div id="nowl" data-s0="${s0}" style="top:${(now-s0)*HPX/60}px"></div>`:'';
 return`<div class="${ANIM?'a-'+ANIM:''}">${calCardH()}<div class="tl" style="height:${H}px"><div class="tl-h">${hs}</div><div class="tl-b">${lines}${nl}${cards}${its.length?'':'<div class="sch-empty">کار زمان‌دار فعالی برای نمایش نیست</div>'}</div></div></div>`}
function nowTick(){const n=$('nowl');if(n)n.style.top=((nowM()-+n.dataset.s0)*HPX/60)+'px'}
setInterval(()=>{nowTick();if(SCH&&TAB==='days'&&DAY===TD()&&!document.querySelector('.ov'))render()},60000);
function scrollNow(){const n=$('nowl');if(n)window.scrollTo({top:n.getBoundingClientRect().top+scrollY-220,behavior:'smooth'});else window.scrollTo(0,0)}

/* ژست لمسی: کشیدن صفحه به بالا (dy < 0) زمان‌بندی را باز می‌کند و کشیدن به پایین (dy > 0) آن را به فهرست برمی‌گرداند */
(function(){let y0=0,x0=0,on=false,inCal=false;const ok=()=>TAB==='days'&&!document.querySelector('.ov')&&!$('noteEditor');
 addEventListener('touchstart',e=>{const t=e.touches[0];y0=t.clientY;x0=t.clientX;on=ok()&&e.touches.length===1;inCal=!!e.target.closest('.cal-card')},{passive:true});
 addEventListener('touchend',e=>{if(!on)return;const t=e.changedTouches[0],dy=t.clientY-y0,dx=t.clientX-x0;
  if(Math.abs(dy)<65||Math.abs(dx)>Math.abs(dy)*0.65)return;
  if(inCal){
   if(dy<0&&!CAL_WK){CAL_WK=true;CALFX=true;render();return}
   if(dy>0&&CAL_WK){CAL_WK=false;CALFX=true;render();return}
  }
  const atTop=(scrollY||document.documentElement.scrollTop)<=2;
  const atBot=(innerHeight+scrollY)>=document.documentElement.scrollHeight-6;
  if(!SCH&&dy<0&&(atBot||inCal)&&!e.target.closest('.tact')){SCH=true;ANIM='in';render();scrollNow()}
  else if(SCH&&dy>0&&atTop){SCH=false;ANIM='out';render()}},{passive:true})})();

function daysView(){
 if(SCH){const a=schedH();ANIM='';return a}
 const td=TD(),isT=DAY===td,isP=DAY<td;
 const its=dayItems(DAY),done=its.filter(i=>i.d).sort(srtDone),todo=its.filter(i=>!i.d).sort(srt),tot=its.length;
 const nd=Math.round((new Date(DAY+'T12:00:00')-new Date(td+'T12:00:00'))/864e5);
 const rel=isT?'امروز':nd===1?'فردا':nd===-1?'دیروز':nd<0?fs(-nd)+' روز پیش':fs(nd)+' روز بعد';
 let h=calCardH();
 if(tot)h+='<div class="tlist">'+listH(todo.concat(done))+'</div>';
 else h+=`<div class="empty">برای ${rel} کاری ثبت نشده.<br>با دکمه‌ی + کار جدید بساز.</div>`;
 if(isP&&!S.allowPastEdit)h+=`<p class="note" style="text-align:center;margin-top:14px">این روز گذشته و قفل شده. برای ویرایش، تو تنظیمات «ویرایش روزهای گذشته» رو فعال کن.</p>`;
 return h}

const hstat=(t,days)=>{let ok=0,no=0;days.forEach(D=>{const s=cellS(t,D);if(s==='ok')ok++;else if(s==='no')no++});return{ok,no,n:ok+no,p:ok+no?ok/(ok+no):0}};
function bestStreak(t){let b=0,r=0;for(let i=400;i>=0;i--){const D=addD(TD(),-i);if(!isDue(t,D))continue;if(isD(t,D)){r++;if(r>b)b=r}else if(i>0)r=0}return b}
const weekDays=off=>{const s=addD(wstart(TD()),off*7),a=[];for(let i=0;i<7;i++)a.push(addD(s,i));return a};
function spark(t){const f=mfirst(TD()),n=mlen(f);let s='';for(let i=0;i<n;i++){const c=cellS(t,addD(f,i));if(c==='off')continue;const h=c==='ok'?22:c==='no'?9:4;s+=`<rect x="${i*7}" y="${24-h}" width="4.5" height="${h}" rx="2" style="fill:${c==='ok'?'var(--ok)':c==='no'?'var(--bad)':'var(--ln)'}"/>`}return`<svg viewBox="0 0 ${n*7} 24" width="100%" height="34" preserveAspectRatio="none" style="transform:scaleX(-1)">${s}</svg>`}
const HPAL=[['#8B4BD9','بنفش الکتریکی'],['#E8554B','قرمز مرجانی'],['#1E7FD8','آبی اقیانوسی'],['#E0408F','صورتی پررنگ'],['#0E8F8A','فیروزه‌ای عمیق'],['#DB6A10','نارنجی'],['#5B5BD6','آبی بنفش'],['#4C8F12','سبز مرکباتی']],HO=new Set();let HDN={};
function hcOk(h){let c=/^#[0-9a-f]{6}$/i.test(h||'')?h:'#8B4BD9',r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16),k=0;const L=()=>.2126*(r/255)**2.2+.7152*(g/255)**2.2+.0722*(b/255)**2.2;while(L()>.3&&k++<14){r=r*.9|0;g=g*.9|0;b=b*.9|0}return'#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('')}
function habitsView(){const hs=S.habits.slice().sort((a,b)=>(b.pri??-1)-(a.pri??-1)||a.title.localeCompare(b.title,'fa')),td=TD(),wk=weekDays(0),m30=[];
 for(let i=29;i>=0;i--)m30.push(addD(td,-i));
 if(!hs.length)return`<div class="empty">هنوز عادتی نساختی.<br>با + یک عادت جدید بساز.</div>`;
 const prev=HDN;HDN={};
 return hs.map((t,ix)=>{const pz=(t.ps||[]).some(r=>!r[1]),due=isDue(t,td),dn=isD(t,td),s30=hstat(t,m30),wo=hstat(t,wk).ok,q=sessSum(rec(t,td)),col=hcOk(t.hc),pop=dn&&prev[t.id]===false;HDN[t.id]=dn;
  let big,unit,p;if(t.est){big=fs(q.m);unit='از '+fs(t.est)+' دقیقه';p=q.m?Math.min(1,q.m/t.est):(dn?1:0)}else{big=fs(dn?1:0);unit='از ۱ بار';p=dn?1:0}
  let st='';for(let i=6;i>=0;i--){const D=addD(td,-i),c=cellS(t,D);st+=`<div class="hd ${c}${i===0?' now':''}"><em>${WL[dow(D)]}</em><span>${c==='ok'?ic('check',13):c==='no'?ic('x',13):''}</span></div>`}
  const wp=t.wg?Math.min(1,wo/t.wg):0;
  return`<div class="hc g${pz?' pz':''}${HO.has(t.id)?' open':''}${pop?' win':''}" style="--hc:${col};--i:${ix}"><div class="hc-top"><span class="hc-ic">${ic('repeat',18)}</span><div class="hc-nm" data-a="edit" data-id="${t.id}"><b>${esc(t.title)}${pz?' · متوقف':''}</b><small>${t.days.length===7?'هر روز':t.days.map(d=>WD[d]).join('، ')}${t.est?' · هدف '+fm(t.est):''}</small></div><button class="hc-ib" data-a="pause" data-id="${t.id}" aria-label="توقف موقت">${ic(pz?'play':'pause',16)}</button><button class="hc-ib hc-chev" data-a="hdet" data-id="${t.id}" aria-label="جزئیات">${ic('back',16)}</button></div>
<div class="hc-mid"><div class="hc-val"><b>${big}</b><span>${unit}</span></div><button class="hc-chk${dn?' on':''}${pop?' pop':''}" data-a="cb" data-t="${t.id}" data-k="${td}"${due&&!pz?'':' disabled'} aria-label="انجام شد">${dn?ic('check',18):''}</button></div>
<div class="hc-bar"><i style="--p:${Math.round(p*100)}%"></i></div>
<div class="hc-wk"><span>${t.wg?'هدف هفتگی':'روزهای موفق این هفته'}</span><b>${t.wg?fs(wo)+' از '+fs(t.wg)+' روز':fs(wo)+' روز'}</b></div>${t.wg?`<div class="hc-bar w"><i style="--p:${Math.round(wp*100)}%"></i></div>`:''}
<div class="hc-days">${st}</div>
<div class="hc-det"><div><div class="hc-dp"><div class="pills"><span>پایبندی <b>${s30.n?fs(Math.round(s30.p*100))+'٪':'—'}</b></span><span>زنجیره‌ی فعلی <b>${fs(streak(t))}</b></span><span>بهترین زنجیره <b>${fs(bestStreak(t))}</b></span></div><small>پیشرفت این ماه</small>${spark(t)}</div></div></div></div>`}).join('')}
function periodDays(){const td=TD();if(SP.mode==='w')return weekDays(SP.off);let f=mfirst(td);for(let i=0;i<Math.abs(SP.off);i++)f=SP.off>0?mfirst(addD(f,32)):mfirst(addD(f,-1));const n=mlen(f),a=[];for(let i=0;i<n;i++)a.push(addD(f,i));return a}
function perf(days){const td=TD();let ok=0,no=0;days.forEach(D=>{if(D>td)return;occ(D).forEach(([t,k])=>{if(isD(t,k)){const r=rec(t,k);ok+=(r&&r.late>0)?LATE_CREDIT(r.late):1}else no++})});return{ok,no,p:ok+no?ok/(ok+no):0,n:ok+no}}
function timeIn(days){const set=new Set(days);let m=0;allEntities().forEach(t=>{const H=history(t);Object.keys(H[t.id]||{}).forEach(k=>{const r=H[t.id][k];if(r.d&&r.a){const D=isIso(k)?k:r.dt;if(set.has(D))m+=r.a}})});return m}
const dlt=(a,b,unit)=>{const d=a-b;return`<span class="dl ${d>0?'up':d<0?'dn':''}">${d>0?'▲ ':d<0?'▼ ':''}${d===0?'بدون تغییر':fs(Math.abs(Math.round(d)))+unit}</span>`};
function statsView(){const wk=SP.mode==='w',td=TD(),days=periodDays(),j=jp(days[0]);
 const label=wk?jf(days[0])+' تا '+jf(days[6]):MN[j.m-1]+' '+fs(j.y),pf=perf(days),tm=timeIn(days);
 const hs=S.habits,hv=hs.map(t=>({t,s:hstat(t,days)})).filter(x=>x.s.n>0).sort((a,b)=>b.s.p-a.s.p),best=hv[0],weak=hv.length>1?hv[hv.length-1]:null;
 const pd=days.map(D=>D>td?null:perf([D])),mx=Math.max(1,...pd.map(q=>q?q.n:0));
 const bars=days.map((D,i)=>{const q=pd[i],pl=q?q.n:0,dn=q?q.ok:0;return`<div class="bc" style="height:${pl?Math.max(10,Math.round(pl/mx*100)):6}%"><i style="height:${pl?Math.round(dn/pl*100):0}%"></i></div>`}).join('');
 const labs=days.map((D,i)=>`<span>${wk?WL[dow(D)]:(i%5===0||i===days.length-1?fs(jp(D).d):'')}</span>`).join('');
 const tw=perf(weekDays(0)),lw=perf(weekDays(-1)),tt=timeIn(weekDays(0)),lt=timeIn(weekDays(-1));
 let h=`<div class="seg"><button class="${wk?'on':''}" data-a="spm" data-v="w">هفتگی</button><button class="${wk?'':'on'}" data-a="spm" data-v="m">ماهانه</button></div><div class="hdr"><button class="ib" data-a="spn" data-v="-1">${ic('back',18)}</button><b>${label}</b><button class="ib" data-a="spn" data-v="1" style="transform:scaleX(-1)">${ic('back',18)}</button></div>
<div class="mint"><div class="rw" style="justify-content:space-between"><b>${wk?'روند هفتگی':'عملکرد ماهانه'}</b><span class="lavchip">${pf.n?fs(Math.round(pf.p*100))+'٪':'—'}</span></div><div class="note" style="color:inherit;opacity:.75">ستون روشن: کارهای برنامه‌ریزی‌شده · ستون تیره: انجام‌شده</div><div class="bars">${bars}</div><div class="blab">${labs}</div></div>
<div class="tiles"><div class="tile g"><small>درصد تکمیل</small><b>${pf.n?fs(Math.round(pf.p*100))+'٪':'—'}</b><em>${fs(Math.round(pf.ok*10)/10)} از ${fs(pf.n)} کار</em></div><div class="tile g"><small>زمان صرف‌شده</small><b>${tm?fm(tm):'—'}</b><em>مجموع زمان واقعی</em></div><div class="tile g"><small>بهترین عادت</small><b style="color:var(--ok)">${best?fs(Math.round(best.s.p*100))+'٪':'—'}</b><em>${best?esc(best.t.title):'عادتی ثبت نشده'}</em></div><div class="tile g"><small>نیازمند توجه</small><b>${weak?fs(Math.round(weak.s.p*100))+'٪':'—'}</b><em>${weak?esc(weak.t.title):'—'}</em></div></div>
<div class="g card"><b>مقایسه‌ی این هفته با هفته‌ی قبل</b><div class="cmpr"><span>درصد تکمیل</span><span>${tw.n?fs(Math.round(tw.p*100))+'٪':'—'} ${tw.n&&lw.n?dlt(tw.p*100,lw.p*100,'٪'):''}</span></div><div class="cmpr"><span>کارهای انجام‌شده</span><span>${fs(tw.ok)} ${dlt(tw.ok,lw.ok,'')}</span></div><div class="cmpr"><span>زمان صرف‌شده</span><span>${tt?fm(tt):'—'} ${tt||lt?dlt(tt,lt,' دقیقه'):''}</span></div></div>`;
 if(hs.length)h+=`<div class="g card"><b>جدول عادت‌ها</b><div class="tw"><table><thead><tr><th class="nm"></th>${days.map(D=>`<th class="${D===td?'td':''}">${wk?WL[dow(D)]+'<br>':''}${fs(jp(D).d)}</th>`).join('')}</tr></thead><tbody>${hs.map(t=>`<tr><td class="nm">${esc(t.title)}</td>${days.map(D=>{const s=cellS(t,D);return`<td class="${s}">${s==='ok'?ic('check',16):s==='no'?ic('x',16):s==='pd'?'<i class="pd"></i>':''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><div class="note">تیک: انجام شد · ضربدر قرمز: انجام نشد (قفل) · خالی: برنامه‌ریزی نشده</div></div>`;
 const a=[];allEntities().forEach(t=>{if(!t.est)return;const H=history(t);Object.keys(H[t.id]||{}).forEach(k=>{const r=H[t.id][k];if(r.d&&r.a)a.push({t,r})})});
 if(a.length){a.sort((x,y)=>(y.r.t||0)-(x.r.t||0));h+=`<div class="g card"><b>دقت تخمین زمان</b><div class="note">سبز: تخمین دقیق · زرد: کمی فرق · قرمز: فرق زیاد</div>${a.slice(0,8).map(x=>`<div class="ar"><span>${esc(x.t.title)}</span>${cmp(x.t.est,x.r.a)}</div>`).join('')}</div>`}
 return h}

// ---------- Notes ----------
let NOTE=null,NOTE_MENU='',NOTE_PAL='',NOTE_TOOL=false,NOTE_PAL_ED=false,noteSaveTimer=null;
const NCOLS=['#FFFFFF','#F6E1B3','#BDEBE3','#E2D4F0','#F8C9C8','#C9D7F8','#F5C978','#D5E8C8'];
const noteById=id=>(S.notes||[]).find(n=>n.id===id);
function noteLines(html){const d=document.createElement('div');d.innerHTML=String(html||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(div|p|li|h[1-6]|ul|ol)>/gi,'\n');return(d.textContent||'').split('\n').map(x=>x.replace(/\u00a0/g,' ').trim()).filter(Boolean)}
function notePlain(html){return noteLines(html).join('\n')}
const NLN=[3,6,4,8,5,3,7,4];
function notesView(){
 const notes=(S.notes||[]).filter(n=>n&&(n.title||n.body)&&!n.archived&&!n.trashedAt);
 const q=(document.getElementById('noteSearch')?.value||'').trim().toLocaleLowerCase();
 const filtered=notes.filter(n=>!q||(n.title+' '+notePlain(n.body)).toLocaleLowerCase().includes(q));
 filtered.sort((a,b)=>(b.pinned-a.pinned)||(b.updated||0)-(a.updated||0));
 return `<div class="notes-head"><input id="noteSearch" class="in" placeholder="جست‌وجو در یادداشت‌ها..." value="${esc(q)}"></div>
 <div class="notes-grid">${filtered.map((n,ix)=>`<article class="note-card g" data-a="nedit" data-id="${n.id}" style="--nc:${n.color||NCOLS[0]};--l:${NLN[ix%NLN.length]}"><div class="rw" style="align-items:flex-start;gap:6px"><button class="nmore" data-a="nmenu" data-id="${n.id}" aria-label="بیشتر">${ic('dots',18)}</button><div style="flex:1;min-width:0"><b>${esc(n.title||'بدون عنوان')}${n.pinned?' ·📌':''}</b><div class="note-preview">${esc(notePlain(n.body).slice(0,400))||'یادداشت خالی'}</div></div></div><div class="nmenu${NOTE_MENU===n.id?' open':''}"><div class="nrow"><button class="ni" data-a="npinlist" data-id="${n.id}" aria-label="سنجاق">${ic('pin',18)}</button><button class="ni" data-a="ncolorshow" data-id="${n.id}" aria-label="رنگ">${ic('palette',18)}</button><button class="ni bad" data-a="ndel" data-id="${n.id}" aria-label="حذف">${ic('x',18)}</button></div><div class="ncol${NOTE_PAL===n.id?' show':''}" id="ncol-${n.id}">${NCOLS.map(col=>`<i data-a="ncolor" data-id="${n.id}" data-v="${col}" style="background:${col}" class="${(n.color||NCOLS[0])===col?'on':''}"></i>`).join('')}</div></div></article>`).join('')||'<div class="empty">یادداشتی نیست.<br>با + یکی بساز.</div>'}</div>`
}
function toggleAM(){const m=$('amenu'),on=!m.classList.contains('show');m.classList.toggle('show',on);$('fab').classList.toggle('open',on)}
function closeAM(){const m=$('amenu');if(m)m.classList.remove('show');const f=$('fab');if(f)f.classList.remove('open')}
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#amenu,#fab'))closeAM()},true);
function openNoteEditor(id){
 const old=id&&noteById(id);
 NOTE=old?JSON.parse(JSON.stringify(old)):{id:uid(),title:'',body:'',color:NCOLS[0],pinned:false,made:[],updated:Date.now()};
 NOTE.body=cleanHTML(NOTE.body||'');ckRefresh(NOTE);
 NOTE_MENU='';NH={s:[],i:-1,id:''};
 layer('<div class="pg" id="noteEditor"></div>','pgv');drawNoteEditor();
}
function drawNoteEditor(){
 const n=NOTE;
 const col=n.color||NCOLS[0];
 $('noteEditor').classList.add('ne');
 $('noteEditor').innerHTML=`<div class="top"><button class="ib" data-a="nback" aria-label="بازگشت">${ic('back',20)}</button><h1 style="font-size:17px;margin:0">یادداشت</h1><button class="ib" data-a="npaled" aria-label="رنگ یادداشت">${ic('palette',18)}</button></div>
 <div class="ncolbar${NOTE_PAL_ED?' show':''}" id="ncolbar">${NCOLS.map(colx=>`<i data-a="ncolor" data-v="${colx}" style="background:${colx}" class="${col===colx?'on':''}"></i>`).join('')}</div>
 <div class="nsheet" style="background:${col}">
  <input class="ntitle" id="noteTitle" maxlength="100" placeholder="عنوان" value="${esc(n.title)}">
  <div class="nsep"></div>
  <div id="noteBody" class="note-editor-body" contenteditable="true" data-placeholder="یادداشت را بنویس..." style="--nz:${NZ()}">${n.body||''}</div>
 </div>
 <div id="ntbw"><div id="npop"></div><div id="nalm" role="menu" aria-label="تراز متن">${AL_ORDER.map(([k,cmd,l,i])=>`<button type="button" role="menuitemradio" data-a="nal" data-v="${cmd}" data-al="${k}" aria-label="${l}" aria-checked="false">${ic(i,20)}</button>`).join('')}</div>
 <div id="ntb" role="toolbar">
  <button data-a="nundo" aria-label="بازگشت به قبل" disabled>${ic('undo',22)}</button>
  <button data-a="nredo" aria-label="انجام دوباره" disabled>${ic('redo',22)}</button>
  <i class="sp"></i>
  <button data-a="npop" data-v="size" aria-label="اندازهٔ متن">${ic('tsize',22)}</button>
  <button data-a="nfmt" data-v="bold" aria-label="ضخیم">${ic('bold',22)}</button>
  <button data-a="npop" data-v="color" aria-label="رنگ متن">${ic('tcol',22)}</button>
  <i class="sp"></i>
  <button data-a="nfmt" data-v="insertUnorderedList" aria-label="فهرست نقطه‌ای">${ic('bul',22)}</button>
  <button data-a="nfmt" data-v="insertOrderedList" aria-label="فهرست شماره‌دار">${ic('num',22)}</button>
  <button data-a="nconvert" aria-label="چک‌لیست">${ic('checklist',22)}</button>
  <i class="sp"></i>
  <button id="nalb" data-a="nalign" aria-label="تراز متن" aria-haspopup="true" aria-expanded="false">${ic(AL_IC[KB.al||'right'],22)}</button>
 </div></div>`;
 if(NH.id!==NOTE.id)hReset();else hBtn();
 $('ntb').addEventListener('scroll',alClose,{passive:true});
 kbStart();alSync(true);
}
const NZ=()=>S.nz||1;
let NH={s:[],i:-1,id:''};
const editing=()=>{const a=document.activeElement;return!!a&&(a.id==='noteBody'||a.id==='noteTitle')};
/* ---------- کنترل‌کننده‌ی واحد موقعیت نوار ابزار، کیبورد و تراز متن ----------
   فاصله‌ی کیبورد فقط تو kbCalc محاسبه می‌شه و فقط یک‌بار روی #ntbw (والد ثابت نوار و منوها) اعمال می‌شه؛
   listenerها هنگام خروج از ویرایشگر به‌صورت صریح پاک می‌شن تا به AbortSignal وابسته نباشند. */
const KB={active:false,listeners:[],raf:0,tms:[],vh0:window.innerHeight,w0:window.innerWidth,off:0,open:false,kx:'',init:false,sel:null,al:'right'};
const AL_ORDER=[['right','justifyRight','راست‌چین','alr'],['center','justifyCenter','وسط‌چین','center'],['left','justifyLeft','چپ‌چین','all'],['justify','justifyFull','جاستیفای','alj']];
const AL_IC={right:'alr',center:'center',left:'all',justify:'alj'};
let AL={listeners:[]};
const listenerCapture=options=>typeof options==='boolean'?options:!!(options&&options.capture);
function kbListen(target,type,handler,options){target.addEventListener(type,handler,options);KB.listeners.push(()=>target.removeEventListener(type,handler,listenerCapture(options)))}
function alListen(target,type,handler,options){target.addEventListener(type,handler,options);AL.listeners.push(()=>target.removeEventListener(type,handler,listenerCapture(options)))}
function alClearListeners(){AL.listeners.splice(0).forEach(remove=>remove())}
function kbCalc(){const vv=window.visualViewport,ed=editing(),ih=window.innerHeight;
 if(!ed||KB.w0!==window.innerWidth){KB.vh0=ih;KB.w0=window.innerWidth}
 /* اگر WebView خودش کوچک می‌شه (adjustResize) innerHeight کم می‌شه و bottom:0 خودبه‌خود بالای کیبورده؛
    اگر فقط visualViewport کوچک می‌شه، اختلاف همون ارتفاع واقعی کیبورده */
 const edge=vv?Math.round(vv.offsetTop+vv.height):ih,ko=Math.max(0,ih-edge),kr=ed?Math.max(0,KB.vh0-ih):0;
 const nativeOpen=ed&&NATIVE_IME>80,off=ko>80?ko:(!nativeOpen||kr>80?0:NATIVE_IME);
 return{off,open:ko>80||kr>80||nativeOpen,ed}}
function kbUpdate(){KB.raf=0;if(!KB.active)return;const w=$('ntbw'),t=$('ntb');if(!w||!t){kbStop();return}
 const c=kbCalc(),r=document.documentElement.style;
 if(c.off!==KB.off||!KB.init){w.style.bottom=c.off+'px';r.setProperty('--kb',c.off+'px');KB.off=c.off}
 if(c.open!==KB.open||!KB.init){t.classList.toggle('kb',c.open);KB.open=c.open}
 const kx=c.ed?'30vh':'0px';if(kx!==KB.kx){r.setProperty('--kx',kx);KB.kx=kx}
 KB.init=true;alPlace();ensureCaret()}
const kbSched=()=>{if(KB.active&&!KB.raf)KB.raf=requestAnimationFrame(kbUpdate)};
let NATIVE_IME=0;
window.__setInsets=(nav,ime)=>{const n=Number(nav),k=Number(ime);NATIVE_IME=Number.isFinite(k)?Math.max(0,k):0;document.documentElement.style.setProperty('--native-sb',(Number.isFinite(n)?Math.max(0,n):0)+'px');kbSched()};
function kbSettle(){KB.tms.forEach(clearTimeout);KB.tms=[100,300,600,1000,1400].map(ms=>setTimeout(kbSched,ms));kbSched()}
function kbStart(){if(KB.active){kbSched();return}
 KB.active=true;KB.init=false;KB.sel=null;KB.off=0;KB.open=false;KB.kx='';KB.w0=window.innerWidth;
 const vv=window.visualViewport,isEd=e=>e.target&&(e.target.id==='noteBody'||e.target.id==='noteTitle');
 if(vv){kbListen(vv,'resize',kbSched,{passive:true});kbListen(vv,'scroll',kbSched,{passive:true})}
 kbListen(window,'resize',kbSched);kbListen(window,'orientationchange',kbSettle);
 kbListen(document,'focusin',e=>{if(isEd(e))kbSettle()});
 kbListen(document,'focusout',e=>{if(isEd(e))kbSettle()});
 kbListen(document,'input',e=>{if(e.target&&e.target.id==='noteBody')KB.tms.push(setTimeout(ensureCaret,30))});
 let st=0;kbListen(document,'selectionchange',()=>{if(st)return;st=requestAnimationFrame(()=>{st=0;selSave();alSync();if(document.activeElement===$('noteBody'))ensureCaret()})});
 kbUpdate()}
function kbStop(){KB.active=false;KB.listeners.splice(0).forEach(remove=>remove());cancelAnimationFrame(KB.raf);KB.raf=0;KB.tms.forEach(clearTimeout);KB.tms=[];alClose();
 const r=document.documentElement.style;r.removeProperty('--kb');r.removeProperty('--kx');KB.off=0;KB.open=false;KB.kx='';KB.init=false;KB.sel=null}
function ensureCaret(){const b=$('noteBody'),t=$('ntb');if(!b||!t||document.activeElement!==b)return;const sl=getSelection();if(!sl.rangeCount)return;const r=sl.getRangeAt(0).cloneRange();r.collapse(false);let rc=r.getClientRects()[0];
 if(!rc||!rc.height){const el=r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement;if(!el)return;rc=el.getBoundingClientRect()}
 if(rc.height>160)return;const lim=t.getBoundingClientRect().top-14,sc=b.closest('.ov');if(sc&&rc.bottom>lim)sc.scrollTop+=Math.ceil(rc.bottom-lim)}
/* انتخاب متن: ذخیره و بازیابی تا کلیک روی نوار ابزار انتخاب رو از بین نبره */
function selSave(){const b=$('noteBody'),s=getSelection();if(b&&s&&s.rangeCount&&b.contains(s.anchorNode)&&b.contains(s.focusNode))KB.sel=s.getRangeAt(0).cloneRange()}
function selRestore(){const b=$('noteBody'),s=getSelection();if(!b||!s)return;if(s.rangeCount&&b.contains(s.anchorNode)&&b.contains(s.focusNode))return;b.focus();const r=KB.sel;if(r&&b.contains(r.startContainer)&&b.contains(r.endContainer)){s.removeAllRanges();s.addRange(r)}}
/* ---------- کنترل ادغام‌شده‌ی تراز متن ---------- */
function alCur(){const b=$('noteBody'),s=getSelection();let n=s&&s.rangeCount?s.anchorNode:null;if(!b||!n||!b.contains(n))return KB.al;
 while(n&&n!==b&&!(n.nodeType===1&&/^(block|list-item|table-cell)$/.test(getComputedStyle(n).display)))n=n.parentNode;
 if(!n||n.nodeType!==1)n=b;const cs=getComputedStyle(n);let v=cs.textAlign;
 if(v==='start'||v==='end'){const rtl=cs.direction==='rtl';v=((v==='start')===rtl)?'right':'left'}else if(v==='justify-all')v='justify';
 return AL_IC[v]?v:'right'}
function alSync(force){const b=$('nalb');if(!b)return;const v=alCur();if(v===KB.al&&!force)return;KB.al=v;b.innerHTML=ic(AL_IC[v],22);
 document.querySelectorAll('#nalm [data-al]').forEach(x=>{const on=x.dataset.al===v;x.classList.toggle('on',on);x.setAttribute('aria-checked',on?'true':'false')})}
function alPlace(){const m=$('nalm'),b=$('nalb');if(!m||!b||!m.classList.contains('show'))return;const r=b.getBoundingClientRect(),w=m.offsetWidth,cw=document.documentElement.clientWidth;
 m.style.left=Math.round(Math.max(8,Math.min(r.left+r.width/2-w/2,cw-w-8)))+'px'}
function alOpen(){const m=$('nalm'),b=$('nalb');if(!m||!b)return;const p=$('npop');if(p)p.classList.remove('show');
 alSync(true);m.classList.add('show');b.setAttribute('aria-expanded','true');alPlace();
 alClearListeners();
 alListen(document,'click',e=>{if(!e.target.closest||!e.target.closest('#nalm,#nalb'))alClose()},true);
 alListen(document,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();alClose()}},true);
 alListen(document,'beforeinput',()=>alClose(),true)}
function alClose(){alClearListeners();const m=$('nalm');if(!m||!m.classList.contains('show'))return false;
 m.classList.remove('show');const b=$('nalb');if(b)b.setAttribute('aria-expanded','false');return true}
function hBtn(){const u=document.querySelector('#ntb [data-a="nundo"]'),r=document.querySelector('#ntb [data-a="nredo"]');if(u)u.disabled=NH.i<=0;if(r)r.disabled=NH.i>=NH.s.length-1}
function hReset(){const b=$('noteBody');NH={s:[b?b.innerHTML:''],i:0,id:NOTE?NOTE.id:''};hBtn()}
function hPush(){const b=$('noteBody');if(!b||NH.i<0)return;const h=b.innerHTML;if(NH.s[NH.i]===h)return;NH.s=NH.s.slice(0,NH.i+1);NH.s.push(h);if(NH.s.length>100)NH.s.shift();NH.i=NH.s.length-1;hBtn()}
function hGo(d){const b=$('noteBody');if(!b)return;hPush();const j=NH.i+d;if(j<0||j>=NH.s.length)return;NH.i=j;b.innerHTML=NH.s[j];b.focus();const r=document.createRange();r.selectNodeContents(b);r.collapse(false);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);saveNoteDraft(false);hBtn();ensureCaret()}
(function(){let d0=0,z0=1,on=false;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 document.addEventListener('touchstart',e=>{if(e.touches.length===2&&e.target.closest&&e.target.closest('.nsheet')){on=true;d0=dist(e.touches)||1;z0=NZ()}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!on||e.touches.length!==2)return;e.preventDefault();S.nz=Math.round(Math.min(2.5,Math.max(.7,z0*dist(e.touches)/d0))*100)/100;const b=$('noteBody');if(b)b.style.setProperty('--nz',S.nz)},{passive:false});
 document.addEventListener('touchend',e=>{if(on&&e.touches.length<2){on=false;save()}})})();
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('#ntbw'))e.preventDefault()});
const SZMAP={'x-small':.75,small:.85,medium:1,large:1.25,'x-large':1.5,'xx-large':2,'xxx-large':2.4};
function fixSizes(b){b.querySelectorAll('[style*="font-size"]').forEach(el=>{const v=el.style.fontSize;if(SZMAP[v]!==undefined){if(SZMAP[v]===1)el.style.removeProperty('font-size');else el.style.fontSize=SZMAP[v]+'em'}if(!el.getAttribute('style'))el.removeAttribute('style')});b.querySelectorAll('font').forEach(f=>{const sp=document.createElement('span');sp.innerHTML=f.innerHTML;if(f.color)sp.style.color=f.color;f.replaceWith(sp)})}
const TCOLS=['#111111','#B3261E','#C2620A','#1B7F4B','#1E6BB8','#8B3FC1'];
document.addEventListener('selectionchange',()=>{const t=$('ntb');if(!t||document.activeElement!==$('noteBody'))return;t.querySelectorAll('[data-a="nfmt"]').forEach(b=>{let on=false;try{on=document.queryCommandState(b.dataset.v)}catch(e){}b.classList.toggle('on',!!on)})});
function syncChecklist(n){
 n.ckt=n.ckt||{};let added=0;const seen={};
 const d=document.createElement('div');d.innerHTML=n.body||'';
 d.querySelectorAll('.ck').forEach(el=>{
  const id=el.getAttribute('data-i');if(!id||seen[id])return;seen[id]=1;
  const title=(el.textContent||'').replace(/\u00a0/g,' ').trim(),tid=n.ckt[id];
  if(tid==='')return;
  let t=tid&&task(tid);
  if(tid&&!t){n.ckt[id]='';return}
  if(!t){if(!title)return;t={id:uid(),title,note:'',type:'w',days:[0,1,2,3,4,5,6],date:'',rep:false,pri:-1,time:'',rem:0,est:0,from:TD(),cr:Date.now(),wg:0,ps:[],subs:[],nid:n.id};S.tasks.push(t);n.ckt[id]=t.id;added++}
  else if(title&&t.title!==title)t.title=title;
  t.nid=n.id;
 });
 return added;
}
function ckRefresh(n){const d=document.createElement('div');d.innerHTML=n.body||'';let ch=0;d.querySelectorAll('.ck').forEach(el=>{const tid=(n.ckt||{})[el.getAttribute('data-i')],t=tid&&task(tid);if(t){const on=isD(t,ukey(t,TD()))?'1':'0';if(el.getAttribute('data-c')!==on){el.setAttribute('data-c',on);ch=1}}});if(ch)n.body=d.innerHTML}
function curBlock(b){const sl=getSelection();let n=sl&&sl.anchorNode;while(n&&n.parentNode!==b)n=n.parentNode;return n&&n.nodeType===1?n:null}
function ckToggle(el){const on=el.getAttribute('data-c')!=='1';el.setAttribute('data-c',on?'1':'0');saveNoteDraft(false);const t=task((NOTE.ckt||{})[el.getAttribute('data-i')]);if(t){const k=ukey(t,TD());if(on)setRec(t,k,{d:1,t:Date.now(),dt:TD(),late:0});else setRec(t,k,null);save()}}
document.addEventListener('click',e=>{const b=$('noteBody');if(!b||!NOTE||!e.target.closest)return;const el=e.target.closest('.ck');if(!el||!b.contains(el))return;const r=el.getBoundingClientRect(),rtl=getComputedStyle(el).direction==='rtl';if(rtl?e.clientX>=r.right-40:e.clientX<=r.left+40){e.preventDefault();ckToggle(el)}});
document.addEventListener('beforeinput',e=>{if(e.inputType!=='insertParagraph')return;const b=$('noteBody');if(!b||document.activeElement!==b)return;const el=curBlock(b);if(!el||!el.classList.contains('ck'))return;e.preventDefault();
 if(!(el.textContent||'').trim()){el.removeAttribute('class');el.removeAttribute('data-c');el.removeAttribute('data-i');el.innerHTML='<br>';saveNoteDraft(false);return}
 const nx=document.createElement('div');nx.className='ck';nx.setAttribute('data-c','0');nx.setAttribute('data-i',uid());nx.innerHTML='<br>';el.after(nx);
 const r=document.createRange();r.setStart(nx,0);r.collapse(true);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);saveNoteDraft(false)});
document.addEventListener('input',e=>{if(e.target.id==='noteSearch'){const q=e.target.value.toLocaleLowerCase();document.querySelectorAll('.note-card').forEach(card=>{card.style.display=card.innerText.toLocaleLowerCase().includes(q)?'':'none'})}});
function saveNoteDraft(convert){
 if(!NOTE||!$('noteEditor'))return;
 if($('noteBody'))fixSizes($('noteBody'));
 NOTE.title=$('noteTitle')?.value||'';
 NOTE.body=cleanHTML($('noteBody')?.innerHTML||'');
 NOTE.updated=Date.now();
 const added=syncChecklist(NOTE);
 const i=(S.notes||[]).findIndex(n=>n.id===NOTE.id);
 if(i<0){S.notes=S.notes||[];if(NOTE.title||notePlain(NOTE.body))S.notes.push(NOTE)}else S.notes[i]=NOTE;
 save();
 if(added&&convert)toast(fs(added)+' کار از چک‌لیست ساخته شد');
 hPush();
}
document.addEventListener('input',e=>{if(e.target.id==='noteTitle'||e.target.id==='noteBody'){clearTimeout(noteSaveTimer);noteSaveTimer=setTimeout(()=>saveNoteDraft(false),350)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(noteSaveTimer);saveNoteDraft(false)}});window.addEventListener('pagehide',()=>{clearTimeout(noteSaveTimer);saveNoteDraft(false)});document.addEventListener('focusout',e=>{if(e.target&&(e.target.id==='noteTitle'||e.target.id==='noteBody')){clearTimeout(noteSaveTimer);saveNoteDraft(false)}});

/* کپی/برش: شماره‌ی فهرست، نقطه و تیک چک‌لیست هم تو متن کپی‌شده بیاد */
function noteCopyText(range){const b=$('noteBody'),out=[];let cur='';
 const part=el=>{if(!range.intersectsNode(el))return null;const r=document.createRange();r.selectNodeContents(el);if(range.compareBoundaryPoints(Range.START_TO_START,r)>0)r.setStart(range.startContainer,range.startOffset);if(range.compareBoundaryPoints(Range.END_TO_END,r)<0)r.setEnd(range.endContainer,range.endOffset);return r.toString().replace(/\u00a0/g,' ')};
 const flush=()=>{if(cur!==''){out.push(cur);cur=''}};
 const walk=n=>{
  if(n.nodeType===3){const t=part(n);if(t)cur+=t;return}
  if(n.nodeType!==1||!range.intersectsNode(n))return;
  const tag=n.tagName;
  if(tag==='BR'){out.push(cur);cur='';return}
  if(tag==='OL'||tag==='UL'){flush();let i=parseInt(n.getAttribute('start'))||1;[...n.children].forEach(li=>{const t=part(li);if(t!==null&&(t.trim()||li.children.length===0)){out.push((tag==='OL'?fs(i)+'. ':'• ')+t.trim())}i++});return}
  if(n.classList.contains('ck')){flush();const t=part(n);if(t!==null)out.push((n.getAttribute('data-c')==='1'?'☑ ':'☐ ')+t.trim());return}
  if(/^(DIV|P|H[1-6]|BLOCKQUOTE)$/.test(tag)){flush();if(n.querySelector('ol,ul,.ck,div,p')){[...n.childNodes].forEach(walk);flush()}else{const t=part(n);if(t!==null)out.push(t)}return}
  const t=part(n);if(t)cur+=t};
 [...b.childNodes].forEach(walk);flush();return out.join('\n')}
function onNoteCopy(e){const b=$('noteBody'),sl=getSelection();if(!b||!sl.rangeCount||sl.isCollapsed||!b.contains(sl.anchorNode)||!b.contains(sl.focusNode))return;
 const txt=noteCopyText(sl.getRangeAt(0));e.preventDefault();e.clipboardData.setData('text/plain',txt);if(e.type==='cut'){document.execCommand('delete');saveNoteDraft(false)}}
document.addEventListener('copy',onNoteCopy);document.addEventListener('cut',onNoteCopy);
document.addEventListener('paste',e=>{if(e.target.id==='noteBody'){e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)}});

function render(){
 closeActs();
 document.body.classList.toggle('hab',TAB==='habits');
 const titles={days:'برنامه من',habits:'عادت‌ها',notes:'یادداشت‌ها',stats:'آمار'};
 if($('pageTitle'))$('pageTitle').textContent=titles[TAB]||'برنامه من';
 const mCount=missed(MISSED_KEEP).length;
 if($('bellBtn'))$('bellBtn').innerHTML=ic('bell',20)+(mCount?'<i class="bdg"></i>':'');
 $('view').classList.toggle('fx',FX);FX=false;
 $('view').innerHTML=TAB==='days'?daysView():TAB==='habits'?habitsView():TAB==='notes'?notesView():statsView();
 if(CALFX){document.querySelectorAll('.cal-body').forEach(e=>e.classList.add('cfx'));CALFX=false}
 if(DFX){document.querySelectorAll('.cal-cell.sel').forEach(e=>e.classList.add('dfx'));DFX=false}
 if(MFX){document.querySelectorAll('.cal-nav b').forEach(e=>e.classList.add(MFX>0?'mnx':'mpv'));MFX=0}
 document.querySelectorAll('.note-preview').forEach(pv=>pv.classList.toggle('cut',pv.scrollHeight>pv.clientHeight+1));
 $('nav').innerHTML=[['days','cal','روزها'],['habits','repeat','عادت‌ها'],['notes','note','یادداشت'],['stats','chart','آمار']].map(([k,i,l])=>`<button class="${TAB===k?'on':''}" data-a="tab" data-v="${k}" aria-label="${l}">${ic(i,22)}<span>${l}</span></button>`).join('');
 $('fab').style.display='grid';closeAM();if($('odp'))odDraw();
}
/* ---------- layers & dialogs ---------- */
function layer(html,cls){const d=document.createElement('div');d.className='ov'+(cls?' '+cls:'');d.innerHTML=html;document.body.appendChild(d);return d}
const topL=()=>[...document.querySelectorAll('.ov')].pop(),closeL=()=>{const l=topL();if(l)l.remove()};
function toast(m){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3200)}
function ask(title,msg,ok,fn){ASK=fn;layer(`<div class="sh"><h2>${title}</h2><p class="note" style="text-align:center">${msg}</p><div class="rw" style="justify-content:center;margin-top:14px"><button class="b" data-a="askok">${ok}</button><button class="b s" data-a="close">انصراف</button></div></div>`,'mid')}
const tfield=(p,v,pre)=>{const a=v?v.split(':'):['',''];return`<div class="tf"><input class="in tfi" id="${p}h" inputmode="numeric" enterkeyhint="next" maxlength="2" placeholder="--" value="${a[0]?fs(a[0]):''}"${pre?' data-pre="'+p+'"':''}><b>:</b><input class="in tfi" id="${p}m" inputmode="numeric" enterkeyhint="next" maxlength="2" placeholder="--" value="${a[1]?fs(a[1]):''}"${pre?' data-pre="'+p+'"':''}></div>`};
const rt=p=>{const h=$(p+'h'),m=$(p+'m');if(!h||!m||h.value===''&&m.value==='')return'';let a=+en(h.value||'0'),b=+en(m.value||'0');if(a>=24)a=a===24?0:23;if(b>59)b=59;return z(a)+':'+z(b)};
const stf=(p,v)=>{const a=v.split(':');$(p+'h').value=fs(a[0]);$(p+'m').value=fs(a[1])};
/* ---------- task form ---------- */
function openForm(id,type){const t=id&&task(id),habitMode=isHabit(t)||(type?type==='d':TAB==='habits');
 F=t?JSON.parse(JSON.stringify(t)):{id:'',title:'',note:'',type:habitMode?'d':(type||'w'),days:[0,1,2,3,4,5,6],date:habitMode?'':DAY,rep:false,pri:-1,time:'',rem:0,est:0,wg:0,ps:[],subs:[]};
 if(habitMode)F.type='d';
 if(F.subs===undefined)F.subs=[];
 if(F.pri===undefined||F.pri===null)F.pri=-1;
 F.more=false;F.descOpen=!!F.note;F.sec='';F._habit=habitMode;
 if(!t&&!habitMode&&TAB==='days')F.date=DAY;
 layer('<div class="sh" id="fsh"></div>');drawForm()}
function readForm(){if(!$('ft'))return;F.title=$('ft').value;if($('fn'))F.note=$('fn').value;if($('f2h'))F.time=rt('f2');if($('fe')){const raw=en($('fe').value||'');if(raw)F.est=Math.min(+raw,1440)}}
function drawForm(){const f=F,hasTime=f.type==='d'||!!f.date,TY={d:'روزانه',w:'هفتگی',m:'ماهانه'},PRL={'-1':'بدون اولویت','0':'اولویت پایین','1':'اولویت متوسط','2':'اولویت بالا'};
 if((f.sec==='time'||f.sec==='rem')&&!hasTime)f.sec='';
 const nt=(f.note||'').trim(),secs=[['desc','توضیحات',nt?(nt.length>12?nt.slice(0,12)+'…':nt):''],['type','نوع',TY[f.type]]];
 if(f.type==='d')secs.push(['days','روزها',f.days.length===7?'هر روز':f.days.length===1?WD[f.days[0]]:fs(f.days.length)+' روز']);else secs.push(['date','تاریخ',f.date?jf(f.date):'']);
 if(hasTime)secs.push(['time','ساعت',f.time?fs(f.time):''],['rem','یادآوری',f.time?(f.rem?fs(f.rem)+' دقیقه قبل':'سر وقت'):'']);
 secs.push(['pri','اولویت',PRL[String(f.pri??-1)]||'بدون اولویت'],['est',f.type==='d'?'هدف زمانی':'مدت تخمینی',f.est?fm(f.est):'']);
 if(f.type==='d')secs.push(['goal','هدف هفتگی',f.wg?fs(f.wg)+' روز':''],['hcol','رنگ',f.hc?'● رنگ':'']);
 if(f.sec&&!secs.some(x=>x[0]===f.sec))f.sec='';
 const body={
  desc:()=>`<div class="rw" style="margin:0 0 8px;gap:6px"><button class="ch" data-a="fnum">شماره‌گذاری</button><button class="ch" data-a="fbul">فهرست نقطه‌ای</button></div><textarea class="in" id="fn" placeholder="توضیحات کار...">${esc(f.note)}</textarea>`,
  type:()=>`<div class="rw">${(f._habit||f.type==='d'?[['d','عادت روزانه']]:[['w','هفتگی / روزانه'],['m','ماهانه']]).map(([k,l])=>`<button class="ch${f.type===k?' on':''}" data-a="ftype" data-v="${k}">${l}</button>`).join('')}</div>`,
  date:()=>`<div class="rw"><button class="ch${f.date?' on':''}" data-a="fdate">${ic('cal',15)} ${f.date?jf(f.date,true):'انتخاب تاریخ'}</button>${f.date?`<button class="ch" data-a="fnodate">حذف تاریخ</button><button class="ch${f.rep?' on':''}" data-a="frep">تکرار هر ${f.type==='w'?'هفته':'ماه'}</button>`:''}</div>`,
  days:()=>`<div class="rw"><button class="ch${f.days.length===7?' on':''}" data-a="fall">هر روز</button>${WD.map((n,i)=>`<button class="ch${f.days.includes(i)&&f.days.length<7?' on':''}" data-a="fday" data-v="${i}">${n}</button>`).join('')}</div>`,
  time:()=>`<div class="rw">${tfield('f2',f.time,1)}<button class="ch" data-a="tnow" data-v="f2">همین الان</button><button class="ch" data-a="tclr" data-v="f2">پاک کردن</button></div>`,
  rem:()=>`<div class="rw">${[[0,'سر وقت'],[5,'۵ دقیقه قبل'],[15,'۱۵ دقیقه قبل'],[60,'۱ ساعت قبل']].map(([m,l])=>`<button class="ch${f.rem===m?' on':''}" data-a="frem" data-v="${m}">${l}</button>`).join('')}</div>`,
  pri:()=>`<div class="rw">${[[2,'#FD645D'],[1,'#FEC54E'],[0,'#53C168'],[-1,'#7651F4']].map(([p,c])=>`<button class="pcr${(f.pri??-1)===p?' on':''}" style="background:${c}" data-a="fpri" data-v="${p}" aria-label="اولویت">${(f.pri??-1)===p?ic('check',18):''}</button>`).join('')}</div><div class="note">قرمز: بالا · زرد: متوسط · سبز: پایین · بنفش: بدون اولویت</div>`,
  est:()=>`<div class="rw">${[0,15,30,45,60,90,120].map(m=>`<button class="ch${f.est===m?' on':''}" data-a="fest" data-v="${m}">${m?fm(m):'بدون زمان'}</button>`).join('')}</div><div class="rw" style="margin-top:8px"><input class="in" id="fe" inputmode="numeric" enterkeyhint="done" maxlength="4" placeholder="یا دقیقه را تایپ کن (Enter)" value="${f.est&&![15,30,45,60,90,120].includes(f.est)?fs(f.est):''}" style="width:200px"></div>`,
  goal:()=>`<div class="rw"><button class="ch${f.wg?'':' on'}" data-a="fwg" data-v="0">بدون هدف</button>${[1,2,3,4,5,6,7].map(n=>`<button class="ch${f.wg===n?' on':''}" data-a="fwg" data-v="${n}">${fs(n)}</button>`).join('')}</div>`
 };
 body.hcol=()=>{const cur=(f.hc||'#8B4BD9').toLowerCase(),cu=!HPAL.some(x=>x[0].toLowerCase()===cur);return`<div class="rw">${HPAL.map(([c,n])=>`<button class="hsw${cur===c.toLowerCase()?' on':''}" style="background:${c}" data-a="fhc" data-v="${c}" aria-label="${n}">${cur===c.toLowerCase()?ic('check',16):''}</button>`).join('')}<label class="hsw pick${cu?' on':''}" style="background:${cu?cur:'conic-gradient(#f33,#fc3,#3c6,#3cf,#63f,#f3c,#f33)'}" aria-label="رنگ دلخواه"><input type="color" id="fhcc" value="${cur}">${ic(cu?'check':'plus',16)}</label></div><div class="note">این رنگ برای کارت، آیکن و نوار پیشرفت همین عادت استفاده می‌شه</div>`};
 const multi=f.sec==='desc'||f.sec==='days',sh=$('fsh'),y0=sh?sh.scrollTop:0;
 sh.innerHTML=`<div class="grab"></div><h2>${f.id?'ویرایش کار':'کار جدید'}</h2>
<div class="fl">عنوان</div><input class="in" id="ft" enterkeyhint="next" maxlength="80" placeholder="چی باید انجام بدی؟" value="${esc(f.title)}">
<div class="fl">تنظیمات کار</div><div class="rw">${secs.map(([k,l,v])=>`<button class="ch${v?' set':''}${f.sec===k?' open':''}" data-a="fsec" data-v="${k}">${v||l}</button>`).join('')}</div>
${f.sec?`<div class="panel">${body[f.sec]()}${multi?'<div class="rw" style="margin-top:10px"><button class="ch on" data-a="fsec" data-v="">✓ تأیید</button></div>':''}</div>`:''}
<div class="rw" style="margin-top:22px"><button class="b" data-a="fsave">ذخیره</button><button class="b s" data-a="close">انصراف</button>${f.id?`<button class="b r" data-a="fdel">حذف</button>`:''}</div>`;sh.scrollTop=y0}
function applyList(v,s,e,kind){const ls=v.lastIndexOf('\n',s-1)+1;let le=v.indexOf('\n',e);if(le<0)le=v.length;
 const lines=v.slice(ls,le).split('\n'),isNum=l=>/^[۰-۹0-9]+[.)]\s/.test(l),isBul=l=>/^•\s/.test(l),has=kind==='num'?isNum:isBul,strip=l=>l.replace(/^([۰-۹0-9]+[.)]|•)\s/,'');
 const ne=lines.filter(l=>l.trim()),all=ne.length>0&&ne.every(has);let n=0;
 const out=lines.map(l=>{if(all)return strip(l);if(!l.trim()&&lines.length>1)return l;const b=strip(l);if(kind==='num'){n++;return fs(n)+'. '+b}return'• '+b}).join('\n');
 return{text:v.slice(0,ls)+out+v.slice(le),end:ls+out.length}}
function fmtList(kind){const n=$('fn');if(!n)return;const r=applyList(n.value,n.selectionStart,n.selectionEnd,kind);n.value=r.text;n.focus();n.setSelectionRange(r.end,r.end)}
function datePick(){const d=DP,j=jp(d.first),td=TD(),len=mlen(d.first);let g='';for(let i=0;i<dow(d.first);i++)g+='<i></i>';
 for(let n=1;n<=len;n++){const D=addD(d.first,n-1);g+=`<button class="dy${D===d.sel?' sel':''}${D===td?' td':''}" data-a="dpd" data-v="${D}">${fs(n)}</button>`}
 const ov=DP.el;ov.innerHTML=`<div class="sh"><div class="grab"></div><div class="hdr" style="margin-top:0"><button class="ib" data-a="dpn" data-v="-1">${ic('back',18)}</button><b>${MN[j.m-1]} ${fs(j.y)}</b><button class="ib" data-a="dpn" data-v="1" style="transform:scaleX(-1)">${ic('back',18)}</button></div><div class="mcs">${MN.map((n,i)=>`<button class="ch${i+1===j.m?' on':''}" data-a="dpm" data-v="${i+1}">${n}</button>`).join('')}</div><div class="wk">${WL.map(w=>`<span>${w}</span>`).join('')}</div><div class="dg">${g}</div><div class="rw" style="margin-top:14px"><button class="b" data-a="dpd" data-v="${td}">امروز</button><button class="b s" data-a="dpd" data-v="">بدون تاریخ</button><button class="b s" data-a="close">بستن</button></div></div>`;
 const on=ov.querySelector('.mcs .on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})}
/* ---------- actual-time dialog ---------- */
const dur=(s,e)=>{if(!s||!e)return 0;let d=hm2m(e)-hm2m(s);if(d<=0)d+=1440;return d};
function openAct(id,k){const t=task(id);if(!t)return;const running=canTimer(t)&&S.tm&&S.tm.id===id&&S.tm.k===k,n=nowHM();AD={id,k,mode:running?'t':'m',tmin:0,s:m2hm(hm2m(n)-(t.est||30)),e:n};layer('<div class="sh" id="ash"></div>');drawAct()}
function actMin(){if(AD.mode==='m')return dur(rt('a1'),rt('a2'));return AD.tmin}
function actRes(){const t=task(AD.id),m=actMin();return m?cmp(t.est,m):'<span class="note">زمان معتبر وارد کن</span>'}
function drawAct(){const t=task(AD.id),run=S.tm&&S.tm.id===AD.id&&S.tm.k===AD.k;
 $('ash').innerHTML=`<div class="grab"></div><h2>این کار چقدر وقت گرفت؟</h2><p class="note" style="text-align:center;margin:0 0 10px">«${esc(t.title)}» · تخمین تو: ${fm(t.est)}</p>
${canTimer(t)?`<div class="seg"><button class="${AD.mode==='m'?'on':''}" data-a="amode" data-v="m">ثبت دستی</button><button class="${AD.mode==='t'?'on':''}" data-a="amode" data-v="t">زمان‌سنج</button></div>`:''}
${AD.mode==='m'?`<div class="fl">از ساعت</div>${tfield('a1',AD.s)}<div class="fl">تا ساعت</div>${tfield('a2',AD.e)}`:`<div class="big" id="tk">${run?fsec(Math.floor((Date.now()-S.tm.st)/1000)):AD.tmin?fs(AD.tmin)+' دقیقه':'۰۰:۰۰'}</div><div class="rw" style="justify-content:center">${run?`<button class="b r" data-a="tstop">توقف</button>`:`<button class="b" data-a="tstart">${AD.tmin?'شروع دوباره':'شروع'}</button>`}</div>`}
<div style="text-align:center;margin:16px 0 4px" id="ares">${actRes()}</div>
<div class="rw" style="margin-top:14px"><button class="b" data-a="aok">ثبت و انجام شد</button><button class="b s" data-a="close">انصراف</button></div>`}
const fsec=s=>fs(z(Math.floor(s/60))+':'+z(s%60));
setInterval(()=>{const e=$('tk');if(e&&S.tm&&AD&&S.tm.id===AD.id)e.textContent=fsec(Math.floor((Date.now()-S.tm.st)/1000))},500);
/* ---------- نوبت‌های انجام عادت ---------- */
const sessions=r=>!r||!r.d?[]:Array.isArray(r.ss)?r.ss:[{i:'L0',s:r.s||'',e:r.e||'',m:r.a||0,t:r.t||0}];
const sessSum=r=>{const a=sessions(r);return{c:a.length,m:a.reduce((x,y)=>x+(y.m||0),0)}};
function addSession(t,k,o){if(lockedKey(k,t)){toast('سابقه‌ی عادت پس از یک هفته قفل می‌شود.');return}const H=history(t),m=H[t.id]=H[t.id]||{};let r=m[k];if(!r||!r.d){const late=(isIso(k)&&k<TD())?daysAgo(k):0;r={d:1,t:Date.now(),dt:TD(),late,ss:[]}}else if(!Array.isArray(r.ss))r.ss=sessions(r);r.ss.push({i:uid(),s:o.s||'',e:o.e||'',m:o.a||0,t:Date.now()});r.a=r.ss.reduce((x,y)=>x+(y.m||0),0);r.c=r.ss.length;r.d=1;m[k]=r;save()}
let SESS=null;
const hmOf=ms=>{const d=new Date(ms);return z(d.getHours())+':'+z(d.getMinutes())};
function openSess(id,k){SESS={id,k};layer('<div class="sh" id="ssh"></div>');drawSess()}
function drawSess(){const el=$('ssh');if(!el||!SESS)return;const t=task(SESS.id),r=t&&rec(t,SESS.k);if(!t||!r||!r.d){closeL();render();return}
 const ss=sessions(r),sm=sessSum(r),locked=lockedKey(SESS.k,t);
 el.innerHTML=`<div class="grab"></div><h2>${esc(t.title)}</h2><p class="note" style="text-align:center;margin:0 0 6px">${fs(sm.c)} بار انجام شد · مجموع ${sm.m?fm(sm.m):'—'}</p>
 <div class="g card">${ss.map((x,i)=>`<div class="odr" style="align-items:center"><span>${fs(i+1)}. ${x.s&&x.e?fs(x.s)+' تا '+fs(x.e):'بدون زمان'}</span><b>${x.m?fm(x.m):'—'}</b><button class="ib sm" data-a="ssdel" data-i="${x.i}" aria-label="حذف نوبت"${locked?' disabled':''}>${ic('x',15)}</button></div>`).join('')}</div>
 ${locked?'<p class="note">سابقه‌ی عادت پس از یک هفته قفل شده است.</p>':''}<div class="rw" style="margin-top:14px">${locked?'':`<button class="b" data-a="ssadd">ثبت نوبت جدید</button>`}<button class="b s" data-a="close">بستن</button></div>`}
  A.ssadd=()=>{if(!SESS)return;const t=task(SESS.id);if(t&&lockedKey(SESS.k,t))return toast('سابقه‌ی عادت پس از یک هفته قفل می‌شود.');openAct(SESS.id,SESS.k)};
 A.ssdel=e=>{const id=e.dataset.i;ask('حذف نوبت','این نوبت حذف بشه؟','حذف',()=>{if(!SESS)return;const t=task(SESS.id);if(!t||lockedKey(SESS.k,t))return toast('سابقه‌ی عادت پس از یک هفته قفل می‌شود.');const H=history(t),m=H[t.id],r=m&&m[SESS.k];if(!r)return;const ss=(Array.isArray(r.ss)?r.ss:sessions(r)).filter(x=>x.i!==id);if(!ss.length)delete m[SESS.k];else{r.ss=ss;r.a=ss.reduce((x,y)=>x+(y.m||0),0);r.c=ss.length}save();render();drawSess()})};
 function complete(t,k,o){if(lockedKey(k,t)){toast(isHabit(t)?'سابقه‌ی عادت پس از یک هفته قفل می‌شود':'روزهای گذشته قفل شده‌اند.');return}if(isHabit(t)){addSession(t,k,o||{});if($('ssh'))drawSess();render();return}
 const late=(isIso(k)&&k<TD())?daysAgo(k):0;setRec(t,k,Object.assign({d:1,t:Date.now(),dt:TD(),late},o||{}));save();render()}
/* ---------- overdue & notifications panel ---------- */
const PRN={'-1':'بدون اولویت','0':'اولویت پایین','1':'اولویت متوسط','2':'اولویت بالا'},TYN={d:'روزانه',w:'هفتگی',m:'ماهانه'};
const movable=t=>!isHabit(t)&&!!t.date&&!t.rep;
const canMove=()=>MOVE_NEEDS_EDIT?!!S.allowPastEdit:true;
function odRow(m,can){const t=m.t;return`<div class="t" style="--pc:${priColor(t)}"><button class="cb" data-a="cb" data-t="${t.id}" data-k="${m.k}"${can?'':' disabled'}></button><div class="n" data-a="odet" data-t="${t.id}" data-k="${m.k}"><b>${esc(t.title)}</b><small>${TYN[t.type]}${t.time?' · '+fs(t.time):''}${movable(t)?' · قابل انتقال':''}</small></div></div>`}
function odList(){const ms=missed(MISSED_KEEP),by={},can=!!S.allowPastEdit;ms.forEach(m=>{(by[m.D]=by[m.D]||[]).push(m)});const ds=Object.keys(by).sort().reverse();
 const up=dayItems(TD()).filter(i=>!i.d&&i.t.time&&toM(i.t.time)>=nowM()).sort(srt);
 return`<div class="grab"></div><h2>اعلان‌ها و یادآورها</h2>`+(up.length?`<h3>یادآورهای پیش‌رو امروز</h3>`+up.map(i=>`<div class="t" style="--pc:${priColor(i.t)}"><div class="n"><b>${esc(i.t.title)}</b><small>${ic('clock',12)} ${fs(i.t.time)}</small></div></div>`).join(''):'')+`<h3>کارهای عقب‌افتاده</h3><p class="note" style="text-align:center">${can?'ویرایش روزهای گذشته فعاله؛ می‌تونی کارها رو تکمیل یا ویرایش کنی.':'کارها فقط قابل مشاهده‌ان. برای تکمیل یا ویرایش، تو تنظیمات «ویرایش روزهای گذشته» رو فعال کن.'}</p>`+(ds.length?ds.map(D=>`<h3>${jf(D,true)} · ${fs(daysAgo(D))} روز پیش</h3>`+by[D].map(m=>odRow(m,can)).join('')).join(''):'<div class="empty">اعلان یا کار عقب‌افتاده‌ای نداری.</div>')+'<div class="rw" style="margin-top:14px"><button class="b s" data-a="close">بستن</button></div>'}
function odDet(){const t=task(OD.id),k=OD.k;if(!t||!missed(MISSED_KEEP).some(m=>m.t.id===t.id&&m.k===k)){OD.v='list';return odList()}
 const can=!!S.allowPastEdit,mv=movable(t),r=(a,b)=>`<div class="odr"><span>${a}</span><b>${b}</b></div>`;
 let h=`<div class="grab"></div><div class="rw" style="justify-content:space-between;flex-wrap:nowrap"><button class="ib" data-a="odback" aria-label="بازگشت">${ic('back',18)}</button><h2 style="margin:0">جزئیات کار</h2><span style="width:40px"></span></div><div class="g card" style="margin-top:12px;border-inline-start:4px solid ${priColor(t)}"><b style="font-size:16px">${esc(t.title)}</b>${r('نوع',TYN[t.type])}${r('تاریخ اصلی',jf(k,true)+' '+fs(jp(k).y))}${r('تأخیر',fs(daysAgo(k))+' روز')}${r('اولویت',PRN[String(t.pri??-1)]||'بدون اولویت')}${t.time?r('ساعت',fs(t.time)):''}${t.est?r('مدت تخمینی',fm(t.est)):''}${t.note?`<div class="fl">توضیحات</div><div class="odnote">${esc(t.note)}</div>`:''}</div><div class="rw" style="margin-top:6px">`;
 if(can)h+='<button class="b" data-a="odok">تکمیل کار</button><button class="b s" data-a="odedit">ویرایش</button>';
 if(mv&&canMove())h+='<button class="b s" data-a="odtoday">انتقال به امروز</button><button class="b s" data-a="odother">انتقال به تاریخ دیگر</button>';
 h+='</div>';
 if(!can)h+='<p class="note" style="margin-top:10px">برای تکمیل یا ویرایش، تو تنظیمات «ویرایش روزهای گذشته» رو فعال کن.</p><button class="b s" data-a="odset">رفتن به تنظیمات</button>';
 if(!mv)h+=`<p class="note" style="margin-top:10px">این کار تکرارشونده است و قابل انتقال نیست؛ فقط کارهای یک‌باره‌ی تاریخ‌دار منتقل می‌شوند.</p>`;
 return h}
function odDraw(){const p=$('odp');if(p)p.innerHTML=OD.v==='det'?odDet():odList()}
function moveTask(id,D){const t=task(id);if(!t||!movable(t))return;t.date=D;DAY=D;CAL_M=mfirst(D);save();toast('کار به '+jf(D,true)+' منتقل شد');render()}
function omDraw(){const j=jp(OM.first),td=TD(),len=mlen(OM.first);let g='';for(let i=0;i<dow(OM.first);i++)g+='<i></i>';
 for(let n=1;n<=len;n++){const D=addD(OM.first,n-1);g+=`<button class="dy${D===td?' td':''}" data-a="omd" data-v="${D}"${D<td?' disabled':''}>${fs(n)}</button>`}
 OM.el.innerHTML=`<div class="sh"><div class="grab"></div><h2>انتقال به تاریخ دیگر</h2><div class="hdr"><button class="ib" data-a="omn" data-v="-1">${ic('back',18)}</button><b>${MN[j.m-1]} ${fs(j.y)}</b><button class="ib" data-a="omn" data-v="1" style="transform:scaleX(-1)">${ic('back',18)}</button></div><div class="wk">${WL.map(w=>`<span>${w}</span>`).join('')}</div><div class="dg">${g}</div><div class="rw" style="margin-top:14px"><button class="b s" data-a="close">بستن</button></div></div>`}
/* ---------- settings ---------- */
function setH(){const th=S.theme,acc=['#BDEBE3','#8b5cf6','#ec4899','#3b82f6','#f59e0b','#ef4444'],last=NS.last?new Date(NS.last).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short'}):'';
 const sg=(a,cur,opts,cl)=>`<div class="seg${cl?' '+cl:''}">${opts.map(([v,l])=>`<button class="${String(cur)===String(v)?'on':''}" data-a="${a}" data-v="${v}">${l}</button>`).join('')}</div>`;
 return`<div class="top"><button class="ib" data-a="close">${ic('back',20)}</button><h1 style="font-size:20px">تنظیمات</h1><span style="width:42px"></span></div>
<h3>۱. ظاهر و شخصی‌سازی</h3><div class="g card"><b>حالت نمایش</b><div style="margin-top:10px">${sg('th',th,[['','خودکار'],['dark','تیره'],['light','روشن']])}</div><div class="fl">رنگ اصلی</div><div class="sw">${acc.map(c=>`<i data-a="ac" data-v="${c}" style="background:${c}" class="${(S.accent||acc[0])===c?'on':''}"></i>`).join('')}</div><div class="fl">نوع فونت</div>${sg('ff',S.font||'Vazirmatn',[['Vazirmatn','وزیرمتن'],['Tahoma','تاهوما'],['system-ui','فونت سیستم'],['Doran','دوران'],['Kamand','کمند'],['YekanBakh','یکان بخ']],'fonts')}</div>
<h3>۲. ویرایش روزهای گذشته</h3><div class="g card"><p class="note">در حالت غیرفعال، کارهای روزهای گذشته قفل هستند. با فعال‌سازی می‌توانی کارهای عقب‌افتاده را تکمیل یا ویرایش کنی. تکمیل دیرهنگام یک کار، به‌جای امتیاز کامل، ${fs(Math.round(LATE_CREDIT(1)*100))}٪ یک امتیاز می‌دهد.</p>${sg('past',!!S.allowPastEdit,[[false,'غیرفعال'],[true,'فعال']])}</div><h3>۳. اعلان‌ها</h3><div class="g card"><p class="note" style="margin:0 0 10px">${!NA?'اعلان واقعی فقط تو نسخه‌ی نصب‌شده‌ی اندروید کار می‌کنه.':NS.perm?'اعلان فعاله و یادآورها سر وقت، حتی وقتی برنامه بسته است، نشون داده می‌شن.':'اجازه‌ی اعلان داده نشده. برای اینکه یادآور کارها سر وقت نشون داده بشه، دکمه‌ی زیر رو بزن و اجازه بده. اگه پنجره‌ای نیومد: تنظیمات گوشی ← برنامه‌ها ← Planner ← اعلان‌ها.'}</p><div class="rw">${NA&&!NS.perm?`<button class="b" data-a="nperm">فعال‌سازی اعلان</button>`:''}<button class="b s" data-a="ntest">اعلان آزمایشی</button></div></div>
<h3>۴. پشتیبان‌گیری و بازیابی</h3><div class="g card"><p class="note" style="margin:0 0 10px">${!NA?'پشتیبان‌گیری فایل فقط تو نسخه‌ی اندروید فعاله.':NS.auto?'پشتیبان خودکار هفتگی روشنه و چهار نسخه‌ی هفتگی آخر نگه داشته می‌شن'+(NS.dir?' و تو پوشه‌ی انتخابی ذخیره می‌شن.':' و تو حافظه‌ی داخلی برنامه ذخیره می‌شن (با حذف برنامه پاک می‌شن؛ برای امن‌تر بودن یه پوشه انتخاب کن).'):'پشتیبان خودکار خاموشه.'}${last?`<br>آخرین پشتیبان ${NS.ok===false?'ناموفق بود':'موفق'}: ${last}`:''}</p><div class="rw"><button class="b" data-a="bnow">تهیه نسخه‌ی پشتیبان</button><button class="b s" data-a="brest">ادغام از فایل پشتیبان</button><button class="b s" data-a="bdir">انتخاب پوشه</button><button class="b s" data-a="bauto">${NS.auto?'خاموش کردن خودکار':'روشن کردن خودکار'}</button></div></div>
<h3>۵. مدیریت اطلاعات</h3><div class="g card"><div class="rw"><button class="b s" data-a="expc">خروجی CSV (جدول)</button><button class="b s" data-a="expj">خروجی JSON</button><button class="b s" data-a="clr">حذف کارهای یک‌باره‌ی انجام‌شده</button></div></div>
<h3>۶. درباره‌ی برنامه</h3><div class="g card"><b>Planner</b><p class="note" style="margin:6px 0 0">نسخه‌ی ${esc(NS.ver||'وب')}<br>شناسه: ir.dehgmahdi.planner</p></div>`}
function openSettings(){layer('<div class="pg" id="spg">'+setH()+'</div>','pgv')}
/* ---------- actions ---------- */

A.nnew=()=>openNoteEditor('');
A.nedit=e=>openNoteEditor(e.dataset.id);
A.nback=()=>{saveNoteDraft(true);kbStop();closeL();render()};
A.nsave=()=>{saveNoteDraft(true);kbStop();closeL();render()};
A.nmenu=e=>{const id=e.dataset.id;if(NOTE_MENU===id){NOTE_MENU='';NOTE_PAL=''}else{NOTE_MENU=id;NOTE_PAL=''}render()};
A.ncolorshow=e=>{e.stopPropagation&&e.stopPropagation();const id=e.dataset.id;NOTE_PAL=NOTE_PAL===id?'':id;NOTE_MENU=id;render()};
A.npinlist=e=>{const n=noteById(e.dataset.id);if(!n)return;n.pinned=!n.pinned;NOTE_MENU='';NOTE_PAL='';save();render()};
A.ndel=e=>{const id=e.dataset.id;NOTE_MENU='';NOTE_PAL='';ask('حذف یادداشت','این یادداشت پاک شود؟','حذف',()=>{S.notes=(S.notes||[]).filter(n=>n.id!==id);save();render()})};
A.ncolor=e=>{const id=e.dataset.id||(NOTE&&NOTE.id);const n=id&&noteById(id);if(n){n.color=e.dataset.v;if(NOTE&&NOTE.id===n.id)NOTE.color=e.dataset.v;NOTE_PAL='';save();if($('noteEditor'))drawNoteEditor();else render();return}if(NOTE){NOTE.color=e.dataset.v;NOTE_PAL_ED=false;saveNoteDraft(false);drawNoteEditor()}};
A.npaled=()=>{NOTE_PAL_ED=!NOTE_PAL_ED;const c=$('ncolbar');if(c)c.classList.toggle('show',NOTE_PAL_ED)};
A.nundo=()=>hGo(-1);A.nredo=()=>hGo(1);
A.npop=e=>{const p=$('npop');if(!p)return;const k=e.dataset.v;if(p.dataset.k===k&&p.classList.contains('show')){p.classList.remove('show');return}p.dataset.k=k;p.innerHTML=k==='size'?[[2,15],[3,18],[5,22],[6,26]].map(([v,px])=>`<button data-a="nsz" data-v="${v}" aria-label="اندازه">${ic('tsize',px)}</button>`).join(''):TCOLS.map(c=>`<i data-a="ntc" data-v="${c}" style="background:${c}"></i>`).join('');alClose();p.classList.add('show')};
A.nsz=e=>{const b=$('noteBody');if(!b)return;b.focus();try{document.execCommand('styleWithCSS',false,true);document.execCommand('fontSize',false,e.dataset.v)}catch(x){}fixSizes(b);$('npop').classList.remove('show');saveNoteDraft(false)};
A.ntc=e=>{const b=$('noteBody');if(!b)return;b.focus();try{document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,e.dataset.v)}catch(x){}fixSizes(b);$('npop').classList.remove('show');saveNoteDraft(false)};
A.nalign=()=>{const m=$('nalm');if(m&&m.classList.contains('show'))alClose();else alOpen()};
A.nal=e=>{const b=$('noteBody');if(!b)return;selRestore();try{document.execCommand('styleWithCSS',false,true);document.execCommand(e.dataset.v,false,null)}catch(x){}alClose();saveNoteDraft(false);alSync(true)};
A.nfmt=e=>{const v=e.dataset.v;const body=$('noteBody');if(!body)return;body.focus();try{document.execCommand('styleWithCSS',false,true);document.execCommand(v,false,null)}catch(err){}saveNoteDraft(false)};
A.nconvert=()=>{const b=$('noteBody');if(!b)return;b.focus();let el=curBlock(b);
 if(!el){try{document.execCommand('formatBlock',false,'div')}catch(err){}el=curBlock(b)}
 if(!el){el=document.createElement('div');el.innerHTML='<br>';b.appendChild(el)}
 if(/^(OL|UL)$/.test(el.tagName)){const nx=document.createElement('div');nx.innerHTML='<br>';el.after(nx);el=nx}
 if(el.classList.contains('ck')){el.removeAttribute('class');el.removeAttribute('data-c');el.removeAttribute('data-i')}
 else{el.className='ck';el.setAttribute('data-c','0');el.setAttribute('data-i',uid())}
 const r=document.createRange();r.selectNodeContents(el);r.collapse(false);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);saveNoteDraft(false)};

A.tab=e=>{TAB=e.dataset.v;FX=true;render()};
A.day=e=>{DAY=e.dataset.v;CAL_M=mfirst(DAY);ANIM=SCH?'day':'';DFX=true;try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}render()};
A.calprev=()=>{MFX=-1;if(CAL_WK){DAY=addD(DAY,-7);CAL_M=mfirst(DAY)}else CAL_M=mfirst(addD(CAL_M,-1));render()};
A.calnext=()=>{MFX=1;if(CAL_WK){DAY=addD(DAY,7);CAL_M=mfirst(DAY)}else CAL_M=mfirst(addD(CAL_M,32));render()};
A.caltog=()=>{CAL_WK=!CAL_WK;CALFX=true;render()};
A.notif=()=>{OD={v:'list',id:'',k:''};layer('<div class="sh" id="odp"></div>');odDraw()};
A.sm=()=>A.notif();
A.odet=e=>{OD={v:'det',id:e.dataset.t,k:e.dataset.k};odDraw()};A.odback=()=>{OD.v='list';odDraw()};
A.odok=()=>A.cb({dataset:{t:OD.id,k:OD.k}});A.odedit=()=>openForm(OD.id);A.odset=()=>{closeL();openSettings()};
A.odtoday=()=>{const id=OD.id;ask('انتقال به امروز','تاریخ این کار به امروز تغییر می‌کند و از عقب‌افتاده‌ها خارج می‌شود. ادامه بدم؟','انتقال',()=>moveTask(id,TD()))};
A.odother=()=>{OM={id:OD.id,first:mfirst(TD()),el:layer('')};omDraw()};
A.omn=e=>{OM.first=+e.dataset.v>0?mfirst(addD(OM.first,32)):mfirst(addD(OM.first,-1));omDraw()};
A.omd=e=>{const id=OM.id,D=e.dataset.v;closeL();moveTask(id,D)};
A.close=()=>closeL();A.settings=()=>openSettings();A.add=()=>toggleAM();A.amt=()=>{closeAM();openForm('','w')};A.amh=()=>{closeAM();openForm('','d')};A.amn=()=>{closeAM();openNoteEditor('')};A.edit=e=>openForm(e.dataset.id);
A.askok=()=>{closeL();const f=ASK;ASK=null;f&&f()};
A.cb=e=>{const t=task(e.dataset.t),k=e.dataset.k;if(!t)return;if(lockedKey(k,t)){toast(k>TD()?'کارهای روزهای آینده رو نمی‌شه تیک زد':isHabit(t)?'عادت‌های ازدست‌رفته پس از یک هفته قفل می‌شن':'روزهای گذشته قفل شده‌ن؛ از تنظیمات «ویرایش روزهای گذشته» را فعال کن');return}if(isD(t,k)){if(isHabit(t)){openSess(t.id,k);return}setRec(t,k,null);save();render();return}if(t.est>0)openAct(t.id,k);else complete(t,k)};
A.spm=e=>{SP.mode=e.dataset.v;SP.off=0;render()};A.spn=e=>{SP.off+=+e.dataset.v;render()};
A.ftype=e=>{readForm();F.type=e.dataset.v;drawForm()};A.fall=()=>{readForm();F.days=[0,1,2,3,4,5,6];drawForm()};
A.fday=e=>{readForm();const i=+e.dataset.v;if(F.days.length===7)F.days=[i];else{const k=F.days.indexOf(i);k<0?F.days.push(i):F.days.splice(k,1);if(!F.days.length)F.days=[i]}drawForm()};
A.fpri=e=>{readForm();F.pri=+e.dataset.v;drawForm()};A.frem=e=>{readForm();F.rem=+e.dataset.v;drawForm()};A.fest=e=>{readForm();F.est=+e.dataset.v;if($('fe'))$('fe').value='';drawForm()};
A.frep=()=>{readForm();F.rep=!F.rep;drawForm()};A.fnodate=()=>{readForm();F.date='';F.rep=false;F.time='';F.rem=0;drawForm()};
A.fdate=()=>{readForm();const first=mfirst(F.date?F.date:TD());DP={first,sel:F.date,el:layer('')};datePick()};
A.dpn=e=>{DP.first=+e.dataset.v>0?mfirst(addD(DP.first,32)):mfirst(addD(DP.first,-1));datePick()};
A.dpm=e=>{let m=jp(DP.first).m;const to=+e.dataset.v;while(m<to){DP.first=mfirst(addD(DP.first,32));m++}while(m>to){DP.first=mfirst(addD(DP.first,-1));m--}datePick()};
A.dpd=e=>{F.date=e.dataset.v;if(!F.date){F.rep=false;F.time='';F.rem=0}closeL();drawForm()};
A.tnow=e=>stf(e.dataset.v,nowHM());A.tclr=e=>{$(e.dataset.v+'h').value='';$(e.dataset.v+'m').value=''};
A.fsec=e=>{readForm();F.sec=e.dataset.v;drawForm();if(F.sec==='desc'){const n=$('fn');if(n)n.focus()}};
A.fnum=()=>fmtList('num');A.fbul=()=>fmtList('bul');
A.fsave=()=>{readForm();const f=F;f.title=f.title.trim();if(!f.title){toast('عنوان کار رو بنویس');return}
 if(f._habit&&!f.days.length){toast('حداقل یک روز انتخاب کن');return}
 if(f._habit){f.date='';f.rep=false}if(!(f._habit||f.date)){f.time='';f.rem=0}
 f.note=f.note.replace(/\s+$/,'');
 const saved=Object.assign({},f);delete saved._habit;delete saved.sec;delete saved.more;delete saved.descOpen;
 if(f._habit){saved.kind='habit';delete saved.type}
 if(f.id){const t=task(f.id);Object.assign(t,saved)}else (f._habit?S.habits:S.tasks).push(Object.assign(saved,{id:uid(),from:TD(),cr:Date.now()}));
 const wantsNotif=!!f.time;save();closeL();render();if(wantsNotif&&NA&&!NS.perm)ask('اجازه‌ی اعلان','برای اینکه یادآور کارها سر وقت، حتی وقتی برنامه بسته است، نمایش داده بشه، Planner به اجازه‌ی نمایش اعلان نیاز داره. فقط برای یادآوری کارهای خودت استفاده می‌شه.','اجازه می‌دم',()=>NA.perm())};
A.fdel=()=>{const id=F.id,t=task(id);ask(isHabit(t)?'حذف عادت':'حذف کار','این مورد و سابقه‌اش حذف بشه؟','حذف',()=>{if(isHabit(t)){S.habits=S.habits.filter(x=>x.id!==id);delete S.HR[id]}else{S.tasks=S.tasks.filter(x=>x.id!==id);delete S.R[id]}save();closeL();render()})};
A.amode=e=>{if(e.dataset.v==='t'&&!canTimer(task(AD.id)))return toast('زمان‌سنج فقط برای کارهای دارای زمان تخمینی فعال است');if(AD.mode==='m'){AD.s=rt('a1')||AD.s;AD.e=rt('a2')||AD.e}AD.mode=e.dataset.v;drawAct()};
A.tstart=()=>{if(!AD||!canTimer(task(AD.id)))return toast('زمان‌سنج فقط برای کارهای دارای زمان تخمینی فعال است');S.tm={id:AD.id,k:AD.k,st:Date.now()};AD.tmin=0;AD.ts=0;save();render();drawAct()};
A.tstop=()=>{if(!S.tm||!AD||!canTimer(task(AD.id)))return;AD.ts=S.tm.st;AD.te=Date.now();AD.tmin=Math.max(1,Math.round((Date.now()-S.tm.st)/60000));S.tm=null;save();render();drawAct()};
A.aok=()=>{const t=task(AD.id),m=actMin();if(AD.mode==='t'&&!canTimer(t))return toast('زمان‌سنج فقط برای کارهای دارای زمان تخمینی فعال است');if(!m){toast('زمان معتبر وارد کن');return}const o={a:m};if(AD.mode==='m'){o.s=rt('a1');o.e=rt('a2')}else if(AD.ts){o.s=hmOf(AD.ts);o.e=hmOf(AD.te)}if(S.tm&&S.tm.id===AD.id)S.tm=null;closeL();complete(t,AD.k,o)};
A.th=e=>{S.theme=e.dataset.v;save();applyTheme();$('spg').innerHTML=setH()};A.ff=e=>{S.font=e.dataset.v;save();applyTheme();$('spg').innerHTML=setH()};A.past=e=>{S.allowPastEdit=e.dataset.v==='true';save();$('spg').innerHTML=setH();render()};A.ac=e=>{S.accent=e.dataset.v;save();applyTheme();$('spg').innerHTML=setH()};
A.nperm=()=>NA&&NA.perm();A.ntest=()=>NA?NA.test():toast('این یه اعلان آزمایشیه (تو مرورگر فقط پیام داخل برنامه)');
A.bnow=()=>{if(!NA)return toast('فقط تو نسخه‌ی اندروید');sync();NA.backupNow()};A.brest=()=>NA?NA.restorePick():toast('فقط تو نسخه‌ی اندروید');
A.bdir=()=>NA?NA.pickDir():toast('فقط تو نسخه‌ی اندروید');A.bauto=()=>{if(!NA)return toast('فقط تو نسخه‌ی اندروید');sync();NA.autoBackup(!NS.auto)};
A.clr=()=>ask('حذف انجام‌شده‌ها','کارهای یک‌باره‌ی انجام‌شده و سابقه‌شون حذف می‌شن. عادت‌ها و کارهای تکرارشونده دست نمی‌خورن. ادامه بدم؟','حذف',()=>{S.tasks=S.tasks.filter(t=>{if(t.rep)return true;const dn=Object.values(S.R[t.id]||{}).some(r=>r.d);if(dn)delete S.R[t.id];return!dn});save();render();$('spg')&&($('spg').innerHTML=setH())});
A.more=()=>{readForm();F.more=!F.more;drawForm()};A.fwg=e=>{readForm();F.wg=+e.dataset.v;drawForm()};
A.fhc=e=>{readForm();F.hc=e.dataset.v;drawForm()};A.hdet=e=>{const id=e.dataset.id,c=e.closest('.hc');HO.has(id)?HO.delete(id):HO.add(id);if(c)c.classList.toggle('open',HO.has(id))};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='fhcc')F.hc=e.target.value});document.addEventListener('change',e=>{if(e.target&&e.target.id==='fhcc'){readForm();F.hc=e.target.value;drawForm()}});
A.pause=e=>{const t=task(e.dataset.id);if(!t)return;t.ps=t.ps||[];const o=t.ps.find(r=>!r[1]);if(o)o[1]=addD(TD(),-1);else t.ps.push([TD(),'']);save();render();toast(o?'عادت دوباره فعال شد':'عادت متوقف شد؛ سوابق حفظ می‌شن')};

function csv(){const tn={w:'هفتگی',m:'ماهانه'},rows=[['عنوان','نوع','تاریخ','وضعیت','تخمین/هدف (دقیقه)','زمان واقعی (دقیقه)']];
 const add=(t,H,label)=>{const m=H[t.id]||{},ks=Object.keys(m).sort();if(!ks.length)rows.push([t.title,label,t.date?jf(t.date)+' '+jp(t.date).y:'',S.tm&&S.tm.id===t.id?'در حال انجام':'ثبت‌نشده',t.est||'','']);
  ks.forEach(k=>{const r=m[k],d=isIso(k)?k:(r.dt||'');rows.push([t.title,label,d?jf(d)+' '+jp(d).y:'',r.d?'انجام شد':inProgress(t,k)?'در حال انجام':'ثبت‌نشده',t.est||'',r.a||''])})};
 S.tasks.forEach(t=>add(t,S.R,tn[t.type]||'کار'));
 S.habits.forEach(t=>add(t,S.HR,'عادت'));
 return'\ufeff'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n')}
A.expc=()=>NA?NA.exportFile('planner-export-'+TD()+'.csv','text/csv',csv()):toast('خروجی فایل فقط تو نسخه‌ی اندروید فعاله');
A.expj=()=>NA?NA.exportFile('planner-export-'+TD()+'.json','application/json',JSON.stringify(exportState())):toast('خروجی فایل فقط تو نسخه‌ی اندروید فعاله');
A.tdesc=e=>{const key=e.dataset.t+'|'+e.dataset.k;DESC[key]=!DESC[key];render()};
A.tedit=e=>{closeActs();openForm(e.dataset.t)};
A.tclose=()=>closeActs();
function closeActs(){document.querySelectorAll('.tw.open').forEach(x=>x.classList.remove('open'));document.body.classList.remove('blurring')}
function openActs(w){closeActs();w.classList.add('open');document.body.classList.add('blurring')}
let SW=null,SWUNSET=0;
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.tw .t');if(!t){SW=null;return}SW={x:e.clientX,y:e.clientY,w:t.closest('.tw'),moved:false}});
document.addEventListener('pointermove',e=>{if(!SW||SW.moved)return;const dx=e.clientX-SW.x,dy=e.clientY-SW.y;if(Math.abs(dx)>16&&Math.abs(dx)>Math.abs(dy)*1.4){SW.moved=true;if(dx>0)openActs(SW.w);else closeActs()}});
document.addEventListener('pointerup',()=>{if(SW&&SW.moved)SWUNSET=Date.now();SW=null});
document.addEventListener('pointercancel',()=>{if(SW&&SW.moved)SWUNSET=Date.now();SW=null});
const FC=()=>{F.sec='';drawForm()};
A.fsec=e=>{readForm();F.sec=(F.sec===e.dataset.v||!e.dataset.v)?'':e.dataset.v;drawForm();if(F.sec==='desc'){const n=$('fn');if(n)n.focus()}};
A.ftype=e=>{readForm();F.type=e.dataset.v;FC()};A.fall=()=>{readForm();F.days=[0,1,2,3,4,5,6];FC()};
A.fpri=e=>{readForm();F.pri=+e.dataset.v;FC()};A.frem=e=>{readForm();F.rem=+e.dataset.v;FC()};A.fwg=e=>{readForm();F.wg=+e.dataset.v;FC()};
A.fest=e=>{readForm();F.est=+e.dataset.v;FC()};A.frep=()=>{readForm();F.rep=!F.rep;FC()};
A.fnodate=()=>{readForm();F.date='';F.rep=false;F.time='';F.rem=0;FC()};
A.dpd=e=>{F.date=e.dataset.v;if(!F.date){F.rep=false;F.time='';F.rem=0}F.sec='';closeL();drawForm()};
A.tnow=e=>stf(e.dataset.v,nowHM());A.tclr=e=>{$(e.dataset.v+'h').value='';$(e.dataset.v+'m').value='';readForm();FC()};
A.gotoday=()=>{DAY=TD();CAL_M=mfirst(DAY);ANIM=SCH?'day':'';render()};
let UNDO=null;
A.tdel=e=>{const id=e.dataset.t,t=task(id);if(!t)return;closeActs();UNDO={t:JSON.parse(JSON.stringify(t)),r:S.R[id]?JSON.parse(JSON.stringify(S.R[id])):null,i:S.tasks.indexOf(t)};S.tasks=S.tasks.filter(x=>x.id!==id);delete S.R[id];save();render();
 const tt=$('toast');tt.innerHTML='کار حذف شد <button class="ch on" data-a="tundo" style="margin-inline-start:10px">بازگردانی</button>';tt.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>{tt.style.display='none';UNDO=null},6000)};
A.tundo=()=>{if(!UNDO)return;S.tasks.splice(Math.min(UNDO.i,S.tasks.length),0,UNDO.t);if(UNDO.r)S.R[UNDO.t.id]=UNDO.r;UNDO=null;$('toast').style.display='none';save();render()};
document.addEventListener('click',e=>{if(Date.now()-SWUNSET<350)return;if(e.target.classList&&e.target.classList.contains('ov')&&!e.target.classList.contains('pgv')){e.target.remove();return}
 if((NOTE_MENU||NOTE_PAL)&&!(e.target.closest&&e.target.closest('.nmenu,.nmore'))){NOTE_MENU='';NOTE_PAL='';if(TAB==='notes'&&!$('noteEditor'))render()}
 const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a]){e.stopPropagation();A[t.dataset.a](t,e)}});
/* ---------- ورود متن و ساعت: کیبورد، Enter، شماره‌گذاری ---------- */
document.addEventListener('focusin',e=>{const t=e.target;if(!t||!t.closest)return;const p=t.dataset&&t.dataset.pre;if(p&&!rt(p))stf(p,nowHM());
 if(t.classList.contains('tfi'))t.select();
 const sh=t.closest('.sh');if(sh&&/INPUT|TEXTAREA/.test(t.tagName)){sh.style.paddingBottom='calc(46vh + 18px)';setTimeout(()=>{try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}},320)}});
document.addEventListener('focusout',e=>{const sh=e.target.closest&&e.target.closest('.sh');if(!sh)return;setTimeout(()=>{const a=document.activeElement;if(!a||!sh.contains(a)||!/INPUT|TEXTAREA/.test(a.tagName))sh.style.paddingBottom=''},150)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='noteBody'){setTimeout(()=>saveNoteDraft(true),30);return}if(e.key!=='Enter')return;const t=e.target;if(!t||t.tagName!=='INPUT')return;const sh=t.closest('.sh');if(!sh)return;e.preventDefault();if(t.id==='fe'&&F&&$('fsh')){readForm();FC();return}const L=[...sh.querySelectorAll('input,textarea')].filter(x=>x.offsetParent!==null),i=L.indexOf(t);if(i>=0&&i<L.length-1)L[i+1].focus();else t.blur()});
document.addEventListener('input',e=>{const t=e.target;if(t.classList.contains('tfi')){t.value=fs(en(t.value).replace(/\D/g,'').slice(0,2));if(/h$/.test(t.id)&&t.value.length>=2){const nx=$(t.id.slice(0,-1)+'m');if(nx)nx.focus()}else if(t.id==='f2m'&&t.value.length>=2&&F&&$('fsh')){readForm();FC()}if(AD&&$('ares')&&/^a[12]/.test(t.id))$('ares').innerHTML=actRes()}else if(t.id==='fe')t.value=fs(en(t.value).replace(/\D/g,'').slice(0,4))});
document.addEventListener('beforeinput',e=>{const t=e.target;if(t.id!=='fn'||!/insertLineBreak|insertParagraph/.test(e.inputType))return;const v=t.value,p=t.selectionStart,ls=v.lastIndexOf('\n',p-1)+1,line=en(v.slice(ls,p)),m=line.match(/^(\d+)[.)]\s?(.*)$/),b=line.match(/^•\s?(.*)$/);
 if(m){e.preventDefault();if(!m[2].trim()){t.setRangeText('',ls,p,'end');return}t.setRangeText('\n'+fs(+m[1]+1)+'. ',p,p,'end')}
 else if(b){e.preventDefault();if(!b[1].trim()){t.setRangeText('',ls,p,'end');return}t.setRangeText('\n• ',p,p,'end')}});
window.onBack=()=>{if(alClose())return true;const l=topL();if(l){if($('noteEditor')&&l.contains($('noteEditor'))){clearTimeout(noteSaveTimer);saveNoteDraft(true);kbStop();l.remove();render();return true}l.remove();return true}return false};
/* ---------- theme & boot ---------- */
function applyTheme(){const dk=S.theme==='dark'||(S.theme===''&&matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.classList.toggle('dk',dk);document.documentElement.style.setProperty('--ac',S.accent||'#BDEBE3');document.documentElement.style.setProperty('--font',S.font||'Vazirmatn');document.documentElement.style.zoom=1;try{NA&&NA.bars(dk)}catch(e){}}
matchMedia('(prefers-color-scheme:dark)').addEventListener&&matchMedia('(prefers-color-scheme:dark)').addEventListener('change',applyTheme);
function tick(){const d=TD();if(d!==curDay){curDay=d;if(DAY<d){DAY=d;CAL_M=mfirst(d)}render();syncSoon()}}
setInterval(tick,30000);document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(st);sync()}else tick()});
if(typeof document!=='undefined'&&$('gs')){$('gs').innerHTML=ic('gear',22);$('bellBtn').innerHTML=ic('bell',20);$('fab').innerHTML=ic('plus',22);$('amenu').innerHTML=[['amt','cal','افزودن کار'],['amh','repeat','افزودن عادت'],['amn','note','افزودن یادداشت']].map(([a,i,l])=>`<button data-a="${a}">${ic(i,18)}<span>${l}</span></button>`).join('');load();applyTheme();render();sync();setTimeout(()=>{const sp=$('splash');if(sp){sp.classList.add('hide');setTimeout(()=>sp.remove(),600)}},1500)}
