'use strict';
{
const $=i=>document.getElementById(i),cv=$('game');let g=cv.getContext('2d');
const withCtx=(c,fn)=>{const o=g;g=c;try{fn()}finally{g=o}};
const R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Elenco ---------- */
const TYPE={fogo:{n:'Fogo',c:'#ff7a3d',beats:'gelo'},gelo:{n:'Gelo',c:'#6fd3e3',beats:'vento'},vento:{n:'Vento',c:'#cfe05a',beats:'fogo'}};
const FI={
 brasa:{n:'Brasa',t:'fogo',hp:103,sp:.9,dm:1,re:60,d:'Punhos em brasa do espetinho. Alcance longo e mão pesada.',sn:'Brasa voadora',un:'Rodízio completo',sk:'coal',uk:'fire'},
 nino:{n:'Nino Gelo',t:'gelo',hp:102,sp:1.03,dm:1.02,re:56,d:'Cavaleiro da raspadinha. As bolas de gelo deixam o rival lento.',sn:'Raspadinha',un:'Granizo na feira',sk:'ice',uk:'hail'},
 pipa:{n:'Lia Pipa',t:'vento',hp:100,sp:1.2,dm:1.04,re:54,d:'Rápida e leve, com três pulos. A pipa vai e volta.',sn:'Pipa bumerangue',un:'Pé de vento',sk:'kite',uk:'wind'},
 fole:{n:'Seu Fole',t:'vento',hp:103,sp:.88,dm:0.97,re:50,d:'Sanfoneiro. O som empurra quem estiver em volta.',sn:'Acorde aberto',un:'Arrasta-pé',sk:'ring',uk:'rings'},
 ardida:{n:'Ardida',t:'fogo',hp:99,sp:1.14,dm:1.06,re:54,d:'Luta com duas colheres de pau. Avança cortando.',sn:'Passe picante',un:'Mil colheradas',sk:'dash',uk:'flurry'},
 zeca:{n:'Zeca Peixe',t:'gelo',hp:112,sp:.86,dm:1.03,re:56,d:'Peixeiro grandalhão. Bate com o peixe inteiro.',sn:'Peixe quicante',un:'Maré cheia',sk:'fish',uk:'wave'},
 guara:{n:'Guará',t:'vento',hp:100,sp:1.12,dm:1.01,re:50,d:'Lobo-guará de garras longas. Salta em cima do rival.',sn:'Bote',un:'Fúria do cerrado',sk:'dash',uk:'flurry'},
 iara:{n:'Iara Maré',t:'gelo',hp:88,sp:1,dm:0.94,re:62,d:'Comanda o rio com as mãos. A bolha persegue o alvo.',sn:'Bolha viva',un:'Olho-d’água',sk:'orb',uk:'geyser'},
 cora:{n:'Cora Coruja',t:'vento',hp:92,sp:1.02,dm:1,re:60,d:'Guardiã das corujas, com três pulos. Lança penas em leque.',sn:'Leque de penas',un:'Revoada',sk:'feather',uk:'wind'},
 sucata:{n:'Sucata',t:'fogo',hp:102,sp:.84,dm:0.89,re:50,d:'Robô de panela de pressão. Dispara o próprio punho.',sn:'Punho a vapor',un:'Válvula solta',sk:'fist',uk:'beam'},
 geada:{n:'Geada',t:'gelo',hp:100,sp:.92,dm:0.98,re:64,d:'Lutadora da serra. O gelo brota do chão.',sn:'Fio de geada',un:'Inverno inteiro',sk:'spike',uk:'spikes'},
 breu:{n:'Breu',t:'fogo',hp:87,sp:1.08,dm:0.95,re:62,d:'Capuz fechado e passo leve. Corta de longe.',sn:'Corte de brasa',un:'Noite sem lua',sk:'cres',uk:'flurry'},
 trovoada:{n:'Mestre Trovoada',t:'vento',hp:94,sp:.9,dm:0.91,re:58,d:'Batuqueiro da tempestade. Cada batida chama um raio.',sn:'Batida do céu',un:'Bateria de raios',sk:'bolt',uk:'bolts'},
 porteira:{n:'Porteira',t:'fogo',hp:126,sp:.88,dm:1.05,re:50,d:'Guarda da fazenda, de escudo no braço. Avança e empurra.',sn:'Abre alas',un:'Curral fechado',sk:'dash',uk:'gates'},
 motoca:{n:'Motoca',t:'vento',hp:98,sp:1.32,dm:1.05,re:46,d:'Entregas de capacete e tênis. A maior velocidade da rua.',sn:'Entrega expressa',un:'Hora do rush',sk:'dash',uk:'flurry'},
 sereno:{n:'Sereno',t:'gelo',hp:83,sp:1,dm:0.82,re:60,d:'Vigia da madrugada. As mariposas do lampião caçam sozinhas.',sn:'Mariposa',un:'Ronda da noite',sk:'moth',uk:'moths'},
 filo:{n:'Filó',t:'vento',hp:108,sp:1.12,dm:1.08,re:54,d:'Rendeira brincalhona. Laça o rival e puxa para perto.',sn:'Laçada',un:'Toalha de festa',sk:'thread',uk:'doilies'},
 helice:{n:'Doutora Hélice',t:'fogo',hp:104,sp:.98,dm:0.93,re:52,d:'Inventora de jaleco. A hélice dá quatro pulos.',sn:'Engrenagem',un:'Chuva de peças',sk:'gear',uk:'gears'},
 cordel:{n:'Cordel',t:'vento',hp:101,sp:1.08,dm:1.02,re:58,d:'Xilogravura viva. Imprime cópias que saem correndo.',sn:'Segunda edição',un:'Tiragem completa',sk:'clone',uk:'clones'},
 poraque:{n:'Poraquê',t:'gelo',hp:99,sp:1.08,dm:0.97,re:68,d:'Guerreiro elétrico do rio. Chama as enguias pra briga.',sn:'Choque vivo',un:'Rio em curto',sk:'eel',uk:'shock'},
 dandara:{n:'Dandara Sol',t:'fogo',hp:92,sp:1.05,dm:0.93,re:56,d:'Capoeirista que guarda o sol do meio-dia nas costas.',sn:'Bola de sol',un:'Sol a pino',sk:'sun',uk:'beam'},
 tatu:{n:'Tatu',t:'gelo',hp:104,sp:1,dm:0.92,re:50,d:'Cavador de garras enormes. Recupera vida sozinho.',sn:'Escavação',un:'Terra revirada',sk:'dash',uk:'flurry',regen:.009},
 mandacaru:{n:'Mandacaru',t:'fogo',hp:96,sp:1.02,dm:0.95,re:60,d:'Guerreira do sertão. Atira espinhos e planta cactos.',sn:'Rajada de espinhos',un:'Sertão em flor',sk:'thorn',uk:'cacti'}};
for(const id in NOVOS){const [n,t,d,sn,un,sh,sc,pt,ut,look,hp,sp,re,x]=NOVOS[id];FI[id]={n,t,d,sn,un,hp,sp,dm:1.02,re,sk:pt=='corte'&&(ut=='rajada')?'dash':'gen',uk:'gen',sh,sc,pt,ut,jp:look.jumps,...x}}
const IDS=Object.keys(FI).filter(i=>!FI[i].boss&&!FI[i].novo);
const HE={galo:{n:'Galo Bravo',d:'Corre pela rua bicando quem encontrar.'},cafe:{n:'Café da Vó',d:'Devolve 22 de vida na hora.'},carro:{n:'Carrinho',d:'Desce a ladeira e atropela com força.'},sombra:{n:'Guarda-sol',d:'Bloqueia todo dano por 3 segundos.'},gato:{n:'Gataria',d:'Três gatos saem correndo e arranhando.',novo:1},corvo:{n:'Corvo Ladrão',d:'Persegue o rival e rouba 25 de energia.',novo:1},tambor:{n:'Tambor de Guerra',d:'Uma batida que joga todo mundo longe.',novo:1},nuvem:{n:'Nuvem Carregada',d:'Três raios caem em cima do rival.',novo:1}};
Object.assign(HE,AJUDA2,AJUDA3);
const SP={pimenta:{n:'Pimenta',d:'+10% de dano',c:'#e2453a'},sal:{n:'Sal grosso',d:'−10% de dano recebido',c:'#f6f3ea'},caldo:{n:'Caldo de cana',d:'Energia enche 35% mais rápido',c:'#9cc451'},canela:{n:'Canela',d:'+8% de velocidade',c:'#a55f35'},acai:{n:'Açaí',d:'Começa a luta com +20 de energia',c:'#5a2a6a',novo:1},mel:{n:'Mel',d:'Recupera vida aos poucos',c:'#f0a82a',novo:1},alho:{n:'Alho',d:'Cura 6% do dano causado',c:'#e8e0d0',novo:1},gengibre:{n:'Gengibre',d:'Mais um pulo no ar',c:'#d8a860',novo:1}};
const crate=c=>{const [k,id]=c.split('.');return k=='p'?{k:'f',id,w:2,h:2}:k=='g'?{k:'f',id,w:3,h:2,big:1}:k=='h'?{k,id,w:2,h:1}:{k,id,w:1,h:1}};
const mkd=d=>d.map(([c,x,y])=>({c,x,y,r:0}));
const PRE=[mkd([['g.brasa',0,0],['p.akemi',3,0],['p.pintada',0,2],['h.galo',2,2],['h.cafe',2,3],['s.pimenta',4,2],['s.sal',4,3]]),mkd([['g.zeca',0,0],['p.riff',3,0],['p.cora',3,2],['h.carro',0,2],['h.sombra',0,3],['s.canela',2,2],['s.caldo',2,3]])];
const dim=b=>{const c=crate(b.c);return b.r?{w:c.h,h:c.w}:c};
const fits=(d,b,ig)=>{const q=dim(b);if(b.x<0||b.y<0||b.x+q.w>5||b.y+q.h>4)return false;return d.every(o=>{const z=dim(o);return o==ig||b.x>=o.x+z.w||o.x>=b.x+q.w||b.y>=o.y+z.h||o.y>=b.y+q.h})};
function rndDeck(){const d=[],sf=a=>a.map(v=>[R(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),put=(c,rs=[0])=>{for(let y=0;y<4;y++)for(let x=0;x<5;x++)for(const r of rs){const b={c,x,y,r};if(fits(d,b)){d.push(b);return true}}};
  sf(IDS).slice(0,3).forEach((i,n)=>put((n?'p.':'g.')+i));sf(Object.keys(HE).filter(i=>tem('h',i))).slice(0,2).forEach(i=>put('h.'+i,[0,1]));while(put('s.'+sf(Object.keys(SP).filter(i=>tem('s',i)))[0]));return d}
const tem=(k,i)=>CP?CP.tem(k,i):!(k=='h'?HE:SP)[i].novo;let CP=null,VI=null,MN=null,QD=null;
function team(deck){
  const cells=b=>{const d=dim(b),o=[];for(let i=0;i<d.w;i++)for(let j=0;j<d.h;j++)o.push([b.x+i,b.y+j]);return o};
  const near=(a,b)=>cells(a).some(p=>cells(b).some(q=>Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])==1));
  const slots=[],help=[];
  for(const b of deck){const c=crate(b.c);
    if(c.k=='h')help.push({id:c.id,cd:240});
    if(c.k=='f'){const d=FI[c.id],n=k=>deck.filter(s=>s.c=='s.'+k&&near(s,b)).length,m=Math.round(d.hp*(c.big?1.25:1));
      slots.push({id:c.id,hp:m,max:m,dm:d.dm*(c.big?1.08:1)*(1+.1*n('pimenta')),df:1-.1*Math.min(4,n('sal')),en:1+.35*n('caldo'),sp:d.sp*(1+.08*n('canela')),e0:20*n('acai'),rg:.008*n('mel'),lk:.06*n('alho'),pj:Math.min(2,n('gengibre'))})}}
  return{slots,help};
}

/* ---------- Som (sintetizado) ---------- */
const opt0=(k,d)=>{try{return JSON.parse(localStorage.getItem('qf.op'))?.[k]??d}catch(e){return d}};const OP={efe:opt0('efe',true),mus:opt0('mus',true),vib:opt0('vib',true),tam:opt0('tam',1),opa:opt0('opa',.8),eve:opt0('eve',true),zoom:opt0('zoom',.8),canh:opt0('canh',false),cheia:opt0('cheia',true),obj:opt0('obj',true),queda:opt0('queda',true)};
let AC,master,step=0,nextT=0,nb;
function audio(){if(AC){AC.state=='suspended'&&AC.resume().catch(()=>{});return}
  try{AC=new(window.AudioContext||webkitAudioContext)();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);
  nb=AC.createBuffer(1,AC.sampleRate*.4,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;nextT=AC.currentTime+.1}catch(e){AC=null}}
function tone(f,t,d,v,ty='square',f2){if(!AC)return;const o=AC.createOscillator(),a=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(master);o.start(t);o.stop(t+d)}
function noise(t,d,v,fr,ty='bandpass'){if(!AC)return;const s=AC.createBufferSource(),a=AC.createGain(),b=AC.createBiquadFilter();s.buffer=nb;b.type=ty;b.frequency.value=fr;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(a).connect(master);s.start(t);s.stop(t+d)}
let uiS=0;const uis=k=>{uiS=1;sfx(k);uiS=0};
const sfx=k=>{if(!AC||!OP.efe||demo&&!uiS)return;const t=AC.currentTime;
  ({hit(){noise(t,.12,.6,900);tone(190,t,.1,.25,'square',70)},big(){noise(t,.25,.8,500);tone(140,t,.25,.4,'sawtooth',40)},sw(){noise(t,.07,.12,2600)},jump(){tone(260,t,.1,.09,'triangle',520)},
  guard(){tone(720,t,.06,.12,'square',420)},spec(){tone(330,t,.22,.14,'sawtooth',880)},ult(){[262,330,392,523].forEach((f,i)=>tone(f,t+i*.06,.3,.15))},aparo(){tone(1318,t,.28,.17,'triangle');tone(1976,t+.02,.34,.1,'sine');noise(t,.05,.18,4000)},sino(){tone(523,t,.9,.16,'triangle');tone(784,t,.7,.09,'sine');tone(1175,t+.01,.4,.05,'sine')},tec(){tone(220,t,.12,.13,'triangle',660);tone(660,t+.1,.16,.09,'triangle',990)},ko(){tone(420,t,.7,.35,'sawtooth',50);noise(t,.4,.6,300)},pick(){tone(660,t,.07,.12);tone(990,t+.07,.12,.12)},swap(){tone(400,t,.08,.12,'triangle',800)}})[k]?.()};
const MEL=[7,0,9,7,0,4,5,0,4,2,0,0,4,5,7,0, 10,0,9,7,0,9,5,0,7,4,0,2,0,0,-1,0],BAS=[0,0,5,0,-2,5,0,-5];
function music(){if(!AC||!OP.mus||AC.state!='running')return;if(nextT<AC.currentTime-.3)nextT=AC.currentTime+.05;
  while(nextT<AC.currentTime+.15){const s=step%16,bar=step>>4,q=.128,b=BAS[bar%8];
    noise(nextT,s%4==2?.12:.04,s%4==2?.05:.03,7500,'highpass');
    if(s==0||s==3||s==6&&bar%2||s==11)tone(105,nextT,.16,.32,'sine',46);
    if(s==8||s==14)noise(nextT,.06,.13,1500);
    if(s%8==0||s%8==3||s%8==6)tone(98*2**(b/12),nextT,.2,.13,'triangle');
    const m=MEL[(step+(bar%8>5?8:0))%32];if(m&&bar%8>1)tone(392*2**((m+(bar%4==2?b:0))/12),nextT,.15,.045,'sawtooth');
    nextT+=q;step++}}

/* ---------- Cenários ---------- */
const ST=[
 {n:'Feira da Madrugada',d:'Toldos que jogam você para cima',W:1700,p:()=>[{x:130,y:600,w:1440,h:300,s:1},{x:300,y:455,w:250,toldo:1},{x:1150,y:455,w:250,toldo:1},{x:700,y:340,w:300}]},
 {n:'Laje e Varal',d:'Vão no meio e varais que balançam',W:1700,p:()=>[{x:120,y:600,w:560,h:300,s:1},{x:1020,y:600,w:560,h:300,s:1},{x:640,y:470,w:420,rope:1},{x:220,y:430,w:220},{x:1260,y:430,w:220},{x:700,y:300,w:300,rope:1}]},
 {n:'Docas',d:'Barcos que sobem e descem na maré',W:1800,p:()=>[{x:560,y:590,w:680,h:300,s:1},{x:170,y:560,w:300,boat:1,my:34,ph:0},{x:1330,y:560,w:300,boat:1,my:34,ph:2.5},{x:760,y:420,w:280},{x:390,y:380,w:180,mx:90,ph:1},{x:1230,y:380,w:180,mx:90,ph:4}]},
 {n:'Floresta Mística',d:'Copas altas, cipós e cachoeira',W:1700,p:()=>[{x:140,y:600,w:1420,h:300,s:1},{x:260,y:450,w:230},{x:1210,y:450,w:230},{x:660,y:430,w:380},{x:470,y:290,w:200,mx:60,ph:0},{x:1030,y:290,w:200,mx:60,ph:3.1}]},
 {n:'Estádio de Luta',d:'Plataformas que correm o campo',W:1800,p:()=>[{x:120,y:600,w:1560,h:300,s:1},{x:300,y:440,w:260,mx:70,ph:0},{x:1240,y:440,w:260,mx:70,ph:3.1},{x:740,y:330,w:320}]},
 {n:'Deserto das Ruínas',d:'Dois penhascos e pontes de corda',W:1700,p:()=>[{x:80,y:600,w:470,h:300,s:1},{x:1150,y:600,w:470,h:300,s:1},{x:560,y:575,w:580,ponte:1},{x:240,y:430,w:220},{x:1240,y:430,w:220},{x:700,y:380,w:300}]},
 {n:'Salão da Aurora',d:'Ponte de arco-íris sob a aurora boreal',W:1700,p:()=>[{x:80,y:600,w:500,h:300,s:1},{x:1120,y:600,w:500,h:300,s:1},{x:580,y:500,w:540,iris:1},{x:230,y:430,w:230},{x:1240,y:430,w:230},{x:720,y:320,w:260,mx:90,ph:0}]},
 {n:'Templo do Nilo',d:'Balança que sobe e desce',W:1700,p:()=>[{x:130,y:600,w:1440,h:300,s:1},{x:360,y:410,w:230,prato:1,my:70,ph:0},{x:1110,y:410,w:230,prato:1,my:70,ph:3.1416},{x:710,y:350,w:280}]},
 {n:'Templo das Cerejeiras',d:'Três andares e pétalas no vento',W:1700,p:()=>[{x:130,y:600,w:1440,h:300,s:1},{x:270,y:460,w:240},{x:1190,y:460,w:240},{x:560,y:330,w:580}]},
 {n:'Cidade Neon',d:'Passarelas que cruzam a avenida',W:1800,p:()=>[{x:120,y:600,w:1560,h:300,s:1},{x:360,y:450,w:220,mx:110,ph:0},{x:1220,y:450,w:220,mx:110,ph:3.1},{x:780,y:390,w:240},{x:800,y:260,w:200}]},
 {n:'Boca do Vulcão',d:'Três ilhas de pedra sobre a lava',W:1700,p:()=>[{x:80,y:600,w:430,h:300,s:1},{x:640,y:600,w:420,h:300,s:1},{x:1190,y:600,w:430,h:300,s:1},{x:480,y:450,w:200},{x:1020,y:450,w:200},{x:750,y:320,w:200}]},
 {n:'Estação Espacial',d:'Elevadores em órbita',W:1700,p:()=>[{x:300,y:600,w:1100,h:300,s:1},{x:330,y:430,w:220,my:70,ph:0},{x:1150,y:430,w:220,my:70,ph:3.1416},{x:720,y:360,w:260}]},
 {n:'Praia do Quiosque',d:'Toldos na areia para pular alto',W:1700,p:()=>[{x:130,y:600,w:1440,h:300,s:1},{x:1160,y:455,w:250,toldo:1},{x:300,y:450,w:230},{x:680,y:350,w:320}]},
 {n:'Pico Nevado',d:'Ponte de corda entre dois picos',W:1700,p:()=>[{x:80,y:600,w:500,h:300,s:1},{x:1120,y:600,w:500,h:300,s:1},{x:600,y:570,w:500,ponte:1},{x:300,y:440,w:220},{x:1180,y:440,w:220},{x:720,y:390,w:260}]}];
const SPAWN=[[.3,.7,.42,.58],[.2,.8,.12,.88],[.37,.63,.18,.82],[.3,.7,.42,.58],[.3,.7,.42,.58],[.25,.75,.42,.58],[.2,.8,.42,.58],[.3,.7,.42,.58],[.3,.7,.42,.58],[.3,.7,.42,.58],[.17,.83,.44,.56],[.3,.7,.42,.58],[.3,.7,.42,.58],[.2,.8,.26,.74]];

/* ---------- Estado ---------- */
let G=null,demo=true,W=960,H=540,DPR=1,cam={x:850,y:400,z:.7},paused=false,shake=0,freeze=0,tick=0;
let LOW=0;const PC=['#ff5a4a','#4fb7ff','#ffd061','#8be07a'];
const save=(k,v)=>{try{localStorage.setItem('qf.'+k,JSON.stringify(v))}catch(e){}},/* valor salvo com o tipo errado conta como vazio: o jogo sempre abre */
 load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('qf.'+k));return v==null||d!=null&&(typeof v!=typeof d||Array.isArray(v)!=Array.isArray(d))?d:v}catch(e){return d}};
