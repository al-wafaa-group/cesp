(function(){
var rows=[].slice.call(document.querySelectorAll('.motion-service'));
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
rows.forEach(function(row){
 var t=row.querySelector('.motion-service-trigger');
 t.addEventListener('click',function(){var next=!row.classList.contains('active');rows.forEach(function(o){o.classList.remove('active');o.querySelector('.motion-service-trigger').setAttribute('aria-expanded','false');o.querySelector('.motion-service-panel').hidden=true});if(next){row.classList.add('active');t.setAttribute('aria-expanded','true');row.querySelector('.motion-service-panel').hidden=false}});
 if(!calm&&matchMedia('(hover: hover) and (pointer: fine)').matches){
  t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--photo-x',((e.clientX-r.left)/r.width-.5)*26+'px');t.style.setProperty('--photo-y',((e.clientY-r.top)/r.height-.5)*18+'px')});
  t.addEventListener('pointerleave',function(){t.style.setProperty('--photo-x','0px');t.style.setProperty('--photo-y','0px')});
 }
});
[].slice.call(document.querySelectorAll('.service-enquiry')).forEach(function(a){a.addEventListener('click',function(){var s=document.querySelector('#quote select');[].forEach.call(s.options,function(o){if(o.text.toLowerCase()===a.dataset.service.toLowerCase())s.value=o.value})})});
})();
