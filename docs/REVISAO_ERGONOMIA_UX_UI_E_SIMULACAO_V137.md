# Auditoria Fria de Ergonomia Cognitiva, UX/UI e Simulacao Completa de Balanceamento (v1.0.0 Beta ?v=137)

Este relatorio consolida duas frentes independentes para guiar o ciclo final rumo ao lancamento no **Q1 de 2027**:
1. **Pilar 1 (Ergonomia Cognitiva, UX, UI, Iconografia, Menus, Navegacao e HUD)**: Releitura das referencias originais do projeto somada a novos referenciais teoricos de ergonomia cognitiva e benchmarks modernos de roguelikes mobile em retrato, confrontados friamente com o codigo atual em `www/index.html`, `www/css/style.css` e `www/js/game.js`.
2. **Pilar 2 (Simulacao Monte Carlo de Matriz Completa com 93.480 Partidas)**: Avaliacao empirica turno a turno de todas as **10 classes**, **18 prestigios**, **72 combinacoes puras de ramos**, **3 estrategias de jogo** (*Ataque Total*, *Defesa e Sustentacao* e *Hibrida*), **11 conjuntos de armadura**, **14 efeitos de arma**, **11 reliquias permanentes** e **tempo real de conclusao**.

> [!IMPORTANT]
> **Sintese Executiva Imparcial**: A *Cripta Infinita* atingiu maturidade mecanica rara para um roguelike mobile (variedade real de classes, ramos modulares funcionais, ritmo ate o Andar 10 em `14,5 a 17,1 min` e economia de ouro saneada em `~1.100g` no Andar 17). Em contrapartida, dois problemas estruturais separam o estado atual de um produto comercial de ponta: **(1) uma divida severa de ergonomia visual e cognitiva no celular** (`54,1%` das regras tipograficas abaixo de `10px` em fonte monoespacada fina, alvos de toque de `16px a 22px`, HUD duplicado/triplicado e mistura de 4 linguagens de icones) e **(2) um plato matematico pos Andar 10**, onde o escalonamento linear/multiplicativo dos equipamentos Lendarios `+3` (`4,02x`) somado as passivas de Prestigio e Ultimates de `0 MP` supera o crescimento atual dos monstros (`1,020^c10`), fazendo quem vence o Andar 10 vencer tambem o Andar 30 quase sem atrito (`66,4%` em A10 para `64,4%` em A30 no Endgame), enquanto pune desproporcionalmente builds puras de *Defesa e Sustentacao* (`22,8%` contra `89,6%` de *Ataque Total*).

## Parte 1: Ergonomia Cognitiva, UX, UI e HUD (Comparacao Fria)

### 1.1 Referencias Revisitadas e Nova Leva de Benchmarks

Foram cruzadas as referencias originais documentadas em `docs/ANALISE_CARD_GUARDIANS_E_SIMILARES.md`, `docs/PESQUISA_MERCADO_RPG_PLAYSTORE.md` e `docs/BIBLIA_GAMEDESIGN_E_MOTORES.md` com literatura de ergonomia cognitiva e UI mobile contemporanea:

