'use strict';

// Persistence and migration are isolated from views and native Android calls.
function migrate(o) {
 const tasks=[],habits=[],R={},HR={};
 (Array.isArray(o)?o:o.tasks||[]).forEach(x=>{
  if(!x||!x.title)return;
  const id=x.id||uid(),isHabit=x.rep==='d'||x.type==='d';
  const item={id,title:String(x.title),note:'',days:[0,1,2,3,4,5,6],date:x.date||'',rep:x.rep==='w',pri:x.pri!==undefined?x.pri:-1,time:x.time||'',rem:x.rem||0,est:x.dur||0,from:x.date||TD(),cr:Date.now()};
  if(isHabit){
   Object.assign(item,{kind:'habit',date:'',rep:false,from:x.date||TD()});
   habits.push(item);
   if(x.done){const k=x.doneAt||x.date||TD();(HR[id]=HR[id]||{})[k]={d:1,t:Date.now(),dt:k,a:x.act||0}}
  }else{
   item.type=x.type==='m'?'m':'w';
   tasks.push(item);
   if(x.done){const k=item.date||'once';(R[id]=R[id]||{})[k]={d:1,t:Date.now(),dt:k,a:x.act||0}}
  }
 });
 (o.habits||[]).forEach(h=>{
  if(!h||!(h.name||h.title))return;
  const id=h.id||uid();
  habits.push({id,title:String(h.name||h.title),note:'',kind:'habit',days:h.days||[0,1,2,3,4,5,6],date:'',rep:false,pri:h.pri??1,time:'',rem:0,est:h.est||0,from:addD(TD(),-365),cr:0,wg:h.wg||0,ps:[]});
  Object.keys((o.hl||{})[h.id]||{}).forEach(k=>{(HR[id]=HR[id]||{})[k]={d:1,t:0,dt:k}});
 });
 return{v:4,tasks,habits,R,HR,notes:[],theme:o.theme||'',accent:'',font:'Vazirmatn',allowPastEdit:false};
}

function splitV3(o) {
 const tasks=[],habits=[],R={},HR={};
 (o.tasks||[]).forEach(t=>{
  if(!t||!t.id||!t.title)return;
  if(t.type==='d'){
   const h=Object.assign({},t,{kind:'habit'});
   delete h.type;delete h._habit;delete h.sec;delete h.more;delete h.descOpen;
   habits.push(h);
   if(o.R&&o.R[t.id])HR[t.id]=o.R[t.id];
  }else{
   const item=Object.assign({},t);
   delete item._habit;delete item.sec;delete item.more;delete item.descOpen;
   tasks.push(item);
   if(o.R&&o.R[t.id])R[t.id]=o.R[t.id];
  }
 });
 (o.habits||[]).forEach(h=>{
  if(!h||!h.id||!h.title)return;
  const item=Object.assign({},h,{kind:'habit'});
  delete item.type;
  if(!habits.some(x=>x.id===item.id))habits.push(item);
  if(o.HR&&o.HR[h.id])HR[h.id]=o.HR[h.id];
  else if(o.R&&o.R[h.id])HR[h.id]=o.R[h.id];
 });
 return Object.assign({},o,{v:4,tasks,habits,R,HR});
}

function validV3(o) {
 const validTasks=Array.isArray(o.tasks)&&o.tasks.every(t=>t&&typeof t.id==='string'&&t.id&&typeof t.title==='string'&&t.title.trim()&&['d','w','m'].includes(t.type));
 const validHabits=o.habits===undefined||(Array.isArray(o.habits)&&o.habits.every(h=>h&&typeof h.id==='string'&&h.id&&typeof h.title==='string'&&h.title.trim()));
 return validTasks&&validHabits&&o.R&&typeof o.R==='object'&&!Array.isArray(o.R);
}

function parseStored(key) {
 const text=PlannerStorage.getItem(key);
 if(!text)return null;
 try{return JSON.parse(text)}catch(e){
  if(key==='planner3')S.storageBlocked=true;
  toast('ذخیره‌سازی Planner قابل خواندن نیست؛ داده‌ها تغییر نکردند.');
  return null;
 }
}

function saveMigrationSnapshot(raw) {
 const key='planner3_pre_v4';
 if(PlannerStorage.getItem(key)===null)PlannerStorage.setItem(key,JSON.stringify(raw));
}

function load() {
 let r=parseStored('planner3');
 if(r&&r.v===4) S=Object.assign(S,r);
 else if(r&&r.v===3){
  if(!validV3(r)){
   S.migrationBlocked=true;
   toast('ساختار ذخیره‌شده معتبر نیست؛ نسخه‌ی قبلی حفظ شد و تغییری ذخیره نمی‌شود.');
  }else{
   try{
    saveMigrationSnapshot(r);
    S=splitV3(r);
    PlannerStorage.setItem('planner3',JSON.stringify(S));
   }catch(e){
    S=splitV3(r);
    S.migrationBlocked=true;
    toast('مهاجرت انجام نشد؛ نسخه‌ی قبلی حفظ شد. فضای ذخیره‌سازی را بررسی و برنامه را دوباره باز کنید.');
   }
  }
 }else if(!S.storageBlocked){
  for(const k of['planner-v2','planner-v1']){
   const old=parseStored(k);
   if(old){
    S=Object.assign(S,migrate(old));
    try{
     saveMigrationSnapshot(old);
     PlannerStorage.setItem('planner3',JSON.stringify(S));
    }catch(e){
     S.migrationBlocked=true;
     toast('مهاجرت انجام نشد؛ نسخه‌ی قبلی حفظ شد. فضای ذخیره‌سازی را بررسی و برنامه را دوباره باز کنید.');
    }
    break;
   }
  }
 }
 S.v=4;
 S.tasks=S.tasks||[];
 S.habits=S.habits||[];
 S.R=S.R||{};
 S.HR=S.HR||{};
 if(S.tm&&!S.tasks.some(t=>t&&t.id===S.tm.id&&t.est>0))S.tm=null;
 S.notes=(S.notes||[]).filter(n=>n&&(!n.trashedAt||Date.now()-n.trashedAt<30*86400000));
 S.notes.forEach(n=>{n.body=cleanHTML(n.body||'')});
 if(!S.nwhite){S.notes.forEach(n=>{if(!n.color||n.color==='#F6E1B3')n.color='#FFFFFF'});S.nwhite=1}
 purgeStale();
}

