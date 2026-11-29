(() => {
  const c=window.RELIEFCAM_SITE;
  if(!c || !/^[\w.-]+\/[\w.-]+$/.test(c.repository) || c.repository.includes('..')) return;
  const base='https://github.com/'+c.repository;
  const pl=document.documentElement.lang==='pl';
  if(c.published && /^v\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(c.tag)) {
    document.querySelectorAll('[data-asset]').forEach(el=>{
      const name=c.assets[el.dataset.asset];
      if(typeof name!=='string'||!/^[\w.-]+$/.test(name)) return;
      const a=document.createElement('a');a.className='btn';a.href=base+'/releases/download/'+encodeURIComponent(c.tag)+'/'+encodeURIComponent(name);a.textContent=el.dataset.label;el.replaceWith(a);
    });
    document.querySelectorAll('[data-release]').forEach(el=>{el.href=base+'/releases/tag/'+encodeURIComponent(c.tag);el.hidden=false;});
    document.querySelectorAll('[data-status]').forEach(el=>el.textContent=pl?'Publiczna beta · '+c.tag:'Public beta · '+c.tag);
    document.querySelectorAll('[data-pending]').forEach(el=>el.hidden=true);
  }
  if(c.issuesEnabled)document.querySelectorAll('[data-issues]').forEach(el=>{el.href=base+'/issues/new/choose';el.hidden=false;});
  if(/^https:\/\/ko-fi\.com\/[a-zA-Z0-9_-]+\/?$/.test(c.supportUrl))document.querySelectorAll('[data-support]').forEach(el=>{el.href=c.supportUrl;el.hidden=false;});
})();