const cfg={mode:'duelo',stage:8,diff:1,clima:0,regra:0,...load('cfg',{})};if(!ST[cfg.stage])cfg.stage=8;if(![0,1,2].includes(cfg.diff))cfg.diff=1;if(!['duelo','dois','confusao','treino'].includes(cfg.mode))cfg.mode='duelo';if(!(cfg.clima>=0&&cfg.clima<7))cfg.clima=0;if(!REGRAS[cfg.regra])cfg.regra=0;let TJ=load('trajes',{}),MA=null,EC=null,DN=null;
let decks=load('decks2',[PRE[0],PRE[1]]);if(decks.length!=2||!decks.every(d=>Array.isArray(d)&&d.every(b=>typeof b?.c=='string')))decks=[PRE[0],PRE[1]];
decks=decks.map(d=>d.filter(b=>{const c=crate(b.c);return c.k!='f'||FI[c.id]}));

function mk(i,deck,ctrl){const t=team(deck);return{i,ctrl,...t,si:0,x:0,y:0,vx:0,vy:0,w:36,h:112,face:i%2?-1:1,gr:null,st:'free',t:0,atk:null,hit:null,chain:0,stun:0,inv:90,jumps:2,upUsed:0,energy:Math.min(100,40+t.slots.reduce((a,s)=>a+s.e0,0)),n:{quedas:0,trocas:0,supers:0,ajudas:0,itens:0,finais:0,levou:0,tecs:0,duplas:0,provs:0,aparos:0,esqs:0,objs:0,cents:0,choqs:0,furias:0},tm:0,gp:100,shield:0,slow:0,swapCd:0,drop:0,dash:0,dashCd:0,cmb:0,cmbD:0,maxC:0,maxD:0,dealt:0,kos:0,last:null,lastT:0,dead:0,out:false,ghost:0,flash:0,anim:R()*9,pose:null,ai:{t:0,inp:{}},prev:{}}}
const linkP=l=>{const q=l.filter(p=>p.prato);if(q[1])q[1].par=q[0];return l};
function newGame(mode,stage,diff){
  const s=ST[stage],n=mode=='confusao'?4:2,camp=mode=='camp',riv=camp?CP.times():0,nP=camp?riv.length+1:n,dk=camp?[CP.meu(decks[0]),...riv]:[demo?rndDeck():decks[0],decks[1],rndDeck(),rndDeck()];
  if(mode=='duelo'||mode=='confusao')dk[1]=rndDeck();if(mode=='torneio'){dk[0]=[{c:'p.'+TR.me,x:0,y:0,r:0}];dk[1]=[{c:'p.'+TR.ops[TR.r],x:0,y:0,r:0}]}if(mode=='torre')[dk[0],dk[1]]=DN.dk();
  G={mode,stage,diff,s,pl:s.p().map(p=>({h:16,ox:p.x,oy:p.y,dx:0,dy:0,...p})),P:[],pr:[],fx:[],it:[],time:mode=='treino'?1/0:(camp?CP.tempo():mode=='confusao'?90:120)*60,itT:420,evT:900,evN:'',cli:MA?MA.escolhe(demo?0:cfg.clima||0,stage):1,over:0,intro:demo?0:96,ultF:null,ultT:0};
  linkP(G.pl);for(let i=0;i<nP;i++){const f=mk(i,dk[i],demo?'cpu':i==0?'p1':mode=='dois'?'p2':mode=='treino'?'saco':'cpu');place(f);for(const s of f.slots)s.tr=i==0&&!demo||mode=='dois'?TJ[s.id]||0:mode=='confusao'&&R()<.5?R()*5|0:0;G.P.push(f)}
  {const me=G.P[0].slots;for(const f of G.P.slice(1))for(const s of f.slots){const m=me.find(q=>q.id==s.id&&q.tr==s.tr);if(m)s.tr=m.tr==1?2:1}}if(mode=='torneio')torSet();if(camp)CP.prepara(G);DN?.arma(G);
  cam.x=s.W/2;cam.y=420;paused=false;freeze=0;
}
const amigo=(a,b)=>a==b||a.tm&&a.tm==b.tm;
const S=f=>f.slots[f.si],D=f=>FI[S(f).id];
function place(f){f.x=G.s.W*SPAWN[G.stage][f.i];f.y=180;f.vx=f.vy=0;f.st='free';f.atk=null;f.inv=110;f.quei=f.tinta=f.contra=f.some=0;f.jumps=1;f.cmb=0;f.stun=0;f.upUsed=0;f.gr=null;f.nasc=1}

/* ---------- Golpes ---------- */
const AT={
 l1:{d:17,a:[4,8],dm:4,kx:2,ky:0,st:17,pose:'jab',r:1},
 l2:{d:18,a:[5,9],dm:4,kx:2.5,ky:0,st:18,pose:'swing',r:1.05},
 l3:{d:28,a:[7,12],dm:7,kx:3.5,ky:-13,st:34,pose:'upper',r:1.1},
 hv:{d:40,a:[16,22],dm:14,kx:11,ky:-7,st:30,pose:'slam',r:1.25,brk:1},
 air:{d:20,a:[4,11],dm:5,kx:3,ky:-5,st:20,pose:'swing',r:1.05},
 spike:{d:32,a:[10,18],dm:10,kx:3,ky:13,st:26,pose:'slam',r:1.1,brk:1},
 f1:{d:30,a:[7,13],dm:8,kx:10,ky:-6,st:28,pose:'thrust',r:1.25},
 f2:{d:36,a:[9,15],dm:7,kx:1.5,ky:-7,st:36,pose:'swing',r:1.2},
 f3:{d:38,a:[9,16],dm:11,kx:13,ky:-9,st:32,pose:'spin',r:1.25,brk:1},
 low:{d:22,a:[5,10],dm:5,kx:1.5,ky:-9,st:28,pose:'low',r:1.15},
 rush:{d:28,a:[4,14],dm:8,kx:7,ky:-6,st:26,pose:'thrust',r:1.15},
 up:{d:34,a:[2,20],dm:9,kx:3,ky:-11,st:26,pose:'upper',r:1,cost:20},
 sp:{d:32,a:[99,99],dm:0,pose:'cast',cost:25,r:1},
 dashsp:{d:30,a:[6,18],dm:11,kx:5,ky:-9,st:26,pose:'thrust',cost:25,r:1.2},
 tec:{d:34,a:[99,99],dm:0,pose:'cast',cost:35,r:1},
 ult:{d:80,a:[99,99],dm:0,pose:'cast',cost:100,r:1}};
function start(f,k){const a=AT[k],s=S(f);if(a.cost&&f.energy<a.cost&&G.mode!='treino')return false;if(a.cost)f.energy=Math.max(0,f.energy-a.cost);
  f.st='atk';f.atk=k;f.t=0;f.hit=new Set();f.landed=0;f.chain=k=='l1'?1:k=='l2'?2:k=='l3'?3:0;
  if(k=='up'){f.vy=-16;f.upUsed=1;f.gr=null}
  if(k=='ult'){f.inv=70;f.n.supers++;G.ultF=f;G.ultT=46;sfx('ult');if(f.i==0)vib(40)}else if(k=='tec'){f.n.tecs++;sfx('tec');say(f.x,f.y-150,MA.nomeTec(s.id,D(f).t)[0],TYPE[D(f).t].c,.85)}else sfx(a.cost?'spec':'sw');
  if(f.gr&&k[0]=='l')f.vx+=f.face*2.4;return true}
function shot(f,o){const p={x:f.x+f.face*36,y:f.y-62,vx:0,vy:0,r:16,life:90,own:f,dm:8,kx:5,ky:-5,st:22,gr:0,multi:0,h:new Map(),dir:f.face,age:0,t:D(f).t,...o};G.pr.push(p);return p}
function foe(f){let v=null,b=1e9;for(const o of G.P)if(!amigo(o,f)&&!o.out&&o.st!='dead'){const d=Math.abs(o.x-f.x)+(Math.sign(o.x-f.x)==f.face?0:400);if(d<b){b=d;v=o}}return v}
const RUN={ln:.2,by:0,h1:[16,-40],h2:[-18,-44],f1:[18,0],f2:[-20,-10],wa:-.6,rot:0};
const gp=(f,o)=>{const d=D(f);return shot(f,{k:'gen',s:d.sh,c:d.sc,slow:d.slow,...o})};
const SK={gen:(f,F)=>{const d=D(f),p=d.pt;if(p=='reto')gp(f,{vx:F*11,r:19,dm:10,kx:7});if(p=='arco')gp(f,{vx:F*8,vy:-7,gr:.48,r:20,dm:10.5,bounce:2,life:120});if(p=='volta')gp(f,{vx:F*13,r:22,dm:6,multi:22,life:80,back:1});
  if(p=='segue')gp(f,{vx:F*5,r:19,dm:9,life:140,home:.18});if(p=='leque')for(const q of[-1,0,1])gp(f,{vx:F*12,vy:q*2.4,r:13,dm:4.2,life:44,kx:4,ky:-3});if(p=='corte')gp(f,{vx:F*14,r:27,dm:8,life:42,pierce:1});if(p=='laco')SK.thread(f,F)},
 thread:(f,F)=>shot(f,{k:'thread',vx:F*17,r:16,dm:7,kx:-11,ky:-4,st:26,life:26}),gear:(f,F)=>shot(f,{k:'gear',vx:F*8,vy:-5,gr:.5,r:19,dm:10,bounce:3,life:120}),clone:(f,F)=>shot(f,{k:'clone',x:f.x+F*30,y:f.y-52,vx:F*8.5,r:34,dm:9,kx:5,ky:-7,life:75,run:1}),
 eel:(f,F)=>shot(f,{k:'eel',vx:F*8,r:18,dm:4,multi:12,life:70,home:.12,kx:2,ky:-3}),sun:(f,F)=>shot(f,{k:'sun',vx:F*8.5,r:24,dm:11,kx:7,ky:-6,life:70}),thorn:(f,F)=>{for(const q of[-1,0,1])shot(f,{k:'thorn',vx:F*14,vy:q*1.6,r:11,dm:4,life:38,kx:3,ky:-3})},
 coal:(f,F)=>shot(f,{k:'coal',vx:F*9,vy:-6,gr:.42,r:18,dm:10}),ice:(f,F)=>shot(f,{k:'ice',vx:F*11,r:16,dm:8,slow:100}),kite:(f,F)=>shot(f,{k:'kite',vx:F*13,r:24,dm:6,multi:22,life:80,back:1}),
 ring:f=>shot(f,{k:'ring',x:f.x,y:f.y-55,r:22,grow:7.5,life:17,dm:9,kx:10,pierce:1}),fish:(f,F)=>shot(f,{k:'fish',vx:F*7,vy:-7,gr:.5,r:20,dm:11,bounce:3,life:130}),
 orb:(f,F)=>shot(f,{k:'orb',vx:F*4,r:22,dm:9,life:150,home:.16}),moth:(f,F)=>{for(const q of[-1,1])shot(f,{k:'moth',vx:F*5,vy:q*4-1,r:15,dm:5,life:140,home:.24})},
 feather:(f,F)=>{for(const q of[-1,0,1])shot(f,{k:'feather',vx:F*12,vy:q*2.6,r:13,dm:4,life:45,kx:4,ky:-3})},fist:(f,F)=>shot(f,{k:'fist',vx:F*12,r:20,dm:11,kx:9,life:50}),
 spike:(f,F)=>shot(f,{k:'spike',x:f.x+F*75,y:f.y-34,vx:F*6,r:36,dm:9,kx:3,ky:-11,life:34,pierce:1,slow:40}),cres:(f,F)=>shot(f,{k:'cres',vx:F*14,r:26,dm:8,life:42,pierce:1}),
 bolt:(f,F)=>{const v=foe(f),x=v&&Math.abs(v.x-f.x)<430&&(v.x-f.x)*F>0?v.x:f.x+F*190;shot(f,{k:'bolt',x,y:f.y-70,r:44,dm:10,kx:3,ky:-10,life:16,pierce:1,wait:9})}};
const flurry=(f,F,t)=>{if(t<10||t>=66)return;f.vx=F*7;f.vy=Math.min(f.vy,0);if(t%6==0)shot(f,{k:'slash',x:f.x+F*56,y:f.y-34-R()*50,r:52,life:7,dm:5.5,kx:t>58?14:5,ky:t>58?-10:-2,pierce:1})},
 row=(f,F,t,k,o)=>{if(t>=10&&t%9==1&&t<66)shot(f,{k,x:f.x+F*(74+(t-10)*7),y:f.y-70,r:56,life:26,dm:9,ky:-9,kx:3,pierce:1,...o})};
const UK={gen:(f,F,t)=>{const d=D(f),u=d.ut;
  if(u=='fila'&&t>=10&&t%9==1&&t<66)gp(f,{x:f.x+F*(74+(t-10)*7),y:f.y-70,r:54,life:26,dm:9,ky:-9,kx:3,pierce:1,grow1:1});
  if(u=='chuva'&&t>=10&&t<68&&t%5==0)gp(f,{x:t%15==0&&foe(f)&&Math.abs(foe(f).x-f.x)<560?foe(f).x-F*60:f.x+F*(R()*620-60),y:f.y-520,vx:F*2,vy:14,r:24,dm:7,ky:-3,rain:1});
  if(u=='roda'&&(t==12||t==32||t==52))for(let i=0;i<10;i++)gp(f,{x:f.x,y:f.y-58,vx:Math.cos(i*TAU/10+t)*9,vy:Math.sin(i*TAU/10+t)*9,r:22,dm:6.5,kx:7,life:34,pierce:1});
  if(u=='gigante'&&t==16)gp(f,{x:f.x+F*70,y:f.y-85,vx:F*8,r:84,life:85,dm:6.5,multi:11,kx:5,ky:-6,pierce:1});if(u=='rajada')flurry(f,F,t)},
 doilies:(f,F,t)=>row(f,F,t,'doily'),cacti:(f,F,t)=>row(f,F,t,'cactus'),gears:(f,F,t)=>{if(t>=10&&t<68&&t%5==0)shot(f,{k:'gear',x:f.x+F*(R()*620-60),y:f.y-520,vx:F*2,vy:14,r:24,dm:7,ky:-4,bounce:1,gr:.3})},
 clones:(f,F,t)=>{if(t>=10&&t<66&&t%7==0)shot(f,{k:'clone',x:f.x-F*(R()*160),y:f.y-52-R()*90,vx:F*(8+R()*4),r:34,dm:7,kx:5,ky:-7,life:80,run:1})},shock:(f,F,t)=>{if(t==12||t==32||t==52)shot(f,{k:'shock',x:f.x,y:f.y-55,r:30,grow:11,life:28,dm:14,kx:13,ky:-8,pierce:1})},
 fire:(f,F,t)=>row(f,F,t,'pillar'),geyser:(f,F,t)=>row(f,F,t,'geyser'),spikes:(f,F,t)=>row(f,F,t,'spike',{r:58,slow:50,big:1}),gates:(f,F,t)=>row(f,F,t,'gate',{kx:7}),bolts:(f,F,t)=>row(f,F,t,'bolt',{life:16,r:52}),
 hail:(f,F,t)=>{if(t>=10&&t<68&&t%5==0)shot(f,{k:'hail',x:f.x+F*(R()*620-60),y:f.y-520,vx:F*2,vy:14,r:24,dm:7,ky:3,slow:60})},moths:(f,F,t)=>{if(t>=10&&t<66&&t%5==0)shot(f,{k:'moth',vx:F*(3+R()*5),vy:R()*12-8,r:16,dm:5,life:150,home:.3})},
 wind:(f,F,t)=>{if(t==14)shot(f,{k:'wind',x:f.x+F*60,y:f.y-85,vx:F*5,r:88,life:100,dm:4,multi:9,kx:2,ky:-6,pierce:1})},rings:(f,F,t)=>{if(t==12||t==32||t==52)shot(f,{k:'ring',x:f.x,y:f.y-55,r:30,grow:11,life:28,dm:14,kx:13,ky:-8,pierce:1})},
 flurry,wave:(f,F,t)=>{if(t==14)shot(f,{k:'wave',x:f.x-F*160,y:f.y-75,vx:F*11,r:92,life:85,dm:12,multi:22,kx:9,ky:-7,pierce:1})},
 beam:(f,F,t)=>{if(t>=14&&t<66&&t%4==2)shot(f,{k:'beam',x:f.x+F*50,y:f.y-62,vx:F*24,r:30,life:24,dm:t>58?9:3.2,kx:t>58?14:5,ky:t>58?-9:-1,pierce:1})}};

/* ---------- Poderes dos deuses ---------- */
const cura=(f,n)=>{S(f).hp=Math.min(S(f).max,S(f).hp+n);if(n>=3)say(f.x,f.y-150,'+'+n+' vida','#9be07a',.8);else bit(f.x,f.y-70,'#9be07a')},
 alvo=(f,F,m=460)=>{const v=foe(f);return v&&Math.abs(v.x-f.x)<m?v:null},
 suga=(p,d,k)=>{for(const v of G.P)if(!amigo(v,p.own)&&!v.out&&v.st!='dead'&&v.inv<=0&&Math.abs(v.x-p.x)<d)v.vx+=Math.sign(p.x-v.x)*k};