function save(){
 if(S.migrationBlocked||S.storageBlocked){toast('تغییر ذخیره نشد؛ ابتدا مشکل خواندن یا مهاجرت داده‌ها را برطرف کنید.');return false}
 try{PlannerStorage.setItem('planner3',JSON.stringify(S))}catch(e){toast('ذخیره‌ی اطلاعات انجام نشد؛ فضای ذخیره‌سازی را بررسی کنید.');return false}
 syncSoon();
 return true;
}

function exportState(){
 return{app:'planner',v:4,t:Date.now(),tasks:S.tasks,habits:S.habits,R:S.R,HR:S.HR,notes:S.notes||[],theme:S.theme,accent:S.accent,font:S.font||'Vazirmatn',allowPastEdit:!!S.allowPastEdit};
}

function mergeItems(current,incoming) {
 const merged=current.slice(),ids=new Set(current.map(x=>x.id));
 incoming.forEach(x=>{if(x&&x.id&&!ids.has(x.id)){merged.push(x);ids.add(x.id)}});
 return merged;
}

function mergeRecord(current,incoming) {
 const merged=Object.assign({},incoming,current);
 if(current.d||incoming.d)merged.d=1;
 if(Array.isArray(current.ss)||Array.isArray(incoming.ss)){
  const asSessions=r=>Array.isArray(r.ss)?r.ss:(r.a?[{i:'L0',s:r.s||'',e:r.e||'',m:r.a,t:r.t||0}]:[]);
  const sessions=[],ids=new Set();
  [...asSessions(current),...asSessions(incoming)].forEach(s=>{
   const key=s.i||JSON.stringify(s);
   if(!ids.has(key)){sessions.push(s);ids.add(key)}
  });
  merged.ss=sessions.sort((a,b)=>(a.t||0)-(b.t||0));
  merged.a=sessions.reduce((sum,s)=>sum+(s.m||0),0);
  merged.c=sessions.length;
 }
 return merged;
}

function mergeHistory(current,incoming) {
 const merged=JSON.parse(JSON.stringify(current||{}));
 Object.keys(incoming||{}).forEach(id=>{
  if(!merged[id]){merged[id]=incoming[id];return}
  Object.keys(incoming[id]||{}).forEach(key=>{
   const existing=merged[id][key],added=incoming[id][key];
   merged[id][key]=existing?mergeRecord(existing,added):added;
  });
 });
 return merged;
}

function mergeStates(current,incoming) {
 return Object.assign({},incoming,current,{
  v:4,
  tasks:mergeItems(current.tasks||[],incoming.tasks||[]),
  habits:mergeItems(current.habits||[],incoming.habits||[]),
  R:mergeHistory(current.R,incoming.R),
  HR:mergeHistory(current.HR,incoming.HR),
  notes:mergeItems(current.notes||[],incoming.notes||[])
 });
}

function normalizeImport(o) {
 if(o&&o.app==='planner'&&o.v===4&&Array.isArray(o.tasks)&&Array.isArray(o.habits)&&o.R&&o.HR){
  if(o.tasks.some(t=>!t||!t.id||!t.title||!['w','m'].includes(t.type))||
     o.habits.some(h=>!h||!h.id||!h.title))return null;
  return Object.assign({},o,{notes:(Array.isArray(o.notes)?o.notes:[]).filter(x=>x&&x.id).map(x=>Object.assign({},x,{body:cleanHTML(x.body||'')}))});
 }
 if(o&&o.app==='planner'&&o.v===3){
  if(!validV3(o))return null;
  return splitV3(o);
 }
 if(o&&(Array.isArray(o)||Array.isArray(o.tasks)))return migrate(o);
 return null;
}

function restoreText(text){
 let o;
 try{o=JSON.parse(text)}catch(e){return toast('فایل پشتیبان معتبر نیست (JSON خراب)')}
 const n=normalizeImport(o);
 if(!n)return toast('فایل پشتیبان ناقص یا نامعتبر است');
 n.notes=(n.notes||[]).map(x=>Object.assign({},x,{body:cleanHTML(x.body||'')}));
 const d=o.t?new Date(o.t).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short'}):'نامشخص';
 ask('ادغام اطلاعات',`${fs(n.tasks.length)} کار و ${fs(n.habits.length)} عادت از نسخه‌ی پشتیبان ادغام می‌شوند (${d}). موارد هم‌شناسه با اطلاعات فعلی حفظ می‌شوند و سوابق یکتا ادغام می‌شوند. ادامه بدم؟`,'ادغام',()=>{
  try{
   PlannerStorage.setItem('planner3_prev',JSON.stringify(S));
   const restored=mergeStates(S,n);
   restored.tm=null;
   PlannerStorage.setItem('planner3',JSON.stringify(restored));
   S=restored;
  }catch(e){toast('ادغام انجام نشد؛ اطلاعات فعلی بدون تغییر باقی ماند. فضای ذخیره‌سازی را بررسی کنید.');return}
  syncSoon();applyTheme();render();toast('اطلاعات با موفقیت ادغام شد');
 });
}
