'use strict';
/* Dinâmicas da luta (aparo, esquiva perfeita, choque, fúria, objetos, Centelha),
   regras malucas, Torre sem fim e metas do dia. */
const REGRAS=[['normal','Normal','A luta de sempre'],['lua','Gravidade da Lua','Pulos altos e quedas lentas'],['turbo','Turbo','Todos 35% mais rápidos'],['gigante','Gigantes','Todos enormes, com mais alcance'],['vampiro','Vampiros','Bater cura quem bate'],['raio','Super liberado','A energia enche em segundos'],['bomba','Chuva de barris','Barris explosivos sem parar'],['vidro','De vidro','Todo golpe dói o dobro'],['sorte','Sortear','Uma regra diferente a cada luta']];
/* bênçãos que só existem na Torre */
const BENT={banquete:['Banquete','Cura metade da vida de todos agora'],asa:['Sandália alada','Mais um pulo no ar'],trovao:['Escudo do trovão','Aparar um golpe solta um raio no rival'],pavio:['Passo de brasa','A esquiva perfeita deixa uma explosão para trás'],furia:['Coração em fúria','A Fúria vem mais cedo, com metade da vida'],amigo:['Chamado','Ajudantes voltam na metade do tempo'],mira:['Arremesso pesado','Objetos causam o dobro de dano']};
const METAS=[['Vença 3 lutas',3,(G,w)=>+w],['Faça 6 nocautes',6,G=>G.P[0].kos],['Cause 1.200 de dano',1200,G=>Math.round(G.P[0].dealt)],['Apare 3 golpes',3,G=>G.P[0].n.aparos],['Faça 2 esquivas perfeitas',2,G=>G.P[0].n.esqs],['Arremesse 4 objetos',4,G=>G.P[0].n.objs],['Use o super 3 vezes',3,G=>G.P[0].n.supers],['Faça um combo de 8 golpes',1,G=>+(G.P[0].maxC>=8)],['Acerte 2 golpes em dupla',2,G=>G.P[0].n.duplas],['Vença 2 lutas sem cair da arena',2,(G,w)=>+(w&&!G.P[0].n.quedas)],['Passe 3 andares na Torre',3,(G,w)=>+(w&&G.mode=='torre')],['Vença uma luta com regra maluca',1,(G,w)=>+(w&&G.reg!='normal')],['Vença 2 missões da campanha',2,(G,w)=>+(w&&G.mode=='camp')],['Pegue 5 itens',5,G=>G.P[0].n.itens],['Use a técnica 5 vezes',5,G=>G.P[0].n.tecs]];
const DICAS=['em algumas arenas o chão racha com golpes fortes, quebra e todos caem em outro cenário.','defender bem na hora do golpe apara: o rival fica zonzo e projéteis voltam.','correr através de um golpe é esquiva perfeita: o tempo desacelera e você bate mais forte.','bata nos barris e caixas para arremessar no rival.','a Centelha enche o super de quem der o último golpe nela.','com pouca vida e sem reservas, a Fúria deixa você mais rápido e forte.','dois golpes fortes ao mesmo tempo se chocam e ninguém leva dano.','no Treino, abra a pausa e peça para o boneco atacar: é ótimo para praticar o aparo.'];
function criaDinamica(E){const {$,FI,TYPE,ST,S,D,shot,hurt,say,bit,sfx,OP,cfg,save,load,ico,face,BEN,mist,show,crate}=E,R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),DN={on:false};
const G=()=>E.G(),anel=(x,y,c,l=18)=>G().fx.push({k:'anel',x,y,c,a:0,l}),chuva=(x,y,c,n)=>{for(let i=0;i<n;i++)bit(x,y,c)};
const lento=n=>{const q=G();if(!E.calm()&&!E.demo())q.len=Math.max(q.len||0,n)};

/* ---------- Começo da luta ---------- */
DN.arma=q=>{Object.assign(q,{ob:[],obT:150,ce:null,ceT:1500+R()*700,len:0,foco:null,reg:'normal'});if(E.demo())return;
 let r=['duelo','dois','confusao','treino'].includes(q.mode)?REGRAS[cfg.regra][0]:q.mode=='torre'?T.reg:'normal';if(r=='sorte')r=REGRAS[1+R()*7|0][0];q.reg=r;
 if(q.mode=='torre')sobe(q);
 for(const f of q.P){f.bn=f.bn||{};if(r=='turbo')for(const s of f.slots)s.sp*=1.35;if(r=='gigante')f.big=1;if(r=='vampiro')f.leech=(f.leech||0)+.25;if(r=='vidro')for(const s of f.slots)s.df*=2}
 q.gv=r=='lua'?.5:1;if(r!='normal')q.tag=REGRAS.find(x=>x[0]==r)[1]};