Object.assign(SK,{
 odin:(f,F)=>{for(const q of[-1,1])shot(f,{k:'corvo',vx:F*6,vy:q*5-1,r:16,dm:4.8,life:150,home:.22,on:v=>{v.energy=Math.max(0,v.energy-8);f.energy=Math.min(100,f.energy+4)}})},
 thor:(f,F)=>shot(f,{k:'marreta',vx:F*14,r:25,dm:5.5,multi:24,life:80,back:1,kx:4,ky:-6,on:(v,p)=>{if(!p.did){p.did=1;shot(f,{k:'bolt',x:v.x,y:v.y-70,r:40,dm:4,kx:3,ky:-9,life:14,pierce:1,wait:5})}}}),
 freia:(f,F)=>shot(f,{k:'ambar',vx:F*7,r:20,dm:8.5,life:140,home:.14,on:()=>cura(f,5)}),
 loki:(f,F)=>{const v=alvo(f,F,520);shot(f,{k:'farsa',x:f.x,y:f.y-55,r:56,wait:30,life:9,dm:8,ky:-8,pierce:1,out:1,ps:{...idle(20)}});for(let i=0;i<10;i++)bit(f.x,f.y-50,'#ffd45a');
  if(v){let x=v.x-v.face*66;if(!hasG(x,v.y))x=v.x+v.face*66;f.x=cl(x,20,G.s.W-20);f.y=f.py=v.y;f.face=Math.sign(v.x-f.x)||1}else f.x=cl(f.x+F*190,20,G.s.W-20);f.gr=null;f.vy=0;f.inv=12;f.t=20;for(let i=0;i<10;i++)bit(f.x,f.y-50,'#e8603a');shot(f,{k:'slash',x:f.x+f.face*50,r:46,life:7,dm:4,kx:3,ky:-4,wait:5,pierce:1})},
 hel:(f,F)=>{const v=alvo(f,F);shot(f,{k:'maos',x:v?v.x:f.x+F*180,y:(v?v.y:f.y)-34,r:42,wait:13,life:24,dm:7,kx:0,ky:-1,st:42,slow:90,pierce:1})},
 skadi:(f,F)=>shot(f,{k:'flecha',vx:F*20,r:15,dm:8,life:42,kx:2,ky:-2,st:38,slow:90,pierce:1}),
 anubis:(f,F)=>{const v=alvo(f,F);shot(f,{k:'pesagem',x:v?v.x:f.x+F*180,y:(v?v.y:f.y)-60,r:48,wait:13,life:14,dm:v?6+8*S(v).hp/S(v).max:8,kx:3,ky:-7,pierce:1})},
 isis:f=>{cura(f,6);f.shield=Math.max(f.shield,45);shot(f,{k:'asasI',x:f.x,y:f.y-55,r:26,grow:6.5,life:16,dm:7,kx:11,pierce:1,out:1})},
 toth:(f,F)=>{const q=R()*3|0;shot(f,{k:'glifo',g:q,vx:F*10,r:23,...[{dm:12,kx:8},{dm:8,slow:150,st:28},{dm:8,ky:-16,kx:1,st:36}][q]})},
 sobek:(f,F)=>shot(f,{k:'boca',x:f.x+F*128,y:f.y-55,r:66,wait:7,life:11,dm:12,kx:-6,ky:-6,brk:1,pierce:1}),
 fenrir:(f,F)=>shot(f,{k:'corrente',vx:F*19,r:20,dm:8,kx:-13,ky:-4,st:30,life:27}),
 apofis:(f,F)=>shot(f,{k:'eclipse',vx:F*4,r:28,dm:10,life:150,home:.15,on:v=>{v.energy=Math.max(0,v.energy-18)}}),
 horus:()=>{},bastet:()=>{}});
/* especiais que duram vários quadros */
const SKT={horus:(f,F,t)=>{if(t<6||t>24)return;f.gr=null;f.vx=F*14;f.vy=t<14?-4:1;if(t%6==0)shot(f,{k:'asaF',x:f.x+F*34,y:f.y-58,vx:F*8,r:46,life:8,dm:4.2,kx:t>18?9:4,ky:-5,pierce:1})},
 bastet:(f,F,t)=>{if(t==5){f.gr=null;f.vy=-9;f.vx=F*12}if(t==9||t==15||t==21)shot(f,{k:'unhas',x:f.x+F*46,y:f.y-55,vx:F*6,r:46,life:8,dm:4.2,kx:t==21?8:4,ky:t==21?-8:-3,pierce:1})}};
const DUR=t=>t>=10&&t<66;
Object.assign(UK,{
 odin:(f,F,t)=>{if(DUR(t)&&t%8==2){const n=t>>3;shot(f,{k:'fantasma',big:n%3==0,x:f.x-F*(120+R()*140),y:f.y-46-(n%3)*52,vx:F*14,r:n%3?34:48,dm:7,kx:7,ky:-6,life:85,pierce:1})}},
 thor:(f,F,t)=>{if(t==14)shot(f,{k:'carroB',x:f.x-F*220,y:f.y-58,vx:F*14,r:72,dm:11,multi:20,life:76,kx:8,ky:-8,pierce:1});if(t>=24&&t<72&&t%8==0)shot(f,{k:'bolt',x:f.x+F*((t-24)*13),y:f.y-70,r:48,dm:5.5,kx:3,ky:-9,life:14,wait:4,pierce:1})},
 freia:(f,F,t)=>{if(t==14)shot(f,{k:'javali',x:f.x-F*200,y:f.y-74,vx:F*13,r:76,dm:11,multi:24,life:104,kx:8,ky:-9,pierce:1,tk:p=>{if(p.age==52){p.vx*=-1;p.dir*=-1;p.h.clear()}}})},
 loki:(f,F,t)=>{if(DUR(t)&&t%7==3){const v=foe(f),s=t%2?1:-1,x=v?v.x:f.x+F*250,y=v?v.y:f.y;shot(f,{k:'clone',id:'loki',x:x-s*300,y:y-52,vx:s*11,dir:s,r:34,dm:6.5,kx:4,ky:-7,life:60,run:1})}},
 hel:(f,F,t)=>{if(t==12)f.alvoX=cl(f.x+F*220,60,G.s.W-60),shot(f,{k:'portao',x:f.alvoX,y:f.y-92,r:112,life:66,dm:3.2,multi:9,kx:0,ky:-2,st:14,pierce:1,tk:p=>suga(p,480,1.5)});if(t==77)shot(f,{k:'shock',x:f.alvoX,y:f.y-80,r:60,grow:10,life:18,dm:13,kx:13,ky:-9,pierce:1})},
 skadi:(f,F,t)=>{if(t==14)shot(f,{k:'avalanche',x:f.x-F*220,y:f.y-74,vx:F*12,r:98,dm:10,multi:20,life:88,kx:8,ky:-7,slow:100,pierce:1})},
 anubis:(f,F,t)=>row(f,F,t,'sarcofago'),
 horus:(f,F,t)=>{if(t==12){const v=foe(f);f.olho=shot(f,{k:'olhoS',x:v?v.x:f.x+F*220,y:f.y-330,r:0,life:70,luz:1,tk:p=>{const v=foe(f);if(v)p.x+=cl(v.x-p.x,-5.5,5.5)}})}if(t>=22&&t<78&&t%5==0&&f.olho)shot(f,{k:'raioS',x:f.olho.x,y:f.y-68,r:50,life:7,dm:t>=75?11:4.2,kx:t>=75?11:1,ky:t>=75?-10:-3,out:1,pierce:1})},
 bastet:(f,F,t)=>{if(t==10)cura(f,16);if(DUR(t)&&t%8==2)shot(f,{k:'gato',cor:['#6a4a5e','#c8803a','#e8dcc8','#4a4a5e'][(t>>3)%4],x:f.x-F*R()*180,y:f.y-40,vx:F*(9+R()*4),vy:-7,r:28,dm:6.5,ky:-7,life:90,run:1,pierce:1})},
 isis:(f,F,t)=>{if(t==14)shot(f,{k:'noI',x:f.x+F*90,y:f.y-90,vx:F*5,r:92,dm:5.2,multi:11,life:100,kx:3,ky:-5,pierce:1,on:()=>{S(f).hp=Math.min(S(f).max,S(f).hp+3)}})},
 toth:(f,F,t)=>{if(t==12){for(const v of G.P)if(!amigo(v,f)&&!v.out){v.slow=240;v.energy=Math.max(0,v.energy-15)}const v=foe(f),y=v?v.y:f.y;shot(f,{k:'luaT',x:v?v.x:f.x+F*200,y:y-640,vy:7,r:98,dm:22,kx:11,ky:-11,life:120,out:1,pierce:1,tk:p=>{const v=foe(f);if(v)p.x+=cl(v.x-p.x,-4,4);p.vy+=.16;if(p.y>y-90){p.life=0;shot(f,{k:'shock',x:p.x,y:y-60,r:60,grow:12,life:16,dm:7,kx:9,ky:-7,pierce:1});shake=16}}})}
  if(t==20||t==50)for(let i=0;i<6;i++)shot(f,{k:'glifo',g:i%3,x:f.x,y:f.y-58,vx:Math.cos(i*1.047+t)*9,vy:Math.sin(i*1.047+t)*9,r:22,dm:3.5,life:34,pierce:1})},
 sobek:(f,F,t)=>{if(t==14)shot(f,{k:'nilo',x:f.x-F*200,y:f.y-76,vx:F*11,r:98,dm:11,multi:22,life:92,kx:8,ky:-7,pierce:1})},
 fenrir:(f,F,t)=>{if(t==12||t==32||t==52)shot(f,{k:'uivo',x:f.x,y:f.y-70,r:30,grow:11,life:28,dm:10,kx:12,ky:-7,pierce:1,out:1});if(DUR(t)&&t%11==4)shot(f,{k:'fantasma',lobo:1,x:f.x-F*(80+R()*120),y:f.y-44,vx:F*13,r:34,dm:5.5,life:80,pierce:1})},
 apofis:(f,F,t)=>{if(t==12)f.alvoX=cl(f.x+F*220,60,G.s.W-60),shot(f,{k:'solNegro',x:f.alvoX,y:f.y-105,r:108,life:66,dm:3,multi:9,kx:0,ky:-3,st:14,pierce:1,tk:p=>suga(p,560,1.6)});if(t==77)shot(f,{k:'shock',x:f.alvoX,y:f.y-80,r:60,grow:11,life:20,dm:14,kx:14,ky:-9,pierce:1})}});
/* golpe final da sequência leve, leve, forte: um por deus, ou um por tipo */
/* poderes dos outros lutadores (poderes.js) */
{const PD=criaPoderes({shot,foe,cura,suga,row,W:()=>G.s.W,pr:()=>G.pr,hp:f=>S(f).hp/S(f).max,say:(...a)=>say(...a),treme:n=>{shake=Math.max(shake,n)},vida:(f,n)=>{f.shield=Math.max(f.shield,n)},
  bits:(x,y,c,n)=>{for(let i=0;i<n;i++)bit(x,y,c)},chao:(x,y)=>{let b=null;for(const q of G.pl)if(x>q.x&&x<q.x+q.w&&q.y>=y&&(b==null||q.y<b))b=q.y;return b},
  pulo:(f,F,o)=>{const y=f.y;return shot(f,{y:y+10,vx:F*9,vy:-(o.alt||16),kx:4,ky:-8,life:60,pierce:1,...o,tk:p=>{p.vy+=.58;if(p.vy>0&&p.y>y+40)p.life=Math.min(p.life,6)}})}});
 for(const id in PD){const {s,q,u,...n}=PD[id];Object.assign(FI[id],n,{sk:id,uk:id});SK[id]=s||(()=>{});UK[id]=u;if(q)SKT[id]=q}}
const v0=(f,F)=>{const v=f.lc;return v&&Math.abs(v.x-f.x)<260?v:{x:f.x+F*90,y:f.y}};
const FIM={
 odin:['Galope espectral',(f,F)=>shot(f,{k:'fantasma',big:1,x:f.x-F*60,y:f.y-50,vx:F*13,r:44,dm:6,kx:9,life:40,pierce:1})],thor:['Trovão na bigorna',(f,F)=>shot(f,{k:'bolt',x:v0(f,F).x,y:f.y-70,r:46,dm:6,ky:-12,kx:2,life:14,pierce:1})],
 freia:['Rosnado do javali',(f,F)=>shot(f,{k:'javali',x:f.x-F*40,y:f.y-74,vx:F*14,r:60,dm:6,kx:10,life:26,pierce:1})],loki:['Cópia risonha',(f,F)=>shot(f,{k:'farsa',x:v0(f,F).x,y:v0(f,F).y-55,r:56,wait:10,life:9,dm:6,ky:-11,pierce:1,out:1,ps:{...idle(20)}})],
 hel:['Aperto gelado',(f,F)=>shot(f,{k:'maos',x:v0(f,F).x+F*20,y:f.y-34,r:50,wait:4,life:20,dm:5,kx:0,ky:-3,st:36,slow:80,pierce:1})],skadi:['Flecha à queima-roupa',(f,F)=>shot(f,{k:'flecha',vx:F*20,r:18,dm:6,kx:8,ky:-7,life:24,slow:80,pierce:1})],
 anubis:['Tampa fechada',(f,F)=>shot(f,{k:'sarcofago',x:f.x+F*96,y:f.y-70,r:56,dm:6,ky:-13,kx:2,life:24,pierce:1})],horus:['Meio-dia',(f,F)=>shot(f,{k:'raioS',x:v0(f,F).x,y:f.y-68,r:52,dm:6,ky:-12,kx:2,life:12,pierce:1})],
 bastet:['Gato no telhado',(f,F)=>shot(f,{k:'gato',x:f.x,y:f.y-50,vx:F*11,vy:-9,r:30,dm:6,ky:-11,life:40,run:1,pierce:1})],isis:['Sopro das asas',f=>shot(f,{k:'asasI',x:f.x,y:f.y-55,r:30,grow:8,life:14,dm:6,kx:12,ky:-8,pierce:1,out:1})],
 toth:['Ponto final',(f,F)=>shot(f,{k:'glifo',g:2,vx:F*12,r:26,dm:6,ky:-14,kx:2,life:24})],sobek:['Mordida do rio',(f,F)=>shot(f,{k:'boca',x:f.x+F*120,y:f.y-55,r:62,wait:3,life:9,dm:6.5,kx:2,ky:-12,pierce:1})],
 fenrir:['Uivo curto',f=>shot(f,{k:'uivo',x:f.x,y:f.y-70,r:30,grow:10,life:16,dm:6,kx:11,ky:-8,pierce:1,out:1})],apofis:['Sombra do meio-dia',(f,F)=>shot(f,{k:'eclipse',vx:F*9,r:40,dm:6,ky:-12,kx:3,life:26,pierce:1})],
 fogo:['Fogaréu',(f,F)=>shot(f,{k:'pillar',x:f.x+F*92,y:f.y-70,r:50,dm:5.5,ky:-12,kx:2,life:18,pierce:1})],gelo:['Estaca de gelo',(f,F)=>shot(f,{k:'spike',x:f.x+F*92,y:f.y-34,r:44,dm:5.5,ky:-11,kx:2,slow:60,life:22,pierce:1})],vento:['Pé de vento',(f,F)=>shot(f,{k:'wind',x:f.x+F*84,y:f.y-85,vx:F*3,r:60,dm:5.5,ky:-14,kx:1,life:20,pierce:1})]};
for(const t in FIM2)FIM2[t]=[FIM[t],...FIM2[t].map(([n,h])=>[n,(f,F)=>h(f,F,shot,v0(f,F))])];
const fimDe=id=>FIM[FI[id].sk]||FIM2[FI[id].t][(id.length+id.charCodeAt(1))%3];
function onAtk(f){const F=f.face,d=D(f),t=f.t;if(f.atk=='sp'&&SKT[d.sk])SKT[d.sk](f,F,t);if(f.atk=='f2'&&t==14&&f.landed){const q=fimDe(S(f).id);f.n.finais++;q[1](f,F);EF.final(G,f,EF.el(S(f).id,d.t));say(f.x,f.y-150,q[0]+'!',TYPE[d.t].c,.9);sfx('spec')}if(f.atk=='sp'&&t==11)SK[d.sk](f,F);if(f.atk=='ult')UK[d.uk](f,F,t);if(f.atk=='tec')MA.usa(f,S(f).id,d.t,t)}
function hurt(v,a,o,src){ // o: dm kx ky st brk slow dir x y
  if(v.esq>0&&!amigo(a,v))DN.esquiva(v,a);
  if(v.inv>0||v.out||v.dead||G.over||a!=v&&amigo(a,v))return false;
  if(v.shield>0){pop(v.x,v.y-50,'guard');v.inv=8;sfx('guard');return true}
  if(v.contra>0&&a!=v){v.contra=0;sfx('swap');v.aoContra(v,a);return true}
  const dir=o.dir||a.face;
  let m=S(a).dm*S(v).df;const at=TYPE[D(a).t],adv=!a.nat&&at.beats==D(v).t;if(adv)m*=1.25;if(a.bdm>0)m*=1.25;if(a.ctrl=='cpu'&&!demo&&G.mode!='bal')m*=[.65,.85,1][G.diff];const manso=G.mode=='camp'&&a.i==0&&CP.M?.tipo=='a'&&!(o.p&&o.p.aj);
  if(v.st=='guard'&&dir==-v.face){
    if(v.gt>0&&v.gt<=10)return DN.apara(v,a,o,dir);
    v.gp-=o.brk?70:o.dm*2;v.vx=dir*5;sfx('guard');pop(o.x,o.y,'guard');v.gh=9;
    if(v.gp<=0){v.gp=100;v.st='hurt';v.stun=70;v.t=0;say(v.x,v.y-145,'Defesa quebrada!','#fff3d6')}
    a.energy=Math.min(100,a.energy+1);return true}
  if(v.stun<=0||v.st!='hurt')v.cmb=v.cmbD=0;
  v.cmb++;if([5,10,15].includes(v.cmb)){const label=v.cmb==5?'COMBO!':v.cmb==10?'MEGA COMBO!':'COMBO DIVINO!';say(o.x||v.x,(o.y||v.y)-112,label,at.c,1.05);G.fx.push({k:'anel',x:o.x||v.x,y:o.y||v.y-45,c:at.c,a:0,l:v.cmb==15?24:18});for(let j=0;j<(v.cmb==15?16:9);j++)bit(o.x||v.x,o.y||v.y-45,at.c)}m*=Math.max(.4,1-.07*(v.cmb-1));const dm=manso?0:Math.max(1,o.dm*m*(manso===false&&o.p?.aj&&CP.M?.tipo=='a'?1.5:1));v.cmbD+=dm;
  S(v).hp-=dm;a.dealt+=dm;a.maxC=Math.max(a.maxC,v.cmb);a.maxD=Math.max(a.maxD,v.cmbD);a.lc=v;{const lk=(a.leech||0)+(S(a).lk||0);if(lk&&a.st!='dead')S(a).hp=Math.min(S(a).max,S(a).hp+dm*lk)}v.n.levou+=dm;
  v.st='hurt';v.atk=null;v.t=0;v.stun=Math.max(9,(o.st||20)-v.cmb*.6);v.vx=dir*o.kx;v.vy=v.gr&&!o.ky?0:o.ky||-3;if(o.ky<0)v.gr=null;v.face=-dir;v.flash=5;
  if(v.big){v.stun*=.6;v.vx*=.5;v.vy*=.75}
  if(manso&&v.cmb==1&&R()<.4)say(v.x,v.y-150,'Só ajudante fere','#fff3d6',.8);if(v.cmb>=16){v.inv=60;v.vx=dir*12}
  if(o.slow)v.slow=o.slow;v.last=a;v.lastT=300;
  a.energy=Math.min(100,a.energy+dm*.9*S(a).en);v.energy=Math.min(100,v.energy+dm*.6*S(v).en);
  const big=o.dm>=9;if(big)G.fx.push({k:'anel',x:o.x,y:o.y,c:at.c,a:0,l:15});freeze=Math.max(freeze,big?6:3);shake=Math.max(shake,big?9:3);sfx(big?'big':'hit');pop(o.x,o.y,big?'big':'hit',at.c);if(big){if(!o.p)EF.marca(G,dir,EF.el(S(a).id,D(a).t));QD.golpe(v.x,v.y,o.dm)}
  if(adv&&v.cmb==1)say(v.x,v.y-(v.big?268:196),'Vantagem!',at.c);
  o.on?.(v,o.p);
  if(S(v).hp<=0){if(G.mode=='treino'){S(v).hp=S(v).max}else ko(v)}
  return true}
function ko(v){G.fx.push({k:'vort',x:v.x,y:v.y-60,c:'#a06aff',a:0,l:34,r:0});S(v).hp=0;v.st='dead';v.dead=80;v.vy=-13;v.vx*=1.5;v.gr=null;freeze=14;shake=16;sfx('ko');say(v.x,v.y-165,'Já era!','#ffd061',1.7);
  const k=v.lastT>0&&v.last;if(k)k.kos++;DN.nocaute(v);if(G.cp&&v.i)G.cp.mortes++;if(v.i==0||k&&k.i==0)vib(v.i?60:160);for(let i=0;i<18;i++)bit(v.x,v.y-45,CH[S(v).id].top)}
