// Scroll-driven gallery camera. CSS perspective camera sits at z=1000.
(() => {
  const scene = document.querySelector('#work');
  const stage = scene?.querySelector('.portfolio-stage');
  if (!stage) return;
  const frames = [...scene.querySelectorAll('.frame')];
  const label = document.querySelector('#tour-label');
  const prev = document.querySelector('#tour-prev');
  const next = document.querySelector('#tour-next');
  const open = document.querySelector('#tour-open');
  const eligible = matchMedia('(min-width: 760px) and (min-height: 440px) and (prefers-reduced-motion: no-preference)');
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => { n = clamp(n); return n*n*(3-2*n); };
  // World coordinates of the existing six wall-mounted frames.
  const artwork = [
    { x: -500, z: 80, yaw: -90 },
    { x: -500, z: -260, yaw: -90 },
    { x: -210, z: -548, yaw: 0 },
    { x: 210, z: -548, yaw: 0 },
    { x: 500, z: -260, yaw: 90 },
    { x: 500, z: 80, yaw: 90 }
  ];
  const stops = [{ x: 0, z: 690, yaw: 0 }];
  let queued = false, active = 0;
  function rebuild() {
    // Distance adapts to viewport; each artwork is centered and fills the view.
    const d = Math.max(320, Math.min(410, 280000 / stage.clientHeight));
    stops.splice(1);
    artwork.slice(0, frames.length).forEach(a => {
      const rad = a.yaw * Math.PI / 180;
      stops.push({ x: a.x - Math.sin(rad)*d, z: a.z + Math.cos(rad)*d, yaw: a.yaw });
    });
  }
  function render() {
    queued = false;
    if (!eligible.matches || !frames.length) return;
    const range = Math.max(1, scene.offsetHeight - stage.offsetHeight);
    const p = clamp(-scene.getBoundingClientRect().top / range);
    const s = p * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(s));
    // Move in the middle of each segment; pause at the artwork at either end.
    const t = smooth((s-i-.12)/.68);
    const a = stops[i], b = stops[i+1];
    const mix = k => a[k] + (b[k]-a[k])*t;
    // Inverse camera transform, then offset to CSS perspective eye.
    stage.style.setProperty('--camera-x', -mix('x')+'px');
    stage.style.setProperty('--camera-z', -mix('z')+'px');
    stage.style.setProperty('--camera-turn', mix('yaw')+'deg');
    stage.style.setProperty('--wall-progress', p);
    stage.style.setProperty('--title-opacity', 1-smooth(s));
    const n = Math.round(s);
    if (n !== active || label.textContent === 'Entrance') {
      active = n;
      label.textContent = n === 0 ? 'Entrance' : n+' / '+frames.length+' · '+frames[n-1].getAttribute('aria-label').replace('Explore ','');
      prev.disabled = n===0;
      next.textContent = n===frames.length ? 'Take a seat →' : 'Next →';
      open.disabled = n===0;
      frames.forEach((frame,j) => { frame.classList.toggle('tour-active',j===n-1); frame.tabIndex = n===0 || j===n-1 ? 0 : -1; });
    }
  }
  function schedule() { if (!queued) { queued=true; requestAnimationFrame(render); } }
  function go(n) {
    if(n>frames.length) { document.querySelector('#consultation').scrollIntoView({behavior:'smooth'}); return; }
    const start = window.scrollY + scene.getBoundingClientRect().top;
    window.scrollTo({top:start+(scene.offsetHeight-stage.offsetHeight)*Math.max(0,n)/(stops.length-1),behavior:'smooth'});
  }
  prev.addEventListener('click',()=>go(active-1));
  next.addEventListener('click',()=>go(active+1));
  open.addEventListener('click',()=>frames[active-1]?.click());
  function configure() {
    scene.classList.toggle('room-enabled',eligible.matches);
    if (!eligible.matches) {
      frames.forEach(frame=>{frame.tabIndex=0;frame.classList.remove('tour-active');});
      for(const key of ['--camera-x','--camera-z','--camera-turn','--wall-progress','--title-opacity']) stage.style.removeProperty(key);
    }
    active=-1; rebuild(); schedule();
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',configure);
  eligible.addEventListener('change',configure);
  configure();
})();
