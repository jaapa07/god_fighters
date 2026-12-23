'use strict';
/* Volta do Eclipse: a segunda campanha. Abre quando Rá cai pela primeira vez.
   Missão: [título, tipo, número, rivais, [2ª estrela, 3ª estrela], regra]
   Chefe:  [rivais, fala, [2ª estrela, 3ª estrela], [dons], [ajudantes]] */
const REGRA={escuro:['Escuro','Só dá para ver perto de quem luta.'],veloz:['Pressa','Todo mundo corre mais.'],vidro:['Vidro','Todo golpe, seu ou do rival, tira 50% a mais.'],leve:['Lua baixa','Os pulos vão mais alto e a queda demora.'],vento:['Ventania','O vento empurra para um lado e depois para o outro.']};
const DOM={furia:['Fúria','Com metade da vida, corre mais e bate mais forte.'],casca:['Casca','Só sente metade do dano. Um combo de 4 golpes quebra a casca por alguns segundos.'],sede:['Sede','Recupera vida quando acerta você.'],chuva:['Céu em queda','Pedras de fogo caem onde você está. O chão avisa antes.'],
 vulto:['Vultos','Sombras do chefe correm na sua direção.'],fonte:['Fonte','A energia dele enche muito mais rápido.']};
const BAIRROS2=[
 {st:0,f:'O Sol sumiu ao meio-dia. A feira acendeu as lanternas e voltou a brigar.',gate:null,chefe:['brasa','Sem Sol? Melhor. Agora só o meu fogo brilha.',['super','tempo90'],['furia']],m:[
  ['Freguês no escuro','v',0,'zeca,ardida',['vida50','final'],'escuro'],['Lanternas perdidas','l',5,'nino|filo',['tempo60','queda0']],['Promoção relâmpago','k',5,'motoca|zeca',['vida50','item'],'veloz']]},
 {st:1,f:'O vento virou e o varal inteiro quer ir junto.',gate:{e:5},chefe:['pipa','Agora o vento sopra do meu lado.',['queda0','combo6'],['vulto']],m:[
  ['Roupa voando','q',0,'serelepe,pipa',['vida50','tempo60'],'vento'],['Pulo de lua','t',65,'motoca,helice',['tempo45','super'],'leve'],['Pedaço de céu','z',16,'fole|filo',['vida50','queda0']]]},
 {st:2,f:'Sem Sol, a maré se perdeu. As luzes boiam entre os navios.',gate:{e:11},chefe:['boto','Na festa do escuro, quem dança melhor sou eu.',['vida50','final'],['sede']],m:[
  ['Faróis na água','l',6,'iara|boto',['tempo60','vida50']],['Só com os amigos','a',0,'poraque,iara',['vida50','tempo75']],['Choque de vidro','v',0,'poraque,sobek',['troca0','super'],'vidro']]},
 {st:12,f:'Praia vazia, areia fria. O quiosque só atende quem ganha.',gate:{e:18},chefe:['momo','Bloco da meia-noite! E é meio-dia!',['queda0','combo8'],['casca']],m:[
  ['Futebol noturno','k',6,'craque|arara',['queda0','final'],'escuro'],['Corrida na areia','t',60,'ardida,suma',['tempo40','vida50'],'veloz'],['Combo gelado','c',9,'capivara',['tempo30','super']]]},
 {st:3,f:'Os bichos trocaram o dia pela noite. A mata está acordada.',gate:{e:26,t:'fogo'},chefe:['curupira','Não achou o caminho nem com Sol.',['vida50','ajuda0'],['vulto','furia']],m:[
  ['Olhos no mato','s',50,'pintada|guara',['vida50','queda0'],'escuro'],['Vaga-lumes','l',7,'samambaia|boitata',['tempo60','super']],['Bando completo','v',0,'pintada,suma,guara',['troca0','final']]]},
 {st:4,f:'Refletores ligados. A torcida nunca viu jogo no eclipse.',gate:{e:35},chefe:['trator','Farol alto e pé embaixo.',['super','queda0'],['casca','furia']],m:[
  ['Bola de vidro','v',0,'craque,riff',['vida50','tempo45'],'vidro'],['No meio do campo','z',20,'craque|trator',['queda0','item']],['Olé','c',10,'momo',['tempo30','final']]]},
 {st:5,f:'A areia esfriou e o vento não escolhe lado.',gate:{e:44},chefe:['ardida','Tempero em dobro. Sem água.',['vida50','final'],['chuva','sede']],m:[
  ['Tempestade seca','q',0,'mandacaru,cordel',['tempo60','vida50'],'vento'],['Ninguém solta','s',55,'tatu|mandacaru',['vida50','queda0'],'veloz'],['Oásis de luz','l',7,'tatu|guara',['tempo60','item']]]},
 {st:8,f:'O templo apagou todas as velas para esperar você.',gate:{e:53,t:'gelo'},chefe:['akemi','No escuro, só se ouve a lâmina.',['queda0','combo8'],['vulto','sede'],['sino']],m:[
  ['Passo cego','v',0,'sereno,vigilia',['vida50','super'],'escuro'],['Pétala leve','t',60,'pena,akemi',['tempo40','troca0'],'leve'],['Meditação','z',21,'sereno|pena',['vida50','queda0']]]},
 {st:9,f:'A cidade inteira ficou sem luz. Menos ela.',gate:{e:63},chefe:['sucata','Bateria cheia. A sua, nem tanto.',['vida50','super'],['fonte','casca'],['drone']],m:[
  ['Apagão','k',7,'motoca|ima',['queda0','final'],'escuro'],['Hora extra','t',55,'helice,prisma',['tempo40','vida50'],'veloz'],['Sem mão na massa','a',0,'ima,tinta',['vida50','tempo75']]]},
 {st:13,f:'O frio dobrou. A ponte de corda não para quieta.',gate:{e:73},chefe:['geada','Sem Sol, a montanha é toda minha.',['vida50','queda0'],['casca','vulto'],['tartaruga']],m:[
  ['Vento da serra','q',0,'geada,skadi',['tempo60','super'],'vento'],['Brasas na neve','l',8,'alva|skadi',['tempo60','vida50']],['Gelo fino','v',0,'geada,alva,sereno',['troca0','final'],'vidro']]},
 {st:10,f:'Agora a lava é a única luz da ilha.',gate:{e:83,t:'vento'},chefe:['dandara','O Sol se escondeu com medo de mim.',['super','combo8'],['chuva','furia'],['dragao']],m:[
  ['Cinza no ar','s',60,'estopim|dandara',['vida50','queda0'],'escuro'],['Pavio duplo','k',8,'estopim|boitata',['queda0','item'],'vidro'],['Pedra firme','z',17,'boitata|ardida',['vida50','final']]]},
 {st:11,f:'Daqui dá para ver a sombra cobrindo o mundo.',gate:{e:93},chefe:['cosmonina','Zero. A contagem acabou.',['vida50','final'],['chuva','fonte'],['relogio']],m:[
  ['Quase sem peso','v',0,'cora,prisma,cosmonina',['queda0','super'],'leve'],['Colheita de estrelas','l',9,'cora|prisma',['tempo60','vida50']],['Doze no vácuo','c',12,'prisma',['tempo45','final'],'leve']]},
 {st:6,f:'O salão está em luto pelo Sol. E o lobo está solto.',gate:{e:104,o:'deus'},chefe:['odin,fenrir','Eu vi este dia. Vi você nele também.',['vida50','super'],['fonte','vulto'],['bode']],m:[
  ['Ragnarok','k',8,'thor|hel',['vida50','final'],'veloz'],['Loki apagou a luz','v',0,'loki,freia',['troca0','tempo75'],'escuro'],['Runa acesa','z',17,'skadi|freia',['queda0','item']]]},
 {st:7,f:'O Sol está preso no alto da escada. A serpente também.',gate:{e:116},chefe:['ra,apofis','A serpente me engoliu. Lute comigo, e depois com ela.',['vida50','combo8'],['chuva','furia','sede'],['sino','dragao']],m:[
  ['Peso da sombra','v',0,'anubis,sobek,toth',['vida50','super'],'vidro'],['Cacos do Sol','l',10,'bastet|horus',['tempo60','queda0']],['Última hora','s',60,'anubis|isis',['vida50','item'],'escuro']]}];

