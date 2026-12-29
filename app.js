// Keep every answer in the source for visitors without scripts.
document.querySelectorAll('.panels').forEach((group,g)=>{
 const list=document.createElement('div'), items=[...group.children], mobile=matchMedia('(max-width: 760px)');
 list.className='tabs';group.prepend(list);
 const buttons=items.map((item,i)=>{
  let b=document.createElement('button');
  b.textContent=item.firstElementChild.textContent;b.id='tab'+g+'-'+i;item.id='answer'+g+'-'+i;
  b.setAttribute('aria-controls',item.id);item.setAttribute('aria-labelledby',b.id);
  b.onclick=()=>choose(i,true);
  b.onkeydown=e=>{
   if(mobile.matches)return;
   const next={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:items.length-1}[e.key];
   if(next!==undefined){e.preventDefault();choose((next+items.length)%items.length,true)}
  };return b
 });
 let active=0;
 function choose(i,click){
  active=mobile.matches&&active===i&&click?-1:i;
  items.forEach((item,j)=>{
   let open=active===j,b=buttons[j];item.hidden=!open;
   b.setAttribute(mobile.matches?'aria-expanded':'aria-selected',open);b.tabIndex=mobile.matches||open?0:-1;
  });
  if(click)buttons[i].focus();
  if(group.classList.contains('year')){
   const map=document.querySelector('.map');
   map.dataset.room=active;
   const season=['summer','academy','winter','spring'][active]||'academy';
   map.querySelector('img').src='/WD-Tech-SiteBuild-Draft/' + season + '.webp';
  }
  if(group.closest('.service') && active>=0){
   const shots=['cart','desk','team','academy','test','entry','display','cart'];
   const img=group.closest('.service').querySelector('img');
   img.alt='';img.src='/WD-Tech-SiteBuild-Draft/'+shots[active]+'.webp';
  }
 }
 function layout(){
  list.hidden=mobile.matches;list.role='tablist';list.setAttribute('aria-label',group.dataset.label);
  if(group.classList.contains('vertical'))list.setAttribute('aria-orientation','vertical');
  items.forEach((item,i)=>{
   let b=buttons[i];b.removeAttribute('aria-selected');b.removeAttribute('aria-expanded');
   if(mobile.matches)item.before(b);else list.append(b);
   b.role=mobile.matches?'button':'tab';item.role=mobile.matches?'region':'tabpanel';item.tabIndex=0;
  });choose(Math.max(0,active))
 }
 group.classList.add('ready');layout();mobile.addEventListener('change',layout)
});
const form=document.querySelector('form');
if(form){
 const n=new URLSearchParams(location.search).get('need');
 if(/^[0-5]$/.test(n)){form.querySelector('select').value='Business';form.querySelector('textarea').value=["Something is broken or slow", "Email, accounts and servers", "Network and Wi-Fi", "Cameras, door access and phones", "A website, printing or marketing", "All of it, under one contract"][n]}
 form.querySelector('button').disabled=false;
 form.onsubmit=e=>{e.preventDefault();form.querySelector('[role=status]').textContent='Form check complete. No request was sent. Call us to arrange your visit.'}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){let m=document.querySelector('.menu[open]');if(m){m.open=false;m.querySelector('summary').focus()}}})
document.addEventListener('click',e=>document.querySelectorAll('details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false}));
// The old site used hash links, which never reach HTTP redirect rules.
if(document.body.classList.contains('Home')){
 const legacy=new Map([['#education','schools'],['#about','about'],['#contact','contact'],['#business','business']]);
 const redirect=()=>{let path=legacy.get(location.hash);if(path)location.replace(document.querySelector('header nav a[href*="/'+path+'/"]').href)};
 redirect();window.addEventListener('hashchange',redirect)
}
