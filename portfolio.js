// Move the virtual camera along the room's depth axis as the visitor scrolls.
(() => {
 const scene=document.querySelector('#work'),stage=scene?.querySelector('.portfolio-stage');
 if(!stage)return;
 const eligible=matchMedia('(min-width:1000px) and (min-height:650px) and (prefers-reduced-motion: no-preference)');
 let queued=false;
 const clamp=n=>Math.max(0,Math.min(1,n));
 function render(){
  queued=false;
  if(!eligible.matches)return;
  const range=scene.offsetHeight-stage.offsetHeight;
  const p=clamp(-scene.getBoundingClientRect().top/Math.max(1,range));
  const e=p*p*(3-2*p);
  stage.style.setProperty('--wall-progress',p);
  stage.style.setProperty('--camera-z',(e*285)+'px');
  stage.style.setProperty('--title-opacity',1-.78*e);
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(render)}}
 function configure(){
  scene.classList.toggle('room-enabled',eligible.matches);
  if(!eligible.matches)for(const key of ['--wall-progress','--camera-z','--title-opacity'])stage.style.removeProperty(key);
  schedule();
 }
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 eligible.addEventListener('change',configure);configure();
})();
