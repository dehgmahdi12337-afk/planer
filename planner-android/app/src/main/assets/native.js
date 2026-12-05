'use strict';

// Android bridge and data projections consumed by native notifications/widgets.
function alarmsList(){
 const out=[],now=Date.now();
 for(let i=0;i<=14&&out.length<150;i++){
  const D=addD(TD(),i);
  occ(D).forEach(([t,k])=>{
   if(!t.time||isD(t,k))return;
   const at=new Date(D+'T'+t.time+':00').getTime()-(t.rem||0)*60000;
   if(at>now)out.push({id:hash(t.id+'|'+k),at,title:t.title,body:'',color:priColor(t)});
  });
 }
 return out;
}

function widgetList(){
 const a=dayItems(TD()).filter(i=>!i.u&&!i.d);
 return a.sort(srt).map(i=>({id:i.t.id,key:i.k,title:i.t.title,time:i.t.time?fs(i.t.time):'',done:false,est:i.t.est||0,pri:i.t.pri??-1}));
}

let st;
function syncSoon(){clearTimeout(st);st=setTimeout(sync,600)}
function sync(){
 if(!NA||S.migrationBlocked||S.storageBlocked)return;
 try{NA.sync(JSON.stringify({state:JSON.stringify(exportState()),alarms:alarmsList(),widget:widgetList(),dark:document.documentElement.classList.contains('dk')}))}catch(e){}
}

window.onNative=o=>{
 if(o.k==='status'){
  NS=o;const s=$('spg');if(s)s.innerHTML=setH();
 }else if(o.k==='pull'){
  (o.pending||[]).forEach(p=>{
   const t=task(p.id);
   if(t&&!isD(t,p.key)&&!lockedKey(p.key,t)){
    if(isHabit(t))addSession(t,p.key,{});
    else setRec(t,p.key,{d:1,t:Date.now(),dt:TD()});
   }
  });
  if((o.pending||[]).length)save();
  if(o.open&&task(o.open))openForm(o.open);
  else if(o.add)openForm('','w');
  if(o.widgetTime&&task(o.widgetTime.id))openAct(o.widgetTime.id,o.widgetTime.key);
  render();
 }else if(o.k==='restore')restoreText(o.text);
 else if(o.k==='toast')toast(o.msg);
};

window.flush=()=>{clearTimeout(st);sync()};
