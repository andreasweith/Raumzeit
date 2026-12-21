// Raumzeit – gemeinsame Helfer: Handy-Layout (Steuerung als Fenster), Querformat festhalten, Größenänderungen
(function(){
'use strict';
const RZ=window.RZ={};
// Handy = kürzere Bildschirmseite unter 600 px (iPad bleibt beim normalen Layout)
RZ.phone=Math.min(screen.width,screen.height)<600||Math.min(innerWidth,innerHeight)<500&&Math.max(innerWidth,innerHeight)<950;
document.documentElement.classList.toggle('phone',RZ.phone);
function angle(){let a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(typeof window.orientation==='number'?window.orientation:0);return ((a%360)+360)%360;}
// Drehung des Bildes: auf dem Handy im Querformat bleibt die Animation hochkant (dreht mit dem Gerät mit)
RZ.rot=function(){if(!RZ.phone||innerWidth<=innerHeight)return 0;const a=angle();return a===270?90:-90;};
const mounts=[];
// el: Element, das gedreht wird; es füllt seinen Elternrahmen
RZ.mount=function(el){mounts.push(el);layout();};
function layout(){
  const r=RZ.rot();document.documentElement.classList.toggle('rotated',r!==0);
  for(const el of mounts){const p=el.parentElement,cw=p.clientWidth,ch=p.clientHeight;
    el.style.position='absolute';
    if(r){el.style.width=ch+'px';el.style.height=cw+'px';el.style.left='50%';el.style.top='50%';el.style.transform=`translate(-50%,-50%) rotate(${r}deg)`;}
    else{el.style.width='100%';el.style.height='100%';el.style.left='0';el.style.top='0';el.style.transform='none';}}
  dispatchEvent(new Event('rzlayout'));}
let tm=0;const later=()=>{clearTimeout(tm);layout();tm=setTimeout(layout,250);setTimeout(layout,700);};
addEventListener('resize',later);addEventListener('orientationchange',later);
if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',later);
if(window.ResizeObserver)new ResizeObserver(later).observe(document.documentElement);
// Bildschirmpunkt -> Punkt im (ungedrehten) Bild des Elements
RZ.local=function(el,cx,cy){const r=RZ.rot();if(!r){const b=el.getBoundingClientRect();return {x:cx-b.left,y:cy-b.top};}
  const b=el.getBoundingClientRect(),mx=b.left+b.width/2,my=b.top+b.height/2,dx=cx-mx,dy=cy-my,t=-r*Math.PI/180;
  return {x:dx*Math.cos(t)-dy*Math.sin(t)+el.offsetWidth/2,y:dx*Math.sin(t)+dy*Math.cos(t)+el.offsetHeight/2};};
// Verschiebung (Wischen) ins Bild umrechnen
RZ.delta=function(dx,dy){const r=RZ.rot();if(!r)return {x:dx,y:dy};const t=-r*Math.PI/180;return {x:dx*Math.cos(t)-dy*Math.sin(t),y:dx*Math.sin(t)+dy*Math.cos(t)};};
// Steuerung als Fenster auf dem Handy
RZ.sheet=function(panel,label){if(!RZ.phone||!panel)return;
  panel.classList.add('sheet');
  const fab=document.createElement('button');fab.className='fab';fab.type='button';fab.innerHTML='☰ '+(label||'Steuerung');
  const x=document.createElement('button');x.className='sheet-x';x.type='button';x.setAttribute('aria-label','Schließen');x.textContent='✕';
  panel.prepend(x);document.body.appendChild(fab);
  const set=o=>{panel.classList.toggle('open',o);fab.style.display=o?'none':'';};
  fab.onclick=()=>set(true);x.onclick=()=>set(false);set(false);
  RZ.openSheet=()=>set(true);};
})();
