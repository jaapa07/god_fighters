'use strict';
/* Lutadores que entram pela campanha: ficam fora da galeria até serem comprados (ou vencidos, no caso de Rá). */
const ESTREIA={
 hestia:['Héstia','fogo','Deusa grega do fogo da casa. Calma até alguém apagar a lareira.','Chama do lar','Lareira sagrada','flame','#ffb03a','segue','fila',{skin:'#f0c090',hair:'#e8b84a',top:'#fff4e0',trim:'#e8a83a',w:['cajado','#ffb03a','#8a5a2a','flame']},98,1,60,{dm:1.01}],
 baiana:['Iaiá Dendê','vento','Dança de roda, folha na mão e saia que vira ventania.','Folha de brasa','Roda de saia','leaf','#d8803a','volta','roda',{skin:'#8a4a2a',hair:'#fff4f0',top:'#fff4f0',trim:'#d8a83a',w:['cajado','#d8803a','#7a5232','leaf']},100,1.06,58,{dm:1.02}],
 casco:['Capitão Casco','fogo','Comanda uma cavalaria inteira e ainda dá o primeiro coice.','Coice de carga','Cavalaria rubra','flame','#e8352a','reto','fila',{skin:'#8a5a44',hair:'#2a1c22',top:'#b8242a',trim:'#e8b03a',w:['garras','#e8b03a']},106,.97,60,{dm:1.03}],
 arminho:['Rei Arminho','gelo','Governa o inverno sentado. Quando levanta, a briga acaba.','Decreto real','Peso da coroa','star','#ffd45a','reto','chuva',{skin:'#a86a3a',hair:'#2a1c22',top:'#c8242e',trim:'#ffd45a',w:['cajado','#ffd45a','#7a5a2a','star']},112,.88,66,{dm:1.05}],
 ra:['Rá','fogo','O próprio Sol do meio-dia. O dia só começa quando ele deixa.','Raio do meio-dia','Barca do Sol','star','#ffd45a','reto','gigante',{skin:'#f0e6da',hair:'#24407a',top:'#e8a83a',trim:'#ffd45a',w:['garras','#ffd45a']},104,1.02,62,{dm:1.04,o:'egit'}],
 nix:['Nix','gelo','A Noite dos gregos, mais velha que os deuses que a temem.','Mãos da noite','Véu da meia-noite','bat','#7a5ad0','segue','roda',{skin:'#e8dce8',hair:'#d8d0e8',top:'#2a2440',trim:'#8a7af0',w:['garras','#8a7af0']},96,1.05,60,{dm:1.03}],
 quartzo:['Quartzo','gelo','Afia as próprias lâminas em pedra de lua. Nunca erra a volta.','Lâmina gêmea','Geodo','crystal','#8ad8ff','volta','roda',{skin:'#f0d0c0',hair:'#d8d0ff',top:'#3a3a7a',trim:'#6ab8ff',w:['garras','#8ad8ff']},94,1.13,56,{dm:1.02}],
 rasante:['Rasante','vento','Pilota sem avião. O céu é que acompanha.','Mergulho','Esquadrilha','star','#e8a03a','reto','chuva',{skin:'#e89a5a',hair:'#8a5a2a',top:'#5a3a34',trim:'#e8c170',w:['garras','#e8c170']},97,1.12,56,{dm:1.02,jumps:3}]};
