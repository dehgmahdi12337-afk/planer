'use strict';

// Persistence and migration are isolated from views and native Android calls.
function migrate(o) {
 const tasks=[],R={};
 (Array.isArray(o)?o:o.tasks||[]).forEach(x=>{
  if(!x||!x.title)return;
  const id=x.id||uid(),d=x.rep==='d';
  const t={id,title:String(x.title),note:'',type:d?'d':'w',days:[0,1,2,3,4,5,6],date:d?'':(x.date||''),rep:x.rep==='w',pri:x.pri!==undefined?x.pri:-1,time:x.time||'',rem:x.rem||0,est:x.dur||0,from:x.date||TD(),cr:Date.now()};
  tasks.push(t);
  if(x.done){const k=d?(x.doneAt||x.date||TD()):(t.date||'once');(R[id]=R[id]||{})[k]={d:1,t:Date.now(),dt:k,a:x.act||0}}
 });
 (o.habits||[]).forEach(h=>{
  const id=h.id||uid();
  tasks.push({id,title:String(h.name),note:'',type:'d',days:h.days||[0,1,2,3,4,5,6],date:'',rep:false,pri:1,time:'',rem:0,est:0,from:addD(TD(),-365),cr:0});
  R[id]={};
  Object.keys((o.hl||{})[h.id]||{}).forEach(k=>{R[id][k]={d:1,t:0,dt:k}});
 });
 return{tasks,R};
}

function load() {
 let r=null;
 try{r=JSON.parse(localStorage.getItem('planner3'))}catch(e){}
 if(r&&r.v===3) S=Object.assign(S,r);
 else for(const k of['planner-v2','planner-v1']){
  try{const o=JSON.parse(localStorage.getItem(k));if(o){Object.assign(S,migrate(o));if(o.theme)S.theme=o.theme;break}}catch(e){}
 }
 S.notes=(S.notes||[]).filter(n=>n&&(!n.trashedAt||Date.now()-n.trashedAt<30*86400000));
 S.notes.forEach(n=>{n.body=cleanHTML(n.body||'')});
 if(!S.nwhite){S.notes.forEach(n=>{if(!n.color||n.color==='#F6E1B3')n.color='#FFFFFF'});S.nwhite=1}
 purgeStale();
}

function save(){
 try{localStorage.setItem('planner3',JSON.stringify(S))}catch(e){}
 syncSoon();
}

function exportState(){
 return{app:'planner',v:3,t:Date.now(),tasks:S.tasks,R:S.R,notes:S.notes||[],theme:S.theme,accent:S.accent,font:S.font||'Vazirmatn',allowPastEdit:!!S.allowPastEdit};
}

function restoreText(text){
 let o;
 try{o=JSON.parse(text)}catch(e){return toast('فایل پشتیبان معتبر نیست (JSON خراب)')}
 let n;
 if(o&&o.app==='planner'&&o.v===3&&Array.isArray(o.tasks)&&o.R&&typeof o.R==='object'){
  if(o.tasks.some(t=>!t||!t.id||!t.title||!['d','w','m'].includes(t.type)))return toast('فایل پشتیبان ناقص است');
  n={tasks:o.tasks,R:o.R,notes:(Array.isArray(o.notes)?o.notes:[]).filter(x=>x&&x.id).map(x=>Object.assign({},x,{body:cleanHTML(x.body||'')})),theme:o.theme||'',accent:o.accent||'',font:o.font,allowPastEdit:!!o.allowPastEdit};
 }else if(o&&(Array.isArray(o)||Array.isArray(o.tasks))){
  n=migrate(o);n.theme=o.theme||'';n.accent='';n.notes=[];
 }else return toast('این فایل مربوط به Planner نیست');
 const d=o.t?new Date(o.t).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short'}):'نامشخص';
 ask('بازیابی اطلاعات',`فایل شامل ${fs(n.tasks.length)} کار است (تاریخ تهیه: ${d}). اطلاعات فعلی با این فایل جایگزین می‌شه. ادامه بدم؟`,'بازیابی',()=>{
  try{localStorage.setItem('planner3_prev',JSON.stringify(S))}catch(e){}
  S.tasks=n.tasks;S.R=n.R;S.notes=n.notes||[];S.theme=n.theme;S.accent=n.accent||S.accent;S.font=n.font||'Vazirmatn';S.allowPastEdit=!!n.allowPastEdit;S.tm=null;
  save();applyTheme();render();toast('اطلاعات بازیابی شد');
 });
}