/* ---------- Defesa na hora certa ---------- */
DN.apara=(v,a,o,dir)=>{v.n.aparos++;v.gt=50;v.energy=Math.min(100,v.energy+18);v.gp=Math.min(100,v.gp+25);v.inv=Math.max(v.inv,8);sfx('aparo');E.trava(9);lento(12);const x=v.x+v.face*34,y=v.y-62;anel(x,y,'#fff3d6',20);chuva(x,y,'#ffe27a',9);say(v.x,v.y-150,'Aparou!','#ffe27a',1.15);
 const p=o.p;if(p){if(p.vx&&!p.tk&&!p.back&&!p.home&&!p.aj&&!p.run&&!p.grow){p.own=v;p.vx*=-1.25;p.dir*=-1;p.dm*=1.2;p.h=new Map();p.life=Math.max(p.life,60);p.refl=1}}
 else if(!a.nat&&a.atk!='ult'){Object.assign(a,{st:'hurt',atk:null,buf:null,t:0,cmb:0,cmbD:0,stun:a.big?24:40,vx:dir*-6,face:-v.face});say(a.x,a.y-150,'Zonzo','#fff3d6',.8)}
 if(v.bn?.trovao&&!a.nat)shot(v,{k:'bolt',x:a.x,y:a.y-70,r:44,dm:7*v.bn.trovao,kx:2,ky:-7,life:14,wait:4,pierce:1});return true};
DN.esquiva=(v,a)=>{if(v.esq<=0||v.inv>9||a==v||v.st=='dead'||v.out||G().over||E.demo())return;v.esq=0;v.n.esqs++;v.inv=22;v.energy=Math.min(100,v.energy+15);v.bdm=Math.max(v.bdm||0,100);sfx('aparo');lento(22);anel(v.x,v.y-55,'#8fe4f4',22);say(v.x,v.y-150,'Esquiva perfeita!','#8fe4f4',1.05);
 if(v.bn?.pavio)shot(v,{k:'ring',x:v.x,y:v.y-55,r:30,grow:9,life:14,dm:9*v.bn.pavio,kx:10,ky:-8,pierce:1,wait:5})};
/* dois golpes fortes ao mesmo tempo */
const FORTE=new Set(['hv','f1','f2','f3','rush','dashsp']);
DN.choque=(f,v,AT)=>{if(!FORTE.has(f.atk)||v.st!='atk'||!FORTE.has(v.atk)||f.face==v.face||f.inv>0||v.inv>0)return false;const a=AT[v.atk];if(v.t<a.a[0]-4||v.t>a.a[1]+2)return false;
 for(const q of[f,v]){Object.assign(q,{st:'hurt',atk:null,buf:null,t:0,cmb:0,cmbD:0,stun:15,vx:-q.face*10,vy:-4,gr:null});q.energy=Math.min(100,q.energy+8);q.n.choqs++}
 const x=(f.x+v.x)/2,y=(f.y+v.y)/2-62;E.trava(11,9);sfx('big');E.pop(x,y,'big','#a06aff');anel(x,y,'#fff3d6',22);say(x,y-80,'Choque!','#ffe27a',1.3);return true};
/* último nocaute da luta */
DN.nocaute=v=>{const q=G();if(E.demo()||q.mode=='confusao'||q.mode=='treino'||v.slots.some(s=>s.hp>0)||E.CP().volta?.()&&q.cp&&v.i)return;const vivos=q.P.filter(f=>f!=v&&!f.out&&f.st!='dead');if(vivos.some(f=>E.amigo(f,v))||!vivos.length)return;q.foco={x:v.x,y:Math.min(v.y,640)-60};lento(46)};

