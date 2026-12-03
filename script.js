// Replace these sample collection names and paths with your own portfolio.
const collections = [
 {title:'Signature cuts',slug:'signature-cuts'},
 {title:'Fades & texture',slug:'fades'},
 {title:'Long hair & layers',slug:'layers'},
 {title:'Colour & finish',slug:'colour'},
 {title:'Beard grooming',slug:'beards'},
 {title:'Behind the chair',slug:'studio'}
].map(c=>({...c,cover:'assets/works/'+c.slug+'/cover.jpg',items:[{type:'image',src:'assets/works/'+c.slug+'/photo-01.jpg'},{type:'image',src:'assets/works/'+c.slug+'/photo-02.jpg'},{type:'video',src:'assets/works/'+c.slug+'/video-01.mp4'}]}));
const wall=document.querySelector('#wall'), gallery=document.querySelector('#gallery'), media=document.querySelector('#media');
let activeFrame;
function missing(src){const p=document.createElement('p');p.className='missing';p.textContent='Media placeholder: '+src;return p;}
collections.forEach((c,i)=>{
 const button=document.createElement('button');button.className='frame';button.type='button';button.setAttribute('aria-label','Explore '+c.title);
 const cover=document.createElement('span');cover.className='cover';
 const placeholder=document.createElement('span');placeholder.className='placeholder';placeholder.textContent='Portfolio '+String(i+1).padStart(2,'0');cover.append(placeholder);
 const img=document.createElement('img');img.alt='';img.loading='lazy';img.addEventListener('error',()=>img.remove());img.src=c.cover;cover.append(img);
 const label=document.createElement('span');label.className='label';label.textContent=c.title;const arrow=document.createElement('small');arrow.textContent='↗';label.append(arrow);
 button.append(cover,label);wall.append(button);button.addEventListener('click',()=>{activeFrame=button;openCollection(c);});
});
function openCollection(c){
 document.querySelector('#gallery-title').textContent=c.title;media.replaceChildren();
 c.items.forEach((item,i)=>{const figure=document.createElement('figure');const el=document.createElement(item.type==='video'?'video':'img');if(item.type==='video'){el.controls=true;el.preload='none';el.playsInline=true;}else{el.alt=c.title+' — photo '+(i+1);el.loading='lazy';}
 el.addEventListener('error',()=>el.replaceWith(missing(item.src)),{once:true});el.src=item.src;const caption=document.createElement('figcaption');caption.textContent=item.type==='video'?'Studio film':'Portfolio photograph';figure.append(el,caption);media.append(figure);});
 gallery.showModal();document.querySelector('#close').focus();
}
document.querySelector('#close').addEventListener('click',()=>gallery.close());
gallery.addEventListener('click',e=>{if(e.target===gallery){const r=gallery.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gallery.close();}});
gallery.addEventListener('close',()=>{media.querySelectorAll('video').forEach(v=>v.pause());media.replaceChildren();activeFrame?.focus();});
