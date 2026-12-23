'use strict';
/* Pacote "mais": ajudantes, técnicas, golpe em dupla, itens, trajes, poses, climas e eventos de arena.
   As regras da luta continuam em game.js; aqui fica o conteúdo. */

/* ---------- Ajudantes ---------- */
const AJUDA2={jaca:{n:'Jacarezinho',d:'Rasteja até o rival e morde quatro vezes.'},abelha:{n:'Enxame',d:'Seis abelhas perseguem quem estiver por perto.'},pipoca:{n:'Pipoqueira',d:'Fica no lugar e estoura pipoca para todo lado.'},
 sino:{n:'Sino do Templo',d:'Cai na cabeça do rival e deixa tonto.'},relogio:{n:'Relógio Parado',d:'Todo rival fica lento por 5 segundos.'},bode:{n:'Bode Teimoso',d:'Dá uma cabeçada, vira e dá outra.'},
 polvo:{n:'Polvo Abraço',d:'Agarra o rival e segura no lugar.'},drone:{n:'Vaga-lume de Lata',d:'Voa do seu lado e atira oito vezes.'},tartaruga:{n:'Tartaruga',d:'Gira em volta de você e bate em quem chega.'},dragao:{n:'Dragãozinho',d:'Atravessa a arena cuspindo fogo.'}};
for(const k in AJUDA2)AJUDA2[k].novo=1;
const LOJA2=[['h','jaca',70],['h','abelha',80],['h','bode',90],['h','pipoca',90],['h','relogio',100],['h','drone',110],['h','tartaruga',110],['h','sino',120],['h','polvo',130],['h','dragao',150]];

/* ---------- Itens ---------- [nome, cor do aviso, chance] */
const ITENS={coxinha:['+20 vida','#9be07a',5],caju:['+40 energia','#6fd3e3',5],guarana:['Velocidade!','#ff9a6a',3],pimenta:['Força!','#ff6a4a',3],coco:['Cura para a banca','#9be07a',2],estrela:['Protegido!','#ffe27a',1.5],presente:['Ajudantes prontos','#ff9ac8',2],bomba:['Bomba!','#ffd061',3],raio:['Super pronto!','#6fd3e3',.8]};
const DITEM={
 guarana(c){part(c,'#c8242e',()=>c.roundRect(-10,-19,20,38,5),{s:4,w:2.5});rc(c,'#c8ccd8',-8,-22,16,4);part(c,'#ffd45a',oval(c,0,1,7,8),{s:1});rc(c,'#3a8a4a',-2,-4,5,8)},
 pimenta(c){part(c,'#e2352a',()=>{c.moveTo(-9,-11);c.quadraticCurveTo(14,-14,11,3);c.quadraticCurveTo(8,18,-13,19);c.quadraticCurveTo(2,8,-9,-11)},{s:3,w:2.5});line(c,'#4a9a50',4,[-4,-12],[-7,-21])},
 coco(c){part(c,'#5aa84a',oval(c,0,3,18,17),{s:5,w:2.5});part(c,'#fff8ea',oval(c,-2,-9,10,5),{s:1});line(c,'#ff7ab0',4,[2,-9],[10,-25])},
 estrela(c){part(c,'#ffd45a',()=>{for(let i=0;i<10;i++){const q=i*TAU/10-Math.PI/2,z=i%2?9:21;c.lineTo(Math.cos(q)*z,Math.sin(q)*z)}c.closePath()},{s:4,w:2.5});rc(c,OUT,-5,-4,3,6);rc(c,OUT,3,-4,3,6)},
 presente(c){part(c,'#e8408a',()=>c.rect(-16,-8,32,26),{s:4,w:2.5});part(c,'#ff7ab0',()=>c.rect(-19,-13,38,9),{s:2});rc(c,'#fff4d8',-3,-13,7,31);for(const s of[-1,1])part(c,'#fff4d8',oval(c,s*7,-18,7,5,s*.5),{s:1})},
 bomba(c){part(c,'#3a3650',oval(c,0,4,16,16),{s:5,w:2.5});part(c,'#6a6478',()=>c.rect(-5,-16,10,7),{s:1});line(c,'#d8c8a8',3,[0,-16],[7,-23]);part(c,'#ffd45a',oval(c,9,-24,4,4),{s:0});rc(c,'#ffffff',-8,-3,4,5)},
 raio(c){part(c,'#6fd3ff',poly(c,[[5,-23],[-13,4],[-2,4],[-7,23],[13,-5],[2,-5]]),{s:3,w:2.5})}};

/* ---------- Trajes: a mesma arte com outras cores; pele e pelo castanho ficam como estão ---------- */
const TRAJES=['Original','Rival','Festa','Ouro','Sombra','Eclipse'],TRC={};
function traje(id,n){const k=id+n;if(TRC[k])return TRC[k];const im=IM['p_'+id],c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0);
 const D=q.getImageData(0,0,c.width,c.height),d=D.data,pele=(h,s,v)=>h>7&&h<39&&s>.14&&(s<.72&&v>.3||s<.88&&v<.86&&v>.16);let tot=0,pl=0;
 const hsv=i=>{const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),x=M-m;let h=0;if(x)h=M==r?((g-b)/x+6)%6:M==g?(b-r)/x+2:(r-g)/x+4;return[h*60,M?x/M:0,M]};
 if(n<3||n==5)for(let i=0;i<d.length;i+=16)if(d[i+3]>80){const [h,s,v]=hsv(i);if(v>.3){tot++;if(pele(h,s,v))pl++}}
 const guarda=pl<tot*.62;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;let [h,s,v]=hsv(i);
  if(n==3){const l=.3*d[i]/255+.59*d[i+1]/255+.11*d[i+2]/255,t=Math.min(1,l*1.75),a=Math.min(1,t*2),b=Math.max(0,t*2-1);d[i]=52+176*a+27*b;d[i+1]=22+134*a+90*b;d[i+2]=14+14*a+150*b;continue}
  if(n==4){const l=(.3*d[i]+.59*d[i+1]+.11*d[i+2])/255,br=s>.55&&v>.75?1:0;d[i]=br?150+90*l:18+92*l;d[i+1]=br?90+110*l:14+80*l;d[i+2]=br?255:34+140*l;continue}
  if(n==5){if(guarda&&pele(h,s,v)&&s<.72)continue;const l=(.3*d[i]+.59*d[i+1]+.11*d[i+2])/255,t=Math.min(1,l*1.55),a=Math.min(1,t*2),b=Math.max(0,t*2-1);d[i]=22+158*a+75*b;d[i+1]=10+22*a+176*b;d[i+2]=34+28*a+66*b;continue}
  if(guarda&&pele(h,s,v)||s<.1)continue;h=(h+(n==1?165:275))%360;s=Math.min(1,s*1.04);
  const f=x=>{const k=(x+h/60)%6;return(v-v*s*Math.max(0,Math.min(k,4-k,1)))*255};d[i]=f(5);d[i+1]=f(3);d[i+2]=f(1)}
 q.putImageData(D,0,0);return TRC[k]=c}