/* ---------- Objetos arremessáveis e Centelha ---------- */
const OB={caixa:{dm:8,b:0},barril:{dm:4,b:0},vaso:{dm:7,b:0},bola:{dm:7,b:4}},SPR={};
const spr=k=>{if(SPR[k])return SPR[k];const c=document.createElement('canvas');c.width=c.height=26;const q=c.getContext('2d'),r=(f,x,y,w,h)=>{q.fillStyle=f;q.fillRect(x,y,w,h)};
 if(k=='caixa'){r('#241226',1,3,24,22);r('#b97a3f',2,4,22,20);r('#d89a56',2,4,22,2);r('#8c5736',2,22,22,2);for(const y of[10,16])r('#7a4a2c',4,y,18,1);r('#e0a868',2,4,3,20);r('#a0643a',21,4,3,20);for(let i=0;i<15;i++)r('#8c5736',5+i,6+i,2,2);for(const [x,y] of[[3,6],[3,21],[22,6],[22,21]])r('#ffe9a3',x,y,1,1)}
 else if(k=='barril'){r('#241226',4,1,18,24);r('#241226',3,4,20,18);r('#c8322e',5,2,16,22);r('#c8322e',4,5,18,16);r('#f0604a',6,3,3,20);r('#8a1c22',18,3,3,20);for(const y of[6,18]){r('#3a3f5c',4,y,18,2);r('#8a92b8',6,y,4,1)}r('#ffd061',10,9,6,8);r('#241226',12,10,2,4);r('#241226',12,15,2,1);r('#7a5a3a',12,0,2,2);r('#ffe27a',14,0,2,1)}
 else if(k=='vaso'){r('#241226',8,1,10,4);r('#241226',9,4,8,3);r('#241226',4,7,18,13);r('#241226',7,19,12,6);r('#f0c048',9,2,8,2);r('#c8902e',10,4,6,3);r('#f0c048',5,8,16,11);r('#ffe9a3',6,9,3,8);r('#b07a22',18,9,3,9);r('#c8902e',8,19,10,5);for(let i=0;i<4;i++)r(i%2?'#2f8ac8':'#8a1c22',7+i*3,12,2,3)}
 else{q.fillStyle='#241226';q.beginPath();q.arc(13,13,12.5,0,7);q.fill();['#e2453a','#fff3d6','#2f8ac8','#ffd061','#4aa85c','#fff3d6'].forEach((f,i)=>{q.fillStyle=f;q.beginPath();q.moveTo(13,13);q.arc(13,13,11,i*1.047,i*1.047+1.05);q.fill()});r('#fff',7,6,3,2);r('#fff3d6',11,11,4,4)}
 return SPR[k]=c};
DN.des=(g,k,a)=>{g.save();g.rotate(a);g.imageSmoothingEnabled=false;g.drawImage(spr(k),-27,-27,54,54);g.restore()};
const quebra=(f,p)=>{const q=G(),x=p.x,y=Math.min(p.y,1000);if(p.y>1050)return;chuva(x,y,{caixa:'#d89a56',barril:'#ff8a3a',vaso:'#f0c048',bola:'#fff3d6'}[p.o],10);
 if(p.o=='caixa')q.it.push({k:E.MA().sorteia(),x,y:y-10,vy:-5,l:700});
 if(p.o=='vaso'&&!f.nat){f.energy=Math.min(100,f.energy+20);say(x,y-40,'+20 energia','#6fd3e3',.85)}
 if(p.o=='barril'){E.trava(4,13);sfx('big');E.pop(x,y,'big','#ff8a3a');shot(f,{k:'ring',x,y,r:36,grow:8,life:13,dm:11*(p.mu||1),kx:12,ky:-10,pierce:1})}};
