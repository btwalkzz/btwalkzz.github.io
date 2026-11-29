(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* scroll progress */
const nav=$('.nav');
const prog=()=>{const h=document.documentElement;nav.style.setProperty('--p',(h.scrollTop/(h.scrollHeight-h.clientHeight)*100||0)+'%')};
addEventListener('scroll',prog,{passive:true});prog();

/* design / code mode */
const body=document.body;
const setMode=m=>{body.dataset.mode=m;$$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));try{localStorage.setItem('th-mode',m)}catch(e){}};
$$('.switch button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
try{const m=localStorage.getItem('th-mode');if(m)setMode(m)}catch(e){}

/* rotating verb */
const verb=$('#verb'),words=['build','code','ship','prototype'];let vi=0;
if(!reduce)setInterval(()=>{vi=(vi+1)%words.length;verb.textContent=words[vi];verb.classList.remove('swap');void verb.offsetWidth;verb.classList.add('swap')},2200);

/* Sri Lanka clock */
const clock=$('#clock');
const tick=()=>{clock.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Colombo'}).format(new Date())};
tick();setInterval(tick,15000);

/* draggable stickers */
const stage=$('#stage');
$$('.note').forEach((n,i)=>{
  if(i===0)n.classList.add('hint');
  let sx,sy,ox,oy,drag=false;
  n.addEventListener('pointerdown',e=>{drag=true;n.setPointerCapture(e.pointerId);const s=stage.getBoundingClientRect(),r=n.getBoundingClientRect();
    n.style.left=r.left-s.left+'px';n.style.top=r.top-s.top+'px';n.style.right=n.style.bottom='auto';
    sx=e.clientX;sy=e.clientY;ox=r.left-s.left;oy=r.top-s.top;n.classList.remove('hint')});
  n.addEventListener('pointermove',e=>{if(!drag)return;const s=stage.getBoundingClientRect();
    n.style.left=Math.max(0,Math.min(s.width-n.offsetWidth,ox+e.clientX-sx))+'px';
    n.style.top=Math.max(0,Math.min(s.height-n.offsetHeight,oy+e.clientY-sy))+'px'});
  const end=()=>{drag=false};n.addEventListener('pointerup',end);n.addEventListener('pointercancel',end);
});

/* project rows */
const rows=$$('.row');
rows.forEach(r=>$('.row-head',r).addEventListener('click',()=>{
  const open=r.classList.contains('open');
  rows.forEach(o=>{o.classList.remove('open');$('.row-head',o).setAttribute('aria-expanded','false')});
  if(!open){r.classList.add('open');$('.row-head',r).setAttribute('aria-expanded','true')}
}));

/* design ↔ code slider */
const split=$('#split'),handle=$('#handle');let x=50,dragging=false;
const setX=v=>{x=Math.max(4,Math.min(96,v));split.style.setProperty('--x',x+'%');handle.setAttribute('aria-valuenow',Math.round(x))};
const fromEvent=e=>{const r=split.getBoundingClientRect();setX((e.clientX-r.left)/r.width*100)};
split.addEventListener('pointerdown',e=>{dragging=true;split.setPointerCapture(e.pointerId);fromEvent(e)});
split.addEventListener('pointermove',e=>{if(dragging)fromEvent(e)});
['pointerup','pointercancel'].forEach(t=>split.addEventListener(t,()=>dragging=false));
handle.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setX(x-5);if(e.key==='ArrowRight')setX(x+5)});
if(!reduce){new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();let t=0;const a=setInterval(()=>{t+=.06;setX(50+Math.sin(t*Math.PI)*28*(1-t/2));if(t>=2){clearInterval(a);setX(50)}},16)}},{threshold:.6}).observe(split)}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach(el=>io.observe(el));

/* cursor */
const cur=$('.cursor'),lab=$('span',cur);
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  let cx=0,cy=0,tx=0,ty=0;
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
  (function loop(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-cursor]');if(t){lab.textContent=t.dataset.cursor;cur.classList.add('big')}else{lab.textContent='';cur.classList.remove('big')}});
}

/* lightbox */
const lb=$('#lb'),lbImg=$('img',lb),pieces=$$('.piece');let li=0;
const show=i=>{li=(i+pieces.length)%pieces.length;const im=$('img',pieces[li]);lbImg.src=im.src;lbImg.alt=im.alt};
pieces.forEach((p,i)=>p.addEventListener('click',()=>{show(i);lb.showModal()}));
$('.lb-x',lb).onclick=()=>lb.close();$('.lb-p',lb).onclick=()=>show(li-1);$('.lb-n',lb).onclick=()=>show(li+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});

/* copy email */
const copy=$('#copy');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('thenugihasi@gmail.com');copy.textContent='Copied ✓'}catch(e){copy.textContent='thenugihasi@gmail.com'}setTimeout(()=>copy.textContent='Copy email',2200)});
})();
