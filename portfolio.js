// Scroll-driven camera push into the portfolio wall, with natural scrolling.
(() => {
 const scene=document.querySelector('#work'), stage=scene?.querySelector('.portfolio-stage');
 if(!scene||!stage)return;
 const eligible=matchMedia('(min-width:901px) and (min-height:651px) and (prefers-reduced-motion: no-preference)');
 let pending=false;
 const clamp=n=>Math.max(0,Math.min(1,n));
 function render(){
  pending=false;
  if(!eligible.matches)return;
  const range=scene.offsetHeight-stage.offsetHeight;
  const p=clamp(-scene.getBoundingClientRect().top/Math.max(1,range));
  const e=p*p*(3-2*p);
  stage.style.setProperty('--wall-progress',p);
  stage.style.setProperty('--wall-scale',.82+.29*e);
  stage.style.setProperty('--title-y',(-20*e)+'px');
  stage.style.setProperty('--title-opacity',1-.72*e);
  stage.style.setProperty('--light',.65+.35*e);
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
 function configure(){
  scene.classList.toggle('zoom-enabled',eligible.matches);
  if(!eligible.matches)for(const key of ['--wall-progress','--wall-scale','--title-y','--title-opacity','--light'])stage.style.removeProperty(key);
  schedule();
 }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 eligible.addEventListener('change',configure);
 configure();
})();
