'use strict';
/* Campanha, portões, estrelas, fichas, loja e conquistas.
   Tudo o que o jogador ganha fica no navegador dele (localStorage, chaves qf.*). */

/* ---------- Missões ----------
   [título, tipo, número, rivais, [alvo da 2ª estrela, alvo da 3ª estrela]]
   tipos: v vencer · t vencer em N segundos · k derrubar N rivais · q vencer sem cair
          a só ajudantes ferem · c combo de N golpes · s aguentar N segundos
   rivais: "a,b" é uma banca com dois lutadores; "a|b" são dois rivais ao mesmo tempo */
const BAIRROS=[
 {st:0,f:'Aqui todo mundo briga por ponto. Comece pelo seu.',gate:null,chefe:['brasa','Ninguém tira o meu fogo do ponto!',['vida50','super']],m:[
  ['Primeiro freguês','v',0,'zeca',['vida50','ajuda']],['Conta de três','c',3,'nino',['tempo30','super']],['Movimento de sábado','k',3,'filo|zeca',['vida50','item']]]},
 {st:1,f:'Roupa no varal, vão no meio. Olhe onde pisa.',gate:{e:4},chefe:['pipa','Se olhar para baixo, já perdeu.',['queda0','final']],m:[
  ['Sem pisar em falso','q',0,'serelepe',['vida50','tempo45']],['Entrega expressa','t',60,'motoca',['tempo35','super']],['Vizinho chato','v',0,'fole,filo',['troca0','ajuda']]]},
 {st:2,f:'A maré sobe, a maré desce, e o soco vem junto.',gate:{e:9},chefe:['boto','Dança comigo? Só não vale cair na água.',['vida50','combo6']],m:[
  ['Maré cheia','s',40,'iara|zeca',['vida50','queda0']],['Mão de obra','a',0,'poraque',['vida50','tempo60']],['Corrente elétrica','c',4,'poraque',['tempo30','final']]]},
 {st:12,f:'Sol, areia e um quiosque que ninguém quer dividir.',gate:{e:15,t:'gelo'},chefe:['momo','O carnaval só acaba quando eu mandar!',['super','queda0']],m:[
  ['Altinha','k',3,'craque|arara',['queda0','item']],['Antes do sorvete derreter','t',55,'ardida',['tempo35','vida50']],['Raspadinha dupla','v',0,'nino,capivara',['troca0','final']]]},
 {st:3,f:'A mata tem dono. E ele já viu você chegar.',gate:{e:21},chefe:['curupira','Siga as minhas pegadas. Pode confiar.',['vida50','tempo60']],m:[
  ['Dente e garra','v',0,'pintada,suma',['vida50','super']],['Galho fino','q',0,'samambaia',['tempo45','combo6']],['Noite na mata','s',45,'boitata|guara',['vida50','item']]]},
 {st:4,f:'Casa cheia. A torcida quer ver golpe bonito.',gate:{e:28},chefe:['trator','Vou passar por cima e ainda dou ré.',['final','queda0']],m:[
  ['Golaço','c',6,'craque',['tempo30','super']],['Bis','t',50,'riff',['tempo35','vida50']],['Time completo','v',0,'momo,craque,riff',['troca0','ajuda']]]},
 {st:5,f:'Vento quente, ponte velha e gente escondida na areia.',gate:{e:35,t:'vento'},chefe:['ardida','Prova. Se aguentar, eu deixo passar.',['vida50','super']],m:[
  ['Sede','s',50,'mandacaru|tatu',['vida50','queda0']],['Tiro de espinho','v',0,'mandacaru,cordel',['ajuda0','final']],['Emboscada','k',4,'tatu|guara',['vida50','item']]]},
 {st:8,f:'Três andares de silêncio. Dura pouco.',gate:{e:42},chefe:['akemi','A pétala cai. Você também.',['queda0','combo8']],m:[
  ['Um só golpe de vento','t',50,'pena',['tempo35','troca0']],['Sem sujar a escada','q',0,'sereno,vigilia',['vida50','super']],['Mãos atadas','a',0,'pena',['vida50','tempo60']]]},
 {st:9,f:'A cidade não dorme, e hoje você também não.',gate:{e:50},chefe:['sucata','Peça velha bate mais forte.',['vida50','final']],m:[
  ['Curto-circuito','c',7,'ima',['tempo30','super']],['Hora do rush','k',5,'motoca|helice',['queda0','item']],['Metal contra metal','v',0,'ima,helice,tinta',['troca0','vida50']]]},
 {st:13,f:'Ar fino, ponte de corda e um frio que quebra osso.',gate:{e:58,t:'fogo'},chefe:['geada','Fique. Vai virar parte da montanha.',['queda0','super']],m:[
  ['Nevasca','s',55,'geada|alva',['vida50','item']],['Ponte congelada','q',0,'alva,skadi',['tempo60','final']],['Descida livre','t',50,'sereno',['tempo35','vida50']]]},
 {st:10,f:'Três ilhas de pedra e muita lava entre elas.',gate:{e:66},chefe:['dandara','O Sol e eu combinamos: você não passa.',['vida50','combo8']],m:[
  ['Pavio curto','k',5,'estopim|boitata',['queda0','super']],['Com a ajuda da rua','a',0,'estopim',['vida50','tempo60']],['Panela de pressão','v',0,'boitata,ardida,estopim',['troca0','final']]]},
 {st:11,f:'Sem ar, sem chão, sem desculpa.',gate:{e:74},chefe:['cosmonina','Contagem regressiva: três, dois, um…',['queda0','final']],m:[
  ['Gravidade zero','c',8,'prisma',['tempo30','super']],['Chuva de meteoro','s',60,'cosmonina|cora',['vida50','queda0']],['Órbita baixa','t',55,'cora,prisma',['tempo45','troca0']]]},
 {st:6,f:'O salão dos nórdicos. Entre com um deus ou volte para casa.',gate:{e:82,o:'deus'},chefe:['odin','Dei um olho pela sabedoria. O que você dá?',['vida50','super']],m:[
  ['Trovão no salão','v',0,'thor,freia',['queda0','final']],['Truque de Loki','k',5,'loki|hel',['vida50','item']],['Caçada','t',60,'skadi,freia',['tempo45','troca0']]]},
 {st:7,f:'Última parada. O Sol espera no alto da escada.',gate:{e:92},chefe:['ra','Você brigou o caminho todo para chegar à luz. Agora olhe para ela.',['vida50','combo8']],m:[
  ['Peso do coração','v',0,'anubis,toth',['vida50','super']],['Margem do rio','q',0,'sobek,bastet',['tempo60','final']],['Tribunal','k',6,'horus|isis',['queda0','item']]]}];