const joga=(o,f,dir,up,kx=8)=>{const q=G(),d=OB[o.k],mu=1+(f.bn?.mira||0);q.ob=q.ob.filter(z=>z!=o);if(f.n)f.n.objs++;sfx('hit');E.pop(o.x,o.y-26,'hit','#fff3d6');shot(f,{k:'obj',o:o.k,mu,x:o.x,y:o.y-28,vx:dir*(up?4:9+kx*.5),vy:up?-15:-5,gr:.5,r:27,dir,dm:d.dm*mu,kx:9,ky:-8,life:170,bounce:d.b,...(d.b?{multi:26}:{}),fim:p=>quebra(p.own,p)})};
const perto=(o,x,y,r)=>{const dx=Math.max(0,Math.abs(o.x-x)-22),dy=Math.max(0,Math.abs(o.y-27-y)-27);return dx*dx+dy*dy<r*r};
const racha=(f,dm)=>{const q=G(),c=q.ce;if(!c||f.nat)return;c.hp-=dm;c.fl=5;sfx('hit');chuva(c.x,c.y,'#ffe27a',4);if(c.hp>0)return;q.ce=null;q.ceT=2300+R()*900;f.energy=100;f.n.cents++;S(f).hp=Math.min(S(f).max,S(f).hp+8);E.trava(8,12);lento(18);sfx('ult');E.pop(c.x,c.y,'big','#ffe27a');anel(c.x,c.y,'#fff3d6',26);say(f.x,f.y-155,'Centelha! Super pronto','#ffe27a',1.1)};
/* golpe corpo a corpo encostando em objeto ou Centelha */
DN.bate=(f,bx,rc,up,a)=>{const q=G();if(!q.ob)return;for(const o of q.ob)if(!f.hit.has(o)&&Math.abs(o.x-bx)<rc/2+24&&o.y>f.y-(up?150:105)&&o.y-50<f.y+8){f.hit.add(o);joga(o,f,f.face,up,a.kx)}
 const c=q.ce;if(c&&!f.hit.has(c)&&Math.abs(c.x-bx)<rc/2+30&&c.y>f.y-(up?215:160)&&c.y<f.y+30){f.hit.add(c);f.landed=1;racha(f,a.dm)}};
DN.passo=q=>{if(!q.ob||E.demo())return;const cheio=OP.obj;
 if(cheio&&!q.over&&--q.obT<=0){q.obT=q.reg=='bomba'?110:560+R()*260;if(q.ob.length<(q.reg=='bomba'?6:3)){const p=q.pl[R()*q.pl.length|0],k=q.reg=='bomba'?'barril':['caixa','caixa','barril','barril','vaso','bola'][R()*6|0];q.ob.push({k,x:p.x+34+R()*(p.w-68),y:40,vy:0,pl:null})}}
 for(const o of q.ob){if(o.pl){const p=o.pl;o.x+=p.dx||0;o.y=p.y}else{const oy=o.y;o.vy=Math.min(o.vy+.45,11);o.y+=o.vy;for(const p of q.pl)if(o.x>p.x&&o.x<p.x+p.w&&oy<=p.y+2&&o.y>=p.y){o.y=p.y;o.pl=p;sfx('guard');chuva(o.x,o.y,'#e8dcc8',3);break}}}
 q.ob=q.ob.filter(o=>o.y<1100);
 if(cheio&&!['camp','treino'].includes(q.mode)&&q.intro<=0&&!q.over){if(!q.ce&&--q.ceT<=0){q.ce={x:q.s.W/2,y:-40,hp:26,t:0};sfx('sino');say(q.s.W/2,300,'A Centelha apareceu!','#ffe27a',1.2)}
  if(q.ce){const c=q.ce;c.t++;if(c.fl>0)c.fl--;c.x=q.s.W/2+Math.sin(c.t*.011)*q.s.W*.27;c.y+=(395+Math.sin(c.t*.026)*75-c.y)*.06;if(c.t>960){q.ce=null;q.ceT=1900}}}
 for(const p of q.pr){if(p.luz||p.k=='obj'||p.wait>0||p.life<=0||!(p.dm>0))continue;for(const o of q.ob)if(perto(o,p.x,p.y,p.r)){joga(o,p.own,Math.sign(p.vx)||Math.sign(o.x-p.x)||1,false);if(!p.pierce&&!p.multi)p.life=0;break}
  const c=q.ce;if(c&&p.cei!=c&&Math.hypot(c.x-p.x,c.y-p.y)<p.r+26){p.cei=c;racha(p.own,p.dm);if(!p.pierce&&!p.multi)p.life=0}}
 for(const f of q.P){if(f.out||f.st=='dead')continue;if(q.reg=='raio')f.energy=Math.min(100,f.energy+.2);if(f.bn?.amigo&&q.intro<=0)for(const h of f.help)if(h.cd>0)h.cd-=f.bn.amigo;
  if(!f.fur&&q.mode!='treino'&&!(q.cp&&f.i)&&!(f.big&&q.reg!='gigante')&&S(f).hp<S(f).max*(f.bn?.furia?.5:.3)&&f.slots.every((s,i)=>i==f.si||s.hp<=0)){f.fur=1;f.bdm=f.bsp=480;f.energy=Math.min(100,f.energy+30);f.n.furias++;sfx('tec');E.trava(6,8);anel(f.x,f.y-55,'#ff6a4a',26);q.fx.push({k:'raioS',x:f.x,y:f.y,c:'#a06aff',a:0,l:30,r:0});chuva(f.x,f.y-50,'#ff6a4a',14);say(f.x,f.y-155,'Fúria!','#ff8a6a',1.35)}}};
