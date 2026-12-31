(function(){
var sec=document.querySelector('#products'),slides=[].slice.call(sec.querySelectorAll('.slidep')),bar=sec.querySelector('.pbar i'),imgs=[].slice.call(document.querySelectorAll('.collage img')),cur=0,wait=false;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
function draw(){wait=false;
 if(!calm)imgs.forEach(function(m){var b=m.parentNode.getBoundingClientRect();m.style.translate='0 '+((b.top+b.height/2-innerHeight/2)*+m.dataset.speed)+'px'});
}
function ask(){if(!wait){wait=true;requestAnimationFrame(draw)}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw();
})();
