// Higgsfield MAGI-2 inserts (gv/): the gallery screen in m6 and the jet takeoff card in m9.
// Each clip is two stacked <image>s; the top one crossfades between neighbouring frames, so slowed footage stays smooth.
// Render page (#render*) reads gv/r (25 fps, full size); the published page reads gv/p (12.5 fps, smaller).
// GSEEK(t) waits until every frame set by the last GVF(t) has loaded, so renders never catch a blank image.
(function(){
const RENDER=location.hash.startsWith('#render');
const SUB=RENDER?'r':'p',FPS=RENDER?25:12.5,N={g6:RENDER?130:65,p9:RENDER?130:65};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const SRC=(k,i)=>`gv/${SUB}/${k}/f${String(i+1).padStart(4,'0')}.jpg`;
const PEND=[];
function put(el,s){if(el.__s===s)return;el.__s=s;
  PEND.push(new Promise(r=>{el.addEventListener('load',r,{once:true});el.addEventListener('error',r,{once:true});setTimeout(r,4000)}));
  el.setAttribute('href',s)}
function show(k,ct,a,b){const n=N[k],x=cl(ct*FPS,0,n-1),i=Math.floor(x),f=x-i;
  put(document.getElementById(a),SRC(k,i));put(document.getElementById(b),SRC(k,Math.min(n-1,i+1)));
  document.getElementById(b).setAttribute('opacity',f.toFixed(3))}
// gallery: creep through the dark opening, lights come on at "museum", then a slow walk to the end of the scene
function g6(t){const S=SA('m6')-.6,L=C('museum')-.15,E=C('sale')+1.6,ON=.76,END=5.15;
  const ct=t<L?ON*cl((t-S)/(L-S)):ON+(END-ON)*cl((t-L)/(E-L));show('g6',ct,'gv6a','gv6b')}
// jet: rolling, rotates on "plane", climbs out of the card
function p9(t){const ct=cl(t-(C('plane')-2.3),0,5.15);show('p9',ct,'gv9a','gv9b')}
window.GVF=function(t){
  if(t>SA('m6')-1.6&&t<SA('m7')+1.4)g6(t);
  if(t>SA('m9')-1.6&&t<SA('m10')+1.4)p9(t)};
window.GSEEK=function(){const ps=PEND.splice(0);return Promise.all(ps).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))};
})();