DN.mundo=(g,q,t)=>{if(!q.ob)return;for(const o of q.ob){if(o.pl){g.fillStyle='#0b08124d';g.beginPath();g.ellipse(o.x,o.y+2,30,5,0,0,7);g.fill()}g.save();g.translate(o.x,o.y-27);DN.des(g,o.k,0);g.restore()}
 const c=q.ce;if(c){g.save();g.translate(c.x,c.y);const r=30+Math.sin(t*.12)*4,G2=g.createRadialGradient(0,0,4,0,0,r*2.3);G2.addColorStop(0,'#fff8d0');G2.addColorStop(.35,'#ffd06199');G2.addColorStop(1,'#ffd06100');g.fillStyle=G2;g.beginPath();g.arc(0,0,r*2.3,0,7);g.fill();g.rotate(t*.03);for(const [z,k] of[[r,'#241226'],[r-5,c.fl>0?'#fff':'#ffc23d'],[r*.5,'#fff8d0']]){g.fillStyle=k;g.beginPath();for(let i=0;i<8;i++){const m=i%2?z*.42:z;g.lineTo(Math.cos(i*.7854)*m,Math.sin(i*.7854)*m)}g.closePath();g.fill()}g.restore()}};
/* a máquina também usa os objetos e disputa a Centelha */
DN.pensa=(f,I,dir,ad,dy,lv)=>{const q=G();if(!q.ob)return false;const o=q.ob.find(o=>Math.abs(o.x-f.x-dir*50)<46&&Math.abs(o.y-f.y)<40);if(o&&ad>120&&ad<620&&Math.abs(dy)<110&&R()<[.2,.45,.7][lv]){f.face=dir;I.heavy=true;return true}
 const c=q.ce;if(c&&R()<[.25,.45,.6][lv]){const x=c.x-f.x,y=c.y-f.y;if(Math.abs(x)<520){if(Math.abs(x)>34)I[x>0?'r':'l']=true;if(Math.abs(x)<90&&y>-190){I.light=true;return true}if(y<-120)I.jump=true;return true}}return false};
/* boneco de treino que ataca, para praticar o aparo */
DN.boneco=f=>{const q=G(),v=q.P[0],I={};if(!DN.ataca||f.st=='hurt')return I;const dx=v.x-f.x,ad=Math.abs(dx);f.bt=(f.bt||0)+1;if(ad>84)I[dx>0?'r':'l']=true;else if(f.bt%95==0){f.face=Math.sign(dx)||1;I[f.bt%190==0?'heavy':'light']=true}return I};
DN.pausa=()=>G().mode=='treino'?`<div class="row"><button data-bon="1" aria-pressed="${!!DN.ataca}">${ic('alvo','p')}${DN.ataca?'Boneco: atacando':'Boneco: parado'}</button></div>`:'';
$('pAlvo').addEventListener('click',e=>{if(!e.target.closest('[data-bon]'))return;DN.ataca=!DN.ataca;$('pAlvo').innerHTML=DN.pausa()});

/* ---------- Nota da luta ---------- */
DN.nota=(q,win)=>{const f=q.P[0],n=f.n,hp=f.slots.reduce((a,s)=>a+Math.max(0,s.hp),0)/f.slots.reduce((a,s)=>a+s.max,0),p=(win?42:8)+hp*26+Math.min(10,f.maxC)*1.6+Math.min(5,n.aparos+n.esqs)*3+Math.min(3,n.finais+n.duplas)*2+Math.min(2,n.objs)*2;return p>=84?'S':p>=70?'A':p>=52?'B':'C'};
DN.resumo=(q,win)=>{const n=q.P[0].n,L=[['Aparos',n.aparos],['Esquivas perfeitas',n.esqs],['Objetos',n.objs]].filter(x=>x[1]).map(x=>x.join(': ')).join(', '),k=DN.nota(q,win);return`<div class="nota"><b class="nt n${k}">${k}</b><p>${L||'Dica: '+DICAS[R()*DICAS.length|0]}</p></div>`};

