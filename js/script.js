(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
document.querySelectorAll('a[href^="tel:"]').forEach(function(a){
a.addEventListener('click',function(){var t=a.textContent,n='+27 64 225 0405';
try{navigator.clipboard.writeText(n).catch(function(){})}catch(e){}
a.textContent=n+' (copied)';setTimeout(function(){a.textContent=t},3000)})})
})();
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm)return;
var sc=document.getElementById('scene'),st=document.getElementById('stage');
if(sc&&st){sc.addEventListener('pointermove',function(e){var r=sc.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;st.style.setProperty('--ry',(x*40)+'deg');st.style.setProperty('--rx',(-y*40)+'deg')});sc.addEventListener('pointerleave',function(){st.style.setProperty('--ry','-14deg');st.style.setProperty('--rx','8deg')})}
document.querySelectorAll('.card').forEach(function(c){
c.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateY('+(x*12)+'deg) rotateX('+(-y*12)+'deg)'});
c.addEventListener('pointerleave',function(){c.style.transform=''})});
})();