/* ---------- Poses: três jeitos de lutar ---------- */
const jeito=d=>d.sp<.97?'forte':d.sp>=1.1?'agil':d.re>=59?'mago':'firme';
/* idle() vem de game.js; devolve null quando vale a pose de sempre */
function poseMais(f,id,d,idle,AT,G){const t=f.anim,j=jeito(d),H=(id.length*7+id.charCodeAt(0)+id.charCodeAt(1))%3,A=(o)=>idle(t,o),on=Math.sin(t*.22);
 const gesto=q=>j=='forte'?A({ln:-.12+.04*on,h1:[26,-78+on*5],h2:[-28,-74+on*5],f1:[20,0],f2:[-21,0]}):j=='agil'?A({by:-Math.abs(Math.sin(t*.28))*7,ln:.06,h1:[30,-52+(q%24<12?-7:0)],h2:[2,-50],f1:[17,-3],f2:[-13,-3]}):j=='mago'?A({by:-5+on*3,ln:-.06,h1:[26,-72+on*8],h2:[-26,-66-on*8],f1:[8,-3],f2:[-8,-5]}):A({ln:.1,h1:[34+on*4,-66],h2:[-12,-44],f1:[18,0],f2:[-16,0]});
 if(f.st=='hurt'){if(!f.gr&&f.vy<-9)return A({ln:-.4,h1:[20,-80],h2:[-26,-70],f1:[22,-14],f2:[-2,-10],rot:-(t%22)/22*TAU});return f.cmb%2?A({ln:.34,by:7,h1:[24,-26],h2:[4,-28],f1:[16,0],f2:[-20,0],rot:f.gr?0:.25}):null}
 if(f.st=='guard')return f.gh>0?A({ln:-.24,by:9,h1:[14,-64],h2:[12,-48],f1:[20,0],f2:[-24,0]}):null;
 if(G.over&&f.st=='free'&&f.gr&&!f.out){const q=110-G.over;return H==0?A({by:-Math.abs(Math.sin(q*.16))*16,h1:[16,-98],h2:[-20,-94],f1:[13,-4],f2:[-12,-6]}):H==1?A({ln:-.1,h1:[22,-96+on*4],h2:[-20,-36],f1:[18,0],f2:[-17,0]}):gesto(q)}
 if(G.intro>18&&f.gr&&f.st=='free')return gesto(G.intro);
 if(f.st=='atk'){const a=AT[f.atk],s=a.a[0]>90?10:a.a[0],w=f.t<s,k=f.atk;
  if(k=='tec')return A(w?{by:10,ln:-.16,h1:[-6,-36],h2:[-16,-40],f1:[20,0],f2:[-19,0]}:{by:2,ln:.16,h1:[40,-60],h2:[36,-48],f1:[24,0],f2:[-22,0]});
  if(k=='ult')return A(f.t<12?{by:14,ln:.14,h1:[8,-30],h2:[-8,-30],f1:[20,0],f2:[-20,0]}:H==0?{by:-3,ln:-.1,h1:[24,-96+on*4],h2:[-24,-92-on*4],f1:[18,0],f2:[-18,0]}:H==1?{ln:.2,h1:[42,-62+on*3],h2:[-22,-54],f1:[24,0],f2:[-22,0]}:{by:-6+on*3,ln:-.05,h1:[36,-52],h2:[-34,-56],f1:[10,-4],f2:[-9,-6]});
  if(k=='sp'&&!w){if(H==1)return A({ln:.2,h1:[42,-52],h2:[-22,-58],f1:[24,0],f2:[-22,0]});if(H==2)return A({ln:-.06,by:-2,h1:[28,-86],h2:[10,-64],f1:[17,0],f2:[-17,0]})}
  if(j=='agil'){
   if(k=='l2')return A(w?{ln:.08,by:4,h1:[10,-50],h2:[-10,-50],f1:[6,-14],f2:[-12,0]}:{ln:-.34,h1:[4,-56],h2:[-28,-52],f1:[46,-44],f2:[-8,0]});
   if(k=='l3')return w?null:A({ln:-.2,h1:[14,-60],h2:[-24,-56],f1:[34,-52],f2:[4,-18],rot:-Math.min(1,(f.t-s)/11)*TAU});
   if(k=='air'||k=='rush')return A({ln:-.22,h1:[2,-56],h2:[-26,-60],f1:[42,-16],f2:[-4,-22]});
   if(k=='hv'&&!w)return A({ln:-.3,by:-4,h1:[2,-52],h2:[-28,-58],f1:[48,-38],f2:[-8,0],rot:Math.max(0,1-(f.t-s)/7)*-.9})}
  if(j=='forte'){
   if(k=='l2')return A(w?{ln:-.2,h1:[-12,-58],h2:[-20,-44]}:{ln:.46,by:4,h1:[34,-58],h2:[-8,-40],f1:[26,0],f2:[-22,0]});
   if(k=='rush'||k=='f1')return A({ln:.52,by:7,h1:[18,-50],h2:[-14,-38],f1:[28,0],f2:[-30,-4]});
   if(k=='f3'&&!w)return A({ln:.38,by:10,h1:[34,-16],h2:[30,-20],f1:[28,0],f2:[-26,0]})}
  if(j=='mago'){
   if(k=='l2')return A(w?{ln:-.1,h1:[2,-62],h2:[-8,-56]}:{ln:.16,h1:[38,-64],h2:[34,-40],f1:[20,0],f2:[-18,0]});
   if(k=='hv'&&!w)return A({ln:.22,by:2,h1:[42,-54],h2:[40,-44],f1:[24,0],f2:[-22,0]})}
  return null}
 if(!f.gr){if(f.flip>0)return A({by:-8,ln:.3,h1:[16,-34],h2:[6,-36],f1:[14,-26],f2:[-2,-24],rot:-(1-f.flip/20)*TAU});if(j=='agil'&&f.vy>=0)return A({ln:.14,h1:[-6,-66],h2:[-28,-70],f1:[12,-14],f2:[-10,-6]});if(j=='mago')return A({by:-2,ln:.04,h1:[28,-58],h2:[-28,-58],f1:[6,-6],f2:[-12,-12]});return null}
 if(f.dash>0)return null;const v=Math.abs(f.vx-(f.gr.dx||0));
 if(v>1){const p=t*(j=='forte'?.27:j=='agil'?.4:.33),c=Math.cos(p),s=Math.sin(p);
  if(j=='agil')return A({ln:.34,by:-Math.abs(s)*4,h1:[-10,-56+s*3],h2:[-28,-54-s*3],f1:[c*26,-Math.max(0,s)*17],f2:[-c*26,-Math.max(0,-s)*17]});
  if(j=='forte')return A({ln:.14,by:Math.abs(c)*4,h1:[14-c*20,-38],h2:[-8+c*20,-40],f1:[c*22,-Math.max(0,s)*9],f2:[-c*22,-Math.max(0,-s)*9]});
  if(j=='mago')return A({ln:.24,by:-7+on*2,h1:[24,-54],h2:[-26,-50],f1:[-4+c*6,-7],f2:[-18+c*4,-10]});return null}
 if(f.sq>.25)return A({by:13,ln:.12,h1:[18,-28],h2:[-20,-34],f1:[20,0],f2:[-20,0]});
 if(f.taunt>0||f.par>330&&f.par%330<70)return gesto(t);
 if(j=='agil')return A({by:-Math.abs(Math.sin(t*.13))*3.5,h1:[23,-47],h2:[-8,-42]});if(j=='forte')return A({by:2+Math.sin(t*.06)*2.4,h1:[22,-38],h2:[-18,-34],f1:[18,0],f2:[-18,0]});if(j=='mago')return A({by:-3+Math.sin(t*.07)*3,h1:[24,-48+on*2],h2:[-18,-42-on*2]});
 return null}