/* ---------- Torre sem fim ---------- */
let T=load('torre',null),rec=load('torreR',0);const B=k=>BEN[k]||BENT[k];
if(T&&!(Array.isArray(T.deck)&&T.deck.some(b=>typeof b?.c=='string'&&crate(b.c).k=='f')&&T.deck.every(b=>typeof b?.c=='string'&&(crate(b.c).k!='f'||FI[crate(b.c).id]))&&Array.isArray(T.riv)&&T.riv.length&&T.riv.every(i=>FI[i])&&Array.isArray(T.ben)&&T.ben.every(B)&&(!T.pick||Array.isArray(T.pick)&&T.pick.every(B))&&Array.isArray(T.hp)&&T.and>0&&ST[T.st]&&REGRAS.some(r=>r[0]==T.reg)))T=null;
const guarda=()=>save('torre',T),deuses=Object.keys(FI).filter(i=>FI[i].o&&!FI[i].boss),comuns=Object.keys(FI).filter(i=>!FI[i].o&&!FI[i].boss);
const andar=()=>{const a=T.and,ch=a%5==0;T.riv=ch?[(a%10==0?mist(Object.keys(FI).filter(i=>FI[i].boss)):mist(deuses))[0]]:mist(a>6?[...comuns,...deuses]:comuns).slice(0,a<3?1:a<9?2:3);T.st=R()*ST.length|0;T.reg=!ch&&a>2&&R()<.45?REGRAS[1+R()*7|0][0]:'normal'};
DN.dk=()=>[T.deck,T.riv.map((i,k)=>({c:'p.'+i,x:k%2*2,y:(k>>1)*2,r:0}))];
const sobe=q=>{const [f,v]=q.P,a=T.and,nada={energy:0,shield:0};f.bn={};for(const b of T.ben){f.bn[b]=(f.bn[b]||0)+1;if(BEN[b])f.slots.forEach((s,i)=>BEN[b][2](s,i?nada:f));if(b=='asa')for(const s of f.slots)s.pj++}
 f.slots.forEach((s,i)=>s.hp=Math.max(1,Math.round(s.max*(T.hp[i]??1))));f.si=0;for(const s of v.slots){s.dm*=Math.min(1.7,.8+a*.035);s.max=s.hp=Math.round(s.max*(.75+a*.045)*(a%5?1:1.55))}if(a%5==0){v.big=1;v.energy=60}q.tag='Andar '+a};