const TIPO={v:['Vença a luta',()=>'Derrube todos os lutadores do rival.'],t:['Vença a tempo',n=>`Vença em até ${n} segundos.`],k:['Derrube rivais',n=>`Derrube ${n} rivais. Eles voltam sem parar.`],
 q:['Sem cair',()=>'Vença sem cair da arena nenhuma vez.'],a:['Só com ajudantes',()=>'Seus golpes não ferem aqui. Vença só com os ajudantes.'],c:['Combo',n=>`Acerte um combo de ${n} golpes.`],s:['Aguente firme',n=>`Continue de pé por ${n} segundos.`],
 l:['Cacos de luz',n=>`Pegue ${n} luzes. Os rivais voltam sem parar.`],z:['Luz da lua',n=>`Some ${n} segundos dentro do círculo de luz.`]};
const ALVO=k=>{const n=+k.replace(/\D/g,''),t=k.replace(/\d/g,'');return{vida:`Termine com ${n}% da vida da banca`,super:'Use o super',ajuda:n===0&&k!='ajuda'?'Não chame ajudante':'Chame um ajudante',troca:'Não troque de lutador',combo:`Faça um combo de ${n} golpes`,tempo:`Termine em até ${n} segundos`,queda:'Não caia da arena',item:'Pegue um item do chão',final:'Acerte um golpe final (leve, leve, forte)'}[t]};
const cumpriu=(k,r)=>{const n=+k.replace(/\D/g,''),t=k.replace(/\d/g,'');return{vida:r.vida*100>=n,super:r.supers>0,ajuda:k=='ajuda'?r.ajudas>0:r.ajudas==0,troca:r.trocas==0,combo:r.combo>=n,tempo:r.seg<=n,queda:r.quedas==0,item:r.itens>0,final:r.finais>0}[t]};

/* ---------- Loja ---------- */
const LOJA=[['h','gato',70],['s','acai',60],['h','corvo',80],['s','mel',70],['f','rasante',160],['h','tambor',100],['s','alho',90],['f','baiana',180],['s','gengibre',90],['f','casco',200],['h','nuvem',120],['f','quartzo',220],['f','arminho',240],['f','hestia',260],['f','nix',300],...LOJA2];

/* ---------- Conquistas ---------- [id, nome, descrição, meta, fichas, como medir] */
const CONQ=[
 ['v1','Abriu o placar','Vença uma luta',1,10,t=>t.vit],['v10','Pegou o jeito','Vença 10 lutas',10,20,t=>t.vit],['v50','Cobra criada','Vença 50 lutas',50,40,t=>t.vit],['v150','Lenda viva','Vença 150 lutas',150,80,t=>t.vit],
 ['k25','Mão pesada','Faça 25 nocautes',25,15,t=>t.kos],['k100','Demolição','Faça 100 nocautes',100,30,t=>t.kos],['k500','Fim do mundo','Faça 500 nocautes',500,80,t=>t.kos],
 ['c5','Sequência','Faça um combo de 5 golpes',5,10,t=>t.combo],['c10','Sem respirar','Faça um combo de 10 golpes',10,30,t=>t.combo],['c15','Máquina de moer','Faça um combo de 15 golpes',15,60,t=>t.combo],
 ['d1','Dez mil','Cause 10.000 de dano somando tudo',10000,30,t=>t.dano],['s20','Barra cheia','Use o super 20 vezes',20,20,t=>t.supers],['f30','Ponto final','Acerte 30 golpes finais',30,25,t=>t.finais],
 ['aj','Bons amigos','Chame ajudantes 30 vezes',30,20,t=>t.ajudas],['it','Lanche no meio da luta','Pegue 25 itens',25,15,t=>t.itens],
 ['pf','Intocável','Vença sem levar dano',1,50,t=>t.perfeita],['por1','Por um fio','Vença com menos de 10% de vida',1,30,t=>t.fio],['sq','Pé firme','Vença 15 lutas sem cair',15,25,t=>t.firme],
 ['tf','Sangue quente','Vença 10 lutas com alguém de Fogo',10,15,t=>t.t_fogo],['tg','Cabeça fria','Vença 10 lutas com alguém de Gelo',10,15,t=>t.t_gelo],['tv','Pé de vento','Vença 10 lutas com alguém de Vento',10,15,t=>t.t_vento],
 ['l10','Elenco variado','Vença com 10 lutadores diferentes',10,25,t=>Object.keys(t.com).length],['l30','Técnico de respeito','Vença com 30 lutadores diferentes',30,60,t=>Object.keys(t.com).length],
 ['ar','Volta ao mundo','Lute nas 14 arenas',14,40,t=>Object.keys(t.arenas).length],['cf','Dono da confusão','Vença uma Confusão',1,20,t=>t.confusao],['br','Osso duro','Vença a máquina na força Braba',1,30,t=>t.braba],
 ['tn','Caiu a serpente','Vença Apófis no Torneio dos Deuses',1,60,(t,x)=>x.venc.apofis?1:0],['te','Caiu o lobo','Vença Fenrir no Torneio dos Deuses',1,60,(t,x)=>x.venc.fenrir?1:0],
 ['e1','Primeira estrela','Ganhe uma estrela na campanha',1,10,(t,x)=>x.est],['e50','Constelação','Junte 50 estrelas',50,40,(t,x)=>x.est],['e110','Via Láctea','Junte 110 estrelas',110,80,(t,x)=>x.est],['e168','Céu completo','Junte as 168 estrelas',168,200,(t,x)=>x.est],
 ['b1','Dono da feira','Vença o chefe da primeira arena',1,15,(t,x)=>x.chefes],['b7','Meio do caminho','Vença 7 chefes da campanha',7,40,(t,x)=>x.chefes],['b14','God Fighter','Vença os 14 chefes da campanha',14,150,(t,x)=>x.chefes],
 ['tc','Carta na manga','Use a técnica 30 vezes',30,25,t=>t.tecs],['dp','Dupla do barulho','Acerte 20 golpes em dupla',20,30,t=>t.duplas],['pv','Cara de pau','Provoque o rival 15 vezes',15,15,t=>t.provs],['cl','Faça chuva ou sol','Lute em todos os climas',6,30,t=>Object.keys(t.climas).length],['tr5','Guarda-roupa','Tenha 5 trajes',5,25,(t,x)=>x.trajes],['tr30','Desfile','Tenha 30 trajes',30,100,(t,x)=>x.trajes],
 ['ec1','Luz apagada','Vença um chefe no Eclipse',1,40,(t,x)=>x.chefes2],['ec7','Meia-noite','Vença 7 chefes no Eclipse',7,100,(t,x)=>x.chefes2],['ec14','Dono do Eclipse','Vença os 14 chefes do Eclipse',14,250,(t,x)=>x.chefes2],['es84','Céu pela metade','Junte 84 estrelas no Eclipse',84,120,(t,x)=>x.est2],['es168','O Sol voltou','Junte as 168 estrelas do Eclipse',168,300,(t,x)=>x.est2],['lz','Vaga-lume','Pegue 50 cacos de luz',50,40,t=>t.luzes],
 ['apr','Muralha','Apare 25 golpes',25,30,t=>t.aparos],['esq','Nem encostou','Faça 25 esquivas perfeitas',25,30,t=>t.esqs],['obj','Mudança grátis','Arremesse 30 objetos',30,25,t=>t.objs],['cen','Ladrão de luz','Quebre 5 Centelhas',5,30,t=>t.cents],['chq','Saiu faísca','Entre em 5 choques de golpes',5,20,t=>t.choqs],['reg','Sem regras','Lute com as 7 regras malucas',7,40,t=>Object.keys(t.regras).length],
 ['to5','Vista bonita','Passe o andar 5 da Torre',5,30,(t,x)=>x.torre],['to10','Ar rarefeito','Passe o andar 10 da Torre',10,60,(t,x)=>x.torre],['to20','Acima das nuvens','Passe o andar 20 da Torre',20,150,(t,x)=>x.torre],['met','Todo santo dia','Cumpra 15 metas do dia',15,60,t=>t.metas],
 ['lj','Primeira compra','Compre algo na loja',1,10,(t,x)=>x.compras],['lt','Sem troco','Compre tudo o que a loja vende',LOJA.length,100,(t,x)=>x.compras]];

