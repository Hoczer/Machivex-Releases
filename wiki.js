'use strict';
(() => {
 const panel=document.querySelector('[data-wiki-search]'), q=document.getElementById('wiki-q'), counter=document.getElementById('wiki-count'), none=document.getElementById('wiki-empty');
 if(!panel||!q||!counter||!none)return;
 const items=[...document.querySelectorAll('[data-wiki-entry]')], groups=[...document.querySelectorAll('[data-wiki-group]')], lang=document.querySelector('[data-language]');
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
 const keys=items.map(x=>normalize(x.dataset.key||''));
 const show=()=>{const terms=normalize(q.value).trim().split(/\s+/).filter(Boolean);let n=0;
 items.forEach((art,i)=>{art.hidden=!terms.every(t=>keys[i].includes(t));if(!art.hidden)n++;});
 groups.forEach(g=>{g.hidden=!g.querySelector('[data-wiki-entry]:not([hidden])');});
 none.hidden=n!==0;counter.textContent=counter.dataset.label+': '+n;};
 let alternate=lang?.getAttribute('href');
 const anchor=()=>{let id='';try{id=decodeURIComponent(location.hash.slice(1));}catch{}
 const picked=document.getElementById(id);
 if(picked&&(picked.hidden||picked.closest('[data-wiki-group][hidden]'))){q.value='';show();picked.scrollIntoView();}
 if(lang&&alternate)lang.setAttribute('href',alternate+(picked?location.hash:''));};
 panel.hidden=false;q.addEventListener('input',show);window.addEventListener('hashchange',anchor);anchor();
})();
