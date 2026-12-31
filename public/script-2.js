(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s){return [].slice.call(document.querySelectorAll(s))};
var slides=$('.slide'),dots=document.querySelector('.dots'),cur=0,timer;

// Each slide owns its headline, description and call-to-action.
var bannerCopy=[
  ['Your Professional Power Saving Partner','Industrial <em>LED lighting</em> specialists in the UAE','LED lighting that reduces energy use, improves safety and creates a more productive working environment.','Book a Free Site Survey','View Products'],
  ["LED Explosion Proof Light","LED <em>Explosion Proof</em> Light","LED lighting solutions for demanding industrial and hazardous-area applications.","Explore Products","Get a Quote"],
  ["LED Outdoor Lighting","Street and <em>garden lighting</em>","Illuminate roads, parking areas, gardens and pathways with energy-efficient LED lighting.","Explore Outdoor Lighting","View Projects"],
  ['Sports & Stadium Lighting','<em>Sports lighting</em> built for performance','Bring clear, consistent illumination to sports grounds and recreational facilities.','Explore Sports Lighting','Discuss Your Project'],
  ['Local Warehouse in the UAE','LED lighting from our <em>local warehouse</em>','Our warehouse in Sharjah stocks LED lighting solutions for prompt delivery across the UAE.','Explore Products','Get a Quote']
];
var bannerText=document.querySelector('.hero .wrap'),tag=bannerText.querySelector('.tag'),heading=bannerText.querySelector('h1'),description=bannerText.querySelector('p'),buttons=bannerText.querySelectorAll('.actions a');
var destinations=[['#quote','#products'],['#products','#quote'],['#products','#gallery'],['#products','#quote'],['#products','#quote']];
function syncBanner(i,animate){
  var copy=bannerCopy[i];
  if(!copy)return;
  tag.textContent=copy[0];heading.innerHTML=copy[1];description.textContent=copy[2];
  buttons.forEach(function(b,j){b.textContent=copy[3+j];b.setAttribute('href',destinations[i][j])});
  if(animate&&!calm&&heading.animate){
    [tag,heading,description,bannerText.querySelector('.actions')].forEach(function(el){
      el.animate([{opacity:0},{opacity:1}],{duration:550,easing:'ease-out'});
    });
  }
}

function show(n){slides[cur].classList.remove('on');dots.children[cur].classList.remove('on');cur=n%slides.length;slides[cur].classList.add('on');dots.children[cur].classList.add('on');syncBanner(cur,true)}
function play(){clearInterval(timer);if(!calm)timer=setInterval(function(){show(cur+1)},6000)}
slides.forEach(function(s,i){var b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));if(!i)b.className='on';b.onclick=function(){show(i);play()};dots.appendChild(b)});
syncBanner(0,false);
play();
var track=document.querySelector('.track');track.innerHTML+=track.innerHTML;
function count(el){var end=parseInt(el.textContent,10),t0=null;requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(f)})}
if('IntersectionObserver' in window && !calm){
  document.documentElement.classList.add('js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');$('b').filter(function(b){return e.target.contains(b)&&/%$/.test(b.textContent)}).forEach(count);io.unobserve(e.target)})},{threshold:.15});
  $('h2,.lead,.card,.svc,.case,.fig,.chips span,.gallery>div,form,.strip span,.strip img').forEach(function(el){el.classList.add('rv');el.style.transitionDelay=([].indexOf.call(el.parentNode.children,el)%4)*0.12+'s';io.observe(el)});
  /* drop the stagger once shown so hover stays instant */
  document.addEventListener('transitionend',function(e){if(e.target.classList&&e.target.classList.contains('in'))e.target.style.transitionDelay='0s'});
}
var head=document.querySelector('header'),bar=document.querySelector('.progress'),hero=document.querySelector('.slides');
addEventListener('scroll',function(){var y=scrollY,max=document.documentElement.scrollHeight-innerHeight;head.classList.toggle('small',y>40);bar.style.transform='scaleX('+(max?y/max:0)+')';if(!calm&&y<innerHeight)hero.style.transform='translateY('+y*0.35+'px)'},{passive:true});
})();
