{
const $=s=>document.querySelector(s);
// The rain is made of the page's own opening words, read top to bottom.
const r=$('#rain'),rg=r.getContext('2d'),msg=$('.rain-text').textContent.replace(/\s+/g,' ').trim()+' ',G=18,TAIL=16;
const store={get(){try{return localStorage.rain}catch{}},set(v){try{localStorage.rain=v}catch{}}};
let drops=[],then=0,rw=0,rh=0,raf=0;
let on=store.get()?store.get()==='on':!matchMedia('(prefers-reduced-motion:reduce)').matches;
function rain(){
  rg.clearRect(0,0,innerWidth,innerHeight);
  for(const d of drops)for(let k=0;k<TAIL;k++){const y=Math.floor(d.y)-k;if(y<0)continue;
    rg.globalAlpha=(k?.42:.7)*(1-k/TAIL);rg.fillText(msg[(y+d.o)%msg.length],d.x,y*G)}
}
function size(){
  const d=devicePixelRatio||1,rows=innerHeight/G;r.width=innerWidth*d;r.height=innerHeight*d;
  rg.scale(d,d);rg.font='14px ui-monospace,Menlo,Consolas,monospace';rg.fillStyle='#2fae5c';
  drops=Array.from({length:Math.ceil(innerWidth/G/2)},(_,i)=>({x:i*G*2+6,y:Math.random()*(rows+TAIL),v:.25+Math.random()*.35,o:Math.floor(Math.random()*msg.length)}));rain();
}
function tick(now){raf=requestAnimationFrame(tick);if(now-then<80)return;then=now;
  for(const d of drops){d.y+=d.v;if(d.y>innerHeight/G+TAIL)d.y=-Math.random()*20}rain()}
function set(v){on=v;$('#stop').setAttribute('aria-pressed',on);cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(tick)}
const fit=()=>{if(innerWidth!==rw||innerHeight>rh){rw=innerWidth;rh=innerHeight;size()}};
addEventListener('resize',fit);fit();set(on);
$('#stop').onclick=()=>{set(!on);store.set(on?'on':'off')};
}
