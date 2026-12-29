'use strict';
/* Ícones em pixel art e peças usadas pelas telas. Cada ícone é desenhado numa grade de 88 por 88 e reduzido. */
const ICN={},ICC={};
{const G='#ffc53a',R='#e2453a',A='#4a78e8',V='#5ab04a',M='#a8653a',C='#fff3d6',Z='#dfe8f4',X='#6a5ad0',st=(x,y,r,q=.46,n=5,a=-Math.PI/2)=>Array.from({length:n*2},(_,i)=>[x+Math.cos(a+i*Math.PI/n)*r*(i%2?q:1),y+Math.sin(a+i*Math.PI/n)*r*(i%2?q:1)]);
const espada=(o,x,y,a,k=Z)=>o.em(x,y,a,()=>{o.P(k,[[-5,14],[-5,-32],[0,-42],[5,-32],[5,14]]);o.L('#ffffff',2,[-1,8],[-1,-30]);o.R(G,-14,12,28,7,3,2);o.R(M,-4,19,8,14,2,2);o.O(G,0,35,5,5,2)});
const gente=(o,x,y,k,z=1)=>o.em(x,y,0,()=>{o.c.scale(z,z);o.F(k,()=>{o.c.moveTo(-22,30);o.c.quadraticCurveTo(-22,4,0,4);o.c.quadraticCurveTo(22,4,22,30);o.c.closePath()});o.O('#e8b48a',0,-9,14,14)});
const chamas=(o,L)=>fogueira(o.c,L,7,FOGO,6);
Object.assign(ICN,{
mapa(o){o.P('#f0d9a0',[[8,24],[31,14],[57,24],[80,14],[80,64],[57,75],[31,64],[8,75]],5);o.L('#c8a060',3,[31,18],[31,62]);o.L('#c8a060',3,[57,27],[57,72]);o.c.setLineDash([5,7]);o.L('#a83a2a',4,[18,60],[30,44],[46,50],[60,34]);o.c.setLineDash([]);o.L(R,6,[60,26],[72,38]);o.L(R,6,[72,26],[60,38])},
espadas(o){espada(o,38,46,.72);espada(o,50,46,-.72)},
trofeu(o){o.L(OUT,13,[24,22],[12,24],[14,42],[30,46]);o.L(OUT,13,[64,22],[76,24],[74,42],[58,46]);o.L(G,6,[24,22],[12,24],[14,42],[30,46]);o.L(G,6,[64,22],[76,24],[74,42],[58,46]);o.F(G,()=>{o.c.moveTo(22,12);o.c.lineTo(66,12);o.c.quadraticCurveTo(66,50,44,54);o.c.quadraticCurveTo(22,50,22,12)},6);o.R(G,39,52,10,12,2,2);o.R('#8a5a34',26,63,36,13,4,4);o.P('#fff6d0',st(44,29,11),1,0)},
torre(o){o.R('#8a94c8',24,30,40,48,2,6);for(const x of[20,38,56])o.R('#a8b2e0',x,14,12,18,2,3);o.R('#a8b2e0',19,25,50,10,2,3);o.F('#3a2438',()=>{o.c.moveTo(36,78);o.c.lineTo(36,62);o.c.arc(44,62,8,Math.PI,0);o.c.lineTo(52,78);o.c.closePath()},2);for(const x of[33,49])o.R('#ffe27a',x,42,7,11,2,1);o.L(OUT,5,[44,16],[44,2]);o.P(R,[[45,2],[64,7],[45,13]],2)},
caixa(o){o.R('#b8743a',12,14,64,62,5,6);for(const y of[33,53])o.L('#6a3a22',3.5,[16,y],[72,y]);o.P('#d89a54',[[16,66],[62,18],[72,18],[72,24],[26,72],[16,72]],3,3);for(const [x,y] of[[19,21],[69,21],[19,69],[69,69]])o.O('#e8c890',x,y,3,3,0,1.5);o.P(G,st(44,45,17),3)},
loja(o){o.R(M,14,48,60,28,3,5);o.R('#6a3a28',22,54,44,16,2,2);for(const x of[14,68])o.R('#c89060',x,24,6,30,1,1);for(let i=0;i<5;i++)o.F(i%2?C:R,()=>{o.c.moveTo(14+i*12,12);o.c.lineTo(26+i*12,12);o.c.lineTo(28.4+i*12.8,34);o.c.arc(22+i*12.8-.8+(i-2)*.2,34,6.5,0,Math.PI);o.c.closePath()},3);o.O(G,44,61,11,11,4);o.L('#a8641a',4,[44,56],[44,66])},
medalha(o){o.P(A,[[22,6],[38,6],[50,38],[36,42]],4);o.P('#6a94f0',[[66,6],[50,6],[38,38],[52,42]],4);o.O(G,44,56,25,25,7);o.O('#ffe08a',44,56,17,17,0,2);o.P('#e8862a',st(44,57,13),2,2)},
calendario(o){o.R(C,12,16,64,60,7,5);o.R(R,12,16,64,19,7,4);for(const x of[28,60])o.R('#8a94c8',x-4,8,8,17,4,2);for(const [i,x] of[24,38,52,66].entries())if(i<3||1)o.R('#c8b890',x-4,41,8,7,1,0);o.L(OUT,13,[30,60],[41,70],[64,46]);o.L(V,7,[30,60],[41,70],[64,46])},
controle(o){o.F('#5a6ad8',()=>{o.c.moveTo(24,26);o.c.lineTo(64,26);o.c.quadraticCurveTo(80,28,83,58);o.c.quadraticCurveTo(82,72,70,68);o.c.lineTo(58,56);o.c.lineTo(30,56);o.c.lineTo(18,68);o.c.quadraticCurveTo(6,72,5,58);o.c.quadraticCurveTo(8,28,24,26)},7);o.R('#1a1a44',18,38,18,6,1,0);o.R('#1a1a44',24,32,6,18,1,0);for(const [x,y,k] of[[62,33,G],[70,41,R],[54,41,V],[62,49,'#5ac8f0']])o.O(k,x,y,4.6,4.6,1,2)},
engrenagem(o){o.F('#a8b4d8',()=>{for(let i=0;i<32;i++){const q=i/32*TAU,r=i%4<2?37:28;o.c.lineTo(44+Math.cos(q)*r,44+Math.sin(q)*r)}o.c.closePath()},6);o.O('#2a3570',44,44,13,13,3)},
luvas(o){for(const [s,k] of[[1,R],[-1,A]])o.em(44-s*15,s>0?36:52,0,()=>{o.c.scale(s,1);o.R(C,-26,-9,13,20,3,2);o.F(k,()=>{o.c.moveTo(-14,-13);o.c.quadraticCurveTo(4,-22,18,-13);o.c.quadraticCurveTo(28,0,17,12);o.c.quadraticCurveTo(0,18,-14,12);o.c.closePath()},5);o.O(k,2,-9,9,6,2,3)})},
dupla(o){gente(o,58,38,A,.95);gente(o,31,50,R,1.08)},
explosao(o){o.P(R,st(44,44,40,.62,9,.2),4);o.P(G,st(44,44,29,.6,9,.4),0,0);o.P('#fffbe0',st(44,44,17,.6,9),0,0)},
alvo(o){o.L(OUT,11,[30,60],[20,80]);o.L(OUT,11,[58,60],[68,80]);o.L(M,5,[30,60],[20,80]);o.L(M,5,[58,60],[68,80]);o.O(R,44,38,31,31,5);o.O(C,44,38,22,22,0,2);o.O(R,44,38,13,13,0,2);o.O(G,44,38,5,5,0,1);o.L(OUT,8,[46,36],[72,12]);o.L(Z,3.5,[46,36],[72,12]);o.P(V,[[66,12],[80,2],[78,16]],2)},
escudo(o){o.F(A,()=>{o.c.moveTo(44,6);o.c.quadraticCurveTo(60,16,77,15);o.c.quadraticCurveTo(79,62,44,82);o.c.quadraticCurveTo(9,62,11,15);o.c.quadraticCurveTo(28,16,44,6)},7);o.F('#8ab0ff',()=>{o.c.moveTo(44,17);o.c.quadraticCurveTo(55,24,67,24);o.c.quadraticCurveTo(67,56,44,70);o.c.closePath()},0,0);o.P(G,st(44,43,17),3)},
lua(o){o.F('#e4e8ff',()=>{o.c.arc(40,44,33,.75,TAU-.75);o.c.quadraticCurveTo(38,44,64,66)},6);o.O('#b8bcdf',26,38,5,5,0,0);o.O('#b8bcdf',33,58,4,4,0,0);for(const [x,y,r] of[[66,26,9],[76,50,6]])o.P(G,st(x,y,r,.4,4),0,2)},
raio(o){o.P(G,[[52,4],[16,50],[38,50],[30,84],[72,34],[48,34],[60,4]],6);o.P('#fffbe0',[[50,12],[28,44],[40,44]],0,0)},
seta(o){o.P(V,[[44,6],[78,42],[59,42],[59,80],[29,80],[29,42],[10,42]],7);o.P('#c8f0a0',[[44,16],[60,35],[44,30]],0,0)},
morcego(o){o.F('#6a3a9a',()=>{const c=o.c;c.moveTo(44,30);c.lineTo(50,18);c.lineTo(55,30);c.quadraticCurveTo(72,14,86,24);c.quadraticCurveTo(76,34,80,52);c.quadraticCurveTo(68,44,62,56);c.quadraticCurveTo(52,50,44,66);c.quadraticCurveTo(36,50,26,56);c.quadraticCurveTo(20,44,8,52);c.quadraticCurveTo(12,34,2,24);c.quadraticCurveTo(16,14,33,30);c.lineTo(38,18);c.closePath()},5);o.R('#ff5a4a',36,35,5,5,1,0);o.R('#ff5a4a',47,35,5,5,1,0);o.P(C,[[39,45],[43,45],[41,52]],0,0);o.P(C,[[45,45],[49,45],[47,52]],0,0)},
bomba(o){o.L(OUT,9,[56,24],[64,12],[76,14]);o.L(C,4,[56,24],[64,12],[76,14]);o.O('#3a3a5a',40,52,29,29,8);o.R('#5a5a82',45,18,15,13,3,2);o.O('#8a90c8',30,41,7,9,0,0);chamas(o,[[78,20,6,18]])},
coracao(o){o.F(R,()=>{o.c.moveTo(44,78);o.c.bezierCurveTo(-8,44,10,4,44,26);o.c.bezierCurveTo(78,4,96,44,44,78)},7);o.L('#ffb0a0',5,[22,36],[27,26])},
vidro(o){o.F('#8ad8f0',()=>{o.c.moveTo(44,78);o.c.bezierCurveTo(-8,44,10,4,44,26);o.c.bezierCurveTo(78,4,96,44,44,78)},7);o.L(OUT,4,[46,26],[38,40],[52,48],[42,60],[46,74]);o.L('#ffffff',5,[22,36],[27,26])},
dado(o){o.P(C,[[44,6],[80,24],[44,43],[8,24]],0);o.P('#d8c0a0',[[8,24],[44,43],[44,83],[8,62]],0);o.P('#f0dcc0',[[80,24],[44,43],[44,83],[80,62]],0);o.O(R,44,24,8,4.5,0,1.5);for(const [x,y] of[[19,42],[33,64]])o.O('#2a1a30',x,y,4,5,0,0);for(const [x,y] of[[56,66],[62,54],[69,42]])o.O('#2a1a30',x,y,3.6,4.6,0,0)},
sol(o){o.P('#ff9a2a',st(44,44,40,.66,10),2);o.O(G,44,44,23,23,6);o.O('#fff0a8',38,38,9,8,0,0)},
chuva(o){ICN.nuvem(o,-9);for(const [x,y] of[[24,62],[42,68],[60,62]]){o.L(OUT,10,[x,y],[x-6,y+13]);o.L('#5ac8f0',5,[x,y],[x-6,y+13])}},
nuvem(o,d=4,k='#c8d4f0'){const L=[[26,42,15],[44,34,21],[62,42,16],[36,50,13],[54,50,13]].map(([x,y,r])=>[x,y+d,r]);bolas(o.c,OUT,L.map(([x,y,r])=>[x,y,r+4]));bolas(o.c,'#8a9acc',L);bolas(o.c,k,L,.84,-1,-3);bolas(o.c,'#ffffff',[[40,28+d,9],[24,38+d,6]])},
floco(o){for(let i=0;i<3;i++)for(const [k,w] of[[OUT,12],['#c8f0ff',6]]){const q=i*TAU/6,x=Math.cos(q)*36,y=Math.sin(q)*36;o.L(k,w,[44-x,44-y],[44+x,44+y]);for(const s of[-1,1])for(const e of[-.6,.6])o.L(k,w*.8,[44+s*x*.55,44+s*y*.55],[44+s*x*.55+Math.cos(q+e)*13*s,44+s*y*.55+Math.sin(q+e)*13*s])}o.O('#ffffff',44,44,6,6,0,0)},
nevoa(o){ICN.nuvem(o,-10,'#e4eaff');for(const [i,y] of[56,66,76].entries()){o.L(OUT,9,[14+i*7,y],[70-i*5,y]);o.L('#b8c4ec',4.5,[14+i*7,y],[70-i*5,y])}},
poente(o){o.c.save();o.c.beginPath();o.c.rect(0,0,88,54);o.c.clip();o.P('#ff7a3a',st(44,54,42,.7,12),2);o.O(G,44,54,26,26,6);o.c.restore();for(const [i,y] of[56,66,76].entries()){o.L(OUT,9,[8+i*9,y],[80-i*9,y]);o.L(i%2?'#ff9a5a':'#c85a7a',4.5,[8+i*9,y],[80-i*9,y])}},
chama1(o){chamas(o,[[44,78,17,58],[32,78,9,34],[57,78,9,38]])},
chama2(o){chamas(o,[[30,80,14,50],[58,80,15,62],[44,80,10,34]])},
chama3(o){chamas(o,[[20,80,12,46],[44,80,18,72],[68,80,12,50],[32,80,9,36],[57,80,9,38]])},
caveira(o){o.F('#f0ead8',()=>{const c=o.c;c.moveTo(12,40);c.quadraticCurveTo(12,8,44,8);c.quadraticCurveTo(76,8,76,40);c.quadraticCurveTo(76,56,64,60);c.lineTo(62,76);c.lineTo(26,76);c.lineTo(24,60);c.quadraticCurveTo(12,56,12,40)},7);for(const x of[29,59])o.O('#2a1a30',x,42,9,10,0,0);o.P('#2a1a30',[[44,50],[39,59],[49,59]],0,0);for(const x of[36,44,52])o.L('#2a1a30',3,[x,66],[x,75])},
punho(o){o.R(G,6,34,18,30,4,4);o.F(R,()=>o.c.roundRect(22,20,50,52,13),7);for(const y of[34,46,58])o.L('#8a1a2a',3.5,[52,y],[71,y]);o.R('#ff8a6a',30,40,24,15,7,3,3);for(const [x,y,a] of[[78,16,-.7],[84,36,-.1]])o.em(x,y,a,()=>o.L(G,5,[-4,0],[5,0]))},
sino(o){o.O('#e8862a',44,72,9,8,2);o.F(G,()=>{o.c.moveTo(14,66);o.c.quadraticCurveTo(24,58,24,38);o.c.quadraticCurveTo(26,14,44,14);o.c.quadraticCurveTo(62,14,64,38);o.c.quadraticCurveTo(64,58,74,66);o.c.closePath()},7);o.O(G,44,11,6,6,2);o.L('#fff0b0',5,[33,30],[31,46])},
coxinha(o){o.F('#d98a35',()=>{const c=o.c;c.moveTo(44,6);c.quadraticCurveTo(54,28,70,48);c.quadraticCurveTo(78,80,44,80);c.quadraticCurveTo(10,80,18,48);c.quadraticCurveTo(34,28,44,6)},8);for(const [x,y] of[[32,56],[50,64],[54,46],[38,40],[40,70]])o.R('#f8c878',x,y,5,5,1,0)},
diamante(o){o.P('#5ac8f0',[[22,16],[66,16],[82,38],[44,80],[6,38]],6);o.P('#c8f4ff',[[22,16],[44,16],[32,38],[6,38]],0,0);o.P('#8ae0ff',[[32,38],[56,38],[44,80]],0,0);o.L(OUT,3,[6,38],[82,38]);o.L(OUT,3,[32,38],[44,16],[56,38],[44,80],[32,38])},
bota(o){o.F('#4a78e8',()=>{const c=o.c;c.moveTo(24,10);c.lineTo(50,10);c.lineTo(50,42);c.quadraticCurveTo(76,44,78,66);c.lineTo(24,66);c.closePath()},6);o.R(C,20,64,62,12,4,2);o.R(G,22,8,30,10,3,2);for(const y of[28,42,56])o.L(C,4.5,[2,y],[16,y])},
mascara(o){o.F('#f0c04a',()=>{const c=o.c;c.moveTo(10,16);c.quadraticCurveTo(44,4,78,16);c.quadraticCurveTo(82,62,44,82);c.quadraticCurveTo(6,62,10,16)},7);for(const s of[-1,1])o.F('#2a1a30',()=>{o.c.moveTo(44+s*8,36);o.c.quadraticCurveTo(44+s*20,22,44+s*29,34);o.c.quadraticCurveTo(44+s*18,44,44+s*8,36)},0,0);o.F(R,()=>{o.c.moveTo(26,54);o.c.quadraticCurveTo(44,64,62,54);o.c.quadraticCurveTo(44,80,26,54)},0,2)},
bandeira(o){o.L(OUT,10,[20,10],[20,82]);o.L('#c89060',5,[20,10],[20,82]);o.F(R,()=>{const c=o.c;c.moveTo(24,12);c.quadraticCurveTo(44,2,58,14);c.quadraticCurveTo(70,22,80,14);c.lineTo(80,48);c.quadraticCurveTo(68,56,56,46);c.quadraticCurveTo(42,36,24,46);c.closePath()},6);o.P(G,st(51,30,11),2,2)},
estrela(o){o.P(G,st(44,46,41,.5),8);o.P('#fff0a8',st(40,40,17,.5),0,0)},
coroa(o){o.P(G,[[8,24],[26,42],[44,12],[62,42],[80,24],[74,74],[14,74]],7);o.R('#e8862a',14,64,60,12,3,2);for(const [x,k] of[[26,R],[44,'#5ac8f0'],[62,R]])o.O(k,x,57,5.5,5.5,1,2);for(const [x,y] of[[8,22],[44,10],[80,22]])o.O('#fff0a8',x,y,5,5,0,2.5)},
pergaminho(o){o.F('#f0d9a0',()=>o.c.rect(20,16,48,56),5);o.R('#d8b46a',12,8,64,13,6,3);o.R('#d8b46a',12,67,64,13,6,3);o.P(X,st(44,36,11,.42,4),0,2);for(const y of[52,60])o.L('#a88050',3.5,[30,y],[58,y])},
megafone(o){o.P(R,[[30,34],[72,10],[72,72],[30,52]],6);o.R(C,12,32,20,22,4,3);o.P('#8a5a34',[[20,54],[32,54],[36,76],[25,76]],2);o.O('#ff9a7a',72,41,6,31,0,3);for(const [x,y] of[[80,20],[84,42],[80,64]])o.O(G,x,y,3,3,0,1.5)},
camisa(o){o.P(A,[[28,10],[60,10],[84,28],[72,46],[62,38],[62,78],[26,78],[26,38],[16,46],[4,28]],7);o.F('#1d2a70',()=>o.c.ellipse(44,11,11,7,0,0,TAU),0,2);o.P(G,st(44,48,13),2,2)},
eclipse(o){o.P('#ff7a2a',st(44,44,42,.7,12),2);o.P(G,st(44,44,33,.78,12,.13),0,0);o.O('#1a1030',44,44,24,24,0,3);o.L('#ffe9a0',3,[60,30],[65,42],[63,54])},
centelha(o){o.P('#5ac8f0',st(44,44,40,.4,8),3);o.O('#e8fbff',44,44,16,16,3);o.P(G,[[48,28],[34,46],[43,46],[39,60],[54,41],[45,41]],0,2)},
barril(o){o.F('#a8653a',()=>{const c=o.c;c.moveTo(20,10);c.lineTo(68,10);c.quadraticCurveTo(82,44,68,78);c.lineTo(20,78);c.quadraticCurveTo(6,44,20,10)},8);for(const x of[34,54])o.L('#6a3a22',3,[x,13],[x+(x>44?3:-3),44],[x,75]);for(const y of[22,58])o.R('#8a94b0',13,y,62,9,2,2);o.P(R,st(44,44,11,.5),1,2)},
moeda(o){o.O(G,44,44,36,36,8);o.O('#ffe08a',44,44,26,26,0,3);o.P('#e8862a',st(44,45,18),2,2)},
moedas(o){for(const [x,y] of[[30,68],[30,58],[30,48],[60,68],[60,58]]){o.F(G,()=>o.c.ellipse(x,y,22,10,0,0,TAU),5)}o.F('#ffe9a0',()=>o.c.ellipse(30,46,13,5,0,0,TAU),0,0);o.F('#ffe9a0',()=>o.c.ellipse(60,56,13,5,0,0,TAU),0,0);o.O(G,57,26,17,17,5);o.P('#fff6d0',st(57,27,9),0,0)},
cadeado(o){o.L(OUT,17,[28,42],[28,28],[36,16],[52,16],[60,28],[60,42]);o.L('#b8c4e0',9,[28,42],[28,28],[36,16],[52,16],[60,28],[60,42]);o.R(G,16,38,56,42,7,7);o.O('#3a2438',44,55,6,6,0,0);o.R('#3a2438',41,56,6,13,2,0)},
certo(o){o.O(V,44,44,36,36,7);o.L(OUT,16,[26,46],[39,58],[62,32]);o.L('#ffffff',9,[26,46],[39,58],[62,32])},
fogo(o){o.O('#c8402a',44,44,38,38,5);chamas(o,[[44,68,15,50],[33,68,8,28],[55,68,8,32]])},
gelo(o){o.O('#2a7ab0',44,44,38,38,5);cristal(o.c,44,72,16,56,0,'#a8e8ff',5);cristal(o.c,27,70,8,28,-5,'#7ac8f0',4);cristal(o.c,61,70,8,30,5,'#7ac8f0',4)},
vento(o){o.O('#6a8a2a',44,44,38,38,5);for(const [y,a,b] of[[32,18,54],[46,14,66],[60,24,50]])for(const [k,w] of[[OUT,11],['#f4ffd0',5.5]]){o.c.strokeStyle=k;o.c.lineWidth=w;o.c.lineCap='round';o.c.beginPath();o.c.moveTo(a,y);o.c.lineTo(b,y);o.c.arc(b,y-7,7,Math.PI/2,-Math.PI*.8,true);o.c.stroke()}},
relogio(o){o.O(G,44,46,34,34,7);o.O(C,44,46,25,25,0,2);o.L(OUT,5,[44,46],[44,28]);o.L(OUT,5,[44,46],[57,52]);o.R(R,38,3,12,9,2,2)},
tempero(o){o.F('#dff0f8',()=>o.c.roundRect(20,24,48,56,10),6);o.F(R,()=>o.c.roundRect(25,46,38,29,6),4,0);o.R('#8a5a34',16,10,56,18,5,4);for(const x of[32,44,56])o.O('#3a2030',x,19,2.6,2.6,0,0)},
mais(o){o.O(A,44,44,36,36,7);o.L('#ffffff',11,[44,24],[44,64]);o.L('#ffffff',11,[24,44],[64,44])},
})}
const icone=n=>{if(ICC[n])return ICC[n];const v=document.createElement('canvas');v.width=v.height=48;const c=v.getContext('2d');c.scale(48/96,48/96);c.translate(4,4);c.lineJoin='round';const o={c,F:(k,f,s=4,w=4)=>part(c,k,f,{s,w}),P:(k,p,s=4,w=4)=>part(c,k,poly(c,p),{s,w}),O:(k,x,y,a,b=a,s=4,w=4)=>part(c,k,oval(c,x,y,a,b),{s,w}),R:(k,x,y,w,h,r=3,s=3,l=3.5)=>part(c,k,()=>c.roundRect(x,y,w,h,r),{s,w:l}),L:(k,w,...p)=>line(c,k,w,...p),em:(x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);f();c.restore()}};
 (ICN[n]||ICN.estrela)(o);return ICC[n]=v.toDataURL()};