const AJUDA3={lua:{n:'Lua de Prata',d:'Cura você aos poucos e lança quatro lâminas de luz.',novo:1,ecl:1},fenix:{n:'Fênix',d:'Cruza a arena em chamas, vira e cruza de novo.',novo:1,ecl:1}};
/* chefe vencido (número da arena) → ajudante */
const PREMIO2={6:'lua',13:'fenix'};

function criaEclipse(E){const {shot,chao,say,foe,cura,cl,W,treme,R}=E,EC={};
const nas=(G,longe)=>{const L=G.pl.filter(p=>p.w>90&&!p.boat);let b=null,m=-1;for(let i=0;i<6;i++){const p=L[R()*L.length|0],q={p,dx:p.w*(.15+R()*.7)},x=p.x+q.dx,d=longe?Math.min(420,Math.hypot(x-longe.x,p.y-longe.y)):R();if(d>m){m=d;b=q}}return b};
EC.prepara=(G,M)=>{const c=G.cp;G.cli=7;c.regra=M.regra;c.luzes=0;c.zt=0;c.vd=R()<.5?1:-1;if(M.regra=='vidro')for(const f of G.P)for(const s of f.slots)s.dm*=1.5;
 if(M.tipo=='l'||M.tipo=='z')c.meta=nas(G);if(M.chefe){const v=G.P[1];c.don=M.dons;for(const s of v.slots){s.tr=5;if(M.dons.includes('sede'))s.lk=(s.lk||0)+.2}if(M.dons.includes('casca')){c.casca=1;for(const s of v.slots)s.df*=.5}}};
const meteoro=(v,x)=>{const g=chao(x,120)??600;shot(v,{k:'alvoE',luz:1,r:0,x,y:g-4,life:58,tras:1});shot(v,{k:'meteoro',x:x-120,y:g-700,vx:2,vy:11.4,r:32,dm:5,kx:5,ky:-8,wait:0,life:75,pierce:1,tk:p=>{if(p.y>g-28){p.life=0}},fim:p=>{shot(v,{k:'puf',c:'#ff8a3a',x:p.x,y:g-34,r:34,grow:6,life:12,dm:2,kx:7,ky:-7,pierce:1,out:1});treme(7)}})};
EC.passo=(G,M,t)=>{const c=G.cp,f=G.P[0],v=G.P[1],vivo=!f.out&&f.st!='dead';c.t=(c.t||0)+1;
 if(c.regra=='veloz')for(const q of G.P)q.bsp=Math.max(q.bsp||0,2);
 if(c.regra=='leve')for(const q of G.P)if(!q.gr&&q.st!='dead'&&q.vy>-9)q.vy-=.27;
 if(c.regra=='vento'){if(c.t%420==0){c.vd*=-1;say(f.x,f.y-160,c.vd>0?'Vento →':'← Vento','#cfe8ff')}const k=Math.min(1,(c.t%420)/60);for(const q of G.P)if(q.st!='dead'&&q.st!='guard')q.x+=c.vd*k*(q.gr?.7:1.1)}
 if(c.meta){const m=c.meta;m.x=m.p.x+m.dx;m.y=m.p.y;m.a=(m.a||0)+1;
  if(M.tipo=='l'){if(vivo&&m.a>12&&Math.abs(f.x-m.x)<46&&f.y>m.y-96&&f.y-112<m.y-10){c.luzes++;f.energy=Math.min(100,f.energy+6);E.sfx('pick');E.bits(m.x,m.y-40,'#ffe9a0',10);c.meta=nas(G,f)}else if(m.a>660)c.meta=nas(G,f)}
  else{c.dentro=vivo&&Math.abs(f.x-m.x)<120&&Math.abs(f.y-m.y)<150;if(c.dentro)c.zt++;if(m.a>540)c.meta=nas(G,m)}}
 if(c.don&&!v.out&&v.st!='dead'){const s=v.slots[v.si],D=c.don;
  if(D.includes('furia')&&s.hp<s.max*.5){if(!s.fu){s.fu=1;say(v.x,v.y-170,'Fúria!','#ff6a4a',1.4);treme(8);E.sfx('ult')}v.bsp=Math.max(v.bsp||0,2);v.bdm=Math.max(v.bdm||0,2)}
  if(D.includes('fonte'))v.energy=Math.min(100,v.energy+.09);
  if(D.includes('casca')){if(c.casca&&v.cmb>=4){c.casca=0;c.ab=420;for(const q of v.slots)q.df*=2;say(v.x,v.y-170,'Casca quebrada!','#ffe27a',1.3);E.bits(v.x,v.y-60,'#ffd45a',18);treme(10);E.sfx('big')}else if(!c.casca&&--c.ab<=0){c.casca=1;for(const q of v.slots)q.df*=.5;say(v.x,v.y-170,'A casca voltou','#c8a8ff')}}
  if(D.includes('chuva')&&c.t%560==300&&vivo)for(const d of[0,-170,170])meteoro(v,cl(f.x+d,40,W()-40));
  if(D.includes('vulto')&&c.t%430==215&&vivo){const F=f.x<W()/2?-1:1;shot(v,{k:'clone',id:s.id,tr:5,x:f.x-F*430,y:f.y-52,vx:F*9,dir:F,r:34,dm:5.5,kx:6,ky:-7,life:88,wait:0});say(f.x-F*300,f.y-150,'Vulto!','#c8a8ff')}}
};
EC.ajuda={lua:(f,F)=>shot(f,{k:'luaP',luz:1,r:0,x:f.x,y:f.y-165,life:230,tk:p=>{p.x+=(f.x-p.x)*.1;p.y+=(f.y-165-p.y)*.1;if(p.age%23==0)cura(f,1);if(p.age%50==30){const v=foe(f);if(v){const q=Math.atan2(v.y-55-p.y,v.x-p.x);shot(f,{k:'cres',aj:1,x:p.x,y:p.y,vx:Math.cos(q)*13,vy:Math.sin(q)*13,dir:Math.sign(v.x-p.x)||1,r:22,dm:3.4,kx:4,ky:-4,life:60})}}}}),
 fenix:(f,F)=>shot(f,{k:'fenix',aj:1,x:f.x-F*260,y:f.y-66,vx:F*14,r:44,dm:8,kx:7,ky:-8,life:124,pierce:1,on:v=>{v.quei=Math.max(v.quei||0,70)},tk:p=>{p.y+=Math.sin(p.age*.16)*2.4;if(p.age==62){p.vx*=-1;p.dir*=-1;p.h.clear()}}})};

/* ---------- Desenho da arena no eclipse ---------- */
EC.sol=(g,Wt,Ht,t,calm)=>{const x=Wt*(Ht>Wt?.5:.7),y=Ht*.31,r=Math.min(Wt,Ht)*.085;g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,r*.8,x,y,r*4.2);q.addColorStop(0,'#ffcf8ae0');q.addColorStop(.18,'#ff7a4a88');q.addColorStop(.5,'#a03a8a40');q.addColorStop(1,'#a03a8a00');g.fillStyle=q;g.fillRect(x-r*4.2,y-r*4.2,r*8.4,r*8.4);
 g.translate(x,y);g.fillStyle='#ffb06a55';for(let i=0;i<9;i++){g.save();g.rotate(i*TAU/9+(calm?0:t*.0012));const l=r*(1.7+.35*Math.sin((calm?0:t*.02)+i*2));g.beginPath();g.moveTo(-r*.2,-r*.9);g.lineTo(0,-l);g.lineTo(r*.2,-r*.9);g.fill();g.restore()}g.restore();g.fillStyle='#fff0c8';g.beginPath();g.arc(x,y,r*1.05,0,TAU);g.fill();g.fillStyle='#0c0618';g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
EC.mundo=(g,G,t)=>{const c=G.cp,m=c?.meta;if(!m||m.x==null)return;if(G.cp.zt!=null&&E.tipo()=='z'){const on=c.dentro,k=.5+.5*Math.sin(t*.09);g.save();const q=g.createLinearGradient(0,m.y-230,0,m.y);q.addColorStop(0,'#ffe9a000');q.addColorStop(1,on?'#ffe9a0a0':'#c8a8ff70');g.fillStyle=q;g.beginPath();g.moveTo(m.x-84,m.y-230);g.lineTo(m.x+84,m.y-230);g.lineTo(m.x+120,m.y);g.lineTo(m.x-120,m.y);g.fill();g.strokeStyle=on?'#ffe27a':'#e0c8ff';g.lineWidth=4+k*3;g.beginPath();g.ellipse(m.x,m.y,120,15,0,0,TAU);g.stroke();g.restore()}
 else{const y=m.y-46+Math.sin(t*.07)*6,z=1+Math.sin(t*.12)*.1;g.save();g.translate(m.x,y);const q=g.createRadialGradient(0,0,4,0,0,62);q.addColorStop(0,'#fff6c8d0');q.addColorStop(.4,'#ffd45a66');q.addColorStop(1,'#ffd45a00');g.fillStyle=q;g.fillRect(-62,-62,124,124);g.scale(z,z);g.rotate(t*.02);part(g,'#ffe27a',()=>{for(let i=0;i<16;i++){const a=i*TAU/16,r=i%2?13:24;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()},{s:3,w:2.5});part(g,'#fff8dc',oval(g,0,0,9,9),{s:0,w:0});g.restore()}};
/* seta na borda quando o alvo está fora da tela */
EC.seta=(g,G,Wt,Ht,cam,cy)=>{const m=G.cp?.meta;if(!m||m.x==null||G.over)return;const x=Wt/2+(m.x-cam.x)*cam.z,y=Ht*cy+(m.y-46-cam.y)*cam.z;if(x>20&&x<Wt-20&&y>90&&y<Ht-20)return;const X=cl(x,34,Wt-34),Y=cl(y,120,Ht-50);g.save();g.translate(X,Y);g.rotate(Math.atan2(y-Y,x-X));g.fillStyle='#ffe27a';g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(18,0);g.lineTo(-10,-14);g.lineTo(-4,0);g.lineTo(-10,14);g.closePath();g.stroke();g.fill();g.restore()};
let bc=null,bx;EC.escuro=(g,G,Wt,Ht,cam,cy)=>{if(G.cp?.regra!='escuro'||G.over)return;const s=.34,w=Math.ceil(Wt*s),h=Math.ceil(Ht*s);if(!bc){bc=document.createElement('canvas');bx=bc.getContext('2d')}if(bc.width!=w||bc.height!=h){bc.width=w;bc.height=h}
 bx.globalCompositeOperation='source-over';bx.clearRect(0,0,w,h);bx.fillStyle='#07040ff0';bx.fillRect(0,0,w,h);bx.globalCompositeOperation='destination-out';const furo=(x,y,r)=>{x=(Wt/2+(x-cam.x)*cam.z)*s;y=(Ht*cy+(y-cam.y)*cam.z)*s;r*=cam.z*s;const q=bx.createRadialGradient(x,y,r*.35,x,y,r);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');bx.fillStyle=q;bx.fillRect(x-r,y-r,r*2,r*2)};
 for(const f of G.P)if(!f.out)furo(f.x,f.y-55,f.i?150:290);let n=0;for(const p of G.pr)if(p.r>0&&n++<10)furo(p.x,p.y,p.r+70);for(const i of G.it)furo(i.x,i.y,60);if(G.cp.meta)furo(G.cp.meta.x,G.cp.meta.y-46,110);g.imageSmoothingEnabled=true;g.drawImage(bc,0,0,Wt,Ht);g.imageSmoothingEnabled=false};
EC.casca=(g,G,t)=>{const v=G.P[1];if(!G.cp?.casca||!v||v.out||v.st=='dead')return;g.save();g.translate(v.x,v.y-62);g.strokeStyle='#c8a8ff';g.lineWidth=4;g.globalAlpha=.55+.25*Math.sin(t*.1);for(let i=0;i<6;i++){const a=i*TAU/6+t*.012;g.beginPath();g.ellipse(0,0,64,80,0,a,a+.75);g.stroke()}g.restore()};
return EC}

Object.assign(DP,{
 alvoE(c,p,a){c.strokeStyle='#ff6a3a';c.lineWidth=5;c.globalAlpha*=a%10<6?.95:.4;c.beginPath();c.ellipse(0,0,52-a*.4,11,0,0,TAU);c.stroke();c.fillStyle='#ff6a3a44';c.fill()},
 luaP(c,p,a){const k=Math.min(1,a/12);c.scale(k,k);c.fillStyle='#d8e4ff33';c.beginPath();c.arc(0,0,42+Math.sin(a*.1)*4,0,TAU);c.fill();part(c,'#eef2ff',()=>{c.arc(0,0,27,.55,TAU-.55);c.quadraticCurveTo(-8,0,23,14)},{s:5,w:3});rc(c,OUT,-12,-7,4,7);line(c,OUT,2.5,[-14,7],[-9,10],[-4,8]);for(let i=0;i<3;i++)rc(c,'#ffffff',Math.cos(a*.05+i*2.1)*40-2,Math.sin(a*.05+i*2.1)*40-2,5,5)},
 fenix(c,p,a){vira(c,p);const w=Math.sin(a*.42)*26;for(let i=0;i<5;i++){c.fillStyle=['#e8352a88','#ff7a2a','#ffb03a','#ff7a2a','#ffe27a'][i];c.beginPath();c.moveTo(-14,-6+i*3);c.quadraticCurveTo(-58,-24+i*12+Math.sin(a*.3+i)*8,-104+i*6,-28+i*14+Math.sin(a*.35+i)*12);c.quadraticCurveTo(-54,-6+i*9,-14,4+i*2);c.fill()}
  part(c,'#e8502a',poly(c,[[-14,-4],[-30,-34-w],[-6,-62-w],[4,-40-w*.6],[18,-52-w*.7],[14,-6]]),{s:6,w:3});part(c,'#ffb03a',poly(c,[[-6,-8],[-14,-30-w*.8],[2,-42-w*.8],[10,-8]]),{s:3,w:0});part(c,'#ff7a2a',oval(c,2,2,27,15,-.12),{s:5,w:3});part(c,'#ff9a3a',oval(c,30,-10,13,12),{s:3,w:2.5});part(c,'#ffe27a',poly(c,[[40,-14],[56,-7],[40,-3]]),{s:1,w:2});for(let i=0;i<3;i++)line(c,'#ffe27a',4,[25,-19],[14-i*6,-36+i*5]);rc(c,OUT,31,-14,4,6)}});