function pop(x,y,k,c){G.fx.push({k,x,y,c:c||'#fff3d6',a:0,l:k=='big'?17:12,r:R()*TAU});if(k!='guard')VI?.impacto(G,x,y,c,k=='big');for(let i=0;i<(LOW?k=='big'?9:4:2);i++)bit(x,y,c||'#fff3d6')}
function bit(x,y,c){if(G.fx.length<240)G.fx.push({k:'bit',x,y,vx:(R()-.5)*13,vy:-R()*9-1,c,a:0,l:24+R()*16,z:3+R()*5})}
function say(x,y,s,c,z=1){G.fx.push({k:'txt',x,y,s,c,z,a:0,l:55})}
function swap(f,force){if(!force)f.n.trocas++;const n=f.slots.length;for(let k=1;k<n;k++){const j=(f.si+k)%n;if(f.slots[j].hp>0){f.si=j;f.inv=Math.max(f.inv,force?110:22);f.swapCd=100;f.st='free';f.atk=null;f.stun=0;f.slow=f.quei=f.tinta=0;sfx('swap');for(let i=0;i<10;i++)bit(f.x,f.y-45,TYPE[D(f).t].c);return true}}return false}
function help(f){const h=f.help.find(h=>h.cd<=0);if(!h||f.st=='dead')return;h.cd=(h.id=='cafe'?1200:720)*(G.cp&&CP.M?.tipo=='a'?.42:1);f.n.ajudas++;f.help.push(...f.help.splice(f.help.indexOf(h),1));say(f.x,f.y-150,HE[h.id].n+'!','#fff3d6');sfx('swap');
  MA.ajuda[h.id]?.(f,f.face);
  if(h.id=='galo')shot(f,{k:'galo',aj:1,y:f.y-24,vx:f.face*7,r:24,dm:5,multi:18,life:130,kx:3,ky:-5,run:1,pierce:1});
  if(h.id=='carro')shot(f,{k:'carro',aj:1,x:f.x-f.face*150,y:f.y-34,vx:f.face*12,r:40,dm:15,kx:13,ky:-9,life:95,run:1,pierce:1});
  if(h.id=='cafe'){S(f).hp=Math.min(S(f).max,S(f).hp+22);for(let i=0;i<12;i++)bit(f.x,f.y-50,'#9be07a')}
  if(h.id=='sombra')f.shield=180;
  const F=f.face;if(h.id=='gato')for(let i=0;i<3;i++)shot(f,{k:'gato',aj:1,cor:['#6a4a5e','#c8803a','#e8dcc8'][i],x:f.x-F*i*46,y:f.y-40,vx:F*(9+i),vy:-5-i,r:26,dm:4.5,kx:4,ky:-6,life:90,run:1});
  if(h.id=='corvo')shot(f,{k:'corvo',aj:1,vx:F*7,vy:-4,r:18,dm:6,life:190,home:.26,on:v=>{v.energy=Math.max(0,v.energy-25);f.energy=Math.min(100,f.energy+25)}});
  if(h.id=='tambor'){shot(f,{k:'tambor',x:f.x,y:f.y-62,r:0,luz:1,life:26,tras:1});shot(f,{k:'ring',aj:1,x:f.x,y:f.y-55,r:30,grow:11,life:20,dm:8,kx:15,ky:-8,pierce:1,wait:6})}
  if(h.id=='nuvem'){const v=alvo(f,F,700),x=v?v.x:f.x+F*200,y=v?v.y:f.y;shot(f,{k:'nuvem',x,y:y-250,r:0,luz:1,life:62,tk:p=>{const v=alvo(f,F,900);if(v)p.x+=cl(v.x-p.x,-3.4,3.4);if(p.age%18==0)shot(f,{k:'bolt',aj:1,x:p.x,y:(v?v.y:y)-70,r:42,dm:5,kx:2,ky:-7,life:14,wait:4,pierce:1})}})}}

/* ---------- Atualização ---------- */
function ground(f){ // plataforma sob os pés
  for(const p of G.pl){if(f.x+13<p.x||f.x-13>p.x+p.w)continue;if(!p.s&&(f.drop>0&&f.dp==p))continue;
    if(f.vy>=0&&f.py<=p.y+Math.abs(p.dy)+4&&f.y>=p.y)return p}return null}
function upF(f,I){
  if(f.out)return;const pr=f.prev,hitK=k=>I[k]&&!pr[k];f.prev={...I};f.anim++;
  for(const k of['inv','shield','slow','swapCd','drop','dash','dashCd','flash','lastT','quei','contra','some','tinta','bsp','bdm','flip','gh','taunt','esq','parCd'])if(f[k]>0)f[k]--;
  for(const h of f.help)if(h.cd>0)h.cd-=G.mode=='treino'?4:1;
  if(f.st!='guard'&&f.gp<100)f.gp+=.25;f.energy=Math.min(100,f.energy+(G.mode=='treino'?1:.045)*S(f).en);
  f.slots.forEach((s,i)=>{if(i!=f.si&&s.hp>0&&s.hp<s.max)s.hp=Math.min(s.max,s.hp+.012)});
  if(f.ctrl=='saco'&&f.st=='free')S(f).hp=Math.min(S(f).max,S(f).hp+1);
  {const q=(D(f).regen||0)+(f.regen||0)+(S(f).rg||0);if(q&&f.st!='dead')S(f).hp=Math.min(S(f).max,S(f).hp+q)}
  if(f.quei>0&&f.st!='dead'){S(f).hp=Math.max(1,S(f).hp-.035);if(f.quei%7==0)bit(f.x+(R()-.5)*30,f.y-30-R()*60,'#ff8a3a')}if(f.st!='atk')f.contra=f.some=0;
  if(f.bdm>0&&f.anim%5==0)bit(f.x+(R()-.5)*40,f.y-40-R()*60,'#ff6a4a');if(f.bsp>0&&f.anim%6==0&&Math.abs(f.vx)>3)po(f.x,f.y,1);
  if(f.st=='free'&&f.gr&&!Object.values(I).some(Boolean))f.par=(f.par||0)+1;else{f.par=0;if(f.st!='free'||Object.keys(I).some(k=>I[k]&&k!='taunt'))f.taunt=0}
  if(hitK('taunt')&&f.st=='free'&&f.gr&&!(f.taunt>0)){f.taunt=62;sfx('swap')}if(f.taunt==1){f.n.provs++;f.energy=Math.min(100,f.energy+8);say(f.x,f.y-150,'+8 energia','#6fd3e3',.8)}
  f.t++;const s=S(f),slow=f.slow>0?.55:1,sp=5.4*s.sp*slow*(f.bsp>0?1.3:1),mv=(I.r?1:0)-(I.l?1:0);
  if(f.st=='dead'){if(--f.dead<=0){
      if(G.mode=='confusao'||G.cp&&f.i&&CP.volta()){s.hp=s.max;swap(f,1);place(f)}
      else if(swap(f,1)){place(f)}else{f.out=true;f.dead=0}
      if(f.out)return}
  }else if(f.st=='hurt'){f.stun--;
    if(hitK('swap')&&f.energy>=50&&f.slots.filter(q=>q.hp>0).length>1){f.energy-=50;swap(f);f.inv=40;shot(f,{k:'ring',x:f.x,y:f.y-55,r:20,grow:10,life:14,dm:2,kx:12,ky:-6,pierce:1})}
    else if(f.stun<=0){f.st='free';f.cmb=0;f.inv=Math.max(f.inv,12)}
  }else{
    if(f.st=='atk'){const a=AT[f.atk];onAtk(f);
      if(f.atk=='dashsp'&&f.t>4&&f.t<18){f.vx=f.face*15;f.vy=0}
      if(f.atk=='ult'&&f.t<70)f.vy=Math.min(f.vy,.6);
      if(f.t>=a.a[0]&&f.t<=a.a[1]){const rc=(D(f).re+(f.big?34:0))*a.r+30,bx=f.x+f.face*rc/2,up=f.atk=='up'||f.atk=='l3';DN.bate(f,bx,rc,up,a);
        for(const v of G.P)if(v!=f&&!f.hit.has(v)&&Math.abs(v.x-bx)<rc/2+17&&v.y>f.y-(up?170:120)&&v.y-112<f.y+(f.atk=='spike'?45:8)){
          if(DN.choque(f,v,AT))break;
          if(hurt(v,f,{...a,x:(v.x+bx)/2,y:v.y-62})){f.hit.add(v);f.landed=1}}}
      const c=f.landed,after=f.t>a.a[1];
      if((after||c)&&f.chain&&f.chain<3&&hitK('light')&&f.gr)f.buf='l'+(f.chain+1);
      if(f.buf&&after){const b=f.buf;f.buf=null;if(mv)f.face=mv;start(f,b)}
      else if(c&&f.chain&&hitK('heavy'))start(f,f.gr?'f'+f.chain:'spike');
      else if(c&&f.atk=='low'&&hitK('heavy'))start(f,'f1');else if(c&&f.atk=='low'&&hitK('light'))start(f,'l2');
      else if(c&&hitK('swap')&&!AT[f.atk].cost&&f.energy>=30&&f.slots.filter(q=>q.hp>0).length>1)dupla(f);
      else if(c&&hitK('spec')&&!AT[f.atk].cost)spec(f,I);
      else if(c&&(f.chain==3||f.atk=='up'||f.atk=='f2')&&hitK('jump')&&f.jumps>0)jump(f);
      else if(c&&f.atk=='air'&&f.t>9&&hitK('light')&&(f.airN=(f.airN||0)+1)<4)start(f,'air');
      else if(f.t>=a.d){f.st='free';f.atk=null;f.buf=null}
    }
    if(f.st=='free'||f.st=='guard'){
      f.st=f.gr&&I.d&&!I.jump?'guard':'free';
      if(hitK('swap')&&f.swapCd<=0)swap(f);
      if(hitK('help'))help(f);
      if(hitK('ult')&&f.energy>=100)start(f,'ult');
      else if(hitK('spec'))spec(f,I);
      else if(hitK('heavy'))start(f,f.gr?'hv':'spike');
      else if(hitK('light')){if(f.gr&&f.dash>0){f.dash=0;f.vx=f.face*12;start(f,'rush')}else start(f,f.gr?(I.d?'low':'l1'):'air')}
      else if(hitK('jump')){if(I.d&&f.gr&&!f.gr.s){f.dp=f.gr;f.drop=16;f.gr=null;f.vy=3;f.st='free'}else if(f.jumps>0)jump(f)}
      else if(hitK('dash')&&f.dashCd<=0){if(mv)f.face=mv;f.dash=11;f.dashCd=34;f.inv=Math.max(f.inv,7);f.esq=9;sfx('sw')}
      if(f.st=='free'&&mv)f.face=mv}
    const ctl=f.st=='free'?1:f.st=='atk'&&!f.gr?.6:0;
    if(f.dash>0&&f.st=='free'){f.vx=f.face*13*slow;f.vy*=.5}
    else if(ctl&&mv)f.vx=lp(f.vx,mv*sp*ctl,f.gr?.35:.15);
    else f.vx*=f.gr?.76:.96;if(f.gr&&Math.abs(f.vx-(f.gr.dx||0))>4.5&&f.anim%(f.dash>0?3:11)==0)po(f.x-f.face*12,f.y,2)}
  /* os primeiros quadros da defesa aparam; apertar sem parar não vale */
  if(f.st!='guard')f.gt=0;else if(++f.gt==1||!f.gt){f.gt=f.parCd>0||(f.ctrl=='cpu'||f.ctrl=='bot')&&R()>[.05,.14,.28][G.diff]?50:1;f.parCd=26}
  if(f.st=='hurt')f.vx*=f.gr?.86:.985;
  if(f.gr){f.x+=f.gr.dx;f.y=f.gr.y;const p=f.gr;if(f.x+13<p.x||f.x-13>p.x+p.w)f.gr=null}
  if(!f.gr)f.vy=Math.min(f.vy+(f.st=='hurt'?.62:.72)*(G.gv||1),17);else f.vy=0;
  f.py=f.y;f.x+=f.vx;f.y+=f.vy;
  for(const p of G.pl)if(p.s&&f.y>p.y+12&&f.y-95<p.y+p.h){if(f.x+16>p.x&&f.x<p.x+30){f.x=p.x-16;f.vx=0}else if(f.x-16<p.x+p.w&&f.x>p.x+p.w-30){f.x=p.x+p.w+16;f.vx=0}}
  if(!f.gr){const p=f.st=='dead'?null:ground(f);if(p){f.y=p.y;
      if(p.toldo&&f.vy>8&&f.st!='hurt'&&!f.nasc){f.vy=-17;f.jumps=1;p.bn=12;sfx('jump')}
      else if(f.st=='hurt'&&f.vy>9){QD.golpe(f.x,f.y,7);f.vy*=-.45}
      else{if(f.vy>5){f.sq=Math.min(1,f.vy/14);po(f.x,f.y,f.vy>11?7:4)}f.gr=p;f.nasc=0;f.vy=0;f.jumps=({pipa:3,cora:3,helice:4})[S(f).id]||D(f).jp||2;f.jumps+=S(f).pj;f.upUsed=0;f.airN=0;if(f.st=='atk'&&['air','spike'].includes(f.atk)&&f.t>12){f.st='free';f.atk=null}}}}
  f.x=cl(f.x,-60,G.s.W+60);
  if(f.y>1020&&f.st!='dead'){f.n.quedas++;S(f).hp-=35;shake=10;if(S(f).hp<=0&&G.mode!='treino'){f.y=900;ko(f)}else{if(S(f).hp<=0)S(f).hp=S(f).max;place(f);say(f.x,220,'Voltou!','#fff3d6');sfx('big')}}
}
function dupla(f){const id=S(f).id,tr=S(f).tr;f.energy-=30;f.n.duplas++;swap(f);f.swapCd=70;shot(f,{k:'clone',id,tr,x:f.x-f.face*34,y:f.y-52,vx:f.face*12,r:36,dm:6,kx:4,ky:-9,life:30,run:1,wait:6});start(f,'f1');say(f.x,f.y-168,'Golpe em dupla!','#ffd061',1);sfx('tec')}
function jump(f){if(!f.gr)f.flip=20;f.st='free';f.atk=null;f.vy=-15.5;f.jumps--;f.gr=null;f.sq=-.9;sfx('jump');po(f.x,f.y,5)}
function po(x,y,n){for(let i=0;i<n;i++)if(G.fx.length<200)G.fx.push({k:'po',x:x+(R()-.5)*22,y:y-3,vx:(i%2?1:-1)*(1+R()*3),a:0,l:16+R()*10,z:5+R()*6})}
function spec(f,I){if(I.u){if(!f.upUsed)start(f,'up')}else if(I.d)start(f,'tec');else start(f,D(f).sk=='dash'?'dashsp':'sp')}
function upShots(){for(const p of G.pr){p.age++;if(p.wait>0){p.wait--;continue}p.life--;p.vy+=p.gr;p.tk?.(p);if(p.home){const v=foe(p.own);if(v){const a=Math.atan2(v.y-55-p.y,v.x-p.x),m=p.k=='orb'?6:8;p.vx=cl(p.vx+Math.cos(a)*p.home*2,-m,m);p.vy=cl(p.vy+Math.sin(a)*p.home*2,-m,m);p.dir=Math.sign(p.vx)||1}}p.x+=p.vx;p.y+=p.vy;if(p.grow)p.r+=p.grow;
    if(p.back){p.vx-=p.dir*.42;if(p.age>30){const o=p.own;p.y=lp(p.y,o.y-46,.1);if(Math.abs(p.x-o.x)<30)p.life=0}}
    if(p.run){let on=0;for(const q of G.pl)if(p.x>q.x&&p.x<q.x+q.w&&p.y+p.r>=q.y-3&&p.y+p.r<q.y+30){p.y=q.y-p.r;p.vy=0;on=1}if(!on)p.vy+=.7}
    if(p.gr||p.k=='hail'||p.rain)for(const q of G.pl)if((p.gr>.4||q.s)&&p.vy>0&&p.x>q.x&&p.x<q.x+q.w&&p.y+p.r>q.y&&p.y<q.y+22){if(p.bounce-->0){p.vy=-9;p.y=q.y-p.r;p.h.clear()}else{p.life=0;pop(p.x,p.y,'hit',TYPE[p.t].c)}}
    if(!p.luz)for(const v of G.P){if(amigo(v,p.own)||v.out||v.st=='dead')continue;const l=p.h.get(v);if(l!=null&&(!p.multi||p.age-l<p.multi))continue;
      const dx=Math.max(0,Math.abs(v.x-p.x)-17),dy=Math.max(0,Math.abs(v.y-55-p.y)-55);
      if(dx*dx+dy*dy<p.r*p.r){const dir=p.out||p.k=='ring'||p.k=='shock'||p.vy&&p.r==22?Math.sign(v.x-p.x)||p.dir:p.dir;if(hurt(v,p.own,{...p,p,dir,x:v.x-dir*12,y:v.y-60})){if(p.refl){p.refl=0;break}p.h.set(v,p.age);if(!p.pierce&&!p.multi)p.life=0}}}}
  const fim=G.pr.filter(p=>p.life<=0&&p.fim);G.pr=G.pr.filter(p=>p.life>0&&p.y<1100);for(const p of fim)p.fim(p)}
const hasG=(x,y)=>G.pl.some(p=>x>p.x&&x<p.x+p.w&&p.y>=y-6&&p.y<y+260);
function ai(f){const A=f.ai,I=A.inp;for(const k of['jump','light','heavy','spec','ult','help','swap','dash'])I[k]=false;
  const lv=demo?1:G.diff;let v=null,b=1e9;for(const o of G.P)if(!amigo(o,f)&&!o.out&&o.st!='dead'){const d=Math.abs(o.x-f.x)+Math.abs(o.y-f.y);if(d<b){b=d;v=o}}
  if(!v){I.l=I.r=I.d=I.u=false;return I}
  const dx=v.x-f.x,dy=v.y-f.y,ad=Math.abs(dx),dir=Math.sign(dx)||1;
  if(!f.gr&&!hasG(f.x,f.y)){ // voltar ao chão
    let p=G.pl[0],bd=1e9;for(const q of G.pl){const c=cl(f.x,q.x+30,q.x+q.w-30),d=Math.abs(c-f.x)+Math.max(0,f.y-q.y)*.5;if(d<bd){bd=d;p=q;A.tx=c}}
    I.l=A.tx<f.x;I.r=!I.l;I.d=false;I.u=true;if(f.vy>4&&f.st=='free'){if(f.jumps>0)I.jump=tick%9==0;else if(!f.upUsed)I.spec=tick%7==0}return I}
  if(--A.t>0){if(f.st=='atk'&&f.landed&&R()<[.05,.12,.25][lv]){if(f.chain==3&&R()<.5)I.jump=true;else I[R()<.75?'light':R()<.6?'heavy':'spec']=true}
    if(f.gr&&(I.l||I.r)&&!hasG(f.x+(I.r?46:-46),f.y)){if(ad>80&&dir==(I.r?1:-1))I.jump=true;else I.l=I.r=false}return I}
  A.t=[22,13,7][lv]+R()*8;I.l=I.r=I.u=I.d=false;
  if(f.ctrl=='bot'&&G.cp?.meta?.x!=null&&R()<.7){const m=G.cp.meta,mx=m.x-f.x,my=m.y-f.y;if(Math.abs(mx)>(CP.M.tipo=='z'?90:30)||Math.abs(my)>70){I.r=mx>20;I.l=mx<-20;if(my<-50)I.jump=true;else if(my>60&&f.gr&&!f.gr.s)I.d=I.jump=true;A.t=6;return I}}
  if(f.st=='hurt'){if(f.energy>=50&&v.cmb<1&&f.cmb>5&&R()<[.02,.08,.2][lv])I.swap=true;return I}
  if(v.inv>25){I[dir>0?'l':'r']=ad<160;return I}
  if(DN.pensa(f,I,dir,ad,dy,lv))return I;
  const thr=v.st=='atk'&&ad<140&&Math.abs(dy)<90;
  if(thr&&f.gr&&R()<[.12,.35,.6][lv]){I.d=true;f.face=dir;A.t=16;return I}
  if(f.energy>=100&&ad<330&&Math.abs(dy)<90&&R()<.5){f.face=dir;I.ult=true;return I}
  if(R()<.05*(lv+1)&&f.help.some(h=>h.cd<=0)&&ad<450){I.help=true;return I}
  if(S(f).hp<S(f).max*.25&&f.swapCd<=0&&R()<.12&&f.slots.some((s,i)=>i!=f.si&&s.hp>s.max*.4)){I.swap=true;return I}
  const rg=D(f).re+34;
  if(ad<rg&&Math.abs(dy)<80){I[dir>0?'r':'l']=f.face!=dir;if(R()<[.55,.8,.95][lv])I[R()<.72?'light':'heavy']=true;return I}
  if(ad>170&&ad<460&&Math.abs(dy)<70&&f.energy>55&&R()<.22){I[dir>0?'r':'l']=true;f.face=dir;I.spec=true;if(R()<.4){I.l=I.r=false;I.d=true}return I}
  if(ad>30)I[dir>0?'r':'l']=true;
  if(dy<-90&&ad<330&&R()<.6)I.jump=true;else if(dy>90&&f.gr&&!f.gr.s&&R()<.6){I.d=I.jump=true}
  else if(ad>260&&R()<.15)I.dash=true;return I}
