"use strict";
/* =====================================================================
   FAMILY VOICE and MOVE TO ANOTHER DEVICE
   Voice clips live in this browser's own database. Nothing is uploaded.
   ===================================================================== */
const VDB=()=>new Promise((ok,no)=>{const r=indexedDB.open("paperzoo-voice",1);r.onupgradeneeded=()=>r.result.createObjectStore("v");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const vdo=(mode,fn)=>VDB().then(db=>new Promise((ok,no)=>{const t=db.transaction("v",mode),q=fn(t.objectStore("v"));t.oncomplete=()=>{db.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{db.close();no(t.error)}}));
const vget=id=>vdo("readonly",s=>s.get(id)),vkeys=()=>vdo("readonly",s=>s.getAllKeys()).catch(()=>[]);
const vput=(id,buf,type)=>vdo("readwrite",s=>s.put({buf,type},id)),vdel=id=>vdo("readwrite",s=>s.delete(id));
const player=new Audio();let playUrl=null;
function stopVoice(){player.pause();player.onended=null;if(playUrl){URL.revokeObjectURL(playUrl);playUrl=null}}
/* plays the family's clip, or a clip that ships with the app. false = no voice yet */
async function playVoice(id,rate=1,done){
  if(locked)return false;
  stopVoice();if(canTalk)speechSynthesis.cancel();
  const c=await vget(id).catch(()=>null);
  if(c){playUrl=URL.createObjectURL(new Blob([c.buf],{type:c.type}));player.src=playUrl}
  else if(VOICE_FILES.includes(id))player.src="audio/"+id+".m4a";else return false;
  player.playbackRate=rate;player.preservesPitch=true;player.onended=done||null;
  try{await player.play();return true}catch(e){return false}
}
addEventListener("pagehide",stopVoice);

/* ---------- recording page for grown-ups ---------- */
let rec=null;
function stopRec(){if(rec){const r=rec;rec=null;if(r.mr.state!=="inactive")r.mr.stop();r.st.getTracks().forEach(t=>t.stop())}}
async function voicePage(){
  stopRec();stopVoice();const have=new Set(await vkeys()),all=[...CHALISA,...SHLOKAS],msg=el("p",{class:"fb","aria-live":"polite",style:"display:none"});
  const tell=t=>{msg.style.display="";msg.textContent=t};
  const put=async(id,blob,row)=>{try{if(!blob.size)throw 0;await vput(id,await blob.arrayBuffer(),blob.type||"audio/mp4");have.add(id);row()}catch(e){tell("That clip couldn't be saved. The device may be out of space.");row()}};
  const line=v=>{const box=el("div",{class:"entry"});
    const row=()=>{const recBtn=btn(rec&&rec.id===v.id?"■ Stop":"● Record",async()=>{
        if(rec&&rec.id===v.id){const m=rec.mr;m.stop();return}
        if(rec)return tell("Stop the other recording first.");
        if(!navigator.mediaDevices||!window.MediaRecorder)return tell("This browser can't record here. Record on your phone and use Pick a file.");
        stopVoice();
        try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mr=new MediaRecorder(st),parts=[];
          mr.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
          mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const live=rec&&rec.mr===mr;if(live)rec=null;if(live)put(v.id,new Blob(parts,{type:mr.mimeType}),row);};
          rec={id:v.id,mr,st};mr.start();row();
        }catch(e){tell("The microphone is off. Allow it for this site in Settings, or use Pick a file.")}},"btn small");
      const f=el("input",{type:"file",accept:"audio/*,.m4a",style:"display:none",onchange:e=>{const x=e.target.files[0];if(x)put(v.id,x,row)}});
      const h=have.has(v.id);
      box.replaceChildren(el("div",{class:"row"},el("b",{},(h?"✓ ":"")+vname(v)),h?null:el("span",{class:"soft"},VOICE_FILES.includes(v.id)?"uses the app's clip":"no voice yet")),
        el("div",{lang:"en"},v.en.map(x=>el("div",{},x)),v.te.map(x=>el("div",{class:"soft"},x))),
        el("div",{class:"row"},recBtn,h?btn("▶ Play",()=>playVoice(v.id),"btn alt small"):null,btn("Pick a file",()=>f.click(),"btn alt small"),h?btn("Delete",async()=>{await vdel(v.id);have.delete(v.id);row()},"btn alt small"):null,f))};
    row();return box};
  show(el("div",{class:"top"},el("h2",{style:"flex:1"},"Record the shlokas"),btn("Back",()=>{stopRec();stopVoice();parent()},"quit")),
    el("div",{class:"card stack parent"},el("p",{},"One clip for each verse, said slowly. Every child on this device hears it. Clips stay on this device unless you move them with a child's file."),msg,all.map(line)));
}

/* ---------- move to another device ---------- */
const b64=buf=>{const u=new Uint8Array(buf);let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
function movePage(){
  const box=el("div",{class:"stack","aria-live":"polite"}),withV=el("input",{type:"checkbox",style:"width:26px;height:26px"});
  const make=btn("Get "+S.name+"'s file ready",async()=>{
    make.disabled=true;
    const o={app:"paper-zoo",v:1,made:Date.now(),player:S};
    if(withV.checked){o.voice=[];for(const id of await vkeys()){const c=await vget(id);o.voice.push({id,type:c.type,d:b64(c.buf)})}}
    const name="Paper Zoo "+(S.name.replace(/[^\p{L}\p{N} _-]/gu,"").trim()||"player")+".json",file=new File([JSON.stringify(o)],name,{type:"application/json"});
    const save=()=>{const u=URL.createObjectURL(file),a=el("a",{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000)};
    const share=navigator.canShare&&navigator.canShare({files:[file]});
    box.replaceChildren(el("div",{class:"fb ok stack"},el("p",{},"Ready. Send this file to the other device, for example with AirDrop or email."),
      el("div",{class:"row"},share?btn("Send it",()=>navigator.share({files:[file]}).catch(()=>{}),"btn small"):null,btn("Save the file",save,share?"btn alt small":"btn small"))));
    make.disabled=false;
  },"btn small");
  show(el("div",{class:"top"},el("h2",{style:"flex:1"},"Move to another device"),btn("Back",()=>parent(),"quit")),
    el("div",{class:"card stack parent"},el("h3",{},"1. On this device"),el("p",{},"The file holds "+S.name+"'s name, progress, and writing. Send it only to your own devices."),
      el("label",{class:"row"},withV,"Include the family voice clips (makes a bigger file)"),el("div",{},make),box,
      el("h3",{},"2. On the other device"),el("p",{},"Open Paper Zoo, go to \"Who's playing?\" or the first page, and tap \"Bring a player here\"."),
      el("p",{class:"soft"},"This makes a copy. After you move, play on one device. The two copies don't update each other.")));
}
/* open a player file: add a new player, or replace the one with the same name */
function bringPlayer(){
  const msg=el("div",{class:"stack","aria-live":"polite"});
  const add=async(o,s,id)=>{
    if(id==null){id=Math.max(0,...PL.list)+1;PL.list.push(id)}
    const was=PL.cur,old=S;PL.cur=id;S=s;
    if(!save()){PL.list=PL.list.filter(x=>x!==id||load(x));PL.cur=was;S=old;return msg.replaceChildren(el("p",{class:"fb"},"There isn't enough space to save this player here."))}
    savePlayers();let lost=0;
    for(const c of Array.isArray(o.voice)?o.voice:[])try{await vput(String(c.id),unb64(c.d),String(c.type))}catch(e){lost++}
    if(lost)return msg.replaceChildren(el("p",{class:"fb"},s.name+" is here, but "+lost+" voice clips didn't fit."),el("div",{},btn("Play",home)));
    home()};
  const f=el("input",{type:"file",accept:".json,application/json,text/plain","aria-label":"Player file",onchange:async e=>{
    const x=e.target.files[0];if(!x)return;let o,s;
    try{o=JSON.parse(await x.text());const p=o.app==="paper-zoo"?o.player:o;if(!valid(p)||typeof p.name!=="string"||!p.name.trim())throw 0;s=upgrade(p);s.name=s.name.trim().slice(0,20)}
    catch(_){return msg.replaceChildren(el("p",{class:"fb"},"That isn't a Paper Zoo player file. Pick the file that starts with \"Paper Zoo\"."))}
    const same=PL.list.find(id=>load(id).name.toLowerCase()===s.name.toLowerCase());
    if(same!=null){const h=load(same);return msg.replaceChildren(el("div",{class:"fb stack"},el("p",{},s.name+" is already here with "+h.zoo.length+" animals. The file has "+s.zoo.length+". Replace the one here?"),
      el("div",{class:"row"},btn("Replace",()=>add(o,s,same),"btn small"),btn("Cancel",()=>{msg.replaceChildren();f.value=""},"btn alt small"))))}
    if(PL.list.length>=MAXP)return msg.replaceChildren(el("p",{class:"fb"},"This device already has "+MAXP+" players. Remove one first."));
    add(o,s,null)}});
  show(el("div",{class:"card stack",style:"max-width:560px;margin:60px auto"},el("h2",{},"Bring a player here"),el("p",{},"Pick the player file you made on the other device."),f,msg,el("div",{},btn("Back",()=>PL.list.length?players():welcome(),"btn alt small"))));
}