/* chama em volta de quem está com o super pronto */
function aura(g,x,y,c,t,n){g.save();g.translate(x,y);g.globalAlpha=.34;for(let i=0;i<n;i++){const q=(t*.028+i/n)%1,s=Math.sin(i*2.6+t*.05)*34,h=30*(1-q)+8;g.fillStyle=i%3?c:'#fff6d0';g.globalAlpha=.6*(1-q);g.beginPath();g.moveTo(s-8*(1-q),-q*120);g.quadraticCurveTo(s-9*(1-q),-q*120-h*.5,s,-q*120-h);g.quadraticCurveTo(s+9*(1-q),-q*120-h*.5,s+8*(1-q),-q*120);g.fill()}g.restore()}

/* ---------- Técnicas (baixo + especial) ---------- */
const TECN={meteoro:['Meteoro','Uma pedra em chamas cai no rival e deixa fogo no chão.'],rastro:['Rastro de fogo','Avança e deixa o chão queimando atrás.'],orbita:['Órbita','Três chamas giram em volta e queimam quem encosta.'],mina:['Armadilha','Planta uma carga que explode quando o rival pisa.'],sopro:['Sopro ardente','Um cone de fogo curto e forte.'],renascer:['Renascer','Cura um pouco e bate 25% mais forte por 6 segundos.'],
 muralha:['Muralha','Ergue um bloco de gelo que para golpes à distância.'],estalactite:['Estalactites','Quatro pontas de gelo caem, uma atrás da outra.'],nevoa:['Nevoeiro','Uma nuvem gelada que deixa lento quem fica dentro.'],espelho:['Espelho','Se apanhar agora, devolve o golpe e congela.'],patins:['Carrinho no gelo','Desliza baixo e levanta o rival.'],prisma:['Bola prisma','Uma esfera que se parte em seis cacos.'],
 ciclone:['Ciclone','Puxa o rival e o mantém rodando.'],falcao:['Queda do falcão','Sobe e mergulha com tudo.'],sumico:['Sumiço','Some e reaparece atrás do rival.'],laminas:['Lâminas de ar','Três lâminas vão e voltam.'],asas:['Asas','Sobe alto, ganha pulos e empurra quem está em volta.'],eco:['Eco','Três cópias suas saem correndo.']};
const TEC6={fogo:['meteoro','rastro','orbita','mina','sopro','renascer'],gelo:['muralha','estalactite','nevoa','espelho','patins','prisma'],vento:['ciclone','falcao','sumico','laminas','asas','eco']};
const TECID={brasa:'rastro',ardida:'sopro',thor:'meteoro',horus:'orbita',ra:'orbita',hestia:'renascer',loki:'mina',boitata:'orbita',estopim:'mina',casco:'rastro',apofis:'meteoro',momo:'renascer',dandara:'renascer',mula:'rastro',trator:'mina',nino:'prisma',zeca:'patins',hel:'nevoa',skadi:'estalactite',isis:'espelho',toth:'prisma',sobek:'patins',fenrir:'patins',nix:'nevoa',quartzo:'espelho',geada:'muralha',arminho:'muralha',vigilia:'nevoa',pipa:'laminas',fole:'ciclone',cordel:'eco',filo:'laminas',cora:'asas',akemi:'sumico',curupira:'sumico',odin:'eco',freia:'asas',anubis:'sumico',bastet:'falcao',arara:'asas',rasante:'falcao',baiana:'ciclone',riff:'ciclone',helice:'asas',suma:'falcao',craque:'laminas'};
const tecDe=(id,t)=>{if(TECID[id]&&TEC6[t].includes(TECID[id]))return TECID[id];let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%997;return TEC6[t][h%6]};

