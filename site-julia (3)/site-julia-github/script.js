
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;io.unobserve(t);if(!rm&&t.closest('.hero'))setTimeout(()=>t.classList.add('in'),1700);else t.classList.add('in')}}),{threshold:.12});
document.querySelectorAll('.rv,.rp,.mask,.face,.car').forEach(el=>io.observe(el));
const ps=[...document.querySelectorAll('[data-p]')],bar=document.getElementById('bar');let busy=0;
function tick(){busy=0;const h=innerHeight;ps.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const k=(r.top+r.height/2-h/2)/h;el.style.transform='translate3d(0,'+(rm?0:k*el.dataset.p)+'px,0) scale(1.15)'});bar.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-h))+')'}
addEventListener('scroll',()=>{if(!busy){busy=1;requestAnimationFrame(tick)}},{passive:true});addEventListener('resize',tick);tick();
const nb=document.querySelector('[data-n]');if(nb&&!rm){const io2=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io2.disconnect();let i=0;const t=setInterval(()=>{nb.textContent=++i;if(i>=6)clearInterval(t)},140)});nb.textContent='0';io2.observe(nb)}
const car=document.getElementById('car');let dn=0,sx=0,sl=0,mv=0;
car.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=1;mv=0;sx=e.clientX;sl=car.scrollLeft;car.classList.add('drag')});
addEventListener('pointermove',e=>{if(!dn)return;mv=Math.abs(e.clientX-sx);car.scrollLeft=sl-(e.clientX-sx)});
addEventListener('pointerup',()=>{dn=0;car.classList.remove('drag')});
const lb=document.getElementById('lb'),li=lb.querySelector('img'),all=[...document.querySelectorAll('[data-lb]')];let cur=0;
function show(i){cur=(i+all.length)%all.length;li.src=all[cur].src;li.alt=all[cur].alt;lb.classList.add('on')}
all.forEach((im,i)=>im.addEventListener('click',()=>{if(mv<6)show(i)}));
lb.addEventListener('click',()=>lb.classList.remove('on'));
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});

document.querySelectorAll('.hero h1 .mask>span').forEach(s=>{const t=s.textContent;s.textContent='';[...t].forEach((c,i)=>{const e=document.createElement('i');e.textContent=c===' '?'\u00a0':c;e.style.transitionDelay=(.25+i*.045)+'s';s.appendChild(e)})});
const hs=document.getElementById('curtas'),trk=document.getElementById('trk'),cnt=document.getElementById('cnt'),N=trk.querySelectorAll("img").length;
const pin=()=>matchMedia('(min-width:861px)').matches&&!rm;
function hsz(){if(!pin()){hs.style.height='';trk.style.transform='';return}hs.style.height=(trk.scrollWidth-innerWidth+innerHeight)+'px'}
function hsc(){if(!pin())return;const r=hs.getBoundingClientRect(),m=hs.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/m));trk.style.transform='translate3d('+(-p*(trk.scrollWidth-innerWidth))+'px,0,0)';cnt.textContent=String(1+Math.round(p*(N-1))).padStart(2,'0')+' / '+String(N).padStart(2,'0');trk.querySelectorAll('img').forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.transform='translate3d('+(-(r.left+r.width/2-innerWidth/2)*.07)+'px,0,0) scale(1.15)'})}
addEventListener('scroll',hsc,{passive:true});addEventListener('resize',()=>{hsz();hsc()});addEventListener('load',()=>{hsz();hsc()});hsz();hsc();
if(matchMedia('(hover:hover)').matches&&!rm){const c=document.getElementById('cur');let x=0,y=0,cx=0,cy=0;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on');c.classList.toggle('big',!!e.target.closest('[data-lb]'))});(function l(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(l)})()}
if(!rm)document.querySelectorAll('.vc,.card').forEach(v=>{v.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||dn)return;const r=v.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;v.style.transform='perspective(800px) rotateY('+a*10+'deg) rotateX('+(-b*10)+'deg) translateY(-10px)'});v.addEventListener('pointerleave',()=>{v.style.transform=''})});

function splitW(el){const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);let i=0;ns.forEach(n=>{const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const s=document.createElement('span');s.className='w';s.textContent=p;s.style.transitionDelay=(Math.min(i++,40)*.03)+'s';f.appendChild(s)});n.replaceWith(f)})}
if(!rm)document.querySelectorAll('.about p,.hero .tag,.vids .intro p,.fh p,.hh p,.big,.card p,.pr li,.row,.stats span,.exp .eh p').forEach(splitW);

[...car.children].forEach((v,i)=>v.style.setProperty('--i',i));
const navA=[...document.querySelectorAll('nav a')];
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('header[id],section[id]').forEach(s=>sio.observe(s));
if(!rm&&matchMedia('(hover:hover)').matches){
 document.querySelectorAll('.ct li a,nav a').forEach(a=>{a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=a.getBoundingClientRect();a.style.transform='translate3d('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.4)+'px,0)'});a.addEventListener('pointerleave',()=>{a.style.transform=''})})
}

;

(()=>{const car=document.getElementById('car');let x=0,moved=false;
const stop=c=>{const v=c.querySelector('video');if(v){v.pause();v.remove()}c.classList.remove('on')};
car.addEventListener('pointerdown',e=>{x=e.clientX;moved=false});
car.addEventListener('pointerup',e=>{moved=Math.abs(e.clientX-x)>6});
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!document.fullscreenElement){const v=e.target.querySelector('video');if(v)v.pause()}}),{threshold:.25});
car.querySelectorAll('.vc[data-v]').forEach(c=>{seen.observe(c);c.addEventListener('click',()=>{if(moved||c.classList.contains('on'))return;
car.querySelectorAll('.vc.on').forEach(stop);const v=document.createElement('video');v.src=c.dataset.v;v.controls=true;v.playsInline=true;c.append(v);c.classList.add('on');v.play().catch(()=>{})})})})();