function step1(){tick++;if(G.fim)return;
  if(freeze>0){freeze--;return}
  if(G.ultT>0){G.ultT--;return}
  if(QD.passo(G))return;
  if(G.intro>0)G.intro--;
  for(const p of G.pl){const ox=p.x,oy=p.y;if(p.mx)p.x=p.ox+Math.sin(tick*.012+p.ph)*p.mx;if(p.my)p.y=p.oy+Math.sin(tick*.018+p.ph)*p.my;p.dx=p.x-ox;p.dy=p.y-oy;if(p.bn>0)p.bn--}
  for(const f of G.P)upF(f,G.intro>0||G.over?{}:f.ctrl=='cpu'||f.ctrl=='bot'?ai(f):f.ctrl=='saco'?DN.boneco(f):read(f.ctrl));
  // separação leve
  for(const a of G.P)for(const b of G.P)if(a.i<b.i&&!a.out&&!b.out&&a.gr&&b.gr&&Math.abs(a.x-b.x)<26&&Math.abs(a.y-b.y)<30){const d=a.x<b.x?-1.4:1.4;a.x+=d;b.x-=d}
  upShots();DN.passo(G);VI.passo(G);
  if(--G.itT<=0&&G.mode!='treino'){G.itT=430+R()*260;const p=G.pl[R()*G.pl.length|0];G.it.push({k:MA.sorteia(),x:p.x+30+R()*(p.w-60),y:60,vy:0,l:800})}
  for(const i of G.it){i.l--;i.vy=Math.min(i.vy+.3,5);const oy=i.y;i.y+=i.vy;for(const p of G.pl)if(i.x>p.x&&i.x<p.x+p.w&&oy<=p.y-16&&i.y>=p.y-18)i.y=p.y-18,i.vy=0;
    for(const f of G.P)if(!f.out&&f.st!='dead'&&Math.abs(f.x-i.x)<34&&i.y<f.y+6&&i.y>f.y-120&&i.l>0){i.l=0;f.n.itens++;sfx('pick');MA.pega(f,i.k)}}
  G.it=G.it.filter(i=>i.l>0&&i.y<1100);
  if(G.over){if(--G.over==0)finish();return}
  if(OP.eve&&!(G.cp&&CP.M?.tipo=='q')&&G.mode!='treino'&&!demo&&G.intro<=0)MA.evento(G);
  if(G.intro<=0&&isFinite(G.time))G.time--;
  if(G.cp){if(CP.M?.v&&G.intro<=0)EC.passo(G,CP.M,tick);const q=G.intro>0?0:CP.checa(G);if(q){G.cp.res=q;G.over=110;G.time=Math.max(0,G.time);sfx('ult')}return}
  const al=G.P.filter(f=>!f.out);if(al.length<2||G.time<=0){G.over=110;G.time=Math.max(0,G.time);sfx('ult')}}
function upFx(){for(const f of G.fx){f.a++;if(f.k=='bit'){f.x+=f.vx;f.y+=f.vy;f.vy+=.45}else if(f.k=='txt')f.y-=.6;else if(f.k=='po'){f.x+=f.vx;f.vx*=.88;f.y-=.5}else if(f.k=='q'){f.x+=f.vx;f.y+=f.vy;f.vy+=f.gy||0;if(f.at){f.vx*=f.at;f.vy*=f.at}}}G.fx=G.fx.filter(f=>f.a<f.l);if(shake>0)shake*=.86}

/* ---------- Entrada ---------- */
const K={},K1={KeyA:'l',KeyD:'r',KeyW:'jump',KeyS:'d',KeyJ:'light',KeyK:'heavy',KeyL:'spec',KeyI:'ult',KeyU:'help',KeyO:'swap',ShiftLeft:'dash',Space:'dash',KeyT:'taunt'},
 K2={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'jump',ArrowDown:'d',Numpad1:'light',Numpad2:'heavy',Numpad3:'spec',Numpad5:'ult',Numpad4:'help',Numpad6:'swap',Numpad0:'dash',KeyN:'light',KeyM:'heavy',Comma:'spec',Period:'ult',KeyH:'help',KeyB:'swap',Slash:'dash',KeyG:'taunt'};
const TC={};
function read(who){const o={},m=who=='p1'?[K1]:[K2];if(who=='p1'&&G.mode!='dois')m.push(K2);
  for(const q of m)for(const c in q)if(K[c])o[q[c]]=true;if(who=='p1')Object.assign(o,TC);
  const ps=[...(navigator.getGamepads?.()||[])].filter(Boolean),gp=G.mode=='dois'?(ps.length>1?ps[who=='p1'?0:1]:who=='p2'?ps[0]:null):ps[0];
  if(gp){const b=i=>gp.buttons[i]?.pressed;if(gp.axes[0]<-.4||b(14))o.l=true;if(gp.axes[0]>.4||b(15))o.r=true;if(gp.axes[1]>.5||b(13))o.d=true;if(gp.axes[1]<-.6||b(12))o.u=true;
    if(b(0))o.jump=true;if(b(2))o.light=true;if(b(3))o.heavy=true;if(b(1))o.spec=true;if(b(5))o.dash=true;if(b(4))o.swap=true;if(b(6))o.help=true;if(b(7))o.ult=true;if(b(8))o.taunt=true}
  if(o.jump)o.u=true;return o}
addEventListener('keydown',e=>{audio();const pl=document.body.classList.contains('playing');if(e.code=='KeyP'||e.code=='Escape'){if(pl||paused)pause(!paused);return}
  if(pl&&!paused&&(K1[e.code]||K2[e.code])){e.preventDefault();K[e.code]=true}});
addEventListener('keyup',e=>{delete K[e.code]});addEventListener('blur',()=>{for(const k in K)delete K[k];for(const k in TC)delete TC[k];if(document.body.classList.contains('playing')&&!paused)pause(true)});
const TQ=criaToque({TC,OP,audio,vib:n=>vib(n),estado:()=>G&&!demo?{f:G.P[0],treino:G.mode=='treino',abre:G.intro>34}:null});
addEventListener('touchstart',()=>{document.body.classList.add('tc');TQ.monta()},{once:true,passive:true});if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('tc');
addEventListener('pointerdown',audio);

/* ---------- Desenho ---------- */
function limb(c,x1,y1,kx,ky,x2,y2,w,col){for(const [ww,cc] of[[w+4,OUT],[w,col]]){c.strokeStyle=cc;c.lineWidth=ww;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(kx,ky,x2,y2);c.stroke()}}
const sh=(c,col,fn,lw=2.5)=>col[0]=='#'&&col.length==7&&lw?part(c,col,fn,{s:4,w:lw}):(c.beginPath(),fn(),c.fillStyle=col,c.fill());
const ell=(c,x,y,a,b,r=0)=>c.ellipse(x,y,a,b,r,0,TAU);
const idle=(t,o)=>({ln:0,by:Math.sin(t*.09)*1.6,h1:[20,-42],h2:[-13,-36],f1:[15,0],f2:[-16,0],wa:-.9,rot:0,...o});
function poseOf(f){const t=f.anim;{const q=poseMais(f,f.slots?S(f).id:cur,f.slots?D(f):FI[cur],idle,AT,f.slots?G:{over:0,intro:0});if(q)return q}if(f.st=='hurt')return idle(t,{ln:-.32,h1:[14,-66],h2:[-22,-62],f1:[18,-5],f2:[-5,0],wa:-2,rot:f.gr?0:-.5});
  if(f.st=='dead')return idle(t,{h1:[22,-66],h2:[-24,-62],f1:[18,-8],f2:[-16,-4],rot:-t*.16%TAU});
  if(f.st=='guard')return idle(t,{ln:-.08,by:6,h1:[17,-58],h2:[13,-44],f1:[15,0],f2:[-15,0],wa:-1.5});
  if(f.st=='atk'){const a=AT[f.atk],s=a.a[0]>90?10:a.a[0],w=f.t<s,q=w?f.t/s:1;
    if(a.pose=='jab')return idle(t,w?{ln:-.1,h1:[2,-48],wa:-.2}:{ln:.2,h1:[40,-50],h2:[-16,-44],f1:[22,0],f2:[-18,0],wa:0});
    if(a.pose=='swing')return idle(t,w?{ln:-.12,h1:[-8,-72],wa:-2.2}:{ln:.25,h1:[36,-34],f1:[22,0],f2:[-18,0],wa:.5});
    if(a.pose=='upper')return idle(t,w?{by:8,h1:[14,-18],wa:.8}:{ln:-.05,by:-4,h1:[20,-92],h2:[-14,-30],f1:[10,-10],f2:[-8,0],wa:-1.3});
    if(a.pose=='slam')return idle(t,w?{ln:-.25,h1:[-10,-94],h2:[2,-90],wa:-2.3,by:-3*q}:{ln:.42,by:8,h1:[38,-20],h2:[28,-24],f1:[26,0],f2:[-22,0],wa:.7});
    if(a.pose=='low')return idle(t,w?{by:16,h1:[4,-30],wa:.6,f1:[20,0],f2:[-20,0]}:{ln:-.15,by:22,h1:[34,-14],h2:[-24,-22],f1:[42,-3],f2:[-20,0],wa:.25});
    if(a.pose=='spin')return idle(t,w?{ln:-.3,by:6,h1:[-24,-46],h2:[-10,-50],wa:-2.8}:{ln:.3,by:3,h1:[42,-46],h2:[-30,-44],f1:[28,0],f2:[-24,-4],wa:-.1,rot:Math.max(0,1-(f.t-s)/6)*-.35});
    if(a.pose=='thrust')return idle(t,{ln:.5,h1:[42,-42],h2:[-24,-50],f1:[24,-6],f2:[-28,-6],wa:0});
    return idle(t,w?{h1:[2,-54],h2:[-4,-48],by:5}:{ln:.12,h1:[36,-54],h2:[30,-44],f1:[18,0],f2:[-17,0],wa:-.6+Math.sin(t*.5)*.3})}
  if(!f.gr)return idle(t,f.vy<0?{h1:[20,-66],h2:[-20,-58],f1:[13,-18],f2:[-8,-2],wa:-1.3}:{h1:[24,-60],h2:[-24,-62],f1:[12,-6],f2:[-14,-14],wa:-1});
  if(f.dash>0)return idle(t,{ln:.5,h1:[8,-36],h2:[-26,-48],f1:[26,-3],f2:[-30,-8]});
  if(Math.abs(f.vx-(f.gr.dx||0))>1){const p=t*.33;return idle(t,{ln:.2,by:Math.abs(Math.sin(p))*-3,h1:[10-Math.cos(p)*16,-40],h2:[-4+Math.cos(p)*18,-42],f1:[Math.cos(p)*20,-Math.max(0,Math.sin(p))*13],f2:[-Math.cos(p)*20,-Math.max(0,-Math.sin(p))*13],wa:-.7})}
  return idle(t)}