function criaMais(E){const {shot,foe,cura,alvo,suga,bits,chao,say,pr,W,treme,rivais,luta}=E,R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const mira=(f,F,m=560,d=200)=>{const v=foe(f),a=v&&Math.abs(v.x-f.x)<m?{x:v.x,y:v.y,v}:{x:cl(f.x+F*d,40,W()-40),y:f.y};a.c=chao(a.x,a.y-20)??a.y;return a},
 estoura=(f,x,y,c,dm,o)=>shot(f,{k:'puf',c,x,y,r:34,grow:6,life:13,dm,kx:9,ky:-9,pierce:1,out:1,...o}),fogoC=(f,x,y)=>{const g=chao(x,y-30);if(g!=null)shot(f,{k:'poca',m:'fogo',x,y:g-14,r:36,life:110,dm:2,multi:30,kx:.5,ky:0,st:8,tras:1})},
 arde=v=>{v.quei=Math.max(v.quei||0,70)};
const M={};
M.tec={
 meteoro:(f,F,t)=>{if(t==11){const a=mira(f,F),c=a.c;shot(f,{k:'meteoro',x:a.x-F*200,y:c-420,vx:F*9,vy:18,r:38,dm:7,kx:6,ky:-9,life:40,pierce:1,on:arde,tk:p=>{if(p.y>c-34)p.life=0},fim:p=>{estoura(f,p.x,c-40,'#ff8a3a',4);fogoC(f,p.x,c);treme(8)}})}},
 rastro:(f,F,t)=>{if(t>5&&t<20){f.vx=F*15;f.vy=Math.min(f.vy,0);if(t%5==0)fogoC(f,f.x,f.y);if(t==7||t==15)shot(f,{k:'slash',x:f.x+F*48,r:46,vx:F*8,life:7,dm:4.6,kx:t>9?8:3,ky:t>9?-7:-1,pierce:1,on:arde})}},
 orbita:(f,F,t)=>{if(t==11)for(let i=0;i<3;i++)shot(f,{k:'gig',s:'flame',c:'#ff9a3a',z:19,x:f.x,y:f.y-58,r:22,dm:4,multi:34,kx:6,ky:-5,life:190,pierce:1,out:1,on:arde,tk:p=>{const q=p.age*.09+i*TAU/3;p.x=f.x+Math.cos(q)*88;p.y=f.y-58+Math.sin(q)*62;if(f.st=='dead')p.life=0}})},
 mina:(f,F,t)=>{if(t==11){for(const p of pr())if(p.k=='mina'&&p.own==f)p.life=0;const g=chao(f.x+F*40,f.y-20);if(g==null)return;shot(f,{k:'mina',x:f.x+F*40,y:g-10,luz:1,r:0,life:620,tk:p=>{if(p.age>36&&rivais(f).some(v=>Math.abs(v.x-p.x)<54&&Math.abs(v.y-p.y)<70))p.life=0},fim:p=>{estoura(f,p.x,p.y-26,'#ff8a3a',12,{r:60,grow:6});treme(9)}})}},
 sopro:(f,F,t)=>{if(t>=9&&t<30&&t%3==0)shot(f,{k:'gig',s:'flame',c:t%2?'#ffd45a':'#ff7a2a',z:22,x:f.x+F*46,y:f.y-62,vx:F*(8+R()*3),vy:(R()-.5)*4,r:24,grow:1.2,life:15,dm:2.1,kx:t>26?9:2,ky:t>26?-6:-1,pierce:1,on:arde})},
 renascer:(f,F,t)=>{if(t==11){cura(f,8);f.bdm=360;bits(f.x,f.y-60,'#ffb03a',14);estoura(f,f.x,f.y-55,'#ffb03a',5)}},
 muralha:(f,F,t)=>{if(t==11){const x=cl(f.x+F*92,30,W()-30),g=chao(x,f.y-30);if(g==null)return;shot(f,{k:'muralha',x,y:g-62,r:46,dm:7,kx:9,ky:-6,slow:70,life:170,pierce:1,out:1,tk:p=>{for(const q of pr())if(q!=p&&!q.luz&&!E.amigo(q.own,f)&&Math.abs(q.x-p.x)<46+Math.min(q.r,30)&&Math.abs(q.y-p.y)<80&&q.r<70){q.life=0;q.fim=null;bits(q.x,q.y,'#c8f4ff',3)}}})}},
 estalactite:(f,F,t)=>{if([10,15,20,25].includes(t)){const a=mira(f,F),n=(t-10)/5;shot(f,{k:'estala',x:a.x+(n-1.5)*46*F,y:a.c-420,vy:17,r:24,dm:4,kx:1,ky:-3,slow:80,life:40,tk:p=>{if(p.y>a.c-24)p.life=0},fim:p=>bits(p.x,p.y,'#c8f4ff',5)})}},
 nevoa:(f,F,t)=>{if(t==11){const a=mira(f,F);shot(f,{k:'nevoa',x:a.x,y:a.y-60,r:112,dm:1.6,multi:32,kx:0,ky:0,st:6,slow:70,life:200,pierce:1,tras:1})}},
 espelho:(f,F,t)=>{if(t==6){f.contra=34;f.aoContra=(v,a)=>{f.inv=30;estoura(f,(a.x+f.x)/2,f.y-55,'#a8ecff',11,{r:70,grow:7,slow:120,st:34});say(f.x,f.y-150,'Devolvido!','#a8ecff')}}if(t==8)shot(f,{k:'espelho',luz:1,x:f.x+F*34,y:f.y-60,r:0,life:30,tk:p=>{p.x=f.x+F*34;p.y=f.y-60;if(!(f.contra>0))p.life=Math.min(p.life,4)}})},
 patins:(f,F,t)=>{if(t>5&&t<24){f.vx=F*14;f.vy=Math.min(f.vy,0);if(t%4==0)bits(f.x,f.y-4,'#dff6f8',2)}if(t==8||t==16)shot(f,{k:'slash',x:f.x+F*50,y:f.y-22,r:42,vx:F*9,life:7,dm:4.8,kx:3,ky:t>9?-12:-2,slow:60,pierce:1})},
 prisma:(f,F,t)=>{if(t==11)shot(f,{k:'gig',s:'crystal',c:'#8ad8ff',z:26,gi:.2,vx:F*8,r:24,dm:5,life:36,slow:60,fim:p=>{for(let i=0;i<6;i++){const q=i*TAU/6;shot(f,{k:'gig',s:'crystal',c:i%2?'#c88aff':'#8ad8ff',z:14,seta:1,x:p.x,y:p.y,vx:Math.cos(q)*11,vy:Math.sin(q)*11,r:17,dm:3.2,life:24,kx:4,ky:-4})}}})},
 ciclone:(f,F,t)=>{if(t==11)shot(f,{k:'wind',x:f.x+F*120,y:f.y-85,vx:F*1.4,r:66,dm:2.2,multi:14,kx:0,ky:-4,st:18,life:76,pierce:1,tk:p=>suga(p,300,1.1)})},
 falcao:(f,F,t)=>{if(t==5){f.gr=null;f.vy=-13;f.vx=F*4}if(t>14&&t<30&&!f.gr){f.vx=F*11;f.vy=16;if(t%4==0)shot(f,{k:'slash',x:f.x+F*20,y:f.y-20,r:46,vx:F*7,vy:10,life:7,dm:6.5,kx:6,ky:-7,pierce:1})}},
 sumico:(f,F,t)=>{if(t==9){bits(f.x,f.y-50,'#e8f0ff',10);const v=alvo(f,F,620);if(v){let x=v.x-v.face*62;if(!E.hasG(x,v.y))x=v.x+v.face*62;f.x=cl(x,20,W()-20);f.y=f.py=v.y;f.face=Math.sign(v.x-f.x)||1}else f.x=cl(f.x+F*200,20,W()-20);f.gr=null;f.vy=0;f.inv=Math.max(f.inv,16);bits(f.x,f.y-50,'#cfe05a',10)}if(t==14)shot(f,{k:'corte',c:'#cfe05a',ang:-.5,len:150,x:f.x+f.face*56,y:f.y-56,r:56,life:9,dm:9,kx:7,ky:-8,pierce:1})},
 laminas:(f,F,t)=>{if(t==11)for(const q of[-1,0,1])shot(f,{k:'cres',vx:F*13,vy:q*3.4,r:22,dm:2.5,multi:24,life:80,back:1,kx:3,ky:-4})},
 asas:(f,F,t)=>{if(t==9){f.gr=null;f.vy=-18;f.jumps=Math.max(f.jumps,2);f.upUsed=0;shot(f,{k:'ring',x:f.x,y:f.y-55,r:24,grow:8,life:16,dm:7,kx:11,ky:-7,pierce:1});for(const s of[-1,1])shot(f,{k:'gig',s:'pena',c:'#eaffc0',z:22,luz:1,r:0,x:f.x+s*30,y:f.y-60,vx:s*3,vy:-3,life:26})}},
 eco:(f,F,t)=>{if([9,15,21].includes(t))shot(f,{k:'clone',id:E.id(f),tr:E.tr(f),x:f.x-F*20,y:f.y-52,vx:F*(9+(t-9)*.25),r:34,dm:4.6,kx:5,ky:-6,life:62,run:1})}};
M.nomeTec=(id,t)=>TECN[tecDe(id,t)];M.usa=(f,id,ty,t)=>M.tec[tecDe(id,ty)](f,f.face,t);

/* ajudantes: aj:1 marca o dano deles para as missões "só com ajudantes" */
M.ajuda={
 jaca:(f,F)=>shot(f,{k:'jaca',aj:1,x:f.x+F*30,y:f.y-22,vx:F*8,r:28,dm:3.6,multi:11,life:110,kx:1.5,ky:-2,st:16,run:1,pierce:1,on:(v,p)=>{p.vx=F*2.4;p.life=Math.min(p.life,46)}}),
 abelha:(f,F)=>{for(let i=0;i<6;i++)shot(f,{k:'abelha',aj:1,x:f.x-F*10,y:f.y-60-i*9,vx:F*(3+i),vy:(R()-.5)*9,r:12,dm:2.6,kx:2,ky:-3,st:14,life:210,home:.22+i*.02})},
 pipoca:(f,F)=>{const x=f.x+F*46,g=chao(x,f.y-30)??f.y;shot(f,{k:'pipoca',luz:1,tras:1,r:0,x,y:g-38,life:190,tk:p=>{if(p.age>14&&p.age%9==0){const v=foe(f),d=v?cl((v.x-p.x)/34,-9,9):F*4;shot(f,{k:'milho',aj:1,x:p.x,y:p.y-40,vx:d+(R()-.5)*4,vy:-11-R()*3,gr:.5,r:15,dm:2.7,kx:2,ky:-4,st:15,life:90})}}})},
 sino:(f,F)=>{const a=mira(f,F,760);shot(f,{k:'sino',aj:1,x:a.x,y:a.c-480,vy:3,r:46,dm:10,kx:1,ky:-2,st:66,life:90,pierce:1,tk:p=>{if(p.y<a.c-46)p.vy+=.9;else if(!p.did){p.did=1;p.y=a.c-46;p.vy=0;p.life=30;treme(12);E.sfx('sino')}}})},
 relogio:(f,F)=>{shot(f,{k:'relogio',luz:1,r:0,x:f.x,y:f.y-190,life:70,tk:p=>{p.x=f.x;p.y=f.y-190}});for(const v of rivais(f)){v.slow=300;bits(v.x,v.y-60,'#8fe4f4',8)}},
 bode:(f,F)=>shot(f,{k:'bode',aj:1,x:f.x-F*60,y:f.y-32,vx:F*12,r:36,dm:8,multi:30,kx:11,ky:-7,life:104,run:1,pierce:1,tk:p=>{if(p.age==46){p.vx*=-1;p.dir*=-1;p.h.clear()}}}),
 polvo:(f,F)=>{const v=alvo(f,F,760),x=v?v.x:f.x+F*200,y=v?v.y:f.y;shot(f,{k:'polvo',aj:1,x,y:y-60,r:54,wait:14,dm:2.2,multi:13,kx:0,ky:0,st:20,life:80,pierce:1,tk:p=>{const v=alvo(f,F,900);if(v&&Math.abs(v.x-p.x)<90){v.vx*=.2;p.x+=(v.x-p.x)*.3;p.y+=(v.y-60-p.y)*.3}}})},
 drone:(f,F)=>shot(f,{k:'drone',luz:1,r:0,x:f.x,y:f.y-150,life:250,tk:p=>{p.x+=(f.x-f.face*40-p.x)*.12;p.y+=(f.y-150-p.y)*.12;p.dir=f.face;if(p.age%28==20){const v=foe(f);if(v){const q=Math.atan2(v.y-55-p.y,v.x-p.x);p.dir=Math.sign(v.x-p.x)||1;shot(f,{k:'pisca',aj:1,x:p.x,y:p.y,vx:Math.cos(q)*15,vy:Math.sin(q)*15,r:12,dm:2.1,kx:2,ky:-2,st:14,life:50})}}}}),
 tartaruga:(f,F)=>shot(f,{k:'tartaruga',aj:1,x:f.x,y:f.y-50,r:28,dm:4.5,multi:26,kx:10,ky:-6,life:270,pierce:1,out:1,tk:p=>{const q=p.age*.12;p.x=f.x+Math.cos(q)*84;p.y=f.y-46+Math.sin(q)*24;if(f.st=='dead')p.life=0}}),
 dragao:(f,F)=>shot(f,{k:'dragao',luz:1,r:0,x:f.x-F*420,y:f.y-230,vx:F*9,dir:F,life:110,tk:p=>{p.y+=Math.sin(p.age*.2)*2;if(p.age%5==0&&p.age>12)shot(f,{k:'gig',s:'flame',c:p.age%2?'#ffd45a':'#ff7a2a',z:24,aj:1,x:p.x+F*70,y:p.y+16,vx:F*6,vy:10,r:26,dm:2.4,kx:3,ky:-4,life:30,pierce:1,on:arde})}})};

M.sorteia=()=>{let s=0;for(const k in ITENS)s+=ITENS[k][2];s*=R();for(const k in ITENS)if((s-=ITENS[k][2])<=0)return k;return'caju'};
M.pega=(f,k)=>{const s=f.slots[f.si],[t,c]=ITENS[k];
 ({coxinha(){s.hp=Math.min(s.max,s.hp+20)},caju(){f.energy=Math.min(100,f.energy+40)},guarana(){f.bsp=480},pimenta(){f.bdm=480},coco(){for(const q of f.slots)if(q.hp>0)q.hp=Math.min(q.max,q.hp+q.max*.14)},estrela(){f.shield=Math.max(f.shield,240)},presente(){for(const h of f.help)h.cd=0},raio(){f.energy=100},
  bomba(){shot(f,{k:'bombaI',x:f.x+f.face*20,vx:f.face*10,vy:-8,gr:.5,r:20,dm:4,life:80,fim:p=>{estoura(f,p.x,p.y,'#ff8a3a',12,{r:56,grow:8});treme(11)}})}})[k]();say(f.x,f.y-148,t,c)};

/* ---------- Eventos de arena: aviso, depois o perigo passa ---------- */
const N={i:9,nat:1,x:0,y:600,vx:0,vy:0,face:1,ctrl:'nat',slots:[{id:'cordel',dm:1,lk:0,en:0,hp:1,max:1}],si:0,st:'free',n:{},energy:0,dealt:0,maxC:0,maxD:0,kos:0,tm:0};
const passa=(k,s,y,v,o)=>shot(N,{k,x:s>0?-140:W()+140,y,vx:s*v,dir:s,r:40,dm:6,kx:9,ky:-7,life:Math.ceil((W()+300)/v),pierce:1,...o});
M.ev=[['Carrinho desgovernado',s=>passa('carro',s,560,12)],['Revoada de pipas',s=>{for(let i=0;i<4;i++)passa('pipaG',s,330+i*62,11-i*.6,{c:['#e8503a','#ffd45a','#5ad0c0','#ff7ab0'][i],esc:1.2,r:28,dm:4,wait:i*12})}],['Onda no cais',s=>passa('wave',s,525,9,{r:84,dm:7})],['Bicho solto na mata',s=>passa('fera',s,545,14,{cor:'#6a5a4a',esc:1.4,o:{},r:52,dm:7})],
 ['Bola em campo',s=>passa('bola',s,430,11,{esc:1.4,vy:-8,gr:.45,bounce:5,r:28})],['Redemoinho de areia',s=>passa('wind',s,515,6,{r:70,dm:3,multi:22,ky:-9,kx:2})],['Tempestade de raios',s=>{for(let i=0;i<5;i++)shot(N,{k:'bolt',x:W()*(.15+.175*i)+(R()-.5)*60,y:530,r:46,dm:7,kx:2,ky:-10,life:14,wait:18+i*14,pierce:1})}],['Gatos do templo',s=>{for(let i=0;i<4;i++)passa('gato',s,566,9+i*1.6,{cor:['#6a4a5e','#c8803a','#e8dcc8','#4a4a5e'][i],r:30,dm:2.6,wait:i*8,tk:p=>{p.y=566-Math.abs(Math.sin(p.age*.12+i))*70}})}],
 ['Vento de pétalas',s=>{for(let i=0;i<14;i++)passa('gig',s,240+(i*83)%330,10+(i%4),{s:'pena',c:i%2?'#ffb0d0':'#ff7ab0',z:16,gi:.15,r:16,dm:2.2,kx:5,ky:-2,wait:i*5})}],['Moto na contramão',s=>passa('moto',s,560,16,{c:'#e8408a',r:46,dm:7})],['O vulcão acordou',s=>{for(let i=0;i<8;i++){const x=W()*(.08+R()*.84);shot(N,{k:'meteoro',x,y:-140-i*150,vx:s*1.5,vy:11,r:32,dm:6,ky:-8,kx:5,life:170,pierce:1,tk:p=>{const g=chao(p.x,p.y-20);if(g!=null&&p.y>g-26){p.life=0;estoura(N,p.x,g-30,'#ff8a3a',3)}}})}}],
 ['Chuva de estrelas',s=>{for(let i=0;i<9;i++)shot(N,{k:'cadente',x:W()*R(),y:-80-i*90,vx:s*5,vy:11,r:26,dm:4.5,kx:4,ky:-6,life:140})}],['Maré alta',s=>passa('wave',s,525,8,{r:84,dm:6})],['Avalanche',s=>passa('avalanche',s,520,9,{r:88,dm:7,slow:70})]];
M.nat=N;M.evento=G=>{if(--G.evT==70){G.evN=M.ev[G.stage][0];G.evS=R()<.5?1:-1;E.sfx('sino')}if(G.evT<=0){M.ev[G.stage][1](G.evS);G.evN='';G.evT=1150+R()*500}};

/* ---------- Clima ---------- 0 sorteia, 1 limpo, 2 noite, 3 chuva, 4 neve, 5 névoa, 6 fim de tarde */
M.climas=[[0,'Sortear'],[1,'Limpo'],[2,'Noite'],[3,'Chuva'],[4,'Neve'],[5,'Névoa'],[6,'Fim de tarde']];
const PODE=[[2,3,5,6],[2,3,5],[3,5,2],[2,3,5],[2,3,4],[2,5,6],[4,5],[2,5,6],[2,3,4,6],[3,5,4],[2,5],[2],[2,3,6],[2,5,6]];
M.escolhe=(c,st)=>c>1?c:c==1||R()<.4?1:PODE[st][R()*PODE[st].length|0];
const COR={7:'#a878b8',2:'#5a68c8',3:'#7f8fc0',4:'#c8d8f4',5:'#b8c0d8',6:'#ffb088'};
M.ceu=(g,G,Wt,Ht,t,calm)=>{const c=G.cli;if(!(c>1))return;g.save();g.globalCompositeOperation='multiply';g.fillStyle=COR[c];g.fillRect(0,0,Wt,Ht);g.restore();
 if(c==6){const q=g.createLinearGradient(0,0,0,Ht);q.addColorStop(0,'#ff7a5a44');q.addColorStop(1,'#ffd08a00');g.fillStyle=q;g.fillRect(0,0,Wt,Ht)}if(c==3&&!calm&&t%560<5){g.fillStyle='#e8f0ff55';g.fillRect(0,0,Wt,Ht)}};
M.frente=(g,G,Wt,Ht,t,cam,low)=>{const c=G.cli;if(!(c>2)||c==6)return;const n=low?.45:1,cx=cam.x*cam.z;g.save();
 if(c==3){g.strokeStyle='#cfe0ff77';g.lineWidth=2;g.beginPath();for(let i=0;i<110*n;i++){const z=.6+rnd(i)*.8,x=((rnd(i*3)*Wt*1.3-t*4*z-cx*z)%(Wt*1.2)+Wt*1.2)%(Wt*1.2),y=(rnd(i*7)*Ht+t*21*z)%(Ht+40)-20;g.moveTo(x,y);g.lineTo(x-5*z,y+24*z)}g.stroke()}
 if(c==4){g.fillStyle='#ffffffcc';for(let i=0;i<80*n;i++){const z=.5+rnd(i)*1,x=((rnd(i*3)*Wt*1.2+Math.sin(t*.02+i)*26-cx*z)%(Wt+20)+Wt+20)%(Wt+20),y=(rnd(i*7)*Ht+t*2.2*z)%(Ht+20)-10,r=2+z*2.4;g.fillRect(x,y,r,r)}}
 if(c==5)for(let i=0;i<5;i++){const x=((i*420+t*(.4+i*.12)-cx*.5)%(Wt+900)+Wt+900)%(Wt+900)-450,y=Ht*(.5+.11*i),q=g.createRadialGradient(x,y,10,x,y,330);q.addColorStop(0,'#e0e8f840');q.addColorStop(1,'#e0e8f800');g.fillStyle=q;g.save();g.translate(0,y*.55);g.scale(1,.45);g.fillRect(x-340,y-340,680,680);g.restore()}
 g.restore()};
return M}