for(const id in ESTREIA)ESTREIA[id][13].novo=1;
Object.assign(NOVOS,ESTREIA);for(const id in ESTREIA){const c=ESTREIA[id][9];Object.assign(c,{eye:'#fff',pant:c.top,boot:c.hair,glove:c.trim,hs:'curto'});CH[id]=c;WPN[id]=k=>GW[c.w[0]](k,c)}
/* poderes: mesmas ferramentas de poderes.js */
function poderesEstreia({E,shot,foe,cura,suga,bits,al,poca,puf,queima,dur,CO,vida}){const R=Math.random;return{
hestia:{sd:'A chama persegue, queima e devolve um pouco de vida.',ud:'Recupera vida e acende uma fila de labaredas.',
 s:(f,F)=>shot(f,{k:'gig',s:'flame',c:'#ffb03a',z:24,vx:F*6,r:22,dm:9,life:140,home:.16,on:v=>{v.quei=Math.max(v.quei||0,60);cura(f,4)}}),
 u:(f,F,t)=>{if(t==10){cura(f,14);const a=f.pw=al(f,F,620);poca(f,'fogo',a.x,a.y,{life:140})}if(dur(t)&&t%8==2)shot(f,{k:'pillar',x:f.x+F*(80+(t-10)*7),y:f.y-70,r:56,life:26,dm:7,ky:-9,kx:3,pierce:1,on:queima(60)});if(t==72&&f.pw)puf(f,f.pw.x,f.pw.y-55,'#ffb03a',11,{r:70,grow:9,life:16})}},
baiana:{sd:'A folha vai, volta e queima nas duas passadas.',ud:'A saia abre em roda, puxa o rival e solta folhas acesas.',
 s:(f,F)=>shot(f,{k:'gig',s:'leaf',c:'#d8803a',z:26,gi:.35,vx:F*14,r:24,dm:5.6,multi:22,life:80,back:1,on:queima(50)}),
 u:(f,F,t)=>{if(t==12||t==32||t==52){shot(f,{k:'ring',x:f.x,y:f.y-55,r:30,grow:10,life:24,dm:7.5,kx:-3,ky:-6,pierce:1});for(let i=0;i<8;i++){const q=i*TAU/8+t;shot(f,{k:'gig',s:'leaf',c:i%2?'#e85a2a':'#d8a03a',z:18,gi:.4,x:f.x,y:f.y-58,vx:Math.cos(q)*10,vy:Math.sin(q)*10,r:22,dm:3,life:36,pierce:1})}}if(t==74)puf(f,f.x,f.y-55,'#fff4f0',14,{r:80,grow:12,life:18,kx:13})}},
casco:{sd:'Corre de cabeça baixa e termina com um coice.',ud:'Quatro cavalos em brasa vêm dos dois lados.',
 q:(f,F,t)=>{if(t>5&&t<20){f.vx=F*15;f.vy=Math.min(f.vy,0)}if(t==8||t==14)shot(f,{k:'slash',x:f.x+F*50,r:46,vx:F*9,life:7,dm:3,kx:9,ky:-1,pierce:1});if(t==20)shot(f,{k:'gig',s:'ferra',c:'#ffd45a',z:30,x:f.x+F*50,y:f.y-55,vx:F*6,r:42,dm:5.5,kx:11,ky:-9,life:9,pierce:1})},
 u:(f,F,t)=>{const n=[12,26,40,54].indexOf(t);if(n>=0){const a=al(f,F,620),s=n%2?-F:F;shot(f,{k:'fera',fogo:1,cor:'#5a2a2a',esc:1.6,o:{crina:'#e8352a',olho:'#ffd45a'},x:a.x-s*380,y:a.y-60,vx:s*17,dir:s,r:62,dm:9,kx:8,ky:-8,life:50,pierce:1,on:queima(50)})}}},
arminho:{sd:'Uma coluna de ouro cai onde o rival está.',ud:'Chove moeda e a coroa gigante fecha a conta.',
 s:(f,F)=>{const a=al(f,F);shot(f,{k:'coluna',c:'#ffd45a',x:a.x,y:a.y-70,r:46,wait:13,life:16,dm:10.5,kx:4,ky:-9,pierce:1,slow:60})},
 u:(f,F,t)=>{if(dur(t)&&t%5==0){const a=al(f,F,620);shot(f,{k:'gig',s:'star',c:'#ffd45a',z:17,gi:.3,x:a.x+(R()-.5)*340,y:a.y-480,vy:15,r:20,dm:3.4,life:46,rain:1})}if(t==62){const a=al(f,F,620);shot(f,{k:'coroaG',x:a.x,y:a.c-430,vy:22,r:86,dm:16,kx:8,ky:-10,slow:100,life:50,pierce:1,tk:p=>{if(p.y>a.c-60&&!p.did){p.did=1;p.y=a.c-60;p.vy=0;p.life=16;E.treme(14)}}})}}},
ra:{sd:'Um feixe de luz reto, que queima no fim.',ud:'O Sol inteiro atravessa a arena e explode.',
 q:(f,F,t)=>{if(t>=9&&t<26&&t%4==1)shot(f,{k:'beam',x:f.x+F*50,y:f.y-62,vx:F*24,r:24,life:16,dm:t>23?3.6:2.3,kx:t>23?9:2,ky:t>23?-7:-1,pierce:1,on:t>23?queima(70):null})},
 u:(f,F,t)=>{if(t==12){const y=f.y-90;shot(f,{k:'sun',x:f.x-F*240,y,vx:F*8.5,r:78,dm:6,multi:13,kx:3,ky:-5,life:84,pierce:1,on:queima(80),fim:p=>puf(f,p.x,p.y,'#ffd45a',12,{r:90,grow:10,life:18})})}}},
nix:{sd:'Mãos de sombra seguram o rival e drenam energia.',ud:'Anoitece. Cortes de sombra e um eclipse no fim.',
 s:(f,F)=>{const a=al(f,F);shot(f,{k:'maos',x:a.x,y:a.y-34,r:44,wait:12,life:24,dm:8,kx:0,ky:-1,st:40,slow:80,pierce:1,on:v=>{v.energy=Math.max(0,v.energy-10);f.energy=Math.min(100,f.energy+5)}})},
 u:(f,F,t)=>{if(t==6)shot(f,{k:'noite',luz:1,tras:1,x:f.x,y:f.y,life:82});if(dur(t)&&t%7==3){const a=al(f,F,620);shot(f,{k:'corte',c:'#9a7aff',ang:R()*3,len:190,x:a.x,y:a.y-55,r:62,wait:8,life:10,dm:4.4,kx:1,ky:-3,slow:60,pierce:1})}if(t==68){const a=al(f,F,620);shot(f,{k:'eclipse',x:a.x,y:a.y-70,r:80,dm:13,kx:11,ky:-10,out:1,life:20,pierce:1})}}},
quartzo:{sd:'Duas lâminas saem abertas e se cruzam na volta.',ud:'Um geodo cresce no rival e estilhaça em lâminas.',
 s:(f,F)=>{for(const q of[-1,1])shot(f,{k:'gig',s:'crystal',c:q>0?'#8ad8ff':'#c88aff',z:20,gi:.35,vx:F*14,vy:q*3,r:18,dm:3.4,multi:20,life:80,back:1,kx:3,ky:-4})},
 u:(f,F,t)=>{if(t==12){const a=f.pw=al(f,F,620);shot(f,{k:'cristalG',x:a.x,y:a.y-80,r:90,dm:1.8,multi:12,kx:0,ky:-2,st:16,life:56,slow:90,pierce:1,tk:p=>suga(p,340,1)})}if((t==40||t==70)&&f.pw)for(let i=0;i<10;i++){const q=i*TAU/10+t;shot(f,{k:'gig',s:'crystal',c:i%2?'#8ad8ff':'#c88aff',z:20,seta:1,x:f.pw.x,y:f.pw.y-60,vx:Math.cos(q)*12,vy:Math.sin(q)*12,r:22,dm:t>60?5:2.6,kx:8,ky:-7,life:30,pierce:1})}}},
rasante:{sd:'Sobe e mergulha de bota no rival.',ud:'Foguetes cruzam o céu e o chão estoura em fila.',
 q:(f,F,t)=>{if(t==5){f.gr=null;f.vy=-12;f.vx=F*5}if(t>13&&t<26&&!f.gr){f.vx=F*13;f.vy=14;if(t%5==0)shot(f,{k:'slash',x:f.x+F*24,y:f.y-20,r:44,vx:F*8,vy:9,life:7,dm:8,kx:7,ky:-6,pierce:1})}},
 u:(f,F,t)=>{if(dur(t)&&t%6==4){const a=al(f,F,620),x=a.x+(R()-.5)*180;shot(f,{k:'rojao',x:x-F*300,y:a.y-430,vx:F*11,vy:15,r:24,dm:3,life:34,fim:p=>puf(f,p.x,p.y,CO[(t/6|0)%5],4,{r:38,grow:5})})}if(t==72){const a=al(f,F,620);shot(f,{k:'foguete',x:a.x-F*420,y:a.y-62,vx:F*24,r:52,dm:12,kx:13,ky:-9,life:36,pierce:1})}}}}}
Object.assign(DP,{
 coroaG(c,p,a){c.scale(2.6,2.6);if(p.vy)for(let i=0;i<5;i++)rc(c,'#ffffff88',-34+i*16,-70-((a*7+i*13)%30),3,20);part(c,'#ffc83a',poly(c,[[-34,22],[-40,-22],[-20,-4],[0,-34],[20,-4],[40,-22],[34,22]]),{s:6,w:2.5});part(c,'#e8923a',()=>c.roundRect(-35,14,70,12,3),{s:3});for(const [x,k] of[[-20,'#e83a5a'],[0,'#4ab0f0'],[20,'#e83a5a']])part(c,k,oval(c,x,6,5,5),{s:1})},
 nuvem(c,p,a){for(const [x,y,r] of[[-24,4,17],[20,5,18],[-4,-6,23]])part(c,'#8a94c0',oval(c,x,y,r,r*.85),{s:4});part(c,'#ffe04a',poly(c,[[2,10],[-10,30],[-1,30],[-7,48],[14,24],[4,24],[12,10]]),{s:1})}});
