(()=>{
'use strict';
const root=document.documentElement, buttons=[...document.querySelectorAll('[data-theme]')], media=matchMedia('(prefers-color-scheme: light)');
let choice='dark';try{choice=localStorage.getItem('av-hub-theme')||'dark'}catch{}
if(!['light','dark','system'].includes(choice))choice='dark';
function apply(){root.dataset.theme=choice==='system'?(media.matches?'light':'dark'):choice;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===choice)))}
buttons.forEach(b=>b.addEventListener('click',()=>{choice=b.dataset.theme;try{localStorage.setItem('av-hub-theme',choice)}catch{}apply()}));media.addEventListener('change',apply);apply();
const badge=document.getElementById('kick-state');
async function kickStatus(){try{const r=await fetch('/api/kick',{signal:AbortSignal.timeout(10000)});const x=await r.json();if(!r.ok||x.ok!==true||typeof x.isLive!=='boolean')throw Error();badge.dataset.online=String(x.isLive);badge.textContent=x.isLive?(Number.isSafeInteger(x.viewers)?'LIVE · '+new Intl.NumberFormat('en-IN').format(x.viewers):'LIVE'):'OFFLINE';badge.hidden=false}catch{badge.hidden=true}}
kickStatus();setInterval(()=>{if(!document.hidden)kickStatus()},60000);
})();
