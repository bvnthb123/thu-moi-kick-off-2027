(()=>{
"use strict";
const button=document.createElement("button");button.type="button";button.className="music-toggle";button.textContent="♫ Đang tải nhạc…";button.disabled=true;button.setAttribute("aria-pressed","false");document.body.append(button);
const style=document.createElement("style");style.textContent=".music-toggle{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:30;border:1px solid #e3c47788;border-radius:99px;background:#08173ded;color:#ffe3a0;padding:12px 19px;font:600 15px Arial,sans-serif;min-height:46px;cursor:pointer;box-shadow:0 4px 20px #0006;backdrop-filter:blur(8px)}.music-toggle:focus-visible{outline:3px solid #fff;outline-offset:4px}.music-toggle:disabled{opacity:.75}@media(max-width:700px){.music-toggle{right:12px;font-size:14px;padding:11px 15px}}";document.head.append(style);
const audio=new Audio();audio.loop=true;audio.volume=.5;let loading=false,ready=false,wantsMusic=true;
function update(){const on=!audio.paused;button.textContent=on?"♫ Tắt nhạc":"♫ Bật nhạc";button.setAttribute("aria-pressed",String(on));button.setAttribute("aria-label",on?"Tắt nhạc nền":"Bật nhạc nền");}
function removeUnlock(){document.removeEventListener("pointerdown",unlock);document.removeEventListener("keydown",unlock);}
function unlock(e){if(e.target instanceof Element&&e.target.closest(".music-toggle"))return;if(ready&&wantsMusic)tryPlay();}
async function tryPlay(){if(!ready||!wantsMusic)return;try{await audio.play();removeUnlock();}catch(e){update();}}
document.addEventListener("pointerdown",unlock,{passive:true});document.addEventListener("keydown",unlock);
async function load(){if(loading)return;loading=true;
try{const response=await fetch("audio/miracle-highlight.b64");if(!response.ok)throw Error("Download failed");const binary=atob((await response.text()).trim());const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));audio.src=URL.createObjectURL(new Blob([bytes],{type:"audio/mpeg"}));ready=true;button.disabled=false;update();tryPlay();}
catch(e){loading=false;button.disabled=false;button.textContent="♫ Tải lại nhạc";}}
button.addEventListener("click",()=>{if(!ready){button.disabled=true;load();return;}if(audio.paused){wantsMusic=true;tryPlay();}else{wantsMusic=false;audio.pause();removeUnlock();}});
audio.addEventListener("play",update);audio.addEventListener("pause",update);load();
})();