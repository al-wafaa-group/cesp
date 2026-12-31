(function(){
if(!document.documentElement.classList.contains('js'))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('go');io.unobserve(el);
var b=el.querySelector('b[data-n]'),end=+b.dataset.n,t0=null;requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min((t-t0)/1600,1);b.textContent=Math.round(end*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(f)})})},{threshold:.25});
[].forEach.call(document.querySelectorAll('.cs-an'),function(el){io.observe(el)});
})();