DN.luta=()=>{if(!T||T.pick||T.fim)return;E.comeca();DN.on=true;E.novo('torre',T.st,T.and<4?0:T.and<9?1:2);show(null)};
DN.fim=(q,win)=>{DN.on=false;const f=q.P[0];if(win){T.hp=f.slots.map(s=>s.hp>0?Math.min(1,s.hp/s.max+.25):.3);T.nt=DN.nota(q,1);if(T.and>rec){rec=T.and;save('torreR',rec)}T.and++;T.pick=mist([...Object.keys(BEN),...Object.keys(BENT)].filter(b=>b!='banquete'||T.hp.some(h=>h<.8))).slice(0,3);andar()}else{T.fim=1;T.pick=null}E.CP().conta(q,win);guarda();show('torre')};
Object.defineProperty(DN,'rec',{get:()=>rec});Object.defineProperty(DN,'T',{get:()=>T});
/* desenho da Torre: os andares em volta de onde a subida está */
const predio=(at,i)=>{const a=Math.max(1,at-2),L=[];for(let k=a+7;k>=a;k--)L.push(`<li class="${k==at?'aqui':k<at?'foi':''} ${k%5?'':'deus'}"><b>${k}</b>${k==at&&i?E.MN().ret(i):k<at?ic('certo','p'):k%5?'<i></i><i></i>':ic('coroa','m')}${rec&&k==rec?`<em title="Seu recorde">${ic('bandeira','p')}</em>`:''}</li>`);return`<ol class="predio" aria-label="Andar ${at}">${L.join('')}</ol>`};
DN.torre=()=>{const M=E.MN(),nb={};let h='',at=1,cap='';for(const b of T?.ben||[])nb[b]=(nb[b]||0)+1;$('twN').textContent=rec?'Recorde: '+rec:'';
 const bens=T?.ben.length?Object.keys(nb).map(b=>`<span class="bn" title="${B(b)[1]}">${ic(E.IBEN[b],'p')}${B(b)[0]}${nb[b]>1?' ×'+nb[b]:''}</span>`).join(''):'';
 if(!T){const d=E.deck().map(b=>crate(b.c)).filter(c=>c.k=='f');at=1;cap=d[0]?.id;h=`<div class="pl"><h3>${ic('bandeira','p')}${rec?`Seu recorde: andar ${rec}`:'Ainda sem recorde'}</h3><p>Suba o quanto aguentar. A vida que sobra continua no andar seguinte, cada vitória cura um pouco e dá uma bênção. A cada cinco andares, um deus espera. Se a banca cair, a subida acaba.</p></div><div class="pl"><h3>Quem vai subir</h3><div class="twt">${d.map(c=>`<figure>${M.ret(c.id)}<figcaption>${FI[c.id].n}</figcaption></figure>`).join('')||'<p>Sua banca está vazia. Escolha pelo menos um lutador.</p>'}</div></div><div class="row"><button data-go="banca">${ic('caixa')}Mudar a banca</button>${d.length?`<button class="go" data-w="ir">${ic('seta')}Começar a subir</button>`:''}</div>`}
 else if(T.fim){at=T.and;h=`<div class="twf pl"><h2>Andar ${T.and}</h2><p>${T.and-1>=rec&&rec?'É o seu recorde!':`Você passou ${T.and-1} ${T.and==2?'andar':'andares'}. Recorde: ${rec}.`}</p>${bens?`<div class="row">${bens}</div>`:''}<button class="go" data-w="novo">${ic('seta')}Tentar de novo</button></div>`}
 else{const ids=T.deck.map(b=>crate(b.c)).filter(c=>c.k=='f').map(c=>c.id),r=REGRAS.find(x=>x[0]==T.reg);at=T.and;cap=ids[0];
  h=(T.pick?`<div class="pl"><h3>${T.nt?`<span class="nt n${T.nt}">${T.nt}</span>`:''}Escolha uma bênção para o andar ${T.and}</h3><div class="modes ben">${T.pick.map(b=>`<button data-bt="${b}">${ic(E.IBEN[b])}<span><b>${B(b)[0]}</b><small>${B(b)[1]}</small></span></button>`).join('')}</div></div>`:
  `<div class="twr"><img class="cen" alt="" data-th="${T.st}"><div><h2>Andar ${T.and}${T.and%5?'':': um deus espera'}</h2><p>${ST[T.st].n}${r[0]=='normal'?'':`. <b>${r[1]}:</b> ${r[2].toLowerCase()}`}.</p></div></div>${M.duelo(ids,T.riv)}`)+
  `<div class="pl estd"><div><h3>Vida da banca</h3><div class="twt p">${ids.map((i,k)=>{const v=T.hp[k]??1;return`<figure>${M.ret(i)}${M.barra(v,'hp')}<figcaption>${FI[i].n}</figcaption></figure>`}).join('')}</div></div><div><h3>Bênçãos</h3><div class="row">${bens||'<p>Nenhuma ainda. Cada andar dá uma.</p>'}</div></div></div><div class="row">${T.pick?'':`<button class="go" data-w="luta">${ic('luvas')}Lutar</button>`}<button data-w="novo" class="noite">Desistir da subida</button></div>`}
 $('twB').innerHTML=predio(at,cap)+`<div class="twc">${h}</div>`;E.thumbs();M.fundo('torre')};
$('torre').addEventListener('click',e=>{const q=e.target.closest('[data-w],[data-bt]');if(!q)return;const s=q.dataset;sfx('pick');if(s.bt){if(!T.pick)return;if(s.bt=='banquete')T.hp=T.hp.map(h=>Math.min(1,h+.5));else T.ben.push(s.bt);T.pick=null;guarda();DN.torre()}else if(s.w=='ir'){const d=JSON.parse(JSON.stringify(E.deck()));T={deck:d,and:1,ben:[],hp:d.filter(b=>crate(b.c).k=='f').map(()=>1),pick:null,fim:0};andar();guarda();DN.torre()}else if(s.w=='luta')DN.luta();else{T=null;guarda();DN.torre()}});

