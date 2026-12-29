'use strict';
/* Chão que quebra: golpes fortes racham o piso; quando ele cede, todos caem
   em outra arena e a luta continua com a mesma vida. */
const QUEDA={1:0,3:2,5:7,6:13,7:10,8:3,9:4,11:5,13:3};
const CHAO=80;
function criaQueda(E){const R=Math.random,Q={},G=()=>E.G(),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* missões com alvo no cenário e a segunda volta dependem da arena: nelas o chão aguenta */
Q.pode=q=>E.OP.queda&&!E.demo()&&QUEDA[q.stage]!=null&&!(q.cp&&(q.cp.meta||E.CP().M?.v));
Q.nivel=q=>q.ch==null?0:q.ch<=0?3:q.ch<CHAO*.33?2:q.ch<CHAO*.68?1:0;
/* golpe grande perto do piso firme tira firmeza dele */
Q.golpe=(x,y,n)=>{const q=G();if(!Q.pode(q)||q.intro>0||q.over||q.qd)return;const p=q.pl.find(p=>p.s&&x>p.x-10&&x<p.x+p.w+10&&y>p.y-150&&y<p.y+40);if(!p)return;if(q.ch==null)q.ch=CHAO;
 const a=Q.nivel(q);q.ch-=n;const b=Q.nivel(q);for(let i=0;i<(b>a?14:4);i++)E.bit(x+(R()-.5)*60,p.y,i%2?'#c8b8a0':'#6a5a58');
 if(b>a){EF.pedras(q,x,p.y,120+b*50);E.sfx('big');E.trava(b==3?0:3,8+b*4);E.say(x,p.y-190,['','O chão rachou!','O chão vai ceder!','Segura!'][b],b>1?'#ff8a6a':'#fff3d6',1.15)}};
/* desenho guardado de cada piso, para cair em pedaços */
const pedacos=q=>{const L=[];for(const p of q.pl){const w=p.w+40,h=p.s?300:70,c=document.createElement('canvas');c.width=w;c.height=h+94;const x=c.getContext('2d');x.translate(20-p.x,94-p.y);E.platform(x,p,q.stage,E.tick());const T=p.s?78:64;for(let i=0;i<w;i+=T)for(let j=0;j<h+94;j+=(p.s?98:164))L.push({c,sx:i,sy:j,w:Math.min(T,w-i),h:Math.min(p.s?98:164,h+94-j),x:p.x-20+i,y:p.y-94+j,vx:(R()-.5)*2.4,vy:-R()*3,a:0,va:(R()-.5)*.09,d:(p.s?0:6)+R()*9+j*.02})}return L};
const DESCE=30,TROCA=62,FIM=92;
/* devolve true enquanto a queda manda no jogo */
Q.passo=q=>{if(!q.qd){if(q.ch==null||q.ch>0||q.over||q.intro>0||q.P.some(f=>f.st=='dead'&&!f.out)||!Q.pode(q))return false;
  q.qd={t:0,de:q.stage,pa:QUEDA[q.stage],L:pedacos(q)};q.pl=[];q.pr=[];q.it=[];q.ob=[];q.ce=null;q.evN='';q.quedasC=(q.quedasC||0)+1;E.sfx('ko');E.trava(0,18);for(const f of q.P)if(!f.out)EF.pedras(q,f.x,f.y+10,300);
  for(const f of q.P)if(!f.out)Object.assign(f,{st:'hurt',atk:null,buf:null,gr:null,stun:60,cmb:0,cmbD:0,vx:(R()-.5)*3,vy:-3,dash:0,inv:60});
  return true}
 const d=q.qd;d.t++;for(const p of d.L){if(d.t<p.d)continue;p.vy+=.75;p.x+=p.vx;p.y+=p.vy;p.a+=p.va}
 for(const f of q.P)if(!f.out){f.anim++;if(d.t<=DESCE){f.vy+=.6;f.py=f.y;f.y+=f.vy;f.x+=f.vx}}
 if(d.t==TROCA){const s=E.ST[d.pa];q.stage=d.pa;q.s=s;q.pl=E.linkP(s.p().map(p=>({h:16,ox:p.x,oy:p.y,dx:0,dy:0,...p})));q.ch=null;d.L=[];q.fx=[];q.obT=200;q.evT=900;
  for(const f of q.P)if(!f.out){f.x=s.W*E.SPAWN[d.pa][f.i];f.y=f.py=-40-f.i*30;f.pose=null}E.cam.x=s.W/2;E.cam.y=300}
 if(d.t>=FIM){q.qd=null;for(const f of q.P)if(!f.out)Object.assign(f,{st:'free',stun:0,vx:0,vy:11,gr:null,jumps:1,upUsed:0,inv:80,nasc:1,cont:1});E.sfx('ult');E.trava(0,10);return false}
 return true};
/* rachaduras no piso e pedaços caindo */
Q.mundo=(g,q)=>{const n=Q.nivel(q);if(n&&!q.qd)for(const p of q.pl)if(p.s){const N=[0,3,6,8][n]*p.w/700+1|0;for(const [w,c] of[[7,'#120a18'],[2.5,n>1?'#ff9a4a':'#4a3a48']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='bevel';g.beginPath();for(let i=0;i<N;i++){let x=p.x+p.w*(i+.5+((i*37%10)/10-.5)*.6)/N,y=p.y+1;g.moveTo(x,y);const k=3+n*2;for(let j=0;j<k;j++){const s=(i*53+j*29)%17/17-.5;x=cl(x+s*46,p.x+6,p.x+p.w-6);y+=13+(i*31+j*7)%14;g.lineTo(x,y);if(j%2==1){g.lineTo(cl(x+(s>0?-24:24),p.x+6,p.x+p.w-6),y+9);g.moveTo(x,y)}}}g.stroke()}}
 if(q.qd)for(const p of q.qd.L)if(p.y<1500){g.save();g.translate(p.x+p.w/2,p.y+p.h/2);g.rotate(p.a);g.drawImage(p.c,p.sx,p.sy,p.w,p.h,-p.w/2,-p.h/2,p.w,p.h);g.restore()}};
/* tela da queda: poço com pedras subindo e os lutadores girando */
Q.tela=(g,q,W,H)=>{const d=q.qd;if(!d||d.t<DESCE-10)return;const t=d.t,k=cl((t-DESCE+10)/10,0,1)*cl((FIM-t)/9,0,1),calm=E.calm(),n0=E.SCENES[d.de].nev,n1=E.SCENES[d.pa].nev,m=cl((t-DESCE)/(FIM-DESCE-12),0,1);
 g.save();g.globalAlpha=k;const q2=g.createLinearGradient(0,0,0,H);q2.addColorStop(0,E.mix(n0[0],'#07081c',.55+m*.35));q2.addColorStop(1,E.mix(E.mix(n0[0],n1[0],m),'#07081c',.45-m*.3));g.fillStyle=q2;g.fillRect(-5,-5,W+10,H+10);
 const luz=g.createRadialGradient(W/2,H*1.1,10,W/2,H*1.1,H*(.3+m));luz.addColorStop(0,n1[1]+'cc');luz.addColorStop(1,n1[1]+'00');g.fillStyle=luz;g.fillRect(0,0,W,H);
 const v=calm?4:26;for(let i=0;i<34;i++){const z=(i*37%10)/10,x=(i*97%101)/101*W,L=60+z*190,y=H+L-((t*v*(.7+z)+i*173)%(H+L*2));g.fillStyle=i%3?'#ffffff':n1[1];g.globalAlpha=k*(.1+z*.28);g.fillRect(x,y,2+z*3,L)}
 g.globalAlpha=k;for(let i=0;i<16;i++){const z=.4+(i*29%10)/12,s=16+z*34,x=(i*61%100)/100*W,y=H+80-((t*v*.6*z+i*211)%(H+160));g.save();g.translate(x,y);g.rotate(calm?i:i+t*.05*(i%2?1:-1));g.fillStyle='#120a18';g.fillRect(-s/2-3,-s*.4-3,s+6,s*.8+6);g.fillStyle=E.SCENES[d.de].plat[0];g.fillRect(-s/2,-s*.4,s,s*.8);g.fillStyle='#ffffff30';g.fillRect(-s/2,-s*.4,s,4);g.fillStyle='#00000040';g.fillRect(-s/2,s*.2,s,s*.2);g.restore()}
 const P=q.P.filter(f=>!f.out),z=Math.min(1.1,W/(P.length*250));g.imageSmoothingEnabled=true;P.forEach((f,i)=>{const s=E.S(f),im=E.full(s.id,2,s.tr||0),x=W*(i+1)/(P.length+1),y=H*(.46+.05*Math.sin(t*.12+i*2)),e=z*(f.big?1.25:1);g.save();g.translate(x,y);g.scale(f.face*e,e);g.rotate(calm?.25:Math.sin(t*.07+i)*.55+.3);g.drawImage(im,-im.width/4,-im.height/4-10,im.width/2,im.height/2);g.restore()});
 if(t>DESCE+6){g.globalAlpha=k*cl((t-DESCE-6)/8,0,1);g.textAlign='center';g.lineJoin='round';const z=Math.min(44,W/18);g.font=z+'px "Lilita One",Impact,sans-serif';g.lineWidth=9;g.strokeStyle='#241226';const y=H*.86;g.strokeText('Próxima parada: '+E.ST[d.pa].n,W/2,y);g.fillStyle='#ffe27a';g.fillText('Próxima parada: '+E.ST[d.pa].n,W/2,y)}
 g.restore()};
/* aviso na escolha de arena */
for(const i in QUEDA)E.ST[i].d+='. O chão quebra!';
return Q}
