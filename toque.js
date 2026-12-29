'use strict';
/* Controles de toque: direcional flutuante de um lado, botões em arco do outro.
   Posições em unidades (--u), contadas a partir do canto de baixo. */
const BOT=[['jump','Pular',.78,.85,1.3],['light','Leve',2.1,.72,1.3],['heavy','Forte',2.05,1.98,1.15],['spec','Especial',.82,2.18,1.15],['ult','Super',.78,3.4,1.02],['dash','Correr',3.28,.62,1],['help','Ajuda',3.2,1.76,.92],['swap','Troca',1.98,3.12,.92]];
function criaToque({TC,OP,audio,vib,estado}){
const Z=document.getElementById('touch'),dedos=new Map();let base=null,pos=[],R=60;
const un=()=>Math.max(44,Math.min(78,Math.min(innerWidth,innerHeight)*.152))*OP.tam;
const html=()=>`<div class="stk"><b></b></div>`+BOT.map(([k,n,x,y,s])=>`<button tabindex="-1" data-k="${k}" class="tb ${k}" style="--x:${x};--y:${y};--s:${s}">${n}</button>`).join('');
const veste=e=>{e.style.setProperty('--u',un()+'px');e.style.setProperty('--o',OP.opa);e.classList.toggle('canh',OP.canh)};
function monta(){if(!Z.firstChild)Z.innerHTML=html();veste(Z);const k=Z.querySelector('.stk');k.style.left=k.style.top='';R=un()*1.05;
 pos=[...Z.querySelectorAll('.tb')].map(b=>{const r=b.getBoundingClientRect();return{k:b.dataset.k,b,x:r.left+r.width/2,y:r.top+r.height/2,r:r.width/2}})}
const bico=(x,y)=>{const s=Z.querySelector('.stk'),b=s.firstChild;if(base){s.style.left=base.x+'px';s.style.top=base.y+'px';b.style.transform=`translate(${x}px,${y}px)`;s.classList.add('on')}else{s.style.left=s.style.top='';b.style.transform='';s.classList.remove('on')}};
const perto=(x,y)=>{let m=null,d=1.32;for(const p of pos){const q=Math.hypot(x-p.x,y-p.y)/p.r;if(q<d){d=q;m=p}}return m};
const lado=x=>OP.canh?x>innerWidth*.52:x<innerWidth*.48;
function le(e){const vivos=new Set();const antes={...TC};for(const k in TC)delete TC[k];
 for(const t of e.touches){if(!Z.contains(t.target))continue;vivos.add(t.identifier);let d=dedos.get(t.identifier);
  if(!d){d={s:!perto(t.clientX,t.clientY)&&lado(t.clientX)&&![...dedos.values()].some(q=>q.s)};dedos.set(t.identifier,d);if(d.s)base={x:Math.max(R,Math.min(innerWidth-R,t.clientX)),y:Math.max(R,Math.min(innerHeight-R*.7,t.clientY))}}
  if(d.s){let x=t.clientX-base.x,y=t.clientY-base.y;const m=Math.hypot(x,y);if(m>R){x*=R/m;y*=R/m;if(m>R*1.6){base.x+=(t.clientX-base.x)*(1-R*1.6/m);}}
   if(x<-R*.3)TC.l=true;if(x>R*.3)TC.r=true;if(y>R*.5&&y>Math.abs(x)*.75)TC.d=true;if(y<-R*.5)TC.u=true;bico(x,y)}
  else{const p=perto(t.clientX,t.clientY);if(p){TC[p.k]=true;if(!antes[p.k])vib(8)}}}
 for(const i of[...dedos.keys()])if(!vivos.has(i)){if(dedos.get(i).s)base=null;dedos.delete(i)}
 if(!base)bico();for(const p of pos)p.b.classList.toggle('ap',!!TC[p.k])}
const solta=()=>{dedos.clear();base=null;for(const k in TC)delete TC[k];if(Z.firstChild)bico();for(const p of pos)p.b.classList.remove('ap')};
for(const n of['touchstart','touchmove','touchend','touchcancel'])Z.addEventListener(n,e=>{e.preventDefault();audio();le(e)},{passive:false});
addEventListener('resize',()=>{if(Z.firstChild){solta();setTimeout(monta,60)}});addEventListener('blur',solta);
/* botão apagado = ainda não dá para usar */
setInterval(()=>{const q=estado();if(!q||!pos.length||!document.body.classList.contains('playing'))return;Z.classList.toggle('abre',q.abre);const f=q.f,L={ult:q.treino||f.energy>=100,spec:q.treino||f.energy>=25,help:f.help.some(h=>h.cd<=0),swap:f.slots.filter(s=>s.hp>0).length>1};for(const p of pos)if(p.k in L){p.b.classList.toggle('off',!L[p.k]);if(p.k=='ult')p.b.classList.toggle('cheio',L.ult)}},150);
const previa=()=>{const P=document.getElementById('ajP');if(!P)return;P.innerHTML=html();veste(P)};
return{monta,solta,previa}}
