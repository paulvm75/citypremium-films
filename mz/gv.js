// Higgsfield MAGI-2 inserts (gv/): the gallery screen in m6 and the jet takeoff card in m9.
// Each clip is two stacked <image>s; the top one crossfades between neighbouring frames, so slowed footage stays smooth.
// Render page (#render*) reads gv/r (25 fps, full size); the published page reads gv/p (12.5 fps, smaller).
// GSEEK(t) waits until every frame set by the last GVF(t) has loaded, so renders never catch a blank image.
(function(){
const RENDER=location.hash.startsWith('#render');
const SUB=RENDER?'r':'p',FPS=RENDER?25:12.5,N={g6:RENDER?130:65,p9:RENDER?130:65,p9f:RENDER?130:65},CF={p9c:[143,24],p9s:[424,72]};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const SRC=(k,i)=>`gv/${SUB}/${k}/f${String(i+1).padStart(4,'0')}.jpg`;
const PEND=[];
function put(el,s){if(el.__s===s)return;el.__s=s;
  PEND.push(new Promise(r=>{el.addEventListener('load',r,{once:true});el.addEventListener('error',r,{once:true});setTimeout(r,4000)}));
  el.setAttribute(el.tagName==='IMG'?'src':'href',s)}
function show(k,ct,a,b){const n=CF[k]?CF[k][0]:N[k],x=cl(ct*(CF[k]?CF[k][1]:FPS),0,n-1),i=Math.floor(x),f=x-i;
  put(document.getElementById(a),SRC(k,i));put(document.getElementById(b),SRC(k,Math.min(n-1,i+1)));
  const eb=document.getElementById(b);if(eb.tagName==='IMG')eb.style.opacity=f.toFixed(3);else eb.setAttribute('opacity',f.toFixed(3))}
// gallery: creep through the dark opening, lights come on at "museum", then a slow walk to the end of the scene
function g6(t){const S=SA('m6')-.6,L=C('museum')-.15,E=C('sale')+1.6,ON=.76,END=5.15;
  const ct=t<L?ON*cl((t-S)/(L-S)):ON+(END-ON)*cl((t-L)/(E-L));show('g6',ct,'gv6a','gv6b')}
// jet (m9, 1:12): a smooth 24 fps takeoff (MAGI-2, padded duplicates removed) fills the frame behind the words.
// It rises in softly as the scene opens, the jet rotates on "plane", then it melts into the navy from the bottom up
// as the week is remembered. 9:16 shows it as a feathered full-width 16:9 band, never an upscaled crop.
// Render page: crossfaded JPEG frames; published page: a <video> kept in sync with film time.
let LT=-9;
// clip time for film time t: real speed through the takeoff and climb; only once it starts to bank (plane+2.05 s)
// does it ease to 0.6x, so the turn is still on screen when the ribbon flies over it. Rate and integral are analytic.
const JR0=.6,JD=.8,JK=2.05;
function jetRate(t){const u=cl((t-(C('plane')+JK))/JD);return 1-(1-JR0)*u*u*(3-2*u)}
function jetCT(t){const T1=C('plane')+JK,ct1=2.55+JK;if(t<=T1)return ct1+(t-T1);const u=cl((t-T1)/JD);
  const ramp=JD*(u-(1-JR0)*(u*u*u-u*u*u*u/2));return ct1+ramp+(t>T1+JD?(t-T1-JD)*JR0:0)}
function p9(t){const L=document.getElementById('gvL'),F=document.getElementById('film');if(!L||!F)return;
  const A0=SA('m9')+.2,A1=A0+1.3,X0=C('brand#3')-1.15,X1=C('brand#3')-.2;
  if(t<A0||t>X1){{const rd=document.getElementById('road');if(rd&&rd.style.opacity)rd.style.opacity=''}L.style.visibility='hidden';const v=document.getElementById('gvLv');if(v&&!v.paused)v.pause();LT=t;return}
  const fr=F.getBoundingClientRect(),W=fr.width,H=fr.height,port=H>W;
  const r=port?[0,H*.6-W*9/32,W,W*9/16]:[0,0,W,H];
  const a=sio((t-A0)/(A1-A0)),x=sio((t-X0)/(X1-X0)),ct=cl(jetCT(t),0,5.85);
  {const rd=document.getElementById('road');if(rd)rd.style.opacity=(1-.75*a*(1-x)).toFixed(3)}
  L.style.visibility='visible';L.style.left=r[0]+'px';L.style.top=r[1]+'px';L.style.width=r[2]+'px';L.style.height=r[3]+'px';L.style.borderRadius='0';
  L.style.opacity=(a*(1-.6*x)).toFixed(3);
  // melt: a soft edge sweeps up through the frame; 9:16 keeps feathered top and bottom edges
  const p=-30+150*x,ft=port?48:0,fb=port?30:0;
  const m=`linear-gradient(to top,transparent ${p.toFixed(1)}%,#000 ${(p+30).toFixed(1)}%)`+','+`linear-gradient(to bottom,transparent 0%,#000 ${ft}%,#000 ${100-fb}%,transparent 100%)`;
  L.style.webkitMaskImage=m;L.style.maskImage=m;L.style.webkitMaskComposite='source-in';L.style.maskComposite='intersect';
  const sc=1.06-.06*a+.04*x,tf=`scale(${sc.toFixed(4)})`;
  for(const id of ['gvLa','gvLb'])document.getElementById(id).style.display=RENDER?'':'none';{const v=document.getElementById('gvLv');if(v)v.style.display=RENDER?'none':''}
  const g=document.getElementById('gvLg');if(g)g.style.opacity=port?0:1;
  if(RENDER){for(const id of ['gvLa','gvLb']){const e=document.getElementById(id);e.style.objectPosition='50% 50%';e.style.transform=tf}show('p9s',ct,'gvLa','gvLb')}
  else{const v=document.getElementById('gvLv');if(!v)return;v.style.transform=tf;v.playbackRate=1.05*jetRate(t);
    const playing=t>LT&&t-LT<.25;LT=t;
    if(Math.abs(v.currentTime-ct)>(playing?.2:.04))try{v.currentTime=ct}catch(e){}
    if(playing&&v.paused)v.play().catch(()=>{});if(!playing&&!v.paused)v.pause()}}
window.GVF=function(t){
  if(t>SA('m6')-1.6&&t<SA('m7')+1.4)g6(t);
  if(t>SA('m9')-1.6&&t<SA('m10')+1.4)queueMicrotask(()=>p9(t));else{const L=document.getElementById('gvL');if(L)L.style.visibility='hidden'}};
window.GSEEK=function(){const ps=PEND.splice(0);return Promise.all(ps).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))};
})();
