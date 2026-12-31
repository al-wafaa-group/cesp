(function(){var c=document.querySelector('#image-counter'),d=document.createElement('span');d.className='dots';d.setAttribute('aria-hidden','true');
var n=document.querySelectorAll('.product-card').length;for(var i=0;i<n;i++)d.appendChild(document.createElement('i'));c.parentNode.appendChild(d);
function set(){var k=parseInt(c.textContent,10)-1;[].forEach.call(d.children,function(e,j){e.classList.toggle('on',j===k)})}
new MutationObserver(set).observe(c,{childList:true});set()})();
