// Local, preference-based inspiration. No face images or personal data collected.
(() => {
 const form=document.querySelector('#style-form'),results=document.querySelector('#style-results'),summary=document.querySelector('#style-summary');
 const ideas={short:[['Textured crop','Short layers and a textured finish.'],['Classic crew cut','A simple short shape with easy upkeep.']],medium:[['Side part','A versatile parting with a neat finish.'],['Textured layers','Movement and flexible styling.']],long:[['Long layers','Movement while keeping length.'],['Shoulder-length waves','A flowing, textured finish.']]};
 form.addEventListener('submit',e=>{
  e.preventDefault();const data=new FormData(form);const choices=[...ideas[data.get('length')]];
  if(data.get('beard')==='yes')choices.push(['Beard grooming','Discuss your preferred length and outline with Muskan.']);
  results.replaceChildren();for(const [name,desc] of choices){const card=document.createElement('article');card.className='style-result';const h=document.createElement('h3'),p=document.createElement('p');h.textContent=name;p.textContent=desc;card.append(h,p);results.append(card);}
  summary.textContent='Ideas based on your chosen length and styling routine ('+data.get('routine')+'). These are optional starting points, not a judgement of your appearance.';
  document.querySelector('#recommendations').scrollIntoView();document.querySelector('#recommendations').focus({preventScroll:true});
 });
})();
