<p align="center"><img src="logo.webp" alt="God Fighters" width="480"></p>

Jogo de luta em plataformas, feito em JavaScript puro. Abre no navegador do computador e do celular.

**Jogar:** https://jaapa07.github.io/god_fighters/

## O que tem

- 73 lutadores em pixel art: 63 liberados desde o começo, 8 da campanha e 2 chefes do torneio
- 14 arenas, cada uma com plataformas próprias
- Campanha com 56 missões, três estrelas em cada uma, portões e um chefe por arena
- Volta do Eclipse: uma segunda campanha com mais 56 missões, regras novas, chefes com poderes extras e prêmios próprios
- Loja de fichas com lutadores, ajudantes, temperos e trajes
- 20 ajudantes, 18 técnicas, golpe em dupla e 9 itens de arena
- 5 trajes extras para cada lutador
- Climas (noite, chuva, neve, névoa, fim de tarde) e um evento próprio em cada arena
- 59 conquistas e três metas novas por dia
- Aparo, esquiva perfeita, choque de golpes, fúria e objetos para arremessar
- 8 regras de luta para escolher e uma Torre sem fim
- Torneio dos Deuses, duelo, dois jogadores, confusão e treino
- Teclado, controle ou toque na tela

## Rodar no computador

Baixe a pasta e abra o `index.html`. Não precisa instalar nada.

## Arquivos

| Arquivo | O que guarda |
|---|---|
| `folhas.js` | Lutadores desenhados quadro a quadro (8 poses) |
| `efeitos.js` | Folha de 16 efeitos pintados (escudos, impactos, cometas, super) |
| `queda.js` | Chão que racha, quebra e leva a luta para outra arena |
| `dinamica.js` | Aparo, esquiva, objetos, regras, Torre e metas do dia |
| `brilho.js` | Efeitos dos poderes, luz, placar e abertura da luta |
| `menus.js` | Ícones e molduras dos menus |
| `campanha.js` | Missões, estrelas, portões, loja e conquistas |
| `eclipse.js` | Missões, regras, chefes e desenho da segunda campanha |
| `toque.js` | Controles na tela do celular |
| `game.js` | Motor da luta, placar e telas |
| `elenco.js`, `deuses.js`, `novos.js` | Fichas dos lutadores |
| `mais.js` | Ajudantes novos, técnicas, itens, trajes, poses, climas e eventos |
| `poderes.js` | Especiais e supers |
| `stages.js` | Desenho das arenas |
| `arte.js` | Imagens dos lutadores, arenas e efeitos |

Para mudar uma missão, edite a lista `BAIRROS` no começo de `campanha.js`.
O progresso fica salvo no navegador de quem joga.

Fontes: Lilita One e Nunito, sob a licença SIL Open Font License.
