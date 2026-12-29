(()=> {
"use strict";
const button=document.createElement("button");
button.type="button";button.className="music-toggle";button.textContent="♫ Đang tải nhạc…";button.disabled=true;button.setAttribute("aria-pressed","false");button.setAttribute("aria-label","Đang tải nhạc nền");
document.body.append(button);
const style=document.createElement("style");
style.textContent=".music-toggle{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:30;border:1px solid #e3c47788;border-radius:99px;background:#08173ded;color:#ffe3a0;padding:12px 19px;font:600 15px Arial,sans-serif;min-height:46px;cursor:pointer;box-shadow:0 4px 20px #0006;backdrop-filter:blur(8px)}.music-toggle:focus-visible{outline:3px solid #fff;outline-offset:4px}.music-toggle:disabled{cursor:wait;opacity:.75}@media(max-width:700px){.music-toggle{right:12px;font-size:14px;padding:11px 15px}}";
document.head.append(style);
const audio=new Audio();audio.loop=true;audio.volume=.35;audio.preload="none";
function update(){const playing=!audio.paused;button.textContent=playing?"♫ Tắt nhạc":"♫ Bật nhạc";button.setAttribute("aria-pressed",String(playing));button.setAttribute("aria-label",playing?"Tắt nhạc nền":"Bật nhạc nền");}
let loading=false;
async function load(){
 if(loading)return;loading=true;
 try{
 const parts=await Promise.all(Array.from({length:6},(_,i)=>fetch("audio/miracle-"+i+".b64").then(r=>{if(!r.ok)throw Error("Audio download failed");return r.text();})));
 const binary=atob(parts.map(p=>p.trim()).join(""));
 const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 audio.src=URL.createObjectURL(new Blob([bytes],{type:"audio/mpeg"}));button.disabled=false;update();
 }catch(e){loading=false;button.disabled=false;button.textContent="♫ Tải lại nhạc";button.setAttribute("aria-label","Tải lại nhạc nền");}
}
button.addEventListener("click",async()=>{
 if(!audio.src){button.disabled=true;button.textContent="♫ Đang tải nhạc…";await load();return;}
 if(audio.paused){try{await audio.play();}catch(e){button.textContent="♫ Chạm để bật nhạc";}}else{audio.pause();}
});
audio.addEventListener("play",update);audio.addEventListener("pause",update);
load();
})();