/* ---------- Finais de combo extras, por tipo ---------- */
const FIM2={fogo:[['Rojão de bolso',(f,F,s,v)=>s(f,{k:'rojao',vx:F*13,vy:-3,r:26,dm:5.5,ky:-12,kx:4,life:22,pierce:1})],['Sol a pino',(f,F,s,v)=>s(f,{k:'sun',x:f.x+F*80,y:f.y-60,vx:F*4,r:40,dm:5.5,ky:-12,kx:3,life:18,pierce:1})]],
 gelo:[['Coluna de geada',(f,F,s,v)=>s(f,{k:'coluna',c:'#a8ecff',x:v.x,y:f.y-70,r:44,wait:3,life:14,dm:5.5,ky:-12,kx:2,slow:60,pierce:1})],['Caco solto',(f,F,s,v)=>{for(const q of[-1,0,1])s(f,{k:'gig',s:'crystal',c:'#8ad8ff',z:16,seta:1,vx:F*13,vy:q*3-2,r:20,dm:2.2,ky:-9,kx:3,life:18,pierce:1})}]],
 vento:[['Corte duplo',(f,F,s,v)=>{for(const a of[-.6,.6])s(f,{k:'corte',c:'#cfe05a',ang:a,len:150,x:v.x,y:v.y-56,r:50,life:9,dm:2.9,ky:-11,kx:3,pierce:1})}],['Batida de asas',(f,F,s,v)=>s(f,{k:'ring',x:f.x,y:f.y-55,r:26,grow:9,life:14,dm:5.5,ky:-10,kx:8,pierce:1})]]};