* **Referencias Originais do Projeto**: *Card Guardians* (economia de equipamento, sets, intencao limpa acima do inimigo e retrato vertical), *Slay the Spire* (telegrafia de intencoes, reliquias, elites e fogueira), *Pokemon GBA/DS* (placas de combate contrapostas, tipagem elemental e matematica de estagios), *Darkest Dungeon* / *Hades* (impacto audiovisual, hit stop e atmosfera) e *Soul Knight* / *Guidus* (pixel art mobile agil).
* **Nova Leva de Ergonomia Cognitiva**:
  * **Celia Hodent (*The Gamer's Brain*)**: Economia de atencao visual, eliminacao de carga cognitiva extrinseca (nunca exibir o mesmo dado em dois lugares da mesma tela), *Signifiers* explicitos de interatividade e *Form Follows Function*.
  * **Memoria de Trabalho de Cowan (`4 ± 1` agrupamentos)**: Limite humano de blocos simultaneos processados antes da fadiga decisoria.
  * **Lei de Fitts & Mapa de Polegar em Retrato (Steven Hoober)**: Em telas verticais operadas com uma mao, os `40%` inferiores concentram acoes frequentes; o terco superior e zona de esforco (*stretch/ouch zone*), reservada apenas a leitura passiva.
  * **Lei de Hick & *Recognition over Recall* (Jakob Nielsen)**: O tempo de escolha cresce logaritmicamente com opcoes nao categorizadas; icones cromaticos distintos permitem reconhecimento pre atentivo em `< 150ms`, enquanto grades de texto puro exigem leitura sequencial lenta.
  * **Padroes Fisicos Mobile (Apple HIG `44x44pt`, Material Design `48x48dp`, WCAG 2.2)**: Piso ergonomico de toque sem erro motor e piso tipografico de `11px a 12px` para leitura confortavel em movimento.
* **Novos Benchmarks Mobile de Comparacao Direta**:
  * ***Slice & Dice* (Tann)**: Referencia absoluta em roguelike pixel art mobile; zero poluicao decorativa, dados/habilidades com icones instantaneos, previa visual exata de dano/morte na propria barra de HP do inimigo antes de confirmar a acao e zero redundancia textual.
  * ***Dawncaster***: Referencia em retrato de uma mao; toda acao de combate ocorre no arco inferior do polegar, status empilhados com contadores numericos grandes + folha de inspecao inferior (*bottom sheet*) sob demanda.
  * ***Shattered Pixel Dungeon***: Referencia em pixel art denso para telas pequenas; fonte bitmap perfeitamente alinhada ao grid de pixels (zero serrilhado ou fonte de sistema fina), barra rapida inferior customizavel e iconografia 100% unificada em pixel art.
  * ***OneBit Adventure* & *Loop Hero Mobile***: Comparacao de equipamento com deltas cromaticos imediatos (`+4 ATQ` em verde, `Slot` claro) e navegacao de polegar unico.

### 1.2 Placar Comparativo Frio (`0 a 10`)

Notas atribuidas de forma estritamente tecnica comparando a build atual (`?v=137`) com os quatro principais benchmarks mobile em retrato:

| Dimensao Ergonomica e de UI | Cripta Infinita (?v=137) | Slice & Dice | Card Guardians | Dawncaster | Shattered PD |
| :-- | :-: | :-: | :-: | :-: | :-: |
| **1. Legibilidade e Tipografia Mobile** | **4,5** | 9,5 | 8,5 | 8,5 | 8,5 |
| **2. Alvos de Toque e Zona do Polegar** | **5,0** | 9,0 | 9,0 | 9,5 | 7,5 |
| **3. Economia de HUD (Zero Redundancia)** | **4,5** | 10,0 | 8,5 | 8,5 | 8,5 |
| **4. Coesao de Iconografia e Semiotica** | **5,0** | 9,5 | 9,0 | 8,5 | 9,5 |
| **5. Signifiers e Descoberta de Funcoes** | **5,5** | 8,5 | 9,0 | 8,0 | 7,5 |
| **6. Arquitetura de Menus e Navegacao** | **6,0** | 9,0 | 8,5 | 8,5 | 8,0 |
| **7. Economia de Toques por Turno** | **6,0** | 9,5 | 9,0 | 9,0 | 8,5 |
| **8. Suporte Cognitivo a Decisao (Deltas/Previa)** | **5,5** | 10,0 | 8,0 | 8,5 | 7,5 |
| **9. Feedback Audiovisual (*Game Feel* / *Juice*)** | **8,5** | 8,0 | 8,5 | 8,0 | 7,5 |
| **10. Ritmo de Sessao e Pacing Mobile** | **8,5** | 9,5 | 8,0 | 8,0 | 8,0 |
| **Media Geral de UX/UI Mobile** | **5,9 / 10** | **9,3 / 10** | **8,6 / 10** | **8,5 / 10** | **8,1 / 10** |

### 1.3 Diagnostico Quantitativo Frio dos 6 Problemas de UX/UI na Cripta Infinita

#### 1. Crise de Microtipografia e Escolha de Fonte (`www/css/style.css`)
* A auditoria automatizada das **`133` declaracoes `font-size`** em `www/css/style.css` revelou que **`72` regras (`54,1%`) estao abaixo de `10px`** e **`41` regras (`30,8%`) estao abaixo de `9px`**, com mediana global de apenas `9,5px` e minimo de **`6,5px`** (`.pkmn-mp-lbl`), **`7,0px`** (tags da grade `.skills-grid.cols-3`), **`7,5px`** (`.s-pill` e `.type-pill`) e **`7,8px`** (`.skill-sub` e `.intent-bar` compacta).
* O jogo utiliza `'Courier New', monospace` para toda a interface. *Courier New* e uma fonte *slab serif* de traco muito fino desenhada para maquinas de escrever em papel, nao para telas OLED de alta densidade em tamanhos sub `10px`. Em celulares de `360px a 393px` de largura, textos de `7px a 8,5px` em *Courier New* perdem contraste optico e cansam a vista em sessoes de 15 minutos. Jogos pixel art de referencia usam uma fonte pixelada crisp para titulos/numeros (*Shattered PD*, *Loop Hero*) combinada a uma *sans serif* geometrica de alta altura de x para descricoes densas (*Dawncaster*, *Card Guardians*).

#### 2. Violacao da Lei de Fitts, Alvos Subdimensionados e Inversao da Zona do Polegar
* Comparados ao piso de `44x44px` (Apple HIG) e `48x48px` (Material), diversos controles interativos criticos sao minusculos:
  * Botao de troca de genero na selecao de classe (`.gender-swap-btn`): **`19x19px`**.
  * Engrenagem de configuracoes no HUD (`.gear-btn.hud-gear`): **`22x20px`** (`28x28px` nos demais cabecalhos).
  * Botoes `EQP`, `TIPOS` e `SAIR` no topo direito (`.hud-mini-btns .icon-btn`): **`~21px` de altura**, empilhados a `3px` de distancia do botao `SAIR` (alto risco de toque acidental).
  * Botao de resetar zoom do minimapa (`.minimap-zoom-btn`): **`~16px` de altura**.
  * Pilulas de tooltip `.s-pill` e `.type-pill`: **`~13px` de altura**, aninhadas **dentro** dos cartoes clicaveis de selecao de alvo (`.enemy-card`), gerando conflito motor entre trocar de alvo e inspecionar um status.
  * Setas de saida dentro do canvas de exploracao: `38x38` pixels internos do canvas, que em uma tela de `360px` equivalem a **`~27x27px` CSS**.
* **Inversao de Polegar**: Selecao de alvo inimigo, baloes de intencao, ativacao da Ultimate tocando no sprite do heroi, abertura da Arvore pelo retrato e botoes `EQP` / `TIPOS` ficam todos na metade superior da tela (`stretch zone`), exigindo reposicionar a mao ou usar as duas maos.

#### 3. Redundancia Severa de HUD e Atencao Dividida (*Split Attention*)
Em combate, `www/index.html` exibe a mesma informacao simultaneamente em multiplos lugares da tela, violando diretamente o principio de economia perceptual de Celia Hodent:
* **Heroi Duplicado (`8` dados repetidos na mesma tela)**: O cabecalho `header.rpg-hud` no topo mostra Nome da Classe, Nivel, Barra + Texto de HP e Barra + Texto de MP. A `160px` abaixo dele, `#pkmn-hero-plate` repete Nome da Classe, Nivel, Barra + Texto de HP e Barra + Texto de MP.
* **Intencao do Monstro Triplicada**: A proxima acao de cada inimigo aparece ao mesmo tempo (1) no balao de pensamento com emoji no canvas, (2) na faixa `.intent-bar` dentro do `.enemy-card` no topo do palco e (3) na janela `#enemy-intent-panel` abaixo do log de combate.
* **Narrativa de Acao Duplicada**: Toda habilidade executada escreve texto simultaneamente no banner flutuante `#combat-action-banner` sobre o palco e na caixa `#combat-log` logo abaixo do palco.
* **Navegacao de Sala Triplicada na Exploracao**: O jogador ve simultaneamente (1) 4 setas clicaveis nas portas do canvas, (2) 4 botoes direcionais no D Pad inferior e (3) salas clicaveis no minimapa ao lado do D Pad.
* **Tres Botoes com Nomes Diferentes para o Mesmo Modal**: No topo do HUD o botao chama `EQP` (`#btn-open-equip`); na exploracao chama `MOCHILA (1/10)` (`#btn-bag`); no combate o botao `EQUIP` (`#cmd-status`) abre esse mesmo modal enquanto `MOCHILA` (`#cmd-bag`) abre outro submenu embutido. Nomes distintos apontando para o mesmo destino quebram o modelo mental do usuario.

#### 4. Fragmentacao Semiotica e Iconografica (`4` Paradigmas Misturados)
Enquanto *Shattered Pixel Dungeon* e *Slice & Dice* mantem 100% da interface na mesma linguagem grafica, a *Cripta Infinita* mistura quatro sistemas visuais incompativeis entre si:
1. **Pixel Art `64x64` e `16x16` autoral** (personagens, monstros, reliquias, equipamentos e projeteis VFX).
2. **Emojis vetoriais nativos do sistema operacional** (`🗡️`, `🛡️`, `💣`, `🧪`, `🌀`, `⏳`, `💭`, `🐾`, `🗿`), cuja aparencia muda entre Android Samsung, Pixel, iOS e Windows e destoa da paleta 16 bits.
3. **Glifos Unicode tipograficos crus** (`▲`, `▼`, `◀`, `▶`, `⚙`, `↺`, `✦`, `★`).
4. **Siglas em texto puro onde deveriam existir icones** (`EQP`, `TIPOS`, `SAIR`, `VEN`, `SANG`, `QUEIM`, `GELO`, `ACIDO`, `ESC`, `FIS`, `MAG`).
* **Ausencia critica de icones nas Habilidades**: Na subgrade `#skills-grid`, todas as habilidades do jogador sao retangulos cinzas contendo apenas texto pequeno (`nome + custo + tags de 7px`). Quando o personagem acumula `7 a 10` habilidades na reta final (`cols-3`), a Lei de Hick penaliza severamente o jogador, que precisa ler texto por texto em vez de reconhecer o icone da magia num piscar de olhos.

#### 5. Arquitetura da Tela Inicial Sobrecarregada e *Signifiers* Ocultos
* **Empilhamento Vertical na Taverna (`#screen-menu`)**: Empilha `7` blocos simultaneos na mesma tela sem barra de abas inferior (*Batalha / Classes / Forja / Colecao*): cabecalho com versao, barra de meta, lista rolavel de 10 classes, barra clicavel `#menu-relics-bar`, **tres botoes gigantes de inicio competindo por hierarquia** (`CONTINUAR PARTIDA`, `ENTRAR NA MASMORRA`, `ENTRAR + EQUIP ALEATORIO (AD)`), linha dupla (`Forja de Reliquias` duplicando `#menu-relics-bar` + `Bau Almas (Ad)`) e rodape repetindo `v1.0.0 Beta`.
* **Arvore de Habilidades Invisivel**: Desde a remocao do botao `ARV`, tocar em `#hud-portrait-box` e o **unico** caminho para abrir a Arvore de Habilidades, mas o retrato nao possui nenhum icone, moldura pulsante ou selo visual indicando que e um botao clicavel.
* **Gargalo de Modal Unico (`#modal-overlay`)**: Todas as janelas do jogo compartilham um unico container modal, impedindo consultar `TIPOS` ou `Atributos` como gaveta rapida sem desmontar o contexto anterior.

#### 6. Atrito na Economia de Turno e Falta de Deltas de Decisao
* **Reset Forcado ao Menu Raiz a Cada Turno (`2` toques por acao)**: A cada turno, o painel volta para `LUTAR | MOCHILA | FUGIR | EQUIP`. Como `LUTAR` representa mais de `90%` das acoes de toda a partida e `FUGIR` e proibido em Chefes e raro em salas comuns, dar `25%` da area nobre do polegar para `FUGIR` e exigir um toque extra em `LUTAR` todo turno adiciona centenas de toques desnecessarios por run (`~600` toques extras ate o Andar 30).
* **Comparacao de Equipamento sem Deltas (`+Verde` / `Vermelho`)**: O modal unificado de saque mostra os atributos brutos do item `ATUAL` ao lado do `NOVO`, exigindo subtracao mental (`+14 DEF` vs `+11 DEF`), sem exibir `+3 DEF` em verde ou alerta claro de perda de bonus de Set (`2/3 -> 1/3`), padrao ouro presente em *Card Guardians* e *Loop Hero*.
* **Ausencia de Previa Letal na Barra de HP**: Ao selecionar alvo, o jogador nao ve na barra de vida do monstro a faixa estimada de dano que o golpe causara (como em *Slice & Dice* ou *Into the Breach*), precisando estimar mentalmente a equacao da Bulbapedia.

## Parte 2: Simulacao Monte Carlo Completa (93.480 Partidas)

### 2.1 Metodologia da Bateria Empirica

O simulador em Python reproduziu com fidelidade `1:1` os dados declarativos extraidos de `www/js/data.js`, `www/js/classes_extra.js`, `www/js/dungeon.js` e toda a logica de combate e economia de `www/js/game.js` (`?v=137`), sem uso de anuncios (*0 Ads*), dividido em 4 suites:
* **Suite 1 (`45.600` runs)**: Todos os `19` caminhos de classe (`18` Prestigios + `Campones`) multiplicados pelas `3` estrategias (*Ataque Total*, *Defesa e Sustentacao*, *Hibrida Modular*) em `4` estagios da conta (`Conta Nova 0 Reliquias`, `Pre Andar 10 Nv.4`, `Mid Game Nv.5` e `Endgame Maximo Nv.7`), ate o Andar 32.
* **Suite 2 (`10.800` runs)**: Todas as **`72` combinacoes puras de ramos** (`18 Prestigios x 4 pares [A+A, A+B, B+A, B+B]`) no Endgame `Nv.7`.
* **Suite 3 (`20.880` runs)**: Benchmark controlado isolando cada um dos **`11` Conjuntos de Armadura** (+ baseline sem conjunto) e cada um dos **`14` Efeitos de Arma** em 6 arquetipos representativos.
* **Suite 4 (`16.200` runs)**: Teste de ablacao individual de cada uma das **`11` Reliquias Permanentes** isolada no nivel maximo contra `0 Reliquias` nas 9 classes regulares.

### 2.2 Curva Global de Dificuldade, Economia e Tempo Real de Conclusao

| Estagio da Conta e Estrategia | A1 % | A5 % | A10 % | A15 % | A20 % | A25 % | A30 % | Andar Medio | Min ate A10 | Min ate A30 | Nv / Ouro (A17) |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Conta Nova (Media Geral)** | `90,5%` | `18,4%` | `13,5%` | `13,2%` | `13,2%` | `13,2%` | `13,1%` | `5,65` | **`17,1 min`** | `52,2 min` | `23,2` / `1.046g` |
| Conta Nova: *Ataque Total* | `87,7%` | `16,0%` | `13,8%` | `13,7%` | `13,7%` | `13,7%` | `13,6%` | `5,50` | `15,4 min` | `43,8 min` | `23,2` / `1.039g` |
| Conta Nova: *Defesa Pura* | `92,7%` | `14,6%` | `5,8%` | `5,2%` | `5,1%` | `5,0%` | `5,0%` | `3,65` | `22,6 min` | `71,6 min` | `23,2` / `1.065g` |
| Conta Nova: *Hibrida Modular* | `90,9%` | `24,5%` | `20,9%` | `20,8%` | `20,7%` | `20,7%` | `20,7%` | `7,81` | `16,8 min` | `53,0 min` | `23,1` / `1.033g` |
| **Pre Andar 10 Nv.4 (Media)** | `98,3%` | `47,6%` | `36,7%` | `36,0%` | `35,9%` | `35,8%` | `35,6%` | `13,34` | **`16,9 min`** | `50,6 min` | `23,6` / `1.077g` |
| **Mid Game Nv.5 (Media)** | `99,9%` | `68,4%` | `56,4%` | `55,4%` | `55,3%` | `55,1%` | `54,8%` | `19,39` | **`15,1 min`** | `46,5 min` | `23,2` / `1.095g` |
| **Endgame Max Nv.7 (Media)** | `99,8%` | `75,5%` | `66,4%` | `65,4%` | `65,1%` | `64,8%` | `64,4%` | `22,18` | **`14,5 min`** | **`44,9 min`** | `23,2` / `1.079g` |
| Endgame Nv.7: *Ataque Total* | `100,0%` | `91,3%` | `90,2%` | `90,1%` | `90,1%` | `89,9%` | **`89,6%`** | `29,07` | `12,6 min` | `38,8 min` | `23,3` / `1.140g` |
| Endgame Nv.7: *Defesa Pura* | `99,3%` | `44,8%` | `24,9%` | `23,6%` | `23,3%` | `23,0%` | **`22,8%`** | `10,31` | `23,1 min` | `70,0 min` | `23,2` / `1.037g` |
| Endgame Nv.7: *Hibrida Modular* | `100,0%` | `90,5%` | `84,0%` | `82,5%` | `81,9%` | `81,3%` | **`80,8%`** | `27,14` | `14,1 min` | `44,7 min` | `23,2` / `1.061g` |

#### Diagnostico Frio da Curva Global e do Tempo de Sessao
1. **Meta de Tempo Mobile (`<= 20 min` ate o Andar 10) Cumprida**: Com os mapas `5x5` enxutos (`8 a 13` salas, media de `~352` salas em 30 andares) e o saque unificado em 1 cartao, o tempo real ate vencer o Andar 10 ficou em **`14,5 min` no Endgame** (`12,6 min` em *Ataque Total*, `14,1 min` em *Hibrida*) e **`17,1 min` em Conta Nova**. Uma campanha completa ate o Andar 30 dura em media **`44,9 min`** (`38,8 min` em *Ataque*, `44,7 min` em *Hibrida*). Apenas builds puras de *Defesa* estouram o teto (`23,1 min` ate A10 e `70,0 min` ate A30) pela lentidao das lutas.
2. **Economia de Nivel e Ouro no Andar 17 Estabilizada**: O jogador alcanca o Andar 17 no **`Nv.23,2`** com **`~1.080g` liquidos na carteira** (apos comprar pocoes, upgrades e refinos `+3`) e cerca de `7.700g` ao fechar o Andar 30, mantendo o Resetador (`~3.100g+`) e o refino Cosmico `+1 a +5` (`890g a 5.400g`) como drenos reais de fim de jogo.
3. **O Grande Desvio Matematico Descoberto: O Plato Pos Andar 10**:
   * **`95%` da mortalidade do jogo inteiro acontece entre os Andares 2 e 9**. Quem vence o Andar 10 vence o Andar 30 em `97%` das vezes (`66,4% -> 64,4%` no Endgame; `13,5% -> 13,1%` na Conta Nova), muito longe da meta de `< 1%` de taxa de vitoria no Andar 30!
   * **Causa raiz exata no codigo**: Em `www/js/data.js`, `EQUIP_RARITIES[3]` (*Lendario*) possui multiplicador **`2,30x`** e o refino `+3` multiplica por **`1,75x`** (`4,025x` sobre a curva `1 + (andar - 1) * 0,40`). Quando o jogador passa do Andar 10, ele acumula simultaneamente: Prestigio (`Nv.10`), 5 nos de Prestigio (`Nv.11 a 19` com `+22% a 50%` de Perfuracao e Roubo de Vida), Ultimate de `0 MP` (`Nv.20`) e `4` pecas Lendarias `+3` (chegando ao Andar 30 com `~1.485 HP`, `~276 ATQ/MAG` e `~150 DEF/DEFM`). Enquanto isso, o acelerador pos Andar 10 dos monstros em `www/js/game.js` foi reduzido para `1,020^c10` de HP (`+48,6%` no Andar 30) e `1,018^c10` de ATQ (`+42,8%`), valor insuficiente para acompanhar a explosao combinada de Prestigio + Lendario `+3` + Ultimate gratis.

### 2.3 Por Que *Ataque Total* e *Hibrida* Esmagam *Defesa e Sustentacao*?

A telemetria de causa de morte (`deathCauses`) explica por que *Defesa Pura* vence **`3,9x` menos partidas** no Endgame (`22,8%` contra `89,6%`) e leva quase o dobro do tempo:
* **Na Conta Nova (`0` Reliquias), a Estrategia *Hibrida Modular* e a Melhor (`20,7%` A30 vs `13,6%` Ataque e `5,0%` Defesa)**: Sem reliquias, *Ataque Total* morre cedo em salas com 2 a 3 monstros (`46,4%` das mortes em combate comum). Combinar 1 ferramenta defensiva/sustentacao com nos ofensivos (*Hibrida*) dobra a sobrevivencia inicial.
* **Os 2 Assassinos Matematicos das Builds de Defesa Pura**:
  1. **DOTs Percentuais Ignorando Defesa e Barreira (`23,4% a 39,5%` das mortes de Defesa!)**: Em `calcHeroDotTick`, *Queimadura* (`1/16 MaxHP`), *Veneno* (`1/13 MaxHP`) e *Sangramento* (`N/20 MaxHP`) escalam sobre a **Vida Maxima** do proprio heroi e **atravessam `100%` de `DEF`, `DEFM`, `Red.Dano` e `Barreira (ESC)`**. Quanto mais Vida Maxima um tanque empilha (`Anel de Rubi +56%`, `+8 HP` por nivel), maior o dano bruto que ele sofre de Veneno/Sangramento enquanto demora muitos turnos para eliminar os aplicadores.
  2. **Degradacao de Barreira (`50% + 5`/turno) + Escalonamento Infinito do Boss (`+6% ATQ/MAG` a cada 2t) + Corte de Cura no Turno 30**: Ramos puramente defensivos sem conversao ofensiva empurram lutas de Boss para `18 a 32` turnos (`53% a 61%` das mortes em Boss), onde o crescimento do chefe + *Overtime* a partir do Turno 23 (`+14%/turno`) + bloqueio total de cura/escudo no Turno 30 inviabilizam vencer por desgaste.

### 2.4 Desempenho de Todas as 10 Classes e 19 Caminhos de Prestigio

| Rank | Classe e Prestigio | Media A30 (Endgame) | Andar Medio (Endgame) | Ataque A30 (Endgame) | Defesa A30 (Endgame) | Hibrida A30 (Endgame) | Conta Nova A5 (Atq / Def / Hib) | Conta Nova A10 (Atq / Def / Hib) |
| :-: | :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **1** | **Barbaro: Berzerker** | **`92,3%`** | `30,31` | `98,0%` | `79,0%` | `100,0%` | `32,5%` / `64,5%` / **`93,0%`** | `31,5%` / `31,0%` / **`93,0%`** |
| **2** | **Explorador: Patrulheiro** | **`87,5%`** | `28,31` | `92,5%` | `72,0%` | `98,0%` | `20,5%` / `16,5%` / `30,0%` | `20,5%` / `12,0%` / `29,5%` |
| **3** | **Explorador: Cacador** | **`85,3%`** | `27,77` | `89,5%` | `68,5%` | `98,0%` | `20,0%` / `13,0%` / `20,5%` | `17,5%` / `11,5%` / `20,0%` |
| **4** | **Clerigo: Inquisidor** | **`82,5%`** | `27,11` | `95,5%` | `53,5%` | `98,5%` | `17,0%` / `18,5%` / `26,5%` | `9,0%` / `12,5%` / `17,0%` |
| **5** | **Barbaro: Guerreiro Totemico** | **`79,3%`** | `26,88` | `95,0%` | `43,0%` | `100,0%` | `29,0%` / `66,5%` / **`89,5%`** | `23,5%` / `26,0%` / **`83,0%`** |
| **6** | **Guerreiro: Mercenario** | **`69,0%`** | `23,20` | `91,5%` | `27,0%` | `88,5%` | `4,0%` / `5,5%` / `5,0%` | `3,5%` / `3,0%` / `4,5%` |
| **7** | **Artifice: Mecanico** | **`67,5%`** | `23,49` | `95,0%` | `7,5%` | `100,0%` | **`50,0%`** / `29,5%` / `44,5%` | **`49,0%`** / `4,0%` / `39,0%` |
| **8** | **Artifice: Alquimista** | **`67,0%`** | `23,04` | `95,5%` | `6,0%` | `99,5%` | **`54,0%`** / `11,5%` / `44,0%` | **`52,5%`** / `2,0%` / `42,5%` |
| **9** | **Clerigo: Sacerdote** | **`65,0%`** | `22,13` | `98,0%` | `1,0%` | `96,0%` | `22,5%` / `8,0%` / `38,0%` | `18,5%` / `0,0%` / `21,0%` |
| **10** | **Mago: Evocador** | **`61,5%`** | `21,36` | `90,0%` | `0,5%` | `94,0%` | `12,0%` / `10,0%` / `19,0%` | `10,5%` / `0,5%` / `18,0%` |
| **11** | **Mago: Arquimago** | **`61,2%`** | `21,12` | `91,0%` | `1,5%` | `91,0%` | `8,0%` / `4,0%` / `20,5%` | `8,0%` / `0,0%` / `18,0%` |
| **12** | **Ladino: Assassino** | **`61,0%`** | `20,04` | `83,0%` | `31,5%` | `68,5%` | **`0,0%`** / `1,5%` / **`0,0%`** | `0,0%` / `1,5%` / `0,0%` |
| **13** | **Ladino: Trapaceiro Arcano** | **`61,0%`** | `19,98` | `82,5%` | `30,0%` | `70,5%` | **`0,0%`** / `2,5%` / **`0,5%`** | `0,0%` / `2,5%` / `0,5%` |
| **14** | **Druida: Xama** | **`60,5%`** | `20,56` | `95,0%` | `0,0%` | `86,5%` | `11,0%` / `0,5%` / `9,5%` | `6,5%` / `0,0%` / `3,5%` |
| **15** | **Guerreiro: Paladino** | **`57,5%`** | `19,99` | `91,0%` | `0,0%` | `81,5%` | `4,5%` / `4,5%` / `1,5%` | `2,0%` / `0,0%` / `1,0%` |
| **16** | **Bruxo: Necromante** | **`57,3%`** | `19,98` | `83,0%` | `12,0%` | `77,0%` | `6,5%` / `12,5%` / `7,0%` | `6,0%` / `3,0%` / `3,0%` |
| **17** | **Bruxo: Warlock** | **`56,7%`** | `20,08` | `85,5%` | `1,0%` | `83,5%` | `3,0%` / `8,5%` / `4,5%` | `3,0%` / `0,5%` / `2,5%` |
| **18** | **Druida: Guardiao Espiritual** | **`26,8%`** | `13,65` | `79,0%` | `0,0%` | `1,5%` | `8,5%` / `0,0%` / `8,0%` | `1,0%` / `0,0%` / `0,0%` |
| **19** | **Campones (Classe Desafio)** | **`24,8%`** | `12,32` | `71,5%` | `0,0%` | `3,0%` | `0,5%` / `0,0%` / `4,0%` | `0,5%` / `0,0%` / `1,0%` |

### 2.5 Matriz das 72 Combinacoes Puras de Ramos (`AA, AB, BA, BB` no Endgame Nv.7)

| Prestigio | Base A + Prest A | Base A + Prest B | Base B + Prest A | Base B + Prest B | Diagnostico de Modularidade |
| :-- | :-: | :-: | :-: | :-: | :-- |
| **Guerreiro: Paladino** | `71%` (`24,1`) | `88%` (`28,5`) | **`36%` (`16,4`)** | `85%` (`28,3`) | `B+A` (*Muralha + Penitencia*) falta dano contra Boss |
| **Guerreiro: Mercenario** | `90%` (`29,0`) | `92%` (`29,6`) | `97%` (`31,3`) | `97%` (`31,1`) | Excelente sinergia cruzada nos 4 pares |
| **Mago: Arquimago** | `90%` (`29,0`) | `92%` (`29,6`) | `87%` (`28,7`) | **`30%` (`15,4`)** | `B+B` (*Gelo/Terra + Protecao*) falta DPS para Boss |
| **Mago: Evocador** | `94%` (`30,2`) | `90%` (`29,1`) | `75%` (`26,7`) | **`37%` (`18,8`)** | `B+B` (*Gelo/Terra + Especializar*) sofre com DOTs |
| **Ladino: Assassino** | `75%` (`24,5`) | `78%` (`25,2`) | `73%` (`23,9`) | `69%` (`22,7`) | Modularidade muito equilibrada nos 4 pares |
| **Ladino: Trapaceiro** | `80%` (`25,9`) | `80%` (`25,9`) | `77%` (`25,1`) | `76%` (`24,7`) | Modularidade muito equilibrada nos 4 pares |
| **Bruxo: Necromante** | `59%` (`21,6`) | `74%` (`25,4`) | `80%` (`26,0`) | `83%` (`27,0`) | Base `B` (*Maldicao*) escala melhor que Base `A` pura |
| **Bruxo: Warlock** | `59%` (`21,7`) | `77%` (`25,9`) | `61%` (`21,2`) | `84%` (`27,3`) | Ramo `B` (*Sacrificar*) supera `A` (*Evocar*) em +20% |
| **Explorador: Cacador** | `97%` (`31,0`) | `95%` (`30,6`) | `97%` (`31,2`) | `97%` (`31,0`) | Forte e consistente nos 4 cruzamentos |
| **Explorador: Patrulheiro** | `95%` (`30,4`) | `95%` (`30,4`) | `97%` (`31,2`) | `97%` (`31,2`) | Forte e consistente nos 4 cruzamentos |
| **Druida: Xama** | `88%` (`28,8`) | `65%` (`23,7`) | **`9%` (`7,6`)** | **`11%` (`8,9`)** | **Gargalo grave**: Base `B` (*Animismo*) trava antes do Nv.10 |
| **Druida: Guardiao Esp.** | **`0%` (`8,2`)** | `41%` (`21,9`) | **`3%` (`7,5`)** | **`7%` (`7,9`)** | **Gargalo duplo**: Base `B` (*Animismo*) e Prest `A` (*Evocador*) |
| **Clerigo: Sacerdote** | `97%` (`31,3`) | `87%` (`28,7`) | `80%` (`27,4`) | **`38%` (`17,2`)** | `B+B` (*Benzedeiro + Redimir*) sem magia ofensiva direta |
| **Clerigo: Inquisidor** | `99%` (`31,6`) | `97%` (`31,3`) | `97%` (`31,0`) | `95%` (`30,6`) | Muito forte mesmo vindo de Base `B` |
| **Artifice: Alquimista** | `99%` (`31,8`) | `100%` (`32,0`) | `85%` (`28,1`) | `91%` (`29,8`) | Base `A` (*Acido* `-38% DEF/DEFM`) domina desde o Nv.1 |
| **Artifice: Mecanico** | `100%` (`32,0`) | `98%` (`31,4`) | `89%` (`29,1`) | `74%` (`26,0`) | Todos viaveis; Base `A` (*Quimicos*) acelera muito |
| **Barbaro: Berzerker** | `100%` (`32,0`) | `99%` (`31,8`) | `100%` (`32,0`) | `100%` (`32,0`) | **Outlier S+**: vence quase 100% ate em Conta Nova |
| **Barbaro: Totemico** | `99%` (`31,7`) | `99%` (`31,8`) | `98%` (`31,6`) | `100%` (`32,0`) | **Outlier S+**: status base e passivas acima da curva |

### 2.6 Benchmark Controlado de Equipamentos (`11` Sets e `14` Efeitos de Arma)

| Rank | Conjunto de Armadura | Pecas | Andar Medio | Ganho vs Sem Set | A5 % | A10 % | A30 % | Diagnostico Frio |
| :-: | :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-- |
| **1** | **Cosmico** *(Exclusivo Rar.4)* | `4/4` | **`30,00`** | `+11,19` | `100,0%` | `100,0%` | `100,0%` | Poder omni atributo absoluto conforme proposto |
| **2** | **Fenix** *(Fogo)* | `3/3` | **`29,69`** | `+10,88` | `99,1%` | `98,8%` | `98,8%` | **Quase igual ao Cosmico**: `+16% Dano` + Queima gratis (`-22% FIS`) + `8%` cura pos luta |
| **3** | **Tempestade / Arcano** *(Raio)* | `3/3` | **`29,57`** | `+10,76` | `98,9%` | `98,3%` | `98,3%` | `+5 MP/t`, `-2 custo MP` e `+20% Dano` elimina toda gestao de mana |
| **4** | **Andarilho** *(Neutro)* | `3/3` | **`29,56`** | `+10,75` | `98,4%` | `98,3%` | `98,3%` | `10%` cura pos luta + `+4 MP/t` + `25%` economia de pocao + `10%` esquiva |
| **5** | **Gladiador** *(Neutro)* | `3/3` | **`28,44`** | `+9,63` | `97,8%` | `93,7%` | `93,2%` | `+25% Perfuracao` + `+12% Roubo de Vida` + `+4 ATQ` |
| **6** | **Geleira** *(Agua)* | `3/3` | **`27,33`** | `+8,52` | `93,8%` | `89,9%` | `89,4%` | `15% Red.Dano` + Gelo passivo ao apanhar (`-22% MAG` inimigo) |
| **7** | **Sombra / Vibora** *(Veneno)* | `3/3` | **`24,78`** | `+5,97` | `89,9%` | `80,8%` | `77,9%` | `+12% Esquiva` + `1` Ilusao inicial (bom em lutas curtas) |
| **8** | **Serafim** *(Sagrado)* | `3/3` | **`24,77`** | `+5,96` | `90,7%` | `80,6%` | `78,1%` | `+8% Vampirismo` e purificacao inicial equilibrados |
| **9** | **Sentinela** *(Neutro)* | `3/3` | **`24,74`** | `+5,93` | `94,0%` | `79,4%` | `77,0%` | Forte ate A5 (`94%`), perde folego sem bonus ofensivo |
| **10** | **Gargula** *(Terra)* | `3/3` | **`24,14`** | `+5,33` | `90,0%` | `77,4%` | `74,8%` | Escudo fixo inicial (`+14`) decai rapido nos andares altos |
| **11** | **Esqueleto** *(Maldito)* | `3/3` | **`23,58`** | `+4,77` | `87,2%` | `75,0%` | `73,7%` | Revive `30% HP` 1x/andar rende menos que sustentacao continua |
| **Base** | **Sem Conjunto (Pecas Mistas)** | `0/3` | **`18,81`** | `+0,00` | `68,6%` | `57,6%` | `57,1%` | Linha de base neutra com mesmos status brutos de peca |

* **Efeitos de Arma (`720` partidas/efeito)**: `bleed` (`27,69`), `poison` (`26,22`) e `burn` (`25,75`) dominam por aplicar DOT percentual com `100%` de chance em todo golpe; seguidos por `pierce` (`21,36`), `lightning` (`21,12`), `earth` (`20,40`), `arcane` (`20,03`), `stun` (`17,76`), `heavy` (`16,20`), `chill` (`16,07`), `vamp` (`15,85`), `dodge` (`14,76`), `holy` (`14,73`) e `crit` (`13,81`).

### 2.7 Benchmark de Impacto Marginal das 11 Reliquias Permanentes (`1.350` runs cada)

| Rank | Reliquia Permanente | Desbloqueio | Custo Total Max (Almas) | Andar Medio Solo | Ganho Liquido (Andares) | A5 % Solo | A10 % Solo | Eficiencia por 100 Almas |
| :-: | :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **1** | **Dente de Dragao** (`+49% Dano Hab.`) | Andar 15 | `966` | **`18,85`** | **`+11,17`** | `63,9%` | `60,3%` | `+1,16` andares |
| **2** | **Capa da Sombra** (`+14% Esq / +14% Crit`) | Andar 15 | `790` | **`13,91`** | **`+6,23`** | `46,8%` | `43,2%` | `+0,79` andares |
| **3** | **Espada Runica** (`+7 ATQ / +7 MAG`) | Andar 10 | `527` | **`13,81`** | **`+6,13`** | `47,3%` | `42,4%` | **`+1,16` andares** |
| **4** | **Presa Vampirica** (`+14% Roubo Vida`) | Andar 20 | `1.229` | **`13,07`** | **`+5,39`** | `44,4%` | `40,1%` | `+0,44` andares |
| **5** | **Broquel Antigo** (`+7 DEF / +7 DEFM`) | Inicial | `527` | **`12,89`** | **`+5,21`** | `45,4%` | `38,7%` | **`+0,99` andares** |
| **6** | **Amuleto de Safira** (`+63% MP + 4 MP/sala`) | Inicial | `439` | **`12,82`** | **`+5,14`** | `42,1%` | `39,6%` | **`+1,17` andares** |
| **7** | **Tomo do Sabio** (`+42% XP`) | Inicial | `614` | **`12,09`** | **`+4,41`** | `41,0%` | `37,0%` | `+0,72` andares |
| **8** | **Anel de Rubi** (`+56% HP Max`) | Inicial | `439` | **`10,97`** | **`+3,29`** | `37,9%` | `32,4%` | `+0,75` andares |
| **9** | **Coracao de Fenix** (`Revive 45% HP`) | Andar 20 | `130` | **`9,83`** | **`+2,15`** | `33,6%` | `28,7%` | `+1,65` (mas fraca p/ 1 slot) |
| **10** | **Moeda da Fortuna** (`+42% Ouro/Almas`) | Inicial | `614` | **`8,51`** | **`+0,83`** | `28,4%` | `24,5%` | Reliquia de *farm* |
| **11** | **Olho do Cartografo** (`Revela Salas Adj.`) | Andar 10 | `50` | **`7,10`** | **`-0,58`** | `22,8%` | `20,3%` | Zero poder em combate |

## Parte 3: Roteiro Priorizado de Recomendacoes (Alinhado ao Calendario Q1 2027)

### Etapa A: Calibracao Numerica e Balanceamento (Proximo Ciclo Imediato)
1. **Restaurar a Escalada Real do Andar 11 ao 30 (Fim do Plato Pos A10)**: Moderar `EQUIP_RARITIES[3].mult` (*Lendario*) de `2,30x` para `1,90x` e elevar o crescimento pos Andar 10 dos monstros para `(1,052^c10 HP, 1,046^c10 ATQ, +0,95*c10 DEF)` ate reconduzir a vitoria do Andar 30 no Endgame `Nv.7` para `1% a 3%`.
2. **Viabilizar *Defesa e Sustentacao***: Permitir que `DEF + DEFM` ou `Barreira` mitiguem `50%` dos ticks de DOT recebidos pelo heroi e adicionar conversao ofensiva leve nos 4 pares puramente defensivos (`Paladino B+A`, `Sacerdote B+B`, `Arquimago B+B`, `Evocador B+B`).
3. **Ajustar Outliers de Classe, Armas e Reliquias**: Tornar o ataque basico do Druida adaptativo (`max(ATQ, MAG)`) + golpe imediato ao invocar em *Animismo*; subir defesa inicial do Ladino (`2 -> 3 DEF/DEFM`); conter levemente o Barbaro (`88 -> 82 HP`, `Sangue Fervendo` max `+30%`); reduzir procs de DOT de armas basicas de `100%` para `50%`; ajustar `Dente de Dragao` de `+7%/nv` para `+5%/nv`; converter `Olho do Cartografo` em melhoria permanente fora dos 3 slots e adicionar regeneracao leve ao `Coracao de Fenix`.

### Etapa B: Refino Estetico, Ergonomia Cognitiva e HUD (Fase Visual Q1 2027)
1. **Eliminar Duplicacao do HUD em Combate**: Unificar as duas barras do heroi (`header.rpg-hud` vs `#pkmn-hero-plate`) e fundir as 3 exibicoes de intencao inimiga em 1 indicador pixel art limpo com previa de dano.
2. **Tipografia Legivel (`>= 10,5px`) e Toque Mobile (`>= 44x44px`)**: Trocar `'Courier New'` por fonte pixelada para titulos/numeros + *sans serif* limpa para textos densos, ampliar todos os microbotoes (`16px a 22px`) e unificar os rotulos `EQP` / `MOCHILA`.
3. **Combate em 1 Toque + Icones de Habilidade + Deltas Verdes/Vermelhos**: Iniciar o turno direto na grade de habilidades com icones pixel art `16x16` cromaticos, mostrar deltas `+Verde / -Vermelho` na comparacao de equipamentos, exibir previa de dano na barra de HP do alvo e organizar a Tela Inicial em abas inferiores com badge claro de Arvore no retrato.
