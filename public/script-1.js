(function(){var d=document.documentElement,t0=Date.now();d.classList.add('loading');
function done(){setTimeout(function(){d.classList.remove('loading');var l=document.querySelector('.loader');if(l)l.classList.add('done')},Math.max(0,1900-(Date.now()-t0)))}
if(document.readyState==='complete')done();else addEventListener('load',done);setTimeout(done,5000)})();
