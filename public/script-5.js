(function(){
if(!document.documentElement.classList.contains('js'))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('shown');
 var g=el.querySelector('.gauge');if(!g)return;var end=+g.dataset.n,t0=null;requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min((t-t0)/1700,1),v=end*(1-Math.pow(1-p,3));g.style.setProperty('--p',v);g.firstElementChild.textContent=Math.round(v)+'%';if(p<1)requestAnimationFrame(f)})})},{threshold:.2});
[].forEach.call(document.querySelectorAll('.pop'),function(el){io.observe(el)});
})();
