// Tour: each stop has its own camera angle and position.
(() => {
 const scene=document.querySelector('#work'), stage=scene?.querySelector('.portfolio-stage');
 if(!stage)return;
 const frames=[...scene.querySelectorAll('.frame')];
 const label=document.querySelector('#tour-label'), prev=document.querySelector('#tour-prev'),next=document.querySelector('#tour-next'),open=document.querySelector('#tour-open');
 const eligible=matchMedia('(min-width:1000px) and (min-height:650px) and (prefers-reduced-motion: no-preference)');
 // CSS world transforms approximate turning to each frame.
 const stops=[{x:0,z:0,a:0},{x:170,z:210,a:38},{x:180,z:300,a:28},{x:140,z:365,a:0},{x:-140,z:365,a:0},{x:-180,z:300,a:-28},{x:-170,z:210,a:-38}];
 let pending=false,active=0;
 const clamp=n=>Math.max(0,Math.min(1,n));
 function render(){
  pending=false;if(!eligible.matches)return;
  const range=Math.max(1,scene.offsetHeight-stage.offsetHeight);
  const p=clamp(-scene.getBoundingClientRect().top/range);
  const s=p*(stops.length-1),i=Math.min(stops.length-2,Math.floor(s)),t=s-i,e=t*t*(3-2*t);
  const a=stops[i],b=stops[i+1],mix=k=>a[k]+(b[k]-a[k])*e;
  stage.style.setProperty('--camera-x',mix('x')+'px');
  stage.style.setProperty('--camera-z',mix('z')+'px');
  stage.style.setProperty('--camera-turn',mix('a')+'deg');
  stage.style.setProperty('--wall-progress',p);
  stage.style.setProperty('--title-opacity',1-.85*clamp(p*4));
  active=Math.round(s);label.textContent=active===0?'Entrance':active+' / '+frames.length+' · '+frames[active-1].getAttribute('aria-label').replace('Explore ','');
  prev.disabled=active===0;next.textContent=active===frames.length?'Continue →':'Next →';open.disabled=active===0;
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
 function go(n){if(n>frames.length){document.querySelector('#consultation').scrollIntoView();return;}window.scrollTo({top:window.scrollY+scene.getBoundingClientRect().top+(scene.offsetHeight-stage.offsetHeight)*Math.max(0,n)/(stops.length-1),behavior:'smooth'});}
 prev.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));open.addEventListener('click',()=>frames[active-1]?.click());
 function configure(){scene.classList.toggle('room-enabled',eligible.matches);if(!eligible.matches)for(const k of ['--camera-x','--camera-z','--camera-turn','--wall-progress','--title-opacity'])stage.style.removeProperty(k);schedule();}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);eligible.addEventListener('change',configure);configure();
})();