function mix(a,b,k){if(!a)return b;const o={};for(const n in b)o[n]=Array.isArray(b[n])?[lp(a[n][0],b[n][0],k),lp(a[n][1],b[n][1],k)]:n=='rot'&&Math.abs(b[n]-a[n])>2?b[n]:lp(a[n],b[n],k);return o}
function drawF(f){if(f.out||f.some>0)return;f.pose=mix(f.pose,poseOf(f),f.st=='atk'?.55:.32);
  if(f.inv>0&&f.st!='dead'&&f.st!='atk'&&tick%8<3)return;
  VI.sombra(g,f,G);
  f.sw=lp(f.sw||0,cl((f.vx-(f.gr?f.gr.dx:0))*f.face*.13+(f.gr?0:f.vy*.03),-1.5,1.5),.18);
  if(f.energy>=100&&f.st!='dead'&&!LOW)aura(g,f.x,f.y+2,TYPE[D(f).t].c,tick,9);
  const key=S(f).id+f.st+f.atk+(f.flash>0)+(f.slow>0),every=LOW?4:2;if(!f.cv||f.key!=key||(tick+f.i)%every==0&&f.rt!=tick){f.key=key;f.rt=tick;
  f.cv=render(S(f).id,f.pose,f.anim,{rim:SCENES[G.stage].nev[1],sw:f.sw,ouch:f.st=='hurt'||f.st=='dead',tr:S(f).tr,qd:quadro(f,AT,G)},f.cv,LOW?1:1.5);
  const amb=SCENES[G.stage].luz,tint=f.flash>0?'#ffffff':f.slow>0?'#8fe4f4':amb[0];if(tint){const c=f.cv.x;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=f.flash>0?.75:f.slow>0?.32:1;if(f.flash>0||f.slow>0)c.fillStyle=tint;else{const q=c.createLinearGradient(0,120,0,310);q.addColorStop(0,amb[1]);q.addColorStop(.5,amb[0]+'00');q.addColorStop(1,amb[0]+'55');c.fillStyle=q}c.fillRect(0,0,f.cv.width,f.cv.height);c.globalAlpha=1;c.globalCompositeOperation='source-over'}if(!LOW)VI.aro(f.cv,f.face,SCENES[G.stage].nev[1])}
  VI.atras(g,f,OX,OY,SW,SH);EF.super(g,f,D(f).t,calm?0:tick);
  g.imageSmoothingEnabled=cam.z*DPR<1.45;g.save();g.translate(Math.round(f.x),Math.round(f.y));{const z=f.big?1.4:1,q=calm?0:f.sq||0;g.scale(f.face*z*(1+q*.16),z*(1-q*.18));if(f.sq)f.sq=Math.abs(f.sq)<.04?0:f.sq*.8}
  if(LOW&&(f.dash>0||f.atk=='dashsp'||f.atk=='sp'&&SKT[D(f).sk])){g.globalAlpha=.25;g.drawImage(f.cv,-OX-34,-OY,SW,SH);g.drawImage(f.cv,-OX-64,-OY,SW,SH);g.globalAlpha=1}
  g.drawImage(f.cv,-OX,-OY,SW,SH);g.restore();
  if(f.st=='guard'&&!EF.defesa(g,f,D(f).t,calm?0:tick)){g.strokeStyle='#fff3d6';g.globalAlpha=.3+f.gp/160;g.lineWidth=6;g.beginPath();g.arc(f.x+f.face*6,f.y-60,66,f.face>0?-1.1:Math.PI-1.1,f.face>0?1.1:Math.PI+1.1);g.stroke();g.globalAlpha=1}
  if(f.shield>0){if(D(f).o||D(f).sk=='capivara'||G.mode=='torneio'){const r=74+Math.sin(tick*.15)*3;g.globalAlpha=.2;g.fillStyle='#ffe27a';g.beginPath();ell(g,f.x,f.y-58,r,r);g.fill();g.globalAlpha=.9;g.strokeStyle='#fff0b0';g.lineWidth=4;for(let i=0;i<6;i++){g.beginPath();g.arc(f.x,f.y-58,r,i*1.047+tick*.03,i*1.047+tick*.03+.7);g.stroke()}g.globalAlpha=1}else umb(f.x,f.y-82,78)}
  if(f.st=='atk'&&f.t>=AT[f.atk].a[0]&&f.t<=AT[f.atk].a[1]+4){const a=AT[f.atk],r=(D(f).re+(f.big?34:0))*a.r+26,k=(f.t-a.a[0])/(a.a[1]-a.a[0]+4),c=TYPE[D(f).t].c;g.save();g.translate(f.x,f.y-62);g.scale(f.face,1);const i=IM['arc_'+D(f).t],w=r*1.95,h=w*i.height/i.width;g.globalAlpha=Math.min(1,1.5*(1-k));if(a.pose=='upper')g.rotate(-.5);else if(a.pose=='low'){g.scale(1,-.6);g.rotate(-.2)}else if(a.pose=='jab'||a.pose=='thrust'){g.scale(1.05,.55);g.rotate(.75)}else g.rotate(a.pose=='spin'?k*2.4-.6:-.4+k*1.1);g.scale(-1,1);g.drawImage(i,-w*.62,-h*.62,w,h);g.restore()}
  if(!demo){const y=f.y-(f.big?232:S(f).id=='cora'||['dupla','trono','plumas'].includes(CH[S(f).id].hat)?178:150),n=f.ctrl=='saco'?'Treino':f.ctrl=='cpu'?'CPU':f.i?'J2':'J1';g.font='17px "Lilita One",Impact,sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle=OUT;g.strokeText(n,f.x,y);g.fillStyle=PC[f.i];g.fillText(n,f.x,y);g.beginPath();g.moveTo(f.x-6,y+5);g.lineTo(f.x+6,y+5);g.lineTo(f.x,y+13);g.fill()}}
function umb(x,y,r){for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff3d6':'#e2453a';g.beginPath();g.moveTo(x,y);g.arc(x,y,r,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);g.fill()}g.strokeStyle=OUT;g.lineWidth=3;g.beginPath();g.arc(x,y,r,Math.PI,TAU);g.closePath();g.stroke()}
function drawP(p){const a=p.age;g.save();g.translate(p.x,p.y);
  const fade=Math.min(1,p.life/(CURTO[p.k]?3:8));g.globalAlpha=fade;if(p.k=='obj'){DN.des(g,p.o,a*.2*p.dir);g.restore();return}
  if(p.k=='ice'||p.k=='hail'){g.rotate(a*.2);sh(g,'#dff6f8',()=>{for(let i=0;i<7;i++)g.lineTo(Math.cos(i/7*TAU)*p.r,Math.sin(i/7*TAU)*p.r);g.closePath()});g.fillStyle='#f0567a';g.beginPath();ell(g,-3,-4,p.r*.45,p.r*.4);g.fill()}
  if(p.k=='kite'){g.rotate(a*.4);sh(g,'#e2453a',()=>{g.moveTo(0,-26);g.lineTo(21,0);g.lineTo(0,26);g.lineTo(-21,0);g.closePath()});g.fillStyle='#fff3d6';g.beginPath();g.moveTo(0,-23);g.lineTo(18,0);g.lineTo(0,0);g.fill()}
  if(p.k=='fish'){g.rotate(a*.25*p.dir);g.translate(-24,0);wpn(g,'zeca',0,0,0)}
  if(p.k=='gen'){const q=p.grow1?Math.min(1,a/6):1;g.scale(q*p.dir,q);if(!p.home&&!['flame','book','bat','note'].includes(p.s)&&p.r<60)g.rotate(p.s=='pena'?Math.atan2(p.vy,Math.abs(p.vx)||.01):a*.2);else if(p.r>=60)g.rotate(Math.sin(a*.12)*.3);SHAPES[p.s](g,p.c,p.r)}
  if(p.k=='thread'){const o=p.own,x=o.x-p.x+o.face*50,y=o.y-60-p.y;for(const [w,c] of[[7,OUT],[3.5,'#fff4dc']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);for(let i=1;i<=8;i++)g.lineTo(x*(1-i/8),y*(1-i/8)+Math.sin(i*1.6+a)*5*(1-i/8));g.stroke()}g.strokeStyle='#e07a8a';g.lineWidth=5;g.beginPath();g.arc(0,0,13,0,TAU);g.stroke()}
  if(p.k=='gear'){g.rotate(a*.2);sh(g,'#c98a3a',()=>{for(let i=0;i<32;i++){const q=i/32*TAU,z=p.r*(i%4<2?1.15:.82);g.lineTo(Math.cos(q)*z,Math.sin(q)*z)}g.closePath()});sh(g,'#3f3a4a',()=>ell(g,0,0,p.r*.35,p.r*.35))}
  if(p.k=='clone'){g.scale(p.dir,1);const q={...RUN,f1:[Math.cos(a*.4)*20,0],f2:[-Math.cos(a*.4)*20,-Math.abs(Math.sin(a*.4))*12]};if(!p.cv||a%3==0)p.cv=render(p.id||'cordel',q,a,{sw:.8,tr:p.tr},p.cv);g.drawImage(p.cv,-OX,-OY+52,SW,SH);g.fillStyle=p.id?'#ffb06a':'#efe2c4';for(let i=0;i<4;i++)g.fillRect(-46-i*13,-40+i*24+Math.sin(a+i)*4,22,4)}
  if(p.k=='eel'){g.rotate(Math.atan2(p.vy,p.vx));for(let i=6;i>=0;i--)sh(g,i%2?'#c8e04a':'#5a6a3a',()=>ell(g,10-i*10,Math.sin(a*.5+i)*7,10-i,8-i*.7),1.5);g.strokeStyle='#f8ffb0';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();let x=-20+i*18,y=0;for(let j=0;j<4;j++){g.lineTo(x,y);x+=(rnd(a+i*3+j)-.5)*22;y+=(i%2?-1:1)*9}g.stroke()}}
  if(p.k=='sun'){for(let i=0;i<10;i++){const q=i*TAU/10+a*.12;g.fillStyle=i%2?'#ffd45a':'#ff8a2a';g.beginPath();g.moveTo(Math.cos(q-.25)*18,Math.sin(q-.25)*18);g.lineTo(Math.cos(q)*38,Math.sin(q)*38);g.lineTo(Math.cos(q+.25)*18,Math.sin(q+.25)*18);g.fill()}sh(g,'#ffb52e',()=>ell(g,0,0,23,23));g.fillStyle='#fffbe0';g.beginPath();ell(g,3,-3,12,12);g.fill()}
  if(p.k=='thorn'){g.rotate(Math.atan2(p.vy,p.vx));sh(g,'#e8f0b0',()=>{g.moveTo(-20,-6);g.lineTo(22,0);g.lineTo(-20,6);g.closePath()},1.8);g.fillStyle='#4a9a50';g.fillRect(-22,-5,7,10)}
  if(p.k=='doily'){const q=Math.min(1,a/6);g.scale(q,q);g.rotate(a*.05);for(let i=0;i<12;i++)sh(g,i%2?'#fff6e4':'#f0a0ac',()=>ell(g,Math.cos(i*TAU/12)*54,Math.sin(i*TAU/12)*54,16,16),1.6);sh(g,'#fff6e4',()=>ell(g,0,0,50,50));for(let i=0;i<8;i++){g.fillStyle='#d8788a';g.beginPath();ell(g,Math.cos(i*TAU/8)*32,Math.sin(i*TAU/8)*32,9,5,i*TAU/8);g.fill()}sh(g,'#3aa890',()=>ell(g,0,0,13,13))}
  if(p.k=='cactus'){const h=145*Math.min(1,a/5),b=70;const bar=(x,y1,y2,w)=>sh(g,'#4a9a50',()=>g.roundRect(x-w,y1,w*2,y2-y1,w));bar(-30,b-h*.72,b-h*.3,10);bar(30,b-h*.86,b-h*.42,10);sh(g,'#4a9a50',()=>g.roundRect(-34,b-h*.42,68,16,8));bar(0,b-h,b,17);g.fillStyle='#f4f0c0';for(let i=0;i<8;i++)for(const x of[-10,0,10])if(b-h+14+i*17<b)g.fillRect(x-1,b-h+14+i*17,3,7);for(let i=0;i<5;i++)sh(g,'#ff6aa0',()=>ell(g,Math.cos(i*1.257)*9,b-h-3+Math.sin(i*1.257)*7,7,7),1.4)}
  if(p.k=='orb'){sh(g,'#3fb8d8',()=>ell(g,0,0,p.r+Math.sin(a*.3)*2,p.r-Math.sin(a*.3)*2));g.fillStyle='#e8ffff';g.beginPath();ell(g,7,-8,5,4);g.fill();g.fillStyle='#1d5f8c';for(let i=0;i<3;i++){g.beginPath();ell(g,Math.cos(a*.15+i*2.1)*11,Math.sin(a*.15+i*2.1)*9,2.4,2.4);g.fill()}}
  if(p.k=='moth'){g.fillStyle='#ffe9a044';g.beginPath();ell(g,0,0,24,24);g.fill();const w=Math.abs(Math.sin(a*.45));for(const q of[-1,1]){sh(g,'#e8c97a',()=>{g.moveTo(0,-2);g.lineTo(q*(6+16*w),-17);g.lineTo(q*(8+13*w),1);g.closePath()},1.5);sh(g,'#c98a4a',()=>{g.moveTo(0,0);g.lineTo(q*(5+10*w),13);g.lineTo(0,9);g.closePath()},1.5)}sh(g,'#5a4032',()=>ell(g,0,1,3.4,9),1.5)}
  if(p.k=='feather'){g.rotate(Math.atan2(p.vy,p.vx));sh(g,'#e4c79a',()=>{g.moveTo(-26,0);g.quadraticCurveTo(-4,-11,24,0);g.quadraticCurveTo(-4,11,-26,0)},1.6);g.fillStyle='#7a5a42';for(let i=0;i<3;i++)g.fillRect(-14+i*10,-5,3,10)}
  if(p.k=='fist'){g.scale(p.dir,1);for(let i=0;i<4;i++){g.fillStyle=i%2?'#ffffffaa':'#d8e0e088';g.beginPath();ell(g,-24-i*14,Math.sin(a+i)*5,13-i*2,10-i*1.5);g.fill()}sh(g,'#c98a34',()=>g.roundRect(-20,-11,14,22,4));sh(g,'#d06a2c',()=>g.roundRect(-8,-16,30,32,9));g.fillStyle=OUT;for(const y of[-7,0,7])g.fillRect(9,y,12,2)}
  if(p.k=='cres'){g.scale(p.dir,1);sh(g,'#ff8a2e',()=>{g.moveTo(-14,-42);g.quadraticCurveTo(46,0,-14,42);g.quadraticCurveTo(14,0,-14,-42)});sh(g,'#ffe0a0',()=>{g.moveTo(-4,-26);g.quadraticCurveTo(28,0,-4,26);g.quadraticCurveTo(14,0,-4,-26)},0)}
  if(p.k=='gate'){const h=140*Math.min(1,a/5);g.translate(0,70-h);for(const y of[14,44,74,104])sh(g,'#a8713e',()=>g.roundRect(-46,y,92,16,3));for(const x of[-50,-7,36])sh(g,'#7a4f2c',()=>{g.moveTo(x,8);g.lineTo(x+7,-6);g.lineTo(x+14,8);g.lineTo(x+14,140);g.lineTo(x,140);g.closePath()})}
  DP[p.k]?.(g,p,a);
  if(p.k=='galo'){g.scale(p.dir,1);g.translate(0,Math.sin(a*.6)*3);limb(g,-3,12,2,18,-6+Math.sin(a*.6)*9,24,3,'#ffb03a');limb(g,4,12,8,18,6-Math.sin(a*.6)*9,24,3,'#ffb03a');for(const [x,y] of[[-34,-20],[-36,-8],[-28,-28]])limb(g,-10,2,-24,-4,x,y,6,'#2348b8');sh(g,'#b5532d',()=>ell(g,0,2,19,14));sh(g,'#ffb03a',()=>ell(g,14,-14,10,12));sh(g,'#e2453a',()=>{g.moveTo(6,-24);g.lineTo(9,-35);g.lineTo(14,-28);g.lineTo(19,-35);g.lineTo(22,-23)});sh(g,'#ffd061',()=>{g.moveTo(22,-17);g.lineTo(33,-13);g.lineTo(22,-9)});g.fillStyle=OUT;g.fillRect(15,-18,4,5)}
  if(p.k=='carro'){g.scale(p.dir,1);for(const [x,y,c] of[[-22,-26,'#ffb03a'],[0,-30,'#e2453a'],[20,-26,'#9cc451'],[-10,-36,'#9cc451'],[10,-38,'#ffb03a']])sh(g,c,()=>ell(g,x,y,12,12));sh(g,'#b97a3f',()=>{g.moveTo(-44,-22);g.lineTo(46,-22);g.lineTo(36,14);g.lineTo(-36,14);g.closePath()},3);limb(g,-44,-20,-56,-26,-64,-30,5,'#8c5736');for(const x of[-20,22]){sh(g,'#3a2417',()=>ell(g,x,20,14,14));g.strokeStyle='#e9b46c';g.lineWidth=3;g.beginPath();g.moveTo(x-Math.cos(a*.4)*11,20-Math.sin(a*.4)*11);g.lineTo(x+Math.cos(a*.4)*11,20+Math.sin(a*.4)*11);g.stroke()}}
  g.restore()}
function drawFx(f){const k=f.a/f.l;g.save();g.translate(f.x,f.y);
  if(f.k=='bit'){g.fillStyle=f.c;g.rotate(f.a*.2);g.fillRect(-f.z*(1-k),-f.z*(1-k),f.z*2*(1-k),f.z*2*(1-k))}
  else if(f.k=='po'){g.globalAlpha=.55*(1-k);g.fillStyle='#e8dcc8';g.beginPath();ell(g,0,0,f.z*(1+k),f.z*(.7+k*.6));g.fill()}
  else if(f.k=='txt'){const s=f.z*(f.a<8?1.5-f.a*.06:1);g.scale(s,s);g.globalAlpha=k>.7?(1-k)/.3:1;g.font='24px "Lilita One",Impact,sans-serif';g.textAlign='center';g.lineWidth=7;g.lineJoin='round';g.strokeStyle=OUT;g.strokeText(f.s,0,0);g.fillStyle=f.c;g.fillText(f.s,0,0)}
  else if(f.k=='anel'){g.globalAlpha=.8*(1-k);g.strokeStyle=f.c;g.lineWidth=9*(1-k)+1;g.beginPath();g.ellipse(0,0,24+k*96,(24+k*96)*.62,0,0,TAU);g.stroke()}
  else if(f.k=='q'){if(f.e!='L')VI.parte(g,f,k)}
  else if(f.k=='guard'){g.strokeStyle='#fff3d6';g.globalAlpha=1-k;g.lineWidth=5;g.beginPath();g.arc(0,0,14+k*30,0,TAU);g.stroke()}
  else if(f.k=='an')EF.rajada(g,f,k);else if(f.k=='raioS')EF.raio(g,f,k);else if(f.k=='vort')EF.vortice(g,f,k);
  else if(f.k=='big'&&EF.estouro(g,f,k)){if(k<.4&&!LOW)VI.golpe(g,{...f,k:'hit'},k)}
  else if(f.k=='big'&&f.c!=CT.vento){const i=f.c==CT.gelo?IM.hit_gelo:IM.fx_expl,w=230*(.45+Math.min(1,k*2.2)*.65);g.save();g.globalAlpha=k>.45?(1-k)/.55:1;g.rotate((f.r-3)*.12);g.drawImage(i,-w/2,-w*i.height/i.width/2,w,w*i.height/i.width);g.restore();if(k<.4&&!LOW)VI.golpe(g,{...f,k:'hit'},k)}
  else VI.golpe(g,f,k);
  g.restore()}

/* ---------- Itens, câmera e placar ---------- */
function item(i){if(i.l<150&&i.l%14<6)return;g.save();g.translate(i.x,i.y+Math.sin(tick*.1)*2);g.fillStyle='#ffe9a34d';g.beginPath();g.arc(0,0,28,0,TAU);g.fill();
  if(i.k=='coxinha'){sh(g,'#d98a35',()=>{g.moveTo(0,-20);g.quadraticCurveTo(6,-8,14,2);g.quadraticCurveTo(16,16,0,16);g.quadraticCurveTo(-16,16,-14,2);g.quadraticCurveTo(-6,-8,0,-20)});g.fillStyle='#f4b765';g.beginPath();ell(g,-5,4,3,6);g.fill()}
  else if(DITEM[i.k])DITEM[i.k](g);
  else{sh(g,'#7a5a3a',()=>ell(g,2,13,8,6,.4));sh(g,'#ff8a3a',()=>{g.moveTo(-9,-12);g.quadraticCurveTo(0,-19,9,-12);g.quadraticCurveTo(15,8,0,11);g.quadraticCurveTo(-15,8,-9,-12)});g.fillStyle='#ffc06a';g.fillRect(-6,-8,3,11)}g.restore()}
function camera(){let P=G.P.filter(f=>!f.out);const hum=P.filter(f=>f.ctrl!='cpu');if(G.P.length>2&&!demo&&hum.length&&W<700)P=hum;if(!P.length)return;
  const x0=Math.min(...P.map(f=>f.x)),x1=Math.max(...P.map(f=>f.x)),y0=Math.min(...P.map(f=>f.y)),y1=Math.max(...P.map(f=>Math.min(f.y,680)));
  const vh=Math.min(H,W*1.05),z=cl(Math.min(W/(x1-x0+400),vh/(y1-y0+330)),W<700?.42:.55,1.3)*(H>W?Math.max(.85,OP.zoom):OP.zoom);cam.z=lp(cam.z,z,.05);cam.x=lp(cam.x,cl((x0+x1)/2,250,G.s.W-250),.08);cam.y=lp(cam.y,(y0+y1)/2-30+(W<700&&H>W?-20:(TOQ()?-.02:-.085)*H/cam.z),.12);if(G.len>0&&G.foco){cam.z=lp(cam.z,Math.min(1.7,z*1.55),.1);cam.x=lp(cam.x,G.foco.x,.12);cam.y=lp(cam.y,G.foco.y,.1)}}
function txt(s,x,y,z,c='#fff3d6',al='left',o=5){g.font=z+'px "Lilita One",Impact,sans-serif';g.textAlign=al;if(o){g.lineWidth=o;g.lineJoin='round';g.strokeStyle='#080b24';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)}
const RQ=1.5,por={},full=(id,q=2,tr=TJ[id]||0)=>por[id+q+tr]||(por[id+q+tr]=render(id,idle(30),30,{tr},null,q));
/* recorte do rosto */
const HEAD=id=>RIG[id]?[OX+(RIG[id].c[0]-RIG[id].j[1][0])*RIG[id].z/RIG[id].h-33,OY-(RIG[id].h-RIG[id].c[1])*RIG[id].z/RIG[id].h-29,66]:id=='cora'?[122,38,76]:id=='sucata'||id=='zeca'?[122,58,62]:id=='tatu'||id=='capivara'?[124,52,76]:['cartola','chef','coroa','aba','viajante','dupla','trono','lua2','plumas'].includes(CH[id].hat)?[116,46,76]:id=='helice'||id=='cosmonina'?[116,48,74]:[120,56,64];
function hud(){const n=G.P.length,m=10+INS,w=n==2?Math.min(390,W/2-54):Math.min(240,(W-m*2-24)/(W<700?2:4));
  G.P.forEach((f,i)=>{const two=n>2&&W<700,right=n==2&&i==1,x=n==2?(right?W-m-w:m):n==3&&!two?(i?W-m-w*(3-i)-(2-i)*12:m):two?m+(i%2)*(w+20):m+i*(W-m*2-w)/3;VI.painel(g,G,f,i,x,two?10+(i>>1)*74:10,w,right,n>2)});
  const top=n>2&&W<700?196:n>2?104:42;VI.tempo(g,G,W/2,top);
  G.P.forEach((f,i)=>VI.combo(g,G,W,n>2?(W<700?272:150)+(i>>1)*70:128,i,f));
  if(G.cp&&!G.over)txt(CP.linha(G),W/2,TOQ()?PBY:top+54,18,'#ffe9a3','center',5);
  if(G.mode=='treino'){const f=G.P[0];txt('Maior combo '+f.maxC+'   Maior dano '+Math.round(f.maxD),W/2,TOQ()?PBY:H-22,21,'#fff3d6','center')}
  if(G.ultT>0){const f=G.ultF,k=Math.min(1,(46-G.ultT)/9),c=TYPE[D(f).t].c,y=H*.4;g.fillStyle='#080b24b0';g.fillRect(0,0,W,H);g.save();g.translate(0,y);g.transform(1,-.08,0,1,0,W*.04);g.fillStyle=c;g.fillRect(0,-86,W*k,172);g.fillStyle='#fff3d6';g.fillRect(0,-92,W*k,8);g.fillRect(0,84,W*k,8);g.save();g.beginPath();g.rect(0,-84,W*k,168);g.clip();g.drawImage(full(f.slots[f.si].id,2.5,S(f).tr||0),lp(-600,-W*.14,k),-265,960,800);g.restore();const z=Math.min(58,W/12);txt(D(f).un,W*.93-(1-k)*-300,z*.3,z,'#fff3d6','right',10);g.restore()}
  if(G.evN&&G.evT<=70&&!G.over&&tick%16<11){const y=TOQ()?PBY+34:top+112;txt('⚠ '+G.evN,W/2,y,24,'#ff9a5a','center',7)}
  if(G.intro>0&&!demo)VI.abertura(g,G,W,H,G.tag);
  if(G.over){const v=G.cp?G.cp.res>0:G.mode=='dois'||G.mode=='confusao'||!G.P[0].out;VI.final(g,G.cp?(v?'Vitória!':'Derrota'):G.time<=0?'Tempo!':'Acabou!',W,H,G.over,v)}}
let fxc=document.createElement('canvas'),fxg=fxc.getContext('2d');
/* em pé sobra muita tela embaixo: a base dos blocos desce até sumir no escuro */
function base(){if(H<=W)return;const [c,d]=SCENES[G.stage].plat;for(const p of G.pl)if(p.s){const y=p.y+p.h-6;g.fillStyle=OUT;g.fillRect(p.x-3,y,p.w+6,3000);g.fillStyle=d;g.fillRect(p.x,y,p.w,3000);const q=g.createLinearGradient(0,y,0,y+900);q.addColorStop(0,'#0a0c2a55');q.addColorStop(1,'#0a0c2aee');g.fillStyle=q;g.fillRect(p.x,y,p.w,3000)}}
function draw(){g.setTransform(DPR,0,0,DPR,0,0);bgC.low=LOW;backdrop(g,G.stage,W,H,cam,G.s.W,tick,calm);if(G.cli==7)EC.sol(g,W,H,tick,calm);const cy=W<700&&H>W?.42:.56,q=calm?0:shake,ox=(R()-.5)*q,oy=(R()-.5)*q;g.save();g.translate(W/2+ox,H*cy+oy);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);
  base();if(G.stage==2){for(const p of G.pl)if(p.boat)platform(g,p,2,tick);Pg(g,'#1c4a86',[-1500,632],[4000,632],[4000,2200],[-1500,2200]);for(let r=0;r<9;r++)for(let i=0;i<34;i++)B(g,r%3==0?'#8ec4e8':r%3==1?'#2f6aa8':'#f0b0a0',-900+rnd(r*40+i)*3600+Math.sin(tick*.03+i+r)*18,634+r*r*7+r*9,40+rnd(i+r)*50,4);for(const p of G.pl)if(!p.boat)platform(g,p,2,tick)}else for(const p of G.pl)platform(g,p,G.stage,tick);
  if(G.cli>1){g.restore();MA.ceu(g,G,W,H,tick,calm);g.save();g.translate(W/2+ox,H*cy+oy);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y)}
  if(G.cp?.meta)EC.mundo(g,G,tick);QD.mundo(g,G);G.it.forEach(item);DN.mundo(g,G,tick);const back=['doily','cactus','wave','pillar','wind','geyser','gate','spike','sarcofago','portao','solNegro','avalanche','nilo','luaT','olhoS','javali','copo','redem','renda','ventil','tambor','cristalG','florG','sonho','carroA','colhe','arvore','serpF','caixaM','coluna'];
  g.restore();
  // efeitos em baixa resolução, ampliados sem suavizar
  const fw=Math.ceil(W/1.5),fh=Math.ceil(H/1.5);if(fxc.width!=fw||fxc.height!=fh){fxc.width=fw;fxc.height=fh}
  const pass=fn=>{const m=g;fxg.setTransform(1,0,0,1,0,0);fxg.clearRect(0,0,fw,fh);fxg.scale(fw/W,fh/H);fxg.translate(W/2+ox,H*cy+oy);fxg.scale(cam.z,cam.z);fxg.translate(-cam.x,-cam.y);g=fxg;fn();g=m;g.imageSmoothingEnabled=false;g.drawImage(fxc,0,0,W,H)};
  const bk=G.pr.filter(p=>p.tras||back.includes(p.k)).sort((a,b)=>(b.k=='noite')-(a.k=='noite')),fr=G.pr.filter(p=>!p.tras&&!back.includes(p.k)),im=G.fx.filter(f=>f.k!='txt');{const z=cam.z;VI.foco(g,G,W,H,(x,y)=>[W/2+ox+(x-cam.x)*z,H*cy+oy+(y-cam.y)*z])}if(!LOW&&(G.pr.length||im.length)){g.save();g.translate(W/2+ox,H*cy+oy);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);g.imageSmoothingEnabled=true;VI.luzes(g,G);g.restore()}if(bk.length)pass(()=>bk.forEach(drawP));
  g.save();g.translate(W/2+ox,H*cy+oy);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);G.P.slice().sort((a,b)=>(a.st=='atk')-(b.st=='atk')).forEach(drawF);if(G.cp?.casca)EC.casca(g,G,tick);if(!calm)ambient(g,G.stage,tick,G.s.W);g.restore();foreground(g,G.stage,W,H,cam,G.s.W,cy,LOW);MA.frente(g,G,W,H,tick,cam,LOW);
  if(fr.length||im.length)pass(()=>{for(const p of G.pr){if(!LOW)VI.rastro(g,p);EF.cometa(g,p)}fr.forEach(drawP);im.forEach(drawFx)});if(G.cp?.regra=='escuro')EC.escuro(g,G,W,H,cam,cy);if(G.cp?.meta)EC.seta(g,G,W,H,cam,cy);
  g.save();g.translate(W/2+ox,H*cy+oy);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);for(const f of G.fx)if(f.k=='txt')drawFx(f);g.restore();QD.tela(g,G,W,H);if(!demo)hud()}