const ic=(n,k='')=>`<i class="ic ${k}" style="background-image:url(${icone(n)})"></i>`;
{const R='#e2453a',G='#ffc53a',A='#4a78e8',C='#fff3d6',Z='#dfe8f4';Object.assign(ICN,{
nota(o){o.L(OUT,12,[34,66],[34,18],[70,10],[70,58]);o.L(A,6,[34,66],[34,18],[70,10],[70,58]);o.L(OUT,17,[36,24],[69,17]);o.L('#8ab0ff',9,[36,24],[69,17]);o.O(A,25,67,12,9,3);o.O(A,61,59,12,9,3)},
som(o){o.P('#a8b4d8',[[8,34],[24,34],[46,14],[46,76],[24,56],[8,56]],6);for(const [r,x] of[[14,50],[26,52]])for(const [k,w] of[[OUT,11],[G,5.5]]){o.c.strokeStyle=k;o.c.lineWidth=w;o.c.lineCap='round';o.c.beginPath();o.c.arc(x,45,r,-.8,.8);o.c.stroke()}},
celular(o){o.R('#3a4478',24,8,40,72,8,5);o.R('#5ac8f0',29,17,30,50,2,3,2);o.O(C,44,73.5,3,3,0,0);for(const s of[-1,1])for(const y of[30,44,58])o.L(G,4,[44+s*30,y],[44+s*37,y-(y-44)*-.15])},
mao(o){o.F('#e8b48a',()=>{const c=o.c;c.moveTo(24,80);c.lineTo(22,58);c.lineTo(8,44);c.quadraticCurveTo(10,34,20,40);c.lineTo(28,46);c.lineTo(28,14);c.quadraticCurveTo(34,6,40,14);c.lineTo(41,36);c.lineTo(68,40);c.quadraticCurveTo(80,42,78,56);c.lineTo(72,80);c.closePath()},6);for(const x of[53,65])o.L('#a86a4a',3,[x,40],[x,52]);o.R(R,20,70,56,12,3,3)},
camera(o){o.R('#5a6ad8',8,26,54,42,7,6);o.P('#8a9ae8',[[62,40],[80,28],[80,66],[62,54]],4);o.O('#1a1a44',35,47,14,14,0,3);o.O('#5ac8f0',35,47,7,7,2,1);o.O('#ffffff',32,43,2.5,2.5,0,0);o.R(R,16,14,18,12,3,3)},
tela(o){for(const [x,y,a] of[[12,12,0],[76,12,1],[76,76,2],[12,76,3]])o.em(x,y,a*Math.PI/2,()=>{for(const [k,w] of[[OUT,15],[G,8]])o.L(k,w,[2,24],[2,2],[24,2])});o.R('#5a6ad8',28,30,32,28,3,4)},
lixeira(o){o.F('#8a94b8',()=>{const c=o.c;c.moveTo(18,28);c.lineTo(70,28);c.lineTo(64,80);c.lineTo(24,80);c.closePath()},7);for(const x of[34,44,54])o.L('#3a4060',4,[x,38],[x+(x-44)*-.1,70]);o.R('#a8b4d8',12,17,64,12,4,3);o.R('#a8b4d8',34,8,20,10,3,2)},
volta(o){o.P(G,[[8,44],[42,10],[42,30],[80,30],[80,58],[42,58],[42,78]],7)},
girar(o){for(const s of[0,Math.PI])o.em(44,44,s,()=>{for(const [k,w] of[[OUT,18],['#5ac8f0',10]]){o.c.strokeStyle=k;o.c.lineWidth=w;o.c.lineCap='butt';o.c.beginPath();o.c.arc(0,0,26,-.25,2.1);o.c.stroke()}o.P('#5ac8f0',[[10,-12],[42,-12],[26,12]].map(([x,y])=>[x,y-2]),3)})},
teclado(o){o.R('#3a4478',4,24,80,44,7,5);for(let i=0;i<5;i++)for(let j=0;j<2;j++)o.R(i==1&&!j||j&&i<3?G:C,11+i*14,31+j*12,10,9,2,2,0);o.R(C,24,55,40,7,2,1,0)},
info(o){o.O(A,44,44,36,36,7);o.O('#ffffff',44,26,5.5,5.5,0,0);o.L('#ffffff',10,[44,42],[44,62])},
})}
/* ---- molduras em pixel, usadas como border-image ---- */
const pele=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;f(v.getContext('2d'));return v.toDataURL()};
const pecas=()=>{const n=24,px=(c,k,x,y,w=1,h=1)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},K=(x,y,C=2,b=n-1)=>{const e=Math.min(x,n-1-x),f=Math.min(y,b-y);return Math.min(e,f,e+f-C)},cada=f=>pele(n,n,c=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=f(x,y);if(k)px(c,k,x,y)}});
 /* botão: face com brilho em cima e uma borda grossa embaixo */
 const botao=(a,b,h,s,o='#060920')=>cada((x,y)=>{const k=K(x,y),L=3,m=K(x,y,2,n-1-L);if(k<0)return;if(!k)return o;if(y>n-1-L||m<0&&y>12)return s;const q=mixC(a,b,cl0((y-2)/(n-L-4)));if(m<=0&&y>12)return mixC(q,s,.55);if(K(x,y)==1&&y<12&&y<=x&&y<=n-1-x)return h;if(x==1)return mixC(q,h,.4);if(x==n-2)return mixC(q,s,.35);return q});
 /* painel: contorno, filete e fundo translúcido */
 const placa=(t,a,b,f='e8',q=0)=>cada((x,y)=>{const k=K(x,y,3);if(k<0)return;if(!k)return'#05071a';const e=Math.min(x,n-1-x),v=Math.min(y,n-1-y);if(k==1)return e<v?t:y<12?mixC(t,'#ffffff',.35):mixC(t,'#05071a',.35);if(q&&e+v<8&&k<4)return k==3?mixC(q,'#05071a',.3):q;if(k==2)return'#070a26';return mixC(a,b,cl0((y-3)/(n-7)))+f});
 /* caixote: tábuas, cantos de metal e fundo na cor do tipo */
 const caixote=(a,b)=>cada((x,y)=>{const k=K(x,y,1);if(k<0)return;if(!k)return'#24121a';const e=Math.min(x,n-1-x),v=Math.min(y,n-1-y);if(e<6&&v<6&&e+v<9&&k<5)return e==3&&v==3?'#fff0b8':k==1&&(x<12&&y<12)?'#ffe08a':k==4||e+v==8?'#7a4a1c':'#d89a34';if(k<5){const h=v<e;return k==1?(h?y<12:x<12)?'#e8b06a':'#8a5428':k==4?'#5a3018':(h?x*7+y*3:y*7+x*3)%11<2?'#a8683a':'#c08548'}if(k==5)return mixC(b,'#0a0618',.55);return mixC(a,b,cl0((y-5)/(n-11)))});
 /* nicho vazio da grade */
 const nicho=(a,b,t)=>cada((x,y)=>{const k=K(x,y,1),e=Math.min(x,n-1-x),v=Math.min(y,n-1-y);if(k<0)return;if(!k)return e<v||y<12?'#04061a':t;if(k==1)return e<v?mixC(a,'#04061a',.4):y<12?'#060922':mixC(a,t,.3);return mixC(b,a,cl0((y-2)/10))});
 const borda=(o,t,s)=>cada((x,y)=>{const k=K(x,y);if(k<0)return;const e=Math.min(x,n-1-x),v=Math.min(y,n-1-y);return!k?o:k==1?e<v?t:y<12?mixC(t,'#ffffff',.45):mixC(t,'#05071a',.25):k==2?s:0});
 const Q={azul:botao('#5a80f0','#2f4cb8','#a8c4ff','#16225e'),ouro:botao('#fff0a0','#f2a030','#fffdf0','#9a4a1c','#2a1008'),claro:botao('#fffaf0','#f4dfae','#ffffff','#b8843a','#2a1408'),verm:botao('#ff7a62','#b8283c','#ffc0a8','#5e1024','#22060e'),noite:botao('#33438c','#1c2760','#6a80d0','#0a1030'),verde:botao('#8ae06a','#3a9a48','#d8ffb0','#1c5230','#06180c'),roxo:botao('#9a6af0','#5230a8','#d0b8ff','#28145e','#10062a'),cinza:botao('#5a6080','#3a4060','#8a92b8','#1c2038'),
  placa:placa('#40539c','#1c2864','#0c1238'),ouroP:placa('#ffc53a','#1f2b6c','#0c1238','f4','#ffe08a'),feito:placa('#e8a83a','#7a4c1c','#3a2010','f0','#ffe08a'),fim:placa('#4aa85c','#1c5238','#0c2a24','ee'),
  cx:caixote('#f8e4b4','#d8b072'),cxf:caixote('#ffb27a','#d8502e'),cxg:caixote('#b8ecf4','#2f88b8'),cxv:caixote('#e4f09a','#7a9a30'),
  nicho:nicho('#141c50','#0a0f34','#3a4a90'),sim:nicho('#3a9a5c','#2a7a48','#a8f0b0'),nao:nicho('#a83a34','#7a2424','#ff9a8a'),
  chip:borda('#060920','#8a9ad8','#06092088'),chipO:borda('#2a1008','#ffc53a','#b86a1c'),
  /* texturas */
  toldo:pele(32,20,c=>{for(let x=0;x<32;x++){const v=x<16,q=x%16,h=14+Math.round(Math.sqrt(Math.max(0,1-((q-7.5)/8)**2))*5);for(let y=0;y<h;y++)px(c,y==h-1||q==0?'#2a1018':y<2?v?'#ff9a86':'#ffffff':y>h-5?v?'#a82434':'#d8c8b0':q>12?v?'#c23440':'#ecdcc0':v?'#e2453a':'#fff3dc',x,y)}}),
  tijolo:pele(32,16,c=>{px(c,'#262c5c',0,0,32,16);for(const [x,y,w] of[[0,0,15],[16,0,15],[-8,8,15],[8,8,15],[24,8,15]]){px(c,'#5a669e',x,y,w,7);px(c,'#7a88c0',x,y,w,1);px(c,'#434d84',x,y+6,w,1);px(c,'#6572ac',x+3,y+2,4,2)}}),
  madeira:pele(48,24,c=>{px(c,'#3a1e18',0,0,48,24);for(const [y,o] of[[0,0],[12,20]]){px(c,'#8a5430',0,y,48,11);px(c,'#a86c40',0,y,48,1);px(c,'#6a3c24',0,y+10,48,1);for(let i=0;i<6;i++)px(c,'#7a4828',(i*17+o)%48,y+2+i*37%8,9,1);px(c,'#3a1e18',(30+o)%48,y,1,11);for(const d of[-3,3])px(c,'#e8c890',(30+o+d+48)%48,y+5)}})};
 return Q};
