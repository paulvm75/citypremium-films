// Higgsfield MAGI-2 inserts (gv/): the gallery screen in m6 and the jet takeoff card in m9.
// Each clip is two stacked <image>s; the top one crossfades between neighbouring frames, so slowed footage stays smooth.
// Render page (#render*) reads gv/r (25 fps, full size); the published page reads gv/p (12.5 fps, smaller).
// GSEEK(t) waits until every frame set by the last GVF(t) has loaded, so renders never catch a blank image.
(function(){
const RENDER=location.hash.startsWith('#render');
const SUB=RENDER?'r':'p',FPS=RENDER?25:12.5,N={g6:RENDER?130:65,p9:RENDER?130:65,p9f:RENDER?130:65};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const SRC=(k,i)=>`gv/${SUB}/${k}/f${String(i+1).padStart(4,'0')}.jpg`;
const PEND=[];
function put(el,s){if(el.__s===s)return;el.__s=s;
  PEND.push(new Promise(r=>{el.addEventListener('load',r,{once:true});el.addEventListener('error',r,{once:true});setTimeout(r,4000)}));
  el.setAttribute(el.tagName==='IMG'?'src':'href',s)}
function show(k,ct,a,b){const n=N[k],x=cl(ct*FPS,0,n-1),i=Math.floor(x),f=x-i;
  put(document.getElementById(a),SRC(k,i));put(document.getElementById(b),SRC(k,Math.min(n-1,i+1)));
  const eb=document.getElementById(b);if(eb.tagName==='IMG')eb.style.opacity=f.toFixed(3);else eb.setAttribute('opacity',f.toFixed(3))}
// gallery: creep through the dark opening, lights come on at "museum", then a slow walk to the end of the scene
function g6(t){const S=SA('m6')-.6,L=C('museum')-.15,E=C('sale')+1.6,ON=.76,END=5.15;
  const ct=t<L?ON*cl((t-S)/(L-S)):ON+(END-ON)*cl((t-L)/(E-L));show('g6',ct,'gv6a','gv6b')}
// jet (m9): the footage starts inside the card, grows out of it on "drives" and melts into the background,
// the jet lifts off on "plane" full size, then the footage dissolves into the navy as the week is remembered.
// Screen-space layer #gvL (between the world and the text), placed from the card's on-screen rect.
const eio=x=>{x=cl(x);return x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2},sio=x=>{x=cl(x);return .5-.5*Math.cos(Math.PI*x)};
const mix=(a,b,k)=>a+(b-a)*k;
function p9(t){const L=document.getElementById('gvL'),F=document.getElementById('film');if(!L||!F)return;
  const ct=cl(t-(C('plane')-2.3),0,5.15);
  const E0=C('drives')-.35,E1=E0+1.15,X0=C('remember#1')-.4,X1=X0+1.1;
  const card=document.getElementById('ap9r'),fr=F.getBoundingClientRect(),W=fr.width,H=fr.height;
  const ap=+gsap.getProperty('#ap9','opacity');
  if(t<SA('m9')-.2||t>X1||(!card)){L.style.visibility='hidden';return}
  const c=card.getBoundingClientRect(),cr=[c.left-fr.left,c.top-fr.top,c.width,c.height],k=eio((t-E0)/(E1-E0));
  const port=H>W,tg=port?[0,H*.56-W/2,W,W]:[W-H*1.02,-H*.01,H*1.02,H*1.02];
  const r=cr.map((v,i)=>mix(v,tg[i],k)),sc=c.width/860;
  const x=sio((t-X0)/(X1-X0));
  L.style.visibility='visible';
  L.style.left=r[0]+'px';L.style.top=r[1]+'px';L.style.width=r[2]+'px';L.style.height=r[3]+'px';
  L.style.borderRadius=(28*sc*(1-k))+'px';
  L.style.opacity=(t<E0?ap:1)*(1-x);
  // feathers in % of the layer: none on the card, wide on the side that meets the text, soft elsewhere; they widen as it melts away
  const fl=port?0:mix(0,46,k)+18*x,fr_=port?0:mix(0,4,k)+6*x,ft=port?mix(0,20,k)+10*x:mix(0,10,k)+14*x,fb=port?mix(0,24,k)+10*x:mix(0,14,k)+10*x;
  const g=(d,a,b)=>`linear-gradient(${d},transparent 0%,#000 ${a}%,#000 ${100-b}%,transparent 100%)`;
  const m=g('to right',fl,fr_)+','+g('to bottom',ft,fb);
  L.style.webkitMaskImage=m;L.style.maskImage=m;L.style.webkitMaskComposite='source-in';L.style.maskComposite='intersect';
  // framing: the card shows the runway band, the full layer shows the whole shot with a slow push
  const pos=`50% ${mix(62,50,k).toFixed(2)}%`,push=1+.07*sio((t-E0)/(X1-E0))+.03*x;
  for(const id of ['gvLa','gvLb']){const e=document.getElementById(id);e.style.objectPosition=pos;e.style.transform=`scale(${push.toFixed(4)}) translateY(${(-2*x).toFixed(2)}%)`}
  show('p9f',ct,'gvLa','gvLb')}
window.GVF=function(t){
  if(t>SA('m6')-1.6&&t<SA('m7')+1.4)g6(t);
  if(t>SA('m9')-1.6&&t<SA('m10')+1.4)queueMicrotask(()=>p9(t));else{const L=document.getElementById('gvL');if(L)L.style.visibility='hidden'}};
window.GSEEK=function(){const ps=PEND.splice(0);return Promise.all(ps).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))};
})();