function size(){const w=innerWidth||960,h=innerHeight||540,d=Math.min(2,devicePixelRatio||1);W=cl(w/h*560,600,1300);H=W*h/w;cv.width=w*d;cv.height=h*d;DPR=cv.width/W}
addEventListener('resize',()=>{size();if(G)posPausa()});size();
let last=0,acc=0,slow=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(60,t-last);last=t;if(!LOW&&!paused&&!(demo&&solid())){slow=dt>26?slow+(dt>45?3:1):Math.max(0,slow-2);if(slow>70)LOW=1}if(demo&&solid())return;if(!paused){acc+=dt;/* câmera lenta: cada passo gasta mais tempo */for(let q;acc>=(q=G.len>0?36:16.6);acc-=q){if(G.len>0)G.len--;step1();upFx();camera()}music()}draw()}
const solid=()=>!!document.querySelector('.scr.solid.on');

/* ---------- Telas ---------- */
const TOQ=()=>document.body.classList.contains('tc');let INS=0,PBY=0;
const vib=n=>{if(OP.vib&&!demo&&TOQ())try{navigator.vibrate?.(n)}catch(e){}};
function posPausa(){const n4=G&&G.P.length>2,k=innerWidth/W,b=$('pb');INS=TOQ()?(parseFloat(getComputedStyle($('seg')).paddingLeft)||0)/k:0;const top=n4?(W<700?196:104):42,vao=n4?W/2:W/2-10-INS-Math.min(390,W/2-54),lado=vao*k>34*k+64;b.style.left=lado?`calc(50% + ${34*k+34}px)`:'50%';b.style.top=(lado?top*k-22:(top+32)*k+4)+'px';PBY=lado?top+58:top+32+64/k}
function show(id){for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',s.id==id);document.body.classList.toggle('playing',!id);posPausa();
  if(id&&!['pause','res','cres'].includes(id)&&!demo){demo=true;tor=false;DN.on=false;CP.sai();newGame('duelo',cfg.stage,1)}
  ({torneio,torre:()=>DN.torre(),hoje:()=>DN.hoje(),banca,setup(){arenas();vsLine()},title:CP.menu,campanha:()=>CP.mapa(),brief:CP.brief,loja:CP.loja,conq:CP.conq,ajustes,pause(){$('pAlvo').innerHTML=CP.M?CP.alvos():DN.pausa();$('pSai').textContent=CP.M?'Sair para o mapa':DN.on?'Sair para a Torre':'Sair para o menu';$('pSai').dataset.go=CP.M?'campanha':DN.on?'torre':'title'}})[id]?.();
  if(id&&$(id))$(id).scrollTop=0;MN.fundo(id);if(id=='title')heroi(1);if(!id)TQ.monta()}
function comeca(){audio();demo=false;for(const k in K)delete K[k];TQ.solta();telaCheia();document.activeElement?.blur()}
function telaCheia(){if(!OP.cheia||!TOQ()||document.fullscreenElement)return;const e=document.documentElement;try{e.requestFullscreen?.({navigationUI:'hide'})?.then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{})}catch(x){}
  if(innerHeight>innerWidth&&!load('deitado',0)){save('deitado',1);CP.aviso('Deite o celular','A arena aparece maior na horizontal.','↻')}}
function play(){if(CP.M){CP.lutar();return}if(tor){torFight();return}if(DN.on){DN.luta();return}for(const w of cfg.mode=='dois'?[0,1]:[0])if(!decks[w].some(b=>crate(b.c).k=='f')){who=w;show('banca');$('msg').textContent='Coloque pelo menos um lutador na banca.';return}
  comeca();newGame(cfg.mode,cfg.stage,cfg.diff);show(null)}
function pause(v){paused=v;show(v?'pause':null)}
function finish(){G.fim=1;if(demo){newGame('duelo',cfg.stage,1);return}if(G.cp){CP.fim(G);return}
  if(G.mode=='torneio'){const q=G.P.map(f=>f.out?0:Math.max(0,S(f).hp)/S(f).max);CP.conta(G,q[0]>q[1]);torEnd(q[0]>q[1]);CP.confere();return}
  const P=G.P,left=f=>f.slots.reduce((a,s)=>a+Math.max(0,s.hp)/s.max,0),sc=f=>G.mode=='confusao'?f.kos*1e4+f.dealt:left(f)*1e4,o=P.slice().sort((a,b)=>sc(b)-sc(a)),tie=sc(o[0])==sc(o[1]),nm=f=>f.i&&f.ctrl=='cpu'?'CPU '+f.i:'Jogador '+(f.i+1),w=o[0];if(G.mode=='torre'){DN.fim(G,!tie&&w.i==0);return}if(G.mode!='treino'&&G.mode!='dois')CP.conta(G,!tie&&w.i==0);
  $('rT').textContent=tie?'Empate!':w.i&&w.ctrl=='cpu'?'Sua banca caiu':G.mode=='dois'?nm(w)+' venceu!':'Você venceu!';
  const duo=G.mode=='dois'||G.mode=='treino',ve=tie?P[0]:duo||w.i==0?w:P[0],perdeu=!tie&&!duo&&w.i!=0;$('rP').innerHTML=MN.podio(S(ve).id,perdeu?'per':tie?'emp':'',S(ve).tr||0);$('res').querySelector('.cx').classList.toggle('per',perdeu);
  $('rS').innerHTML=(duo?'':DN.resumo(G,!tie&&w.i==0))+`<div class="tab"><i></i><i></i><span>${ic('caveira','p')}<b>Nocautes</b></span><span>${ic('explosao','p')}<b>Dano</b></span><span>${ic('chama3','p')}<b>Combo</b></span>`+o.map(f=>`${MN.ret(S(f).id,'q',S(f).tr||0)}<p><b>${D(f).n}</b><small>${nm(f)}</small></p><span>${f.kos}</span><span>${Math.round(f.dealt)}</span><span>${f.maxC}</span>`).join('')+'</div>';show('res')}

/* ---------- Torneio dos Deuses ---------- */
const BEN={hidromel:['Hidromel','+18% de vida',s=>{s.max=Math.round(s.max*1.18);s.hp=s.max}],runa:['Runa da vitória','+12% de dano',s=>{s.dm*=1.12}],vento:['Vento do deserto','+9% de velocidade',s=>{s.sp*=1.09}],
 olho:['Olho desperto','Começa com 60 de energia, que enche 25% mais rápido',(s,f)=>{s.en*=1.25;f.energy=Math.max(f.energy,60)}],maca:['Maçã dourada','Recupera vida aos poucos',(s,f)=>{f.regen=(f.regen||0)+.012}],
 escaravelho:['Escaravelho','Começa protegido por 5 segundos',(s,f)=>{f.shield+=300}],pluma:['Coração leve','−12% de dano recebido',s=>{s.df*=.88}],sede:['Sede de batalha','Cura 12% do dano que você causa',(s,f)=>{f.leech=(f.leech||0)+.12}]};
