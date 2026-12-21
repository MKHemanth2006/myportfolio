
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Contact form -> backend
document.getElementById('cf')?.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,st=document.getElementById('cs'),btn=f.querySelector('button');
  st.className='';st.textContent='Sending...';btn.disabled=true;
  try{
    const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
    const d=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(d.error||'Could not send. Please email me directly.');
    f.reset();st.textContent='Thanks! Your message was sent.';
  }catch(err){st.className='err';st.textContent=err.message}
  btn.disabled=false;
});
// Theme toggle (dark default, remembers choice)
(function(){const b=document.getElementById('tt'),r=document.documentElement;
  const sync=()=>{const l=r.getAttribute('data-theme')==='light';b.textContent=l?'☾':'☀';b.title=l?'Switch to dark mode':'Switch to light mode'};
  b.addEventListener('click',()=>{const n=r.getAttribute('data-theme')==='light'?'dark':'light';r.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n)}catch(e){} sync();if(window.__readColors)window.__readColors()});
  sync();
})();
// Card tilt
document.querySelectorAll('.proj').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});
  c.addEventListener('mouseleave',()=>c.style.transform='');
});
// Particle network background
(function(){
  const cv=document.getElementById('bg'),ctx=cv.getContext('2d');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  let W,H,P=[],m={x:-999,y:-999},C={d:'88,166,255',l:'124,200,248'};
  window.__readColors=function(){const cs=getComputedStyle(document.documentElement);C.d=cs.getPropertyValue('--dotc').trim().replace(/"/g,'');C.l=cs.getPropertyValue('--lnkc').trim().replace(/"/g,'')};window.__readColors();
  function size(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    const n=Math.min(70,Math.floor(W*H/18000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
  addEventListener('resize',size);addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});size();
  (function tick(){
    ctx.clearRect(0,0,W,H);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<110){p.x+=dx/d*.8;p.y+=dy/d*.8}
      ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,6.283);ctx.fillStyle='rgba('+C.d+',.6)';ctx.fill()}
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
      if(d<130){ctx.strokeStyle=`rgba(${C.l},${.3*(1-d/130)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(P[i].x,P[i].y);ctx.lineTo(P[j].x,P[j].y);ctx.stroke()}}
    requestAnimationFrame(tick)})();
})();