const cl0=v=>Math.max(0,Math.min(1,v));
{const s=document.documentElement.style,Q=pecas();for(const k in Q)s.setProperty('--q-'+k,`url(${Q[k]})`);for(const k of['moeda','estrela','certo','cadeado','volta','caveira'])s.setProperty('--i-'+k,`url(${icone(k)})`)}

/* ---- telas ---- */
function criaMenus(E){const {$,FI,TYPE,ST,ico,face}=E,M={},mini=[];
/* fundo de cada tela: uma arena, bem escurecida */
const ONDE={loja:0,banca:0,ajustes:1,ctrl:4,hoje:3,conq:5,torneio:6};let agora='';
M.mini=(i,c)=>{const v=document.createElement('canvas');v.width=160;v.height=90;v.getContext('2d').drawImage(c,0,0,160,90);mini[i]=v.toDataURL('image/jpeg',.72);if(agora)M.fundo(agora)};
M.fundo=id=>{const e=id&&$(id);agora='';if(!e||!e.classList.contains('solid'))return;const i=E.onde(id)??ONDE[id]??0;if(mini[i])e.style.setProperty('--fundo',`url(${mini[i]})`);else{agora=id;E.thumbs(i)}};
M.poe=(r=document)=>{for(const e of r.querySelectorAll('[data-ic]')){e.insertAdjacentHTML('afterbegin',ic(e.dataset.ic));e.removeAttribute('data-ic')}};
M.tipo=(t,s='')=>`<span class="tp ${t}">${ic(t,'p')}${TYPE[t].n}${s}</span>`;
M.ret=(i,k='',tr)=>`<span class="chip ${FI[i].t} ${k}"><img alt="" src="${face(i,tr)}"></span>`;
/* dois lados frente a frente, como na abertura da luta */
const lado=(L,k,tr,n)=>{const m=Math.min(3,L.length);return`<div class="ld ${k} ${L.length?FI[L[0]].t:'gelo'} n${m}">${L.slice(0,3).reverse().map(i=>`<img alt="" src="${ico('f',i,tr)}">`).join('')}<span class="nm"><b>${n||(m?L.length>2?L.length+' lutadores':L.map(i=>FI[i].n).join(' e '):'Banca vazia')}</b>${m==1?M.tipo(FI[L[0]].t):`<span>${L.length>2?L.map(i=>FI[i].n).join(', '):''}</span>`}</span></div>`};
M.duelo=(a,b,o={})=>`<div class="vs">${lado(a,'la',o.ta,o.na||(a.length>1?'Sua banca':''))}${lado(b,'lb',o.tb,o.nb)}<strong>VS</strong></div>`;
/* figura do vencedor com raios */
M.podio=(i,k='',tr)=>`<div class="pod ${FI[i].t} ${k}"><img alt="" src="${ico('f',i,tr)}"><span class="nm"><b>${FI[i].n}</b>${M.tipo(FI[i].t)}</span></div>`;
M.golpes=L=>`<div class="gps">${L.map(([i,n,d,k])=>`<div class="gp">${ic(i,'m')}<div>${k?`<small>${k}</small>`:''}<b>${n}</b>${d?`<p>${d}</p>`:''}</div></div>`).join('')}</div>`;
M.barra=(v,k='')=>`<span class="bar ${k}"><u style="width:${Math.round(Math.max(0,Math.min(1,v))*100)}%"></u></span>`;
M.tecla=s=>s.split(/( \+ | e | ou )/).map((t,i)=>{if(i%2)return`<i>${t.trim()}</i>`;if(t=='Setas ← →')return'<kbd>←</kbd><kbd>→</kbd>';const m=/^(Seta |)([A-Z↑↓]|Espaço|Num \d|vírgula|ponto|barra)(?= |$)(.*)$/.exec(t);return m?`<kbd>${m[2]}</kbd>${m[3]?`<i>${m[3].trim()}</i>`:''}`:`<i>${t}</i>`}).join(' ');
return M}