let tor=false,TR=load('tor',null),venc=load('venc',{}),tSide='nord',tMe='odin';
const DEU=o=>Object.keys(DEUS).filter(i=>FI[i].o==o),CHF={nord:'apofis',egit:'fenrir'},LADO={nord:'Nórdicos',egit:'Egípcios'};
if(TR&&!(FI[TR.me]&&TR.ops?.every(i=>FI[i])&&TR.ben?.every(b=>BEN[b])))TR=null;
const sTR=()=>save('tor',TR),mist=a=>a.map(v=>[R(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
function torStart(){TR={me:tMe,side:tSide,ops:[...mist(DEU(tSide=='nord'?'egit':'nord')),CHF[tSide]],r:0,ben:[],ch:3,pick:null,fim:0};sTR();torneio()}
function torFight(){if(!TR||TR.pick||TR.fim)return;comeca();tor=true;const op=TR.ops[TR.r],b=!!FI[op].boss;newGame('torneio',b?(op=='apofis'?7:6):6+TR.r%2,cl(cfg.diff-1+(TR.r>1)+(TR.r>4),0,2));show(null)}
/* prepara os dois lutadores da luta */
function torSet(){const [f,v]=G.P,op=TR.ops[TR.r];for(const q of[f,v]){const s=q.slots[0];s.max=s.hp=Math.round(s.max*1.3)}
  for(const b of TR.ben)BEN[b][2](f.slots[0],f);v.slots[0].dm*=.92+TR.r*.03;if(FI[op].boss){v.big=1;const s=v.slots[0];s.max=s.hp=Math.round(s.max*1.55);v.energy=60}G.tag=FI[op].boss?'Chefe final':'Luta '+(TR.r+1)+' de '+TR.ops.length}
function torEnd(win){tor=false;if(win){TR.r++;TR.msg='Vitória! '+FI[TR.ops[TR.r-1]].n+' caiu.';if(TR.r>=TR.ops.length){TR.fim=1;(venc[TR.me]=1);venc[TR.ops[TR.r-1]]=1;save('venc',venc);libera()}else TR.pick=mist(Object.keys(BEN)).slice(0,3)}
  else{TR.ch--;TR.msg=TR.ch>0?FI[TR.ops[TR.r]].n+' levou a melhor. Tente de novo.':'';if(TR.ch<=0)TR.fim=-1}sTR();show('torneio')}
function libera(){for(const i in CHEFES)if(venc[i]&&!IDS.includes(i))IDS.push(i)}libera();
const IBEN={hidromel:'coracao',runa:'punho',vento:'bota',olho:'raio',maca:'mais',escaravelho:'escudo',pluma:'diamante',sede:'morcego',banquete:'coxinha',asa:'seta',trovao:'centelha',pavio:'chama2',furia:'chama3',amigo:'sino',mira:'barril'};
function torneio(){const T=$('tor');
  if(TR&&TR.fim){const w=TR.fim>0,u=TR.ops[6];T.innerHTML=`<div class="fim pl ${w?'win':''}">${MN.podio(TR.me,w?'':'per')}<div><h2>${w?FI[TR.me].n+' venceu o torneio!':'Fim da jornada'}</h2><p>${w?`Sete rivais caíram. ${FI[u].n} agora está na galeria e pode entrar na sua banca.`:`${FI[TR.me].n} venceu ${TR.r} de ${TR.ops.length} lutas. As chances acabaram.`}</p>${w?`<div class="row">${TR.ops.map(i=>MN.ret(i,'q')).join('')}</div>`:''}<button class="go" data-t="novo">Novo torneio</button></div></div>`;return}
  if(TR){const op=TR.ops[TR.r],nb={};for(const b of TR.ben)nb[b]=(nb[b]||0)+1;T.innerHTML=`${TR.msg?`<p class="faixinha" role="status">${TR.msg}</p>`:''}<ol class="esc">${TR.ops.map((o,i)=>`<li class="${i<TR.r?'ok':i==TR.r?'agora':''}">${FI[o].boss&&i>TR.r?`<span class="chip mist">${ic('caveira')}</span>`:MN.ret(o)}<span>${FI[o].boss&&i>TR.r?'Chefe final':FI[o].n}</span></li>`).join('')}</ol>`+
   (TR.pick?`<div class="pl"><h3>${ic('estrela','p')}Escolha uma bênção</h3><div class="modes ben">${TR.pick.map(b=>`<button data-b="${b}">${ic(IBEN[b])}<span><b>${BEN[b][0]}</b><small>${BEN[b][1]}</small></span></button>`).join('')}</div></div>`:
   `${MN.duelo([TR.me],[op])}<p>${FI[op].d} Especial: ${FI[op].sn}. Super: ${FI[op].un}.</p>`)+
   `<div class="pl estd"><div><h3>Chances</h3><div class="vidas" aria-label="${TR.ch} de 3">${[0,1,2].map(i=>ic('coracao',i<TR.ch?'':'off')).join('')}</div></div><div><h3>Bênçãos</h3><div class="row">${Object.keys(nb).map(b=>`<span class="bn" title="${BEN[b][1]}">${ic(IBEN[b],'p')}${BEN[b][0]}${nb[b]>1?' ×'+nb[b]:''}</span>`).join('')||'<p>Nenhuma ainda. Cada vitória dá uma.</p>'}</div></div></div><div class="row">${TR.pick?'':`<button class="go" data-t="luta">${ic('luvas')}Lutar</button>`}<button data-t="novo" class="noite">Desistir e recomeçar</button></div>`;return}
  const d=FI[tMe];T.innerHTML=`<p>Escolha um deus e enfrente os seis do outro lado, um por um. Depois vem o chefe. Cada vitória dá uma bênção, e você tem três chances.</p><div class="esco"><div class="lados">${['nord','egit'].map(o=>`<div class="pl"><h3>${ic(o=='nord'?'raio':'sol','p')}${LADO[o]}</h3><div class="seis">${DEU(o).map(i=>`<button class="chip ${FI[i].t}" data-d="${i}" aria-pressed="${tMe==i}" aria-label="${FI[i].n}">${venc[i]?`<em title="Já venceu o torneio">${ic('coroa','p')}</em>`:''}<img alt="" src="${face(i)}"></button>`).join('')}</div></div>`).join('')}</div>
  <div class="fim pl">${MN.podio(tMe)}<div><p>${d.d}</p>${MN.golpes([['raio',d.sn,d.sd],['explosao',d.un,d.ud],['estrela',fimDe(tMe)[0],'Fecha a sequência leve, leve, forte.']])}<button class="go" data-t="ir">Começar com ${d.n}</button></div></div></div>`}
$('torneio').addEventListener('click',e=>{const q=e.target.closest('[data-t],[data-d],[data-b]');if(!q)return;const s=q.dataset;if(s.d){tMe=s.d;tSide=FI[s.d].o;torneio()}else if(s.b){if(!TR?.pick)return;TR.ben.push(s.b);TR.pick=null;TR.msg=BEN[s.b][0]+' é sua.';sTR();sfx('pick');torneio()}else if(s.t=='ir')torStart();else if(s.t=='luta')torFight();else{TR=null;sTR();torneio()}});
const thC=[];let thOn=0,thP=null;function thumbs(p){if(p!=null&&!thC[p])thP=p;for(const e of document.querySelectorAll('img[data-th]')){const u=thC[e.dataset.th];if(u&&e.src!=u)e.src=u}if(thOn)return;const i=thP??(document.querySelector('.scr.on img[data-th]')?ST.findIndex((_,k)=>!thC[k]):-1);if(i<0)return;thP=null;thOn=1;setTimeout(()=>{const c=document.createElement('canvas');RS=4;bgC.st=-1;c.width=480;c.height=270;const q=c.getContext('2d');q.scale(.4,.4);const cm={x:ST[i].W/2,y:400,z:.72};backdrop(q,i,1200,675,cm,ST[i].W,0,true);q.translate(600,378);q.scale(.72,.72);q.translate(-cm.x,-cm.y);for(const p of linkP(ST[i].p()))platform(q,{h:16,ox:p.x,oy:p.y,...p},i,0);RS=1.5;bgC.st=-1;thC[i]=c.toDataURL('image/jpeg',.88);MN.mini(i,c);thOn=0;thumbs()},30)}
function vsLine(){const L=decks[0].map(b=>crate(b.c)).filter(c=>c.k=='f');$('vs').innerHTML=L.length?'<b>Sua banca</b>'+L.map(c=>MN.ret(c.id)).join(''):'<p>Sua banca está vazia.</p>'}
/* mantém o foco do teclado ao redesenhar uma lista */
const refaz=(e,h,a='v')=>{const f=e.contains(document.activeElement)?document.activeElement.dataset[a]:null;e.innerHTML=h;if(f!=null)e.querySelector(`[data-${a}="${f}"]`)?.focus({preventScroll:true})};
const opt=(el,arr,key)=>{const r=()=>{refaz($(el),arr.map(([v,n,d,i])=>`<button data-v="${v}" aria-pressed="${cfg[key]==v}">${ic(i)}<span><b>${n}</b>${d?`<small>${d}</small>`:''}</span></button>`).join(''));if(key=='regra')$('dRegra').textContent=REGRAS[cfg.regra][2]};r();$(el).onclick=e=>{const b=e.target.closest('button');if(!b)return;cfg[key]=key=='mode'?b.dataset.v:+b.dataset.v;save('cfg',cfg);uis('pick');r()}};
function arenas(){const i=cfg.stage;$('cena').innerHTML=`<img alt="" data-th="${i}"><div><h2>${ST[i].n}</h2><p>${ST[i].d}</p></div>`;refaz($('mStages'),ST.map((s,k)=>`<button class="chip" data-v="${k}" aria-pressed="${i==k}" aria-label="${s.n}" title="${s.n}"><img alt="" data-th="${k}"></button>`).join('')+`<button class="chip sorte" data-v="-1">${ic('dado','m')}<span>Sortear</span></button>`);thumbs(i)}
$('mStages').onclick=e=>{const b=e.target.closest('button');if(!b)return;let v=+b.dataset.v;if(v<0)do v=R()*ST.length|0;while(v==cfg.stage);cfg.stage=v;save('cfg',cfg);uis('pick');arenas();MN.fundo('setup')};
const IREG=['espadas','lua','bota','seta','morcego','raio','bomba','vidro','dado'];
function monta(){opt('mModes',[['duelo','Duelo','Seu time contra a máquina','luvas'],['dois','Dois jogadores','No mesmo teclado ou controles','dupla'],['confusao','Confusão','Quatro lutadores, 90 segundos','explosao'],['treino','Treino','Saco de pancada e energia livre','alvo']],'mode');
opt('mClima',[[0,'Sortear','','dado'],[1,'Limpo','','sol'],[2,'Noite','','lua'],[3,'Chuva','','chuva'],[4,'Neve','','floco'],[5,'Névoa','','nevoa'],[6,'Tarde','','poente']],'clima');opt('mRegra',REGRAS.map((r,i)=>[i,r[1],'',IREG[i]]),'regra');opt('mDiff',[[0,'Tranquila','','chama1'],[1,'Esperta','','chama2'],[2,'Braba','','chama3']],'diff')}
const teclas=()=>{$('keys').innerHTML=['<b>Ação</b><b>Jogador 1</b><b>Jogador 2</b>',...[['Andar','A e D','Setas ← →'],['Pular','W','Seta ↑'],['Defender','S (segurar)','Seta ↓'],['Aparar','S na hora do golpe','↓ na hora do golpe'],['Esquiva perfeita','Correr através do golpe','Correr através do golpe'],['Descer da plataforma','S + W','↓ + ↑'],['Golpe leve','J','N ou Num 1'],['Golpe forte','K','M ou Num 2'],['Especial','L','vírgula ou Num 3'],['Especial para cima','W + L','↑ + especial'],['Técnica','S + L','↓ + especial'],['Golpe em dupla (acertando)','O','B ou Num 6'],['Provocar (+8 energia)','T','G'],['Super (barra cheia)','I','ponto ou Num 5'],['Chamar ajudante','U','H ou Num 4'],['Trocar lutador','O','B ou Num 6'],['Rasteira','S + J','↓ + leve'],['Correr','Espaço','barra ou Num 0'],['Pausar','P','P']].map(r=>r.map((c,i)=>`<span>${i?MN.tecla(c):c}</span>`).join(''))].join('');};
/* banca */
let who=0,sel=null,rot=0;const icon={};function ico(k,id,tr=k=='f'&&TJ[id]||0){const n=k+id+tr;if(icon[n])return icon[n];if(k=='f'){const c=document.createElement('canvas');c.width=300;c.height=330;c.getContext('2d').drawImage(full(id,2,tr),150,90,300,330,0,0,300,330);return icon[n]=c.toDataURL()};
  const c=document.createElement('canvas');c.width=c.height=120;const o=g0(c);if(k=='s'){sh(o,'#dff6f8',()=>o.roundRect(32,34,56,72,12),5);o.fillStyle=SP[id].c;o.fillRect(37,58,46,43);sh(o,'#8c5736',()=>o.roundRect(28,18,64,22,6),5)}
  else if(id=='cafe'){sh(o,'#fff3d6',()=>{o.moveTo(24,44);o.lineTo(84,44);o.quadraticCurveTo(82,98,54,98);o.quadraticCurveTo(26,98,24,44)},5);sh(o,'#40210f',()=>ell(o,54,46,28,8),3);o.lineWidth=7;o.strokeStyle=OUT;o.beginPath();o.arc(87,62,13,-1.5,1.7);o.stroke();o.strokeStyle='#fff3d6';for(const x of[44,64]){o.beginPath();o.moveTo(x,34);o.quadraticCurveTo(x+9,24,x,12);o.stroke()}}
  else{withCtx(o,()=>{o.translate(60,id=='sombra'?66:64);if(id=='sombra'){limb(o,0,0,0,20,0,42,5,'#b97a3f');umb(0,0,48)}else{const s={carro:.85,gato:1.05,tambor:.62,corvo:1.3,jaca:.95,abelha:2.2,pipoca:1.05,sino:.85,relogio:1.15,bode:1,polvo:.85,drone:1.3,tartaruga:1.3,dragao:.5}[id]||1.5;if(id=='dragao')o.translate(24,0);if(id=='jaca')o.translate(6,8);if(id=='polvo')o.translate(0,8);o.scale(s,s);drawP({k:id,x:0,y:0,dir:1,age:4,life:99,r:20})}})}
  return icon[n]=c.toDataURL()}
const g0=c=>c.getContext('2d');
function banca(){const d=decks[who];refaz($('who'),[0,1].map(i=>`<button data-w="${i}" aria-pressed="${who==i}">Banca do jogador ${i+1}</button>`).join(''),'w');
  let h='';for(let i=0;i<20;i++)h+=`<button class="cell" data-c="${i}" aria-label="Linha ${(i/5|0)+1}, coluna ${i%5+1}"></button>`;
  h+=d.map((b,i)=>{const c=crate(b.c),q=dim(b),n=c.k=='f'?FI[c.id].n:c.k=='h'?HE[c.id].n:SP[c.id].n;return`<div class="box ${c.k=='f'?FI[c.id].t:''} k${c.k}" data-b="${i}" title="Tirar ${n}" style="left:${b.x*20}%;top:${b.y*25}%;width:${q.w*20}%;height:${q.h*25}%"><div><img alt="" src="${ico(c.k,c.id)}">${c.k=='s'?'':`<b>${n}</b>`}</div></div>`}).join('');$('grid').innerHTML=h;
  const na=c=>d.some(b=>b.c==c),it=(k,id,o,n)=>`<div class="it ${na(k+'.'+id)?'tem':''}"><span class="im"><img alt="" src="${ico(k,id)}"></span><div><b class="f">${o.n}</b><p>${o.d}</p><button data-s="${k}.${id}" aria-pressed="${sel==k+'.'+id}">${n}</button></div></div>`;
  roster();
  refaz($('lH'),Object.keys(HE).filter(i=>tem('h',i)).map(i=>it('h',i,HE[i],'Pegar 2×1')).join(''),'s');refaz($('lS'),Object.keys(SP).filter(i=>tem('s',i)).map(i=>it('s',i,SP[i],'Pegar 1×1')).join(''),'s');save('decks2',decks)}
const face=(id,tr=TJ[id]||0)=>{const n='c'+id+tr;if(icon[n])return icon[n];const c=document.createElement('canvas');c.width=c.height=128;const [a,b,z]=HEAD(id);c.getContext('2d').drawImage(full(id,2,tr),a*2,b*2,z*2,z*2,0,0,128,128);return icon[n]=c.toDataURL()};
let cur=load('cur','brasa'),flt='';if(!FI[cur])cur='brasa';
function roster(){const inD=decks[who].map(b=>crate(b.c)).filter(c=>c.k=='f').map(c=>c.id);
  refaz($('flt'),[['','Todos'],...Object.keys(TYPE).map(k=>[k,ic(k,'p')+TYPE[k].n]),['nord','Nórdicos'],['egit','Egípcios'],...(IDS.some(i=>FI[i].novo)?[['novo','Da campanha']]:[])].map(([k,n])=>`<button data-f="${k}" aria-pressed="${flt==k}">${n}</button>`).join(''),'f');
  refaz($('lF'),IDS.filter(i=>!flt||FI[i].t==flt||FI[i].o==flt||flt=='novo'&&FI[i].novo).map(i=>`<button class="chip ${FI[i].t}" data-p="${i}" aria-pressed="${cur==i}" aria-label="${FI[i].n}${inD.includes(i)?', na banca':''}" title="${FI[i].n}">${inD.includes(i)?`<em>${ic('certo','p')}</em>`:''}<img alt="" src="${face(i)}"></button>`).join(''),'p');
  const d=FI[cur],bar=(n,v)=>`<span>${n}</span><b class="bar seg"><u style="width:${Math.round(cl(v,.1,1)*10)*10}%"></u></b>`,b=TYPE[d.t].beats,tc=MA.nomeTec(cur,d.t);
  $('dN').textContent=d.n;$('dT').innerHTML=`${MN.tipo(d.t)}<span>vence ${TYPE[b].n}</span>`;$('dD').textContent=d.d;$('det').className='pl '+d.t;
  $('dG').innerHTML=MN.golpes([['raio',d.sn,d.sd,'Especial'],['pergaminho',tc[0],tc[1],'Técnica: baixo + especial'],['explosao',d.un,d.ud,'Super'],['estrela',fimDe(cur)[0],'','Final: leve, leve, forte']]);
  $('dB').innerHTML=bar('Vida',(d.hp-70)/65)+bar('Força',(d.dm-.8)/.5)+bar('Velocidade',(d.sp-.7)/.65)+bar('Alcance',(d.re-38)/34);
  refaz($('dV'),'<h3>Trajes</h3>'+TRAJES.map((n,i)=>{const o=!i||CP.dono['t.'+cur+'.'+i];return`<button class="trj ${o?'':'trava'}" data-tr="${i}" aria-pressed="${(TJ[cur]||0)==i}"><span class="chip ${d.t}"><img alt="" src="${face(cur,i)}">${o?'':`<em>${ic('cadeado','p')}</em>`}</span><small>${o||i==5?n:'25 fichas'}</small></button>`}).join(''),'tr');
  refaz($('dA'),['p.','g.'].map((k,i)=>`<button data-s="${k+cur}" ${i?'':'class="go"'} aria-pressed="${sel==k+cur}">${i?'Pegar 3×2 (mais forte)':'Pegar 2×2'}</button>`).join(''),'s')}
/* o primeiro da banca respira no menu inicial */
let hvC=null,hvP=null,hvT=0;function heroi(z){const c=$('hv');if(!c)return;if(z){hvP=null;hvT=0}const id=c.dataset.id,tr=TJ[id]||0,f={anim:hvT*3,st:'free',gr:{dx:0},vx:0,vy:0,dash:0,t:0},m=hvT%150;if(m>105&&m<117){f.st='atk';f.atk='l2';f.t=(m-105)*2}else if(m>=117&&m<132){f.st='atk';f.atk='hv';f.t=(m-117)*2.4}hvT++;
  hvP=hvP?mix(hvP,poseOf(f),.45):poseOf(f);hvC=render(id,hvP,f.anim,{sw:0,tr,qd:quadro(f,AT)},hvC,2);const q=c.getContext('2d');q.clearRect(0,0,c.width,c.height);q.drawImage(hvC,60,60,480,360,0,0,480,360)}
setInterval(()=>{if(!calm&&!LOW&&!document.hidden&&(innerWidth>820||innerHeight<=480)&&$('title').classList.contains('on'))heroi()},66);
/* prévia animada: parado, golpe, corrida */
let pvC=null,pvT=0,pvP=null;setInterval(()=>{if(!$('banca').classList.contains('on'))return;pvT++;const m=pvT%170,f={anim:pvT*2,st:'free',gr:{dx:0},vx:0,vy:0,dash:0,t:0};if(m>70&&m<92){f.st='atk';f.atk='l2';f.t=(m-70)}else if(m>=92&&m<120){f.st='atk';f.atk='hv';f.t=(m-92)*1.4}else if(m>=130&&m<165)f.vx=5;
  pvP=mix(pvP,poseOf(f),.4);pvC=render(cur,pvP,f.anim,{sw:f.vx?.7:0,tr:TJ[cur]||0,qd:quadro(f,AT)},pvC,2);const c=$('pv'),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.clearRect(0,0,c.width,c.height);q.drawImage(pvC,50,40,500,390,0,0,500,390)},33);
const AJUDA='Escolha um caixote e toque na grade para encaixar. Toque num caixote encaixado para tirar.',say2=s=>$('msg').textContent=s,at=i=>({c:sel,x:i%5,y:i/5|0,r:rot});
$('banca').addEventListener('click',e=>{const q=e.target.closest('[data-tr],[data-w],[data-s],[data-c],[data-b],[data-p],[data-f]');if(!q)return;const s=q.dataset,d=decks[who];
  if(s.tr!=null){const i=+s.tr;if(i&&!CP.dono['t.'+cur+'.'+i]&&!CP.compraTraje(cur,i))return;TJ[cur]=i;save('trajes',TJ);uis('pick');banca();return}
  if(s.p){cur=s.p;save('cur',cur);roster();if(innerWidth<760)$('det').scrollIntoView({block:'start'});return}if(s.f!=null){flt=s.f;roster();return}
  if(s.w!=null){who=+s.w;say2(AJUDA)}
  else if(s.s){sel=sel==s.s?null:s.s;rot=0;say2(sel?'Agora toque na grade, no canto de cima, à esquerda, do lugar que você quer.':AJUDA)}
  else if(s.b!=null){d.splice(+s.b,1);say2('Caixote retirado.')}
  else if(!sel){say2('Primeiro escolha um caixote na lista.');return}
  else{const b=at(+s.c),c=crate(sel),cn=k=>d.filter(o=>crate(o.c).k==k).length;
    if(c.k!='s'&&d.some(o=>{const z=crate(o.c);return z.k==c.k&&z.id==c.id}))say2('Esse já está na banca.');
    else if(c.k!='s'&&cn(c.k)>=3)say2('O limite é de três.');
    else if(!fits(d,b))say2('Não cabe aí. Tente outro lugar ou gire.');
    else{d.push(b);sel=null;say2('Encaixado!');uis('pick')}}
  banca()});
$('grid').addEventListener('pointerover',e=>{const c=e.target.dataset?.c;for(const x of $('grid').querySelectorAll('.cell'))x.classList.remove('ok','no');if(c==null||!sel)return;const b=at(+c),q=dim(b),ok=fits(decks[who],b);for(let i=0;i<q.w;i++)for(let j=0;j<q.h;j++)if(b.x+i<5&&b.y+j<4)$('grid').children[(b.y+j)*5+b.x+i].classList.add(ok?'ok':'no')});
$('rot').onclick=()=>{rot^=1;say2(sel?(rot?'Caixote em pé.':'Caixote deitado.'):'Escolha um caixote para girar.')};
$('clr').onclick=()=>{decks[who]=[];banca();say2('Banca vazia.')};
$('rnd').onclick=()=>{decks[who]=rndDeck();banca();say2('Banca sorteada.')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){paused=false;show(b.dataset.go)}});
$('start').onclick=$('again').onclick=$('re2').onclick=play;$('cont').onclick=()=>pause(false);$('pb').onclick=()=>pause(true);
MA=criaMais({shot,foe,cura,alvo,suga,amigo,hasG,sfx,say:(...a)=>say(...a),bits:(x,y,c,n)=>{for(let i=0;i<n;i++)bit(x,y,c)},pr:()=>G.pr,W:()=>G.s.W,treme:n=>{shake=Math.max(shake,n)},id:f=>S(f).id,tr:f=>S(f).tr||0,rivais:f=>G.P.filter(v=>!amigo(v,f)&&!v.out&&v.st!='dead'),
  chao:(x,y)=>{let b=null;for(const q of G.pl)if(x>q.x&&x<q.x+q.w&&q.y>=y&&(b==null||q.y<b))b=q.y;return b}});
Object.assign(MA.ajuda,(EC=criaEclipse({shot,foe,cura,cl,R,sfx,tipo:()=>CP.M?.tipo,say:(...a)=>say(...a),bits:(x,y,c,n)=>{for(let i=0;i<n;i++)bit(x,y,c)},W:()=>G.s.W,treme:n=>{shake=Math.max(shake,n)},
  chao:(x,y)=>{let b=null;for(const q of G.pl)if(x>q.x&&x<q.x+q.w&&q.y>=y&&(b==null||q.y<b))b=q.y;return b}})).ajuda);
MN=criaMenus({$,FI,TYPE,ST,ico,face,thumbs,onde:id=>id=='setup'?cfg.stage:id=='campanha'||id=='brief'?CP.cena():id=='torre'?DN.T?.st??12:id=='torneio'&&TR&&!TR.fim?(FI[TR.ops[TR.r]].boss?TR.ops[TR.r]=='apofis'?7:6:6+TR.r%2):null});MN.poe();monta();teclas();$('tri').innerHTML=['fogo','gelo','vento'].map(k=>`${MN.tipo(k)}<span>vence</span>`).join('')+MN.tipo('fogo');$('msg').textContent=AJUDA;
VI=criaVisual({ins:()=>INS,S,D,FI,TYPE,HEAD,full,PC,txt,cl,ico,R,low:()=>LOW,tick:()=>tick,calm:()=>calm});
QD=criaQueda({G:()=>G,OP,ST,SPAWN,SCENES,S,full,platform,linkP,cam,bit,mix:mixC,CP:()=>CP,demo:()=>demo,calm:()=>calm,tick:()=>tick,say:(...a)=>say(...a),sfx:k=>sfx(k),trava:(n,s=0)=>{freeze=Math.max(freeze,n);shake=Math.max(shake,s)}});
DN=criaDinamica({MN:()=>MN,IBEN,$,FI,TYPE,ST,S,D,shot,hurt,say:(...a)=>say(...a),bit,pop,sfx:k=>sfx(k),OP,cfg,save,load,ico,face,BEN,mist,show,crate,amigo,comeca,thumbs,G:()=>G,MA:()=>MA,CP:()=>CP,deck:()=>decks[0],demo:()=>demo,calm:()=>calm,trava:(n,s=0)=>{freeze=Math.max(freeze,n);shake=Math.max(shake,s)},novo:(m,s,d)=>newGame(m,s,d)});
CP=criaCampanha({MN:()=>MN,heroi:()=>heroi(1),dia:(G,w)=>DN.metas(G,w),recorde:()=>DN.rec,menu2:()=>DN.menu(),ec:EC,$,FI,TYPE,ST,IDS,HE,SP,crate,save,load,face,ico,sfx:uis,show,thumbs,venc:()=>venc,deck:()=>decks[0],dif:a=>a[cfg.diff]??1,apaga:k=>{try{localStorage.removeItem('qf.'+k)}catch(e){}},
  aBanca:m=>{who=0;show('banca');$('msg').textContent=m},luta:(st,d)=>{comeca();newGame('camp',st,d);show(null)}});
decks=decks.map(d=>d.filter(b=>{const c=crate(b.c);return c.k=='f'?IDS.includes(c.id):tem(c.k,c.id)}));if(!IDS.includes(cur))cur='brasa';
function ajustes(){const L=[['mus','Música','','nota'],['efe','Efeitos','','som'],['vib','Vibração','No celular','celular'],['eve','Eventos da arena','Carrinho, onda, meteoro e outros','bomba'],['obj','Objetos e Centelha','Caixas, barris e a estrela de energia','barril'],['queda','Chão que quebra','Cair em outra arena no meio da luta','torre'],['cheia','Tela cheia ao lutar','No celular','tela'],['canh','Botões para canhoto','No celular','mao']],F=[['zoom','Câmera (longe ou perto)',.65,1,'camera'],['tam','Tamanho dos botões',.8,1.35,'seta'],['opa','Opacidade dos botões',.35,1,'lua']];
  $('ajL').innerHTML=L.map(([k,n,d,i])=>`<label class="chv">${ic(i,'m')}<span>${n}${d?`<small>${d}</small>`:''}</span><input type="checkbox" role="switch" data-op="${k}" ${OP[k]?'checked':''}></label>`).join('')+F.map(([k,n,a,b,i])=>`<label class="fx">${ic(i,'m')}<span>${n}</span><input type="range" min="${a}" max="${b}" step=".05" value="${OP[k]}" data-op="${k}"></label>`).join('');TQ.previa()}
$('ajustes').addEventListener('input',e=>{const k=e.target.dataset.op;if(!k)return;OP[k]=e.target.type=='checkbox'?e.target.checked:+e.target.value;save('op',OP);audio();TQ.previa();if(k=='efe')uis('pick')});
let apg=0;$('apaga').onclick=e=>{if(!apg){apg=1;e.target.textContent='Toque de novo para apagar tudo';setTimeout(()=>{apg=0;e.target.textContent='Apagar meu progresso'},3500);return}CP.apaga()};
CP.menu();newGame('duelo',cfg.stage,1);requestAnimationFrame(loop);document.body.classList.add('pronto');document.fonts?.load('20px "Lilita One"').catch(()=>{});
window.QF={MN,CP,OP,show,luta:play,testaMissao(b,i,v=0){CP.poe(b,i,v);demo=false;newGame('camp',CP.BAIRROS[b].st,CP.forca(b,v));G.intro=0},get decks(){return decks},set decks(v){decks=v},cfg,get TR(){return TR},torneio,get G(){return G},step:step1,FI,AT,start,HE,get MA(){return MA},get DN(){return DN},hurt,ajuda:help,dupla,render,full,poder:(c,p)=>withCtx(c,()=>drawP(p))};
}