/* ---------- Desenhos ---------- */
const olho=(c,x,y,k=1)=>{part(c,'#ffffff',oval(c,x,y,5*k,5.5*k),{s:0,w:1.6});rc(c,OUT,x-.5*k,y-3*k,3.4*k,5*k)};
Object.assign(DP,{
 jaca(c,p,a){vira(c,p);const m=Math.abs(Math.sin(a*.45))*.42,K='#4f9a4a',s=Math.sin(a*.6)*6;part(c,K,()=>{c.moveTo(-24,-8);c.quadraticCurveTo(-52,-8+s,-68,8+s);c.quadraticCurveTo(-44,14,-20,12);c.closePath()},{s:4,w:2.5});for(const x of[-18,8])part(c,'#3a7a3a',()=>c.roundRect(x+(x<0?s:-s)*.6,8,12,13,4),{s:2});part(c,K,oval(c,-6,1,27,14),{s:6,w:2.5});for(let i=0;i<5;i++)part(c,'#357a3a',poly(c,[[-26+i*10,-10],[-21+i*10,-19],[-16+i*10,-11]]),{s:0});c.translate(16,0);c.save();c.rotate(m*.5);part(c,'#5aa854',()=>c.roundRect(0,1,40,9,4),{s:2,w:2.2});for(let i=0;i<4;i++)part(c,'#fff',poly(c,[[8+i*8,2],[12+i*8,-5],[15+i*8,2]]),{s:0,w:1});c.restore();c.rotate(-m);part(c,K,()=>{c.moveTo(-4,-14);c.quadraticCurveTo(10,-17,18,-9);c.lineTo(42,-6);c.lineTo(42,2);c.lineTo(-2,3);c.closePath()},{s:4,w:2.5});for(let i=0;i<4;i++)part(c,'#fff',poly(c,[[12+i*8,1],[15+i*8,8],[19+i*8,1]]),{s:0,w:1});olho(c,7,-14,1)},
 abelha(c,p,a){vira(c,p);const w=a%4<2?-15:-7;for(const x of[-5,3])part(c,'#e8f8ff',oval(c,x,w,6,9,-.3),{s:1,w:1.3});part(c,'#ffc83a',oval(c,0,0,14,10),{s:3,w:2});rc(c,OUT,-6,-8,4,16);rc(c,OUT,2,-8,4,16);part(c,'#5a3a2a',poly(c,[[-13,-2],[-21,0],[-13,3]]),{s:0});olho(c,10,-3,.7)},
 pipoca(c,p,a){const s=Math.sin(a*.8)*1.5;for(const x of[-18,18]){part(c,'#3a3440',oval(c,x,32,9,9),{s:2});part(c,'#ffd45a',oval(c,x,32,4,4),{s:0})}part(c,'#e2352a',()=>c.rect(-30,2,60,28),{s:5,w:3});for(let i=0;i<4;i++)rc(c,'#fff4e0',-24+i*15,4,7,24);part(c,'#cfeefa',()=>c.rect(-26,-26,52,28),{s:3,w:2.5});for(let i=0;i<13;i++)part(c,i%3?'#fff8e0':'#ffe9a0',oval(c,-19+(i*11)%40,-3-(i%3)*7+s,6,5.5),{s:1,w:1});part(c,'#e2352a',()=>{c.moveTo(-34,-26);c.quadraticCurveTo(0,-52,34,-26);c.closePath()},{s:4,w:3});part(c,'#ffd45a',oval(c,0,-41,5,5),{s:1})},
 milho(c,p,a){c.rotate(a*.3);for(const [x,y] of[[-5,-3],[5,-4],[0,5]])part(c,'#fff8e0',oval(c,x,y,8,7.5),{s:2,w:1.8});rc(c,'#ffc83a',-2,-2,5,5)},
 sino(c,p,a){if(p.vy)for(let i=0;i<4;i++)rc(c,'#ffffff88',-34+i*22,-92-((a*9+i*15)%30),4,26);else{c.rotate(Math.sin(a*.7)*.16);c.strokeStyle='#ffe9a0';c.lineWidth=4;for(const s of[-1,1]){c.beginPath();c.arc(s*48,0,16+(a%10),s>0?-.8:Math.PI-.8,s>0?.8:Math.PI+.8);c.stroke()}}part(c,'#8a5a2a',oval(c,0,-48,9,9),{s:2,w:3});part(c,'#d8a03a',()=>{c.moveTo(-20,-42);c.quadraticCurveTo(0,-54,20,-42);c.quadraticCurveTo(30,-8,30,24);c.lineTo(42,40);c.lineTo(-42,40);c.lineTo(-30,24);c.quadraticCurveTo(-30,-8,-20,-42)},{s:10,w:4});line(c,'#8a5a2a',4,[-29,14],[29,14]);line(c,'#8a5a2a',3,[-25,-14],[25,-14]);for(const x of[-14,0,14])part(c,'#ffd880',oval(c,x,0,4,4),{s:1});part(c,'#8a5a2a',oval(c,0,43,9,6),{s:2})},
 relogio(c,p,a){const z=Math.min(1,a/8);c.scale(z,z);c.strokeStyle='#8fe4f488';c.lineWidth=5;c.beginPath();c.arc(0,0,38+(a*2)%40,0,TAU);c.stroke();for(const s of[-1,1])part(c,'#c8503a',oval(c,s*20,-27,11,9,s*.6),{s:3,w:2.5});part(c,'#e8b03a',oval(c,0,0,33,33),{s:6,w:3.5});part(c,'#fff8ea',oval(c,0,0,25,25),{s:0,w:2});for(let i=0;i<12;i++)rc(c,OUT,Math.cos(i*TAU/12)*20-1.5,Math.sin(i*TAU/12)*20-1.5,3,3);line(c,OUT,4,[0,0],[Math.cos(-a*.35)*17,Math.sin(-a*.35)*17]);line(c,'#c8242e',4,[0,0],[Math.cos(-a*.05)*11,Math.sin(-a*.05)*11])},
 bode(c,p,a){vira(c,p);const s=Math.sin(a*.6)*9;for(const [x,k] of[[-26,s],[-14,-s],[12,-s],[24,s]])part(c,'#c8b8a0',()=>c.roundRect(x+k*.6,10,9,24,3),{s:2,w:2});part(c,'#f0e6d4',oval(c,0,0,36,20),{s:7,w:3});for(let i=0;i<6;i++)part(c,'#fff8ea',oval(c,-26+i*10,-12+(i%2)*4,9,7),{s:1,w:1.5});c.save();c.translate(34,-14);c.rotate(.35);part(c,'#f0e6d4',()=>c.roundRect(-10,-14,32,24,10),{s:4,w:2.5});part(c,'#d8c8b0',oval(c,-8,-6,5,10,.7),{s:1});part(c,'#d8c8b0',poly(c,[[8,9],[17,9],[11,24]]),{s:1});olho(c,10,-5,.9);c.strokeStyle=OUT;c.lineWidth=11;c.beginPath();c.arc(-8,-14,15,-2.7,.3);c.stroke();c.strokeStyle='#8a6a4a';c.lineWidth=7;c.stroke();c.restore();for(let i=0;i<3;i++)rc(c,'#ffffff88',-58-i*14,-10+i*13,22,4)},
 polvo(c,p,a){const K='#c85ab0',z=p.wait>0?.4+.6*(1-p.wait/14):1;c.scale(z,z);for(let i=0;i<6;i++){const s=i<3?-1:1,k=i%3,w=Math.sin(a*.25+i)*8;c.strokeStyle=OUT;c.lineWidth=17;c.lineCap='round';c.beginPath();c.moveTo(s*(8+k*7),-8);c.quadraticCurveTo(s*(44+k*8),6+k*10+w,s*(24-k*4),40+k*8-w);c.stroke();c.strokeStyle=K;c.lineWidth=12;c.stroke();for(let j=0;j<2;j++)part(c,'#ffb0e0',oval(c,s*(34+k*4-j*6),12+k*9+j*14,3,3),{s:0,w:1})}part(c,K,()=>{c.moveTo(-30,-4);c.quadraticCurveTo(-40,-62,0,-64);c.quadraticCurveTo(40,-62,30,-4);c.quadraticCurveTo(0,10,-30,-4)},{s:9,w:3.5});olho(c,-11,-24,1.7);olho(c,11,-24,1.7);part(c,'#ffd45a',poly(c,[[-14,-58],[0,-78],[14,-58]]),{s:3,w:2.5});line(c,OUT,3,[-6,-8],[0,-5],[6,-8])},
 drone(c,p,a){vira(c,p);c.translate(0,Math.sin(a*.15)*4);c.fillStyle='#d8ff7a44';c.beginPath();c.arc(-14,8,22+Math.sin(a*.3)*4,0,TAU);c.fill();for(const x of[-10,8])part(c,'#dff6ff',oval(c,x,-19,a%4<2?17:9,5,a%4<2?.1:.5),{s:0,w:1.3});part(c,'#8a94a8',oval(c,0,0,22,15),{s:5,w:2.5});rc(c,'#5a6478',-3,-13,3,26);part(c,'#d8ff5a',oval(c,-15,4,10,9),{s:2,w:2});part(c,'#6fd3ff',oval(c,13,-3,8,8),{s:2,w:2});rc(c,'#ffffff',14,-7,4,4);line(c,OUT,2.5,[14,-12],[20,-24]);part(c,'#e8503a',oval(c,20,-25,3.5,3.5),{s:0})},
 pisca(c,p,a){c.rotate(Math.atan2(p.vy,p.vx));for(const [w,l,k] of[[8,34,'#8aff5a66'],[5,26,'#d8ff7a'],[2,18,'#ffffff']]){c.fillStyle=k;c.beginPath();c.ellipse(-l*.3,0,l*.7,w,0,0,TAU);c.fill()}},
 tartaruga(c,p,a){vira(c,p);c.rotate(Math.sin(a*.2)*.12);for(const [x,q] of[[-17,.5],[15,-.4]])part(c,'#7ac86a',oval(c,x,14+Math.sin(a*.4+x)*3,10,6,q),{s:2,w:2});part(c,'#7ac86a',oval(c,30,-1,11,9),{s:3,w:2});olho(c,33,-3,.8);part(c,'#3a7a4a',()=>{c.moveTo(-28,8);c.quadraticCurveTo(-26,-28,0,-28);c.quadraticCurveTo(26,-28,28,8);c.closePath()},{s:7,w:3});for(const [x,y] of[[-13,-6],[0,-16],[13,-6],[0,0]])part(c,'#a8d85a',poly(c,[[x-6,y],[x-3,y-6],[x+4,y-6],[x+7,y],[x+3,y+5],[x-3,y+5]]),{s:1,w:1.3});part(c,'#e8dca0',()=>c.roundRect(-30,5,60,8,4),{s:2,w:2})},
 dragao(c,p,a){vira(c,p);for(let i=9;i>=0;i--){const x=22-i*20,y=Math.sin(a*.25-i*.7)*15,r=18-i*1.3;if(i%2)part(c,'#ffb03a',poly(c,[[x-8,y-r+3],[x,y-r-13],[x+8,y-r+3]]),{s:0,w:1.5});part(c,'#d8352a',oval(c,x,y,r,r*.92),{s:4,w:2.5});part(c,'#ffd890',oval(c,x,y+r*.5,r*.55,r*.3),{s:0,w:0});if(i==3||i==7)line(c,'#ffb03a',5,[x,y+r-2],[x+5,y+r+10])}const y=Math.sin(a*.25)*15;c.translate(38,y);part(c,'#d8352a',()=>{c.moveTo(-16,-16);c.quadraticCurveTo(8,-24,20,-9);c.lineTo(42,-6);c.lineTo(42,4);c.lineTo(8,6);c.lineTo(34,15);c.quadraticCurveTo(4,22,-16,12);c.closePath()},{s:6,w:3});for(let i=0;i<3;i++)part(c,'#fff',poly(c,[[18+i*8,4],[21+i*8,10],[24+i*8,4]]),{s:0,w:1});olho(c,8,-9,1.1);for(const q of[-14,-2])line(c,'#ffd45a',5,[q,-16],[q-12,-36],[q-4,-44]);line(c,'#ffd45a',3,[40,0],[58,10+Math.sin(a*.3)*8]);for(let i=0;i<4;i++)part(c,'#ffb03a',poly(c,[[-14,-14+i*8],[-34,-12+i*9+Math.sin(a*.4+i)*4],[-14,-7+i*8]]),{s:0,w:1.4})},
 meteoro(c,p,a){c.rotate(Math.atan2(p.vy,p.vx||.01));for(const [w,l,k] of[[34,150,'#e8352a88'],[25,112,'#ff8a2a'],[14,76,'#ffe27a']]){c.fillStyle=k;c.beginPath();c.moveTo(0,-w);c.quadraticCurveTo(-l*.6,-w*.7,-l,Math.sin(a*.8)*10);c.quadraticCurveTo(-l*.6,w*.7,0,w);c.fill()}c.rotate(a*.12);part(c,'#7a4a3a',poly(c,[[-26,-12],[-8,-29],[18,-25],[30,-4],[20,22],[-4,29],[-26,14]]),{s:8,w:3});part(c,'#ffb03a',oval(c,-7,-5,8,6),{s:0,w:1.5});part(c,'#ffb03a',oval(c,11,9,6,5),{s:0,w:1.5})},
 mina(c,p,a){const on=p.age>36;if(on&&a%30<15){c.fillStyle='#ff5a3a44';c.beginPath();c.arc(0,-4,26,0,TAU);c.fill()}part(c,'#4a4658',()=>{c.moveTo(-24,10);c.quadraticCurveTo(-20,-9,0,-9);c.quadraticCurveTo(20,-9,24,10);c.closePath()},{s:4,w:2.5});for(const x of[-16,0,16])part(c,'#8a94a8',oval(c,x,3,3,3),{s:0});part(c,on&&a%30<15?'#ff5a3a':'#8a2a2a',oval(c,0,-11,6,5),{s:1,w:2})},
 muralha(c,p,a){const h=Math.min(1,a/7);c.translate(0,62);c.scale(1,h);for(const [x,w,t] of[[-30,17,-92],[28,16,-80],[0,24,-122]])part(c,x?'#8ad0f0':'#b8ecff',poly(c,[[x-w,0],[x-w*.9,t+26],[x-w*.2,t],[x+w*.8,t+20],[x+w,0]]),{s:8,w:3});line(c,'#ffffff',4,[-10,-24],[-10,-84]);line(c,'#ffffff',3,[-36,-20],[-36,-54]);line(c,'#5aa0d0',2.5,[8,-10],[14,-44],[4,-70])},
 estala(c,p,a){part(c,'#a8e4fa',poly(c,[[-17,-46],[17,-46],[9,-8],[0,30],[-10,-10]]),{s:6,w:3});line(c,'#ffffff',3,[-7,-38],[-4,-8]);rc(c,'#ffffff77',-14,-84,4,28);rc(c,'#ffffff77',10,-74,4,20)},
 nevoa(c,p,a){c.globalAlpha*=.62*Math.min(1,a/20);for(let i=0;i<9;i++){const q=i*TAU/9+a*.01,r=p.r*(.35+.4*rnd(i));c.fillStyle=i%2?'#cfe8f8':'#e8f6ff';c.beginPath();c.ellipse(Math.cos(q)*p.r*.6,Math.sin(q)*p.r*.32+Math.sin(a*.05+i)*5,r,r*.55,0,0,TAU);c.fill()}for(let i=0;i<7;i++)rc(c,'#ffffff',Math.sin(i*3+a*.03)*p.r*.8,Math.cos(i*5+a*.04)*p.r*.45,5,5)},
 espelho(c,p,a){vira(c,p);const z=Math.min(1,a/5);c.scale(z,1);part(c,'#d8b04a',oval(c,0,0,27,58),{s:5,w:3});part(c,'#a8ecff',oval(c,0,0,20,50),{s:4,w:2});c.strokeStyle='#ffffff';c.lineWidth=5;c.beginPath();c.moveTo(-9,18);c.lineTo(8,-18);c.moveTo(-9,30);c.lineTo(4,4);c.stroke();part(c,'#e8408a',oval(c,0,-58,7,7),{s:2,w:2})},
 bombaI(c,p,a){c.rotate(a*.2);c.scale(1.2,1.2);DITEM.bomba(c)}});
