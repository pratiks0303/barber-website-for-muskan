// Scroll-linked opening. Natural document scrolling remains available.
(() => {
  const scene=document.querySelector('.opening');
  const stage=scene?.querySelector('.opening-stage');
  if(!scene||!stage)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n)=>Math.max(0,Math.min(1,n));
  const ease=(n)=>{n=clamp(n);return n*n*(3-2*n);};
  let queued=false;
  function paint(){
    queued=false;
    if(motion.matches)return;
    const range=scene.offsetHeight-stage.offsetHeight;
    const p=clamp(-scene.getBoundingClientRect().top/Math.max(1,range));
    const cut=ease((p-.04)/.65), split=ease((p-.28)/.62);
    scene.classList.toggle('scrolling',p>.01);
    stage.style.setProperty('--progress',p);
    stage.style.setProperty('--split',split);
    stage.style.setProperty('--copy',1-ease(p/.28));
    stage.style.setProperty('--tool-y',(69-89*cut)+'%');
    stage.style.setProperty('--tool-opacity',1-ease((p-.67)/.18));
    stage.style.setProperty('--snip',(-15*(.5+.5*Math.sin(p*100)))+'deg');
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(paint);}}
  function configure(){scene.classList.toggle('enabled',!motion.matches);schedule();}
  scene.querySelector('.opening-scroll').addEventListener('click',()=>{
    if(motion.matches){document.querySelector('#work').scrollIntoView();return;}
    window.scrollTo({top:window.scrollY+scene.getBoundingClientRect().top+scene.offsetHeight-stage.offsetHeight,behavior:'smooth'});
  });
  scene.querySelector('.opening-skip').addEventListener('click',e=>{
    e.preventDefault();const work=document.querySelector('#work');work.scrollIntoView({behavior:'instant'});work.focus({preventScroll:true});
  });
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  motion.addEventListener('change',configure);
  configure();
})();