function criaCampanha(A){
const {$,FI,TYPE,ST,HE,SP,save,load,face,ico,show,sfx}=A,zero={vit:0,kos:0,combo:0,dano:0,supers:0,finais:0,ajudas:0,itens:0,perfeita:0,fio:0,firme:0,t_fogo:0,t_gelo:0,t_vento:0,com:{},arenas:{},confusao:0,braba:0,tecs:0,duplas:0,provs:0,luzes:0,climas:{},aparos:0,esqs:0,objs:0,cents:0,choqs:0,metas:0,regras:{}};
let vt=0,E=[load('est',{}),load('est2',{})],fic=load('fichas',0),dono=load('dono',{}),PT=[load('port',{0:1}),load('port2',{0:1})],SEL=[0,0],tot={...zero,...load('tot',{})},cq=load('conq',{}),ms=0,ativa=null,fimR=null;
const bits=m=>(m&1)+(m>>1&1)+(m>>2&1),KE=['est','est2'],KP=['port','port2'],BB=[BAIRROS,BAIRROS2],mk=(b,i,v=vt)=>E[v][b+'.'+i]||0,eB=(b,v=vt)=>[0,1,2,3].reduce((a,i)=>a+bits(mk(b,i,v)),0),total=(v=vt)=>BAIRROS.reduce((a,_,b)=>a+eB(b,v),0),venceu=(b,v=vt)=>mk(b,3,v)&1,aberta=()=>!!venceu(13,0),um=r=>r.split(/[|,]/)[0];
if(aberta()&&load('volta',0))vt=1;
const C={get M(){return ativa},get fichas(){return fic},get estrelas(){return total(0)},get estrelas2(){return total(1)},get volta2(){return vt},get aberta(){return aberta()},BAIRROS,BAIRROS2,CONQ,LOJA};
const banca=()=>A.deck().map(b=>A.crate(b.c)).filter(c=>c.k=='f').map(c=>c.id);
const nome=(k,id)=>k=='f'?FI[id].n:k=='h'?HE[id].n:SP[id].n;
/* travas: o que ainda não foi comprado some das listas de escolha */
C.tem=(k,id)=>{const o=k=='f'?FI[id]:k=='h'?HE[id]:SP[id];return!o?.novo||!!dono[k+'.'+id]};
C.libera=()=>{for(const i in FI)if(FI[i].novo&&dono['f.'+i]&&!A.IDS.includes(i))A.IDS.push(i)};C.libera();
const ganha=n=>{fic+=n;save('fichas',fic);C.chips()};
C.chips=()=>{const t=total();for(const e of document.querySelectorAll('.fic'))e.textContent=fic;for(const e of document.querySelectorAll('.est'))e.textContent=t};
/* avisos na tela, um de cada vez */
const fila=[];let on=0;function aviso(t,d,ic='★'){fila.push([t,d,ic]);if(!on)prox()}
function prox(){const q=fila.shift(),T=$('toast');if(!q){on=0;return}on=1;T.innerHTML=`${ic({'🏆':'medalha','🔒':'cadeado','✔':'certo','⛩':'bandeira','◐':'eclipse','↻':'celular','🔥':'chama3'}[q[2]]||'estrela')}<div><b></b><span></span></div>`;T.querySelector('b').textContent=q[0];T.querySelector('span').textContent=q[1];T.classList.add('on');setTimeout(()=>{T.classList.remove('on');setTimeout(prox,350)},fila.length>2?1500:2800)}
C.aviso=aviso;C.ganha=ganha;Object.defineProperty(C,'tot',{get:()=>tot});
const ctx=()=>({est:total(0),est2:total(1),chefes:BAIRROS.filter((_,b)=>venceu(b,0)).length,chefes2:BAIRROS.filter((_,b)=>venceu(b,1)).length,compras:LOJA.filter(([k,i])=>dono[k+'.'+i]).length,venc:A.venc(),torre:A.recorde?.()||0,trajes:Object.keys(dono).filter(k=>k[0]=='t').length});
C.confere=()=>{const x=ctx();for(const [id,n,d,meta,f,m] of CONQ)if(!cq[id]&&m(tot,x)>=meta){cq[id]=1;save('conq',cq);ganha(f);aviso('Conquista: '+n,'+'+f+' fichas','🏆');sfx('pick')}};
/* resumo de qualquer luta que o jogador termina */
C.conta=(G,win)=>{const f=G.P[0],n=f.n,hp=f.slots.reduce((a,s)=>a+Math.max(0,s.hp),0)/f.slots.reduce((a,s)=>a+s.max,0);
 for(const k of['supers','finais','ajudas','itens','tecs','duplas','provs','aparos','esqs','objs','cents','choqs'])tot[k]+=n[k]||0;tot.kos+=f.kos;tot.dano+=Math.round(f.dealt);tot.combo=Math.max(tot.combo,f.maxC);tot.arenas[G.stage]=1;tot.luzes+=G.cp?.luzes||0;if(G.cli<7)tot.climas[G.cli]=1;if(G.reg&&G.reg!='normal')tot.regras[G.reg]=1;
 if(win){tot.vit++;if(n.levou==0)tot.perfeita++;if(hp<.1)tot.fio++;if(!n.quedas)tot.firme++;const ts=new Set();for(const s of f.slots){tot.com[s.id]=1;ts.add(FI[s.id].t)}for(const t of ts)tot['t_'+t]++;if(G.mode=='confusao')tot.confusao++;if(G.diff==2&&G.mode!='camp')tot.braba++;if(G.mode!='camp')ganha(G.mode=='torneio'?15:5)}
 A.dia?.(G,win);save('tot',tot);C.confere()};

/* ---------- Regras durante a missão ---------- */
const mis=(b,i,v=vt)=>{const B=BB[v][b];if(i<3){const [t,tipo,n,r,s,regra]=B.m[i];return{v,b,i,t,tipo,n,r,s,regra}}const [id,fala,s,dons,aj]=B.chefe;return{v,b,i,t:'Chefe: '+id.split(',').map(i=>FI[i].n).join(' e '),tipo:'v',n:0,r:id,s,fala,chefe:1,dons:dons||[],aj:aj||[]}};
C.times=()=>ativa.r.split('|').map(t=>[...t.split(',').map((i,x)=>({c:'p.'+i,x:x*9,y:0,r:0})),...(ativa.aj||[]).map((h,x)=>({c:'h.'+h,x:40+x*9,y:0,r:0}))]);
C.meu=d=>ativa.tipo=='a'?[...d.filter(b=>A.crate(b.c).k!='h'),{c:'h.galo',x:30,y:0,r:0},{c:'h.carro',x:40,y:0,r:0}]:d;
C.tempo=()=>ativa.tipo=='t'||ativa.tipo=='s'?ativa.n:ativa.tipo=='l'?90:ativa.tipo=='z'?ativa.n*5:ativa.chefe?(ativa.v?(ativa.b>11?200:160):120):99;
/* rivais mais fracos no começo, mais duros no fim */
C.prepara=G=>{const {b,tipo,chefe}=ativa,solo=['k','s','l','z'].includes(tipo),e=ativa.v;G.cp={mortes:0,res:0};G.tag=chefe?'Chefe!':TIPO[tipo][0];
 for(const v of G.P.slice(1)){v.tm=2;if(tipo=='a')v.regen=0;for(const s of v.slots){const h=(e?(chefe?(b>11?1.12:1.75+b*.03):solo?.58+b*.012:tipo=='a'?.66:tipo=='c'?1.2:.88+b*.013):chefe?1.75+b*.07:solo?.5+b*.022:tipo=='a'?.62:tipo=='c'?1:.8+b*.028)*A.dif([.85,1,1.2]);s.max=s.hp=Math.round(s.max*h);s.dm*=(e?(chefe?b>11?.84:.9:solo?.68+b*.004:.88):chefe?.92+b*.012:solo?.62+b*.018:.8+b*.018)}if(chefe){v.big=1;v.energy=50}}
 G.P[0].tm=1;if(tipo=='a')for(const h of G.P[0].help)h.cd=40;if(e)A.ec.prepara(G,ativa)};
C.volta=()=>ativa&&['k','s','c','l','z'].includes(ativa.tipo);
const seg=G=>(C.tempo()*60-G.time)/60;
C.checa=G=>{const M=ativa,f=G.P[0],riv=G.P.slice(1);if(M.tipo=='c'&&f.maxC>=M.n)return 1;if(M.tipo=='k'&&G.cp.mortes>=M.n||M.tipo=='l'&&G.cp.luzes>=M.n||M.tipo=='z'&&G.cp.zt>=M.n*60)return 1;if(f.out){G.cp.por='Sua banca caiu.';return-1}if(M.tipo=='q'&&f.n.quedas){G.cp.por='Você caiu da arena.';return-1}
 if(!C.volta()&&riv.every(v=>v.out))return 1;if(G.time<=0){if(M.tipo=='s')return 1;G.cp.por='O tempo acabou.';return-1}return 0};
C.linha=G=>{const M=ativa,f=G.P[0];return !M?'':M.tipo=='k'?`Rivais: ${Math.min(M.n,G.cp.mortes)} de ${M.n}`:M.tipo=='c'?`Combo: ${Math.min(M.n,f.maxC)} de ${M.n}`:M.tipo=='q'?'Não caia da arena':M.tipo=='a'?'Só os ajudantes ferem':M.tipo=='t'?'Vença antes do tempo acabar':M.tipo=='s'?'Fique de pé':M.tipo=='l'?`Luzes: ${Math.min(M.n,G.cp.luzes)} de ${M.n}`:M.tipo=='z'?`Na luz: ${Math.min(M.n,G.cp.zt/60|0)} de ${M.n} s`:M.chefe&&G.cp.casca?'Casca inteira: acerte 4 golpes seguidos':M.chefe?'Vença o chefe':'Vença a luta'};
C.alvos=()=>ativa?`<ul class="alvos"><li>${TIPO[ativa.tipo][1](ativa.n)}</li>${ativa.s.map(k=>`<li>${ALVO(k)}</li>`).join('')}</ul>${regras(ativa)}`:'';
const resumo=G=>{const f=G.P[0];return{vida:f.slots.reduce((a,s)=>a+Math.max(0,s.hp),0)/f.slots.reduce((a,s)=>a+s.max,0),combo:f.maxC,seg:seg(G),...f.n}};
C.poe=(b,i,v=0)=>{vt=v;ativa=mis(b,i)};C.tempoDe=()=>C.tempo();
C.sai=()=>{ativa=null};
C.lutar=()=>{const M=ativa||mis(SEL[vt],ms);if(!banca().length){A.aBanca('Coloque pelo menos um lutador na banca antes da missão.');return}ativa=M;A.luta(BAIRROS[M.b].st,C.forca(M.b,M.v))};
C.fim=G=>{const M=ativa,win=G.cp.res>0,r=resumo(G),antes=mk(M.b,M.i),ok=[win,win&&cumpriu(M.s[0],r),win&&cumpriu(M.s[1],r)],novo=antes|(ok[0]?1:0)|(ok[1]?2:0)|(ok[2]?4:0),ns=bits(novo)-bits(antes),pri=win&&!(antes&1);
 let f=ns*(M.v?15:10)+(pri&&M.chefe?M.v?70:40:0)+(win&&!ns?M.v?5:3:0);E[vt][M.b+'.'+M.i]=novo;save(KE[vt],E[vt]);if(f)ganha(f);
 let pr=[];if(pri&&M.chefe&&!M.v&&FI[M.r].novo&&!dono['f.'+M.r]){dono['f.'+M.r]=1;C.libera();pr.push([face(M.r),FI[M.r].n+' entrou na sua galeria.'])}
 if(pri&&M.chefe&&M.v){for(const i of M.r.split(',')){dono['t.'+i+'.5']=1;pr.push([face(i,5),`Traje Eclipse de ${FI[i].n}.`])}const h=PREMIO2[M.b];if(h){dono['h.'+h]=1;pr.push([ico('h',h),`${HE[h].n}, novo ajudante.`])}if(M.b==13)pr.push([face(banca()[0],5),'Agora todo lutador pode comprar o traje Eclipse.'])}if(pr.length)save('dono',dono);
 if(pri&&M.chefe&&!M.v&&M.b==13)aviso('O Sol sumiu','A volta do Eclipse abriu no mapa.','◐');
 C.conta(G,win);C.abre();fimR={M,win,ok,f,antes,pr,por:G.cp.por};telaFim();show('cres')};
function telaFim(){const {M,win,ok,f,antes,pr,por}=fimR,B=BAIRROS[M.b],px=M.i<2?M.i+1:M.i==2?(chefeOn(M.b)?3:-1):-1;
 $('cresT').textContent=win?(M.chefe?M.t.slice(7)+(M.r.includes(',')?' caíram!':' caiu!'):'Missão cumprida!'):'Não foi dessa vez';
 $('cresP').innerHTML=A.MN().podio(win?banca()[0]:um(M.r),win?'':'per',!win&&M.v&&M.chefe?5:undefined);$('cres').querySelector('.cx').classList.toggle('per',!win);
 $('cresB').innerHTML=`<div class="tres">${[0,1,2].map(i=>`<i class="${ok[i]?'on':antes>>i&1?'ja':''}" style="--i:${i}"></i>`).join('')}</div><ul class="alvos r">${[win?TIPO[M.tipo][1](M.n):por,...M.s.map(ALVO)].map((t,i)=>`<li class="${ok[i]?'ok':antes>>i&1?'ok ja':'no'}">${t}</li>`).join('')}</ul>${win?`<p class="moeda">${ic('moeda','p')}+${f} fichas</p>`:'<p>Dica: '+dica(M)+'</p>'}${pr.map(([i,t])=>`<p class="premio"><img alt="" src="${i}">${t}</p>`).join('')}`;
 $('cresA').innerHTML=(win&&px>=0?`<button class="go" data-m="${px}">${px==3?'Enfrentar o chefe':'Próxima missão'}</button>`:win&&M.chefe&&M.b<13?`<button class="go" data-b="${M.b+1}">Ir para ${ST[BAIRROS[M.b+1].st].n}</button>`:win&&M.chefe&&!M.v?'<button class="go" data-v="1">Começar o Eclipse</button>':'')+`<button ${win?'':'class="go"'} data-r="1">${win?'Jogar de novo':'Tentar de novo'}</button><button data-go="campanha">Mapa</button>`}
const dica=M=>{if(M.dons?.includes('casca'))return'leve, leve, leve e pulo quebra a casca. Depois solte o super.';if(M.tipo=='l')return'corra direto para a luz. A seta amarela mostra onde ela está.';if(M.tipo=='z')return'jogue os rivais para fora do círculo com o golpe forte.';if(M.regra=='escuro')return'fique perto do rival: longe dele você não vê o golpe chegando.';const ids=M.r.split(/[|,]/),t=FI[ids[0]].t,b=Object.keys(TYPE).find(k=>TYPE[k].beats==t);return M.tipo=='a'?'fuja e use os ajudantes assim que as bolinhas acenderem no placar.':M.tipo=='c'?'leve, leve, leve, pulo e leves no ar soma golpes rápido.':M.tipo=='q'?'guarde um pulo ou o especial para cima para voltar à arena.':`${FI[ids[0]].n} é de ${TYPE[t].n}. Leve alguém de ${TYPE[b].n} para bater 25% mais forte.`};

/* ---------- Portões ---------- */
const chefeOn=b=>[0,1,2].filter(i=>mk(b,i)&1).length>=2;
const pede=b=>{const g=BB[vt][b].gate,L=[];if(!g)return L;const ids=banca();L.push([!!venceu(b-1),'Vencer o chefe de '+ST[BAIRROS[b-1].st].n]);L.push([total()>=g.e,`Juntar ${g.e} estrelas (você tem ${total()})`]);if(g.t)L.push([ids.some(i=>FI[i].t==g.t),`Levar alguém de ${TYPE[g.t].n} na banca`]);if(g.o)L.push([ids.some(i=>FI[i].sk&&(DEUS_ID(i))),'Levar um deus na banca']);return L};
const DEUS_ID=i=>i in DEUS||i in CHEFES||['ra','hestia','nix'].includes(i);
C.abre=()=>{const port=PT[vt];for(let b=1;b<14;b++)if(!port[b]&&port[b-1]&&pede(b).every(q=>q[0])){port[b]=1;save(KP[vt],port);SEL[vt]=b;aviso('Portão aberto',ST[BAIRROS[b].st].n,'⛩')}};

/* ---------- Telas ---------- */
const st3=m=>`<span class="s3" aria-label="${bits(m)} de 3 estrelas">${[0,1,2].map(i=>`<i class="${m>>i&1?'on':''}"></i>`).join('')}</span>`;
C.atual=()=>{let b=0;for(let i=0;i<14;i++)if(PT[vt][i])b=i;return b};
C.forca=(b,v=0)=>v?b<8?1:2:Math.min(2,b/5|0);
const regras=M=>(M.regra?`<p class="regra"><b>${REGRA[M.regra][0]}</b> ${REGRA[M.regra][1]}</p>`:'')+(M.dons||[]).map(d=>`<p class="regra dom"><b>${DOM[d][0]}</b> ${DOM[d][1]}</p>`).join('')+(M.aj?.length?`<p class="regra dom"><b>Ajudantes</b> Ele chama ${M.aj.map(h=>HE[h].n).join(' e ')}.</p>`:'');
C.muda=v=>{if(v&&!aberta()){aviso('O Eclipse ainda não começou','Vença Rá, o chefe da arena 14.','🔒');return}vt=v;ativa=null;save('volta',v);C.mapa()};
C.cena=()=>BB[vt][SEL[vt]].st;
const ITIPO={v:'espadas',t:'relogio',k:'caveira',q:'bota',a:'sino',c:'chama3',s:'escudo',l:'centelha',z:'lua'};
C.mapa=()=>{C.abre();C.chips();const port=PT[vt],sel=SEL[vt],ab=aberta(),at=C.atual(),W=158,H=[58,22,70,34];
 $('campanha').classList.toggle('ecl',!!vt);$('voltas').innerHTML=[['Volta do Sol',total(0),'sol'],['Volta do Eclipse',total(1),'eclipse']].map(([n,e,k],i)=>`<button data-v="${i}" class="${i&&!ab?'trava':''}" aria-pressed="${vt==i}">${ic(i&&!ab?'cadeado':k)}<span><b>${n}</b><small>${i&&!ab?'Vença Rá para abrir':`${e} de 168 estrelas`}</small>${i&&!ab?'':A.MN().barra(e/168)}</span></button>`).join('');
 $('mapa').innerHTML=`<div class="trilha" style="width:${W*14+30}px">${BAIRROS.map((B,b)=>`<i class="reg ${port[b]?'':'trava'}" style="left:${b*W-34}px;width:${W+98}px"><img alt="" data-th="${B.st}"></i>`).join('')}<svg width="${W*14+30}" height="232" aria-hidden="true">${BAIRROS.slice(1).map((_,i)=>{const x=i*W+94,y=H[i%4]+50,y2=H[(i+1)%4]+50,d=`M${x} ${y} C${x+W/2} ${y} ${x+W/2} ${y2} ${x+W} ${y2}`;return`<path class="s" d="${d}"/><path d="${d}" class="${port[i+1]?'on':''}"/>`}).join('')}</svg>${BAIRROS.map((B,b)=>{const c=um(BB[vt][b].chefe[0]);return`<button class="pt ${port[b]?'':'trava'} ${b==at?'agora':''}" data-b="${b}" aria-pressed="${sel==b}" style="left:${b*W+18}px;top:${H[b%4]}px"><span class="bola"><img alt="" data-th="${B.st}">${port[b]?'':`<em>${ic('cadeado')}</em>`}<span class="chf ${FI[c].t} ${port[b]?'':'mist'}"><img alt="" src="${face(c,vt?5:0)}"></span>${venceu(b)?`<u>${ic('certo','p')}</u>`:''}</span><b>${b+1}. ${ST[B.st].n}</b><small>${eB(b)}/12</small></button>`}).join('')}</div>`;
 const m=$('mapa');m.scrollLeft=SEL[vt]*W+94-m.clientWidth/2;bairro();A.MN().fundo('campanha');A.thumbs()};
function bairro(){const b=SEL[vt],B=BB[vt][b],ab=PT[vt][b],P=$('bairro');for(const n of $('mapa').querySelectorAll('.pt'))n.setAttribute('aria-pressed',n.dataset.b==b);
 const tr=ab?`<div class="miss">${[0,1,2,3].map(i=>{const M=mis(b,i),k=mk(b,i),lk=i==3&&!chefeOn(b);return`<button class="mi ${i==3?'chefe':''} ${lk?'trava':''} ${(k&7)==7?'tudo':''}" data-m="${i}" ${lk?'disabled':''}><span class="ros">${M.r.split(/[|,]/).map(r=>A.MN().ret(r,'',M.v&&M.chefe?5:0)).join('')}</span><span class="tx"><b>${M.t}</b><small>${lk?'Cumpra duas missões para liberar o chefe.':TIPO[M.tipo][1](M.n)}</small>${M.regra||M.dons?.length?`<em class="tg">${M.regra?REGRA[M.regra][0]:M.dons.map(d=>DOM[d][0]).join(', ')}</em>`:''}${st3(k)}</span>${ic(lk?'cadeado':i==3?'coroa':ITIPO[M.tipo],'m')}</button>`}).join('')}</div>`:
  `<div class="portao pl"><h3>${ic('cadeado','p')}Portão fechado</h3><ul class="alvos r">${pede(b).map(([o,t])=>`<li class="${o?'ok':'no'}">${t}</li>`).join('')}</ul><div class="row"><button class="go" data-a="1">Tentar abrir</button><button data-go="banca">Mudar a banca</button></div></div>`;
 P.innerHTML=`<div class="faixa"><img alt="" data-th="${B.st}"><div><h2>${ST[B.st].n}</h2><p>${B.f}</p></div></div>${tr}`;A.thumbs()}
C.brief=()=>{const M=mis(SEL[vt],ms),R=M.r.split(/[|,]/),me=banca(),k=mk(SEL[vt],ms),dois=M.r.includes('|');
 $('bT').innerHTML=ic(M.chefe?'coroa':ITIPO[M.tipo])+'<span></span>';$('bT').lastChild.textContent=M.t;
 $('bB').innerHTML=`${A.MN().duelo(me,R,{tb:M.v&&M.chefe?5:0})}<div class="cols"><div class="pl bo"><h3>Para ganhar estrelas</h3><ul class="est3">${[TIPO[M.tipo][1](M.n),...M.s.map(ALVO)].map((t,i)=>`<li class="${k>>i&1?'on':''}">${t}</li>`).join('')}</ul>${M.tipo=='a'?'<p>Nesta missão você recebe o Galo Bravo e o Carrinho emprestados.</p>':''}</div>
 <div class="pl bv"><p class="fala">${M.fala?`“${M.fala}”`:dois?'Os dois atacam ao mesmo tempo.':R.length>1?'Eles entram um de cada vez.':FI[R[0]].d}</p>${regras(M)}<h3>Sua banca contra ${R.length>1?'eles':FI[R[0]].n}</h3><div class="mb">${me.map(i=>{const v=R.some(r=>TYPE[FI[i].t].beats==FI[r].t),d=R.some(r=>TYPE[FI[r].t].beats==FI[i].t);return`<div>${A.MN().ret(i)}<b>${FI[i].n}</b><small class="${v?'v':d?'d':''}">${v?'Vantagem':d?'Cuidado':TYPE[FI[i].t].n}</small></div>`}).join('')||'<p>Sua banca está vazia.</p>'}</div></div></div>`};
$('campanha').addEventListener('click',e=>{const q=e.target.closest('[data-b],[data-m],[data-a],[data-v]');if(!q)return;const s=q.dataset;sfx('pick');if(s.v!=null)C.muda(+s.v);else if(s.b!=null){SEL[vt]=+s.b;ativa=null;bairro();if(innerWidth<760)$('bairro').scrollIntoView({behavior:'smooth',block:'nearest'})}else if(s.m!=null){ms=+s.m;ativa=null;show('brief')}else{C.abre();if(PT[vt][SEL[vt]])C.mapa();else{const f=pede(SEL[vt]).find(q=>!q[0]);aviso('Ainda não abre',f[1],'🔒')}}});
$('cres').addEventListener('click',e=>{const q=e.target.closest('[data-m],[data-r],[data-b],[data-v]');if(!q)return;const s=q.dataset;if(s.r){ativa=fimR.M;C.lutar()}else if(s.m){SEL[vt]=fimR.M.b;ms=+s.m;ativa=null;show('brief')}else if(s.v){ativa=null;C.muda(1);show('campanha')}else{SEL[vt]=+s.b;ativa=null;show('campanha')}});
$('bGo').onclick=()=>{ativa=mis(SEL[vt],ms);C.lutar()};
C.loja=()=>{C.chips();$('lojaL').innerHTML=[['f','Lutadores','luvas'],['h','Ajudantes','sino'],['s','Temperos','tempero']].map(([k,t,i])=>`<div><h3>${ic(i,'p')}${t}</h3><div class="vit">${LOJA.filter(l=>l[0]==k).map(([k,id,p])=>{const o=k=='f'?FI[id]:k=='h'?HE[id]:SP[id],t=dono[k+'.'+id];return`<div class="pr pl k${k} ${o.t||''} ${t?'tem':''}"><span class="vz"><img alt="" src="${ico(k,id)}">${k=='f'?A.MN().tipo(o.t):''}${t?`<em>${ic('certo','m')}</em>`:''}</span><b>${o.n}</b><p>${o.d}</p>${t?'<span class="seu">Já é seu</span>':`<button data-c="${k}.${id}" class="${fic<p?'caro':'go'}">${ic('moeda','p')}${p}<span class="so"> fichas</span></button>`}</div>`}).join('')}${k=='f'?`<div class="pr pl kf fogo ${dono['f.ra']?'tem':''}"><span class="vz ${dono['f.ra']?'':'mist'}"><img alt="" src="${ico('f','ra')}">${A.MN().tipo('fogo')}${dono['f.ra']?`<em>${ic('certo','m')}</em>`:''}</span><b>Rá</b><p>Não está à venda. Vença o último chefe da campanha.</p><span class="seu">${dono['f.ra']?'Já é seu':'Só na campanha'}</span></div>`:''}</div></div>`).join('')};
$('loja').addEventListener('click',e=>{const q=e.target.closest('[data-c]');if(!q)return;const c=q.dataset.c,l=LOJA.find(l=>l[0]+'.'+l[1]==c);if(!l||dono[c])return;if(fic<l[2]){aviso('Faltam '+(l[2]-fic)+' fichas','Ganhe mais na campanha e nas conquistas.','🔒');return}dono[c]=1;save('dono',dono);ganha(-l[2]);C.libera();sfx('ult');aviso(nome(l[0],l[1])+' é seu','Já aparece em Montar a banca.','✔');C.confere();C.loja()});
C.compraTraje=(id,n)=>{if(n==5&&!venceu(13,1)){aviso('Traje Eclipse',BAIRROS2.some(B=>um(B.chefe[0])==id||B.chefe[0].split(',').includes(id))?`Vença ${FI[id].n} na volta do Eclipse.`:'Termine a volta do Eclipse para liberar.','🔒');return false}if(fic<25){aviso('Faltam '+(25-fic)+' fichas','Cada traje custa 25.','🔒');return false}dono['t.'+id+'.'+n]=1;save('dono',dono);ganha(-25);aviso('Traje '+TRAJES[n],FI[id].n+' já está usando.','✔');C.confere();return true};
const ICQ={v1:'espadas',v10:'espadas',v50:'coroa',v150:'coroa',k25:'punho',k100:'punho',k500:'caveira',c5:'chama1',c10:'chama2',c15:'chama3',d1:'explosao',s20:'raio',f30:'alvo',aj:'sino',it:'coxinha',pf:'diamante',por1:'coracao',sq:'bota',tf:'fogo',tg:'gelo',tv:'vento',l10:'dupla',l30:'dupla',ar:'mapa',cf:'explosao',br:'caveira',tn:'trofeu',te:'trofeu',e1:'estrela',e50:'estrela',e110:'estrela',e168:'estrela',b1:'bandeira',b7:'bandeira',b14:'coroa',tc:'pergaminho',dp:'dupla',pv:'megafone',cl:'nuvem',tr5:'camisa',tr30:'camisa',ec1:'eclipse',ec7:'eclipse',ec14:'eclipse',es84:'lua',es168:'sol',lz:'centelha',apr:'escudo',esq:'bota',obj:'barril',cen:'centelha',chq:'explosao',reg:'dado',to5:'torre',to10:'torre',to20:'torre',met:'calendario',lj:'loja',lt:'moedas'};
const GCQ=[['Todas','medalha',()=>1],['Faltam','cadeado',i=>!cq[i]],['Lutas','espadas',i=>/^(v\d|k\d|d1|cf|br|t[fgv]$|l\d|ar|cl|reg|sq|pf|por)/.test(i)],['Golpes','chama3',i=>/^(c\d|s20|f30|aj|it|tc|dp|pv|apr|esq|obj|cen|chq)/.test(i)],['Campanha','mapa',i=>/^(e\d|b\d|ec|es\d|lz)/.test(i)],['Desafios','torre',i=>/^(tn|te|to\d|met)/.test(i)],['Coleção','camisa',i=>/^(tr|l[jt])/.test(i)]];let gcq=0;
C.conq=()=>{const x=ctx(),n=CONQ.filter(c=>cq[c[0]]).length,F=CONQ.filter(c=>cq[c[0]]).reduce((a,c)=>a+c[4],0);C.chips();$('cqN').textContent=`${n} de ${CONQ.length}`;
 $('cqR').innerHTML=`<div class="pl rs">${ic('medalha','g')}<div><b>${n==CONQ.length?'Você conquistou tudo!':n?`${n} ${n>1?'conquistas feitas':'conquista feita'}`:'Sua coleção começa agora'}</b>${A.MN().barra(n/CONQ.length,'ouro')}<small>${F.toLocaleString('pt-BR')} fichas ganhas com conquistas. Faltam ${(CONQ.reduce((a,c)=>a+c[4],0)-F).toLocaleString('pt-BR')}.</small></div></div><div class="row fl">${GCQ.map(([t,k,f],i)=>`<button data-g="${i}" aria-pressed="${gcq==i}">${ic(k,'p')}${t}<small>${i==1?CONQ.length-n:CONQ.filter(c=>f(c[0])&&cq[c[0]]).length+'/'+CONQ.filter(c=>f(c[0])).length}</small></button>`).join('')}</div>`;
 $('cqL').innerHTML=CONQ.filter(c=>GCQ[gcq][2](c[0])).map(([id,n,d,m,f,g])=>{const v=Math.min(m,g(tot,x)||0),ok=cq[id];return`<div class="cq ${ok?'ok':''}">${ic(ICQ[id])}<div><b>${n}</b><p>${d}</p>${A.MN().barra(ok?1:v/m)}<small><span>${ok?'Conquistada':v.toLocaleString('pt-BR')+' de '+m.toLocaleString('pt-BR')}</span><span class="pz1">${ic('moeda','p')}${f}</span></small></div></div>`}).join('')||'<p>Nada por aqui: você já fez todas.</p>'};
$('conq').addEventListener('click',e=>{const q=e.target.closest('[data-g]');if(!q)return;gcq=+q.dataset.g;sfx('pick');C.conq();$('cqR').querySelector(`[data-g="${gcq}"]`)?.focus({preventScroll:true})});
C.menu=()=>{A.menu2?.();const b=C.atual(),t=total();C.chips();$('mCamp').innerHTML=`${ic('mapa','g')}<span><b>Campanha</b><small>${t||vt?`${vt?'Eclipse: ':''}${ST[BAIRROS[b].st].n}, arena ${b+1} de 14`:'14 arenas, 56 missões e um chefe em cada uma'}</small>${A.MN().barra(t/168)}</span><em>${ic('estrela','p')}${t}</em>`;$('mConq').textContent=CONQ.filter(c=>cq[c[0]]).length+' de '+CONQ.length;
 const ids=banca().slice(0,3);if(!ids.length)ids.push('brasa');$('heroi').className=FI[ids[0]].t;$('heroi').innerHTML='<i class="luz"></i>'+ids.map((i,k)=>k?`<img class="h${k}" alt="" src="${ico('f',i)}">`:`<canvas id="hv" width="480" height="360" data-id="${i}"></canvas>`).join('')+`<p>${ids.map(i=>`<span class="${FI[i].t}">${ic(FI[i].t,'p')}${FI[i].n}</span>`).join('')}</p>`;A.heroi()};
C.apaga=()=>{for(const k of['est','est2','fichas','dono','port','port2','volta','tot','conq','trajes','torre','torreR','dia'])A.apaga(k);location.reload()};
C.dono=dono;return C}