/* ---------- Metas do dia ---------- */
const chave=(q=new Date)=>q.getFullYear()+'-'+(q.getMonth()+1)+'-'+q.getDate(),ontem=()=>{const q=new Date;q.setDate(q.getDate()-1);return chave(q)};
const doDia=k=>{let s=0;for(const c of k)s=(s*31+c.charCodeAt(0))>>>0;const o=METAS.map((_,i)=>i),r=[];while(r.length<3){s=(s*1103515245+12345)>>>0;r.push(o.splice((s>>>8)%o.length,1)[0])}return r};
let dia=load('dia',{});const hoje=()=>{const k=chave();if(dia.d!=k||!Array.isArray(dia.p)||dia.p.length!=3)dia={d:k,p:[0,0,0],seq:+dia.seq||0,ult:dia.ult||''};return dia};
DN.metas=(q,win)=>{const d=hoje();let n=0;doDia(d.d).forEach((m,i)=>{const [t,meta,f]=METAS[m];if(d.p[i]>=meta)return;d.p[i]=Math.min(meta,(+d.p[i]||0)+(f(q,win)||0));if(d.p[i]>=meta){n++;E.CP().ganha(8);E.CP().tot.metas++;E.CP().aviso('Meta do dia: '+t,'+8 fichas','✔')}});
 if(n&&d.ult!=d.d&&doDia(d.d).every((m,i)=>d.p[i]>=METAS[m][1])){d.seq=d.ult==ontem()?d.seq+1:1;d.ult=d.d;const f=12+3*Math.min(7,d.seq);E.CP().ganha(f);E.CP().aviso('Metas do dia completas',`+${f} fichas. Sequência: ${d.seq} ${d.seq>1?'dias':'dia'}`,'🔥')}save('dia',d)};
DN.feitas=()=>{const d=hoje();return doDia(d.d).filter((m,i)=>d.p[i]>=METAS[m][1]).length};
const IMETA=['espadas','caveira','explosao','escudo','bota','barril','raio','chama3','dupla','bandeira','torre','dado','mapa','coxinha','pergaminho'];
DN.hoje=()=>{const d=hoje(),v=d.ult==d.d||d.ult==ontem()?d.seq:0,fez=d.ult==d.d,L=doDia(d.d),n=DN.feitas(),z=new Date;z.setHours(24,0,0,0);const m=Math.max(1,Math.ceil((z-Date.now())/6e4)),i0=Math.max(1,v-5);
 $('hjB').innerHTML=`<div class="pl"><h3>${ic('chama3','p')}${v?`Sequência: ${v} ${v>1?'dias seguidos':'dia'}`:'Comece sua sequência hoje'}</h3><ol class="seq">${[0,1,2,3,4,5,6].map(k=>{const j=i0+k,on=j<=v,h=j==v+(fez?0:1);return`<li class="${on?'on':''} ${h?'hj':''}">${ic(on?'chama3':'chama1','m')}<b>Dia ${j}</b><small>+${12+3*Math.min(7,j)}</small></li>`}).join('')}</ol><p>Feche as três metas do dia para manter a sequência. O bônus cresce até o sétimo dia.</p></div>
 <div class="metas">${L.map((m,i)=>{const [t,n]=METAS[m],p=Math.min(n,d.p[i]||0),ok=p>=n;return`<div class="cq ${ok?'ok':''}">${ic(ok?'certo':IMETA[m])}<div><b>${t}</b>${E.MN().barra(p/n)}<small><span>${ok?'Feita':p.toLocaleString('pt-BR')+' de '+n.toLocaleString('pt-BR')}</span><span class="pz1">${ic('moeda','p')}8</span></small></div></div>`}).join('')}</div><p>${n==3?'Tudo feito por hoje. ':''}Novas metas em ${m>=60?`${m/60|0} h`:`${m} min`}. Valem na campanha, no torneio, na Torre, no duelo e na confusão.</p>`};
DN.menu=()=>{$('mTorre').textContent=T&&!T.fim?'Continuar no andar '+T.and:rec?'Recorde: andar '+rec:'Suba o quanto aguentar';const nv=!rec&&!(T&&!T.fim);$('mTorre').classList.toggle('x',nv);$('mTorre').parentNode.classList.toggle('mx',nv);$('mHoje').innerHTML=`${ic('calendario')}<span>Metas<span class="x"> do dia</span></span><em>${DN.feitas()}/3</em>`};
DN.metaIds=()=>doDia(hoje().d);return DN}
