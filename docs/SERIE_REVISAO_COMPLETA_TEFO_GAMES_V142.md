# Serie Completa de Revisao Tefo Games: Cripta Infinita (?v=142)

**Estudio:** Tefo Games (subdivisao de jogos da Cames)
**Versao Auditada:** `https://tefpoletto-maker.github.io/cripta-infinita/?v=142` (commit `7e51afda`)
**Composicao da Serie:**
* **Volume I:** Revisao Completa de Ergonomia Cognitiva, Ergonomia Fisica Mobile, UI, UX, Semiotica, WCAG 2.2 e Interface (Corpus Teorico Integral Tefo Games + UFSC Design).
* **Volume II:** Revisao Fria de Balanceamento, Economia de Almas/Ouro, ROI das Reliquias `Nv.5`/`Nv.10` e Gameplay (**53.280 partidas simuladas** na `?v=142`).
* **Volume III:** Roteiro Integrado de Execucao rumo ao lancamento no **Q1 de 2027**.

## Volume I: Revisao Ergonomica, UI, UX e Interface (Corpus Tefo Games)

**Projeto:** Cripta Infinita (`?v=142`, commit `7e51afda`)
**Estudio:** Tefo Games (subdivisao de jogos da Cames)
**Escopo deste Volume:** Auditoria fria, imparcial e sistematica de Ergonomia Cognitiva, Ergonomia Fisica Mobile, Arquitetura da Informacao, Semiotica, Design Emocional, Acessibilidade WCAG 2.2 e Prontidao Nativa (PWA e Capacitor 6), fundamentada no corpus teorico integral da Tefo Games e da formacao em Design da UFSC.

> [!IMPORTANT]
> **Postura Metodologica:** Esta revisao adota o protocolo de Critico Imparcial consolidado nos ciclos noturnos de *Sinucation* (`v0.5` a `v0.9.6`) e na metodologia de verificacao projetual de Rodolfo Fuentes e Bruce Archer. Nenhum elogio cosmetico substitui medicao empirica em pixels, contraste de luminancia, contagem de toques, carga na memoria de trabalho e projecao geometrica na viewport mobile padrao (`390x844px`, area interna util `372px` de largura).

## 1. Embasamento Teorico Unificado da Tefo Games

A avaliacao cruza tres eixos teoricos que sustentam os projetos digitais, editoriais e de jogos do estudio:

### 1.1 Eixo Cognitivo e de Interacao Humano Computador (IHC)
* **Celia Hodent (*The Gamer's Brain*, 2018):** Separa a experiencia da interface em **Percepcao** (legibilidade, contraste figura e fundo, agrupamento Gestalt), **Memoria** (nao exigir que o jogador retenha dezenas de variaveis ocultas na memoria de trabalho), **Atencao** (evitar ruido visual concorrente durante animacoes criticas) e **Affordances / Signifiers** (toda acao clicavel precisa comunicar forma, estado e consequencia antes do toque).
* **John Sweller (Teoria da Carga Cognitiva) e Nelson Cowan (`4 +- 1` agrupamentos):** A complexidade tatica das `10` classes, `18` prestigios, `56` ramos, `8` tipos elementais e `11` conjuntos constitui **Carga Intrinseca** desejavel (profundidade do RPG). Todo esforco mental gasto para decifrar abreviacoes, relembrar nos anteriores da arvore sem poder consulta-la ou distinguir botoes duplicados constitui **Carga Extrinseca** parasita e deve tender a zero. Em qualquer tela de decisao, os elementos simultaneos devem respeitar `3 a 5` blocos perceptivos.
* **Lei de Hick Hyman ($T = b \log_2(n + 1)$) e Jakob Nielsen (10 Heuristicas):** O tempo de decisao cresce logaritmicamente com o numero de opcoes nao categorizadas. A Heuristica #6 de Nielsen (*Reconhecimento em vez de Memorizacao*) exige que arvores, tipos, atributos e sinergias de conjunto estejam visiveis ou consultaveis a `1` toque no exato instante da escolha.
* **Bastien e Scapin (8 Criterios Ergonomicos, 1993):** Matriz canonica usada nesta auditoria para pontuar cada superficie nos criterios de **Conducao**, **Carga de Trabalho**, **Controle Explicito**, **Adaptabilidade**, **Gestao de Erros**, **Homogeneidade / Coerencia**, **Significado dos Codigos** e **Compatibilidade**.

### 1.2 Eixo Fisico Mobile, Semiotico e Sistematico (Corpus UFSC)
* **Lei de Fitts ($MT = a + b \log_2(2D/W)$) e Steven Hoober (Mapa do Polegar em Retrato):** Em uso com uma mao no celular (`390x844px`), o terco inferior (`y = 560..820px`) e zona natural de baixa fadiga; o centro (`y = 260..560px`) e zona de alcance medio; o topo (`y = 0..110px`) e zona de estiramento (*Ow Zone*), inadequada para acoes repetitivas de combate. Alvos primarios exigem `44x44pt` (Apple HIG) a `48x48dp` (Material Design) e afastamento das faixas gestuais do sistema operacional (`safe-area-inset`).
* **Leis da Gestalt e Semiotica Triadica de Charles Sanders Peirce:** Avalia como contornos e fundos criam **Regiao Comum** e **Figura e Fundo** sem oclusao espacial, e classifica os signos visuais do jogo em **Icones** (semelhanca pictorica imediata, como espada, pocao, escudo), **Indices** (vestigio causal direto, como fatia piscante de dano letal na barra de HP, aura dourada de Ultimate carregada, tremor de impacto) e **Simbolos** (convencoes arbitrarias que exigem aprendizado, como siglas `DEFM`, `ESC`, `ARV` ou glifos abstratos).
* **Bruce Archer e Rodolfo Fuentes (Rigor Sistematico e Verificacao Tecnica):** Aplicacao de parametros objetivos e verificaveis de controle tipografico, cromatico, dimensional e funcional antes da liberacao para producao final.
* **WCAG 2.2 (Acessibilidade Visual, Motora e Vestibular):** Contraste minimo `4.5:1` (AA) e ideal `7.0:1` (AAA) para microtipografia `10px a 12px`; tamanho minimo de alvo (`SC 2.5.8`); respeito a `prefers-reduced-motion` (`SC 2.3.3`) para jogadores com sensibilidade vestibular a *screen shake* e flashes de tela cheia.

### 1.3 Eixo Emocional, Diegetico e Cross-Studio Tefo Games (*Sinucation* x *Cripta Infinita*)
* **Donald Norman (Design Emocional em 3 Niveis) e Pieter Desmet (*Positive Design*):**
  * **Nivel Visceral:** Impacto imediato da arte pixelada `64x64`, paleta dark fantasy em bronze e ouro, trilha sonora procedural por bioma e *game feel* de impacto.
  * **Nivel Comportamental:** Fluidez sem atrito do combate em `1` toque, previsibilidade matematica honesta e ausencia de toques perdidos.
  * **Nivel Reflexivo e Emocoes Positivas (Desmet):** Senso de **Competencia** (vencer por merito tatico, nao por sorte opaca), **Autonomia** (liberdade modular de hibridizar ramos) e **Significado / Conquista** (Selos do Andar 30 por classe e Coroa Soberana no topo da Taverna).
* **Transferencia Direta da Ontologia Tefo Games (*Sinucation v0.5 a v0.9.6*):**
  1. **Honestidade Preditiva:** O jogador nunca deve clicar num botao de risco sem conhecer a regra ou probabilidade real do desfecho.
  2. **Inspecao Universal sem Perda de Contexto (*Build Peek*):** Inspirado no *Deck Peek* de *Balatro* e na inspecao universal de *Sinucation v0.9*, consultar estado da build nunca pode destruir nem ficar bloqueado por um modal de decisao.
  3. **Peso Diegetico vs Planilha:** A interface deve parecer artefato de masmorra viva, nao tabela administrativa comprimida.
  4. **Confirmacao Direta e Semantica Cromatica Invariavel:** Verde (`#45cc6a` / `#7dff9b`) exclusivamente para ganho, cura, aliado e vantagem; Vermelho (`#e33b4f` / `#ff7d8c`) exclusivamente para dano, perda, ameaça e letalidade; Ambar/Ouro (`#f9d84e`) para recurso nobre, selecao e Ultimate; Roxo/Ciano (`#d98bff` / `#5ce1ff`) para meta-progressao, cosmico e passivas permanentes.

## 2. Quadro Evolutivo de Notas Frias (?v=137 -> ?v=138 -> ?v=142)

| Criterio Ergonomico (Bastien & Scapin + Mobile UX) | ?v=137 | ?v=138 | ?v=142 | Diagnostico Frio do Estado Atual (?v=142) |
| :-- | :-: | :-: | :-: | :-- |
| **1. Conducao e Previsibilidade (Hodent / Honestidade Preditiva)** | 6,2 | 8,6 | **8,7** | Previa de dano na barra de HP + `LETAL` + deltas `+Verde/-Vermelho` + texto fixo claro nas reliquias (`?v=140..142`). Perde pontos por probabilidades ocultas na Fonte Arcana, ausencia de valores no botao de Ad da Fogueira e falta de previa da Arvore na Taverna. |
| **2. Carga de Trabalho e Densidade (Sweller / Cowan)** | 5,1 | 8,1 | **8,2** | Fim da triplicacao de HP/MP/Intencao em combate, saque unificado em `1` card e filtro `6+` skills. Ainda ha duplicacao do botao `MOCHILA` e `79,4%` das fontes espremidas entre `10,0px` e `11,5px`. |
| **3. Controle Explicito e Navegacao (Pilha de Modais)** | 6,4 | 7,8 | **7,8** | Trava `.turn-locked` eliminou cliques fantasma no turno inimigo, mas persiste a limitacao estrutural de `1` unico container `#modal-overlay` para `30` chamadas `openModal()` sem pilha de retorno (`Build Peek` bloqueado durante escolhas). |
| **4. Adaptabilidade e Ritmo (Fitts / Veteranos vs Iniciantes)** | 5,8 | 7,9 | **7,9** | Dock inferior `44px` + `ALVO 1/N` resolveu o combate com uma mao, mas falta toggle de `Velocidade 1x / 2x` para runs longas (`~300` salas ate o Andar 30) e falta opcao de `Reduzir Tremor`. |
| **5. Gestao de Erros e Protecao contra Toques Acidentais** | 6,8 | 8,5 | **8,3** | Confirmacao antes de sobrescrever run salva por Ad (`?v=132`) e separacao `Forjar` vs `Equipar` funcionam bem. Falta `safe-area-inset` contra gesto Home do Android sobre `.combat-dock` e falta confirmacao ao descartar item Raro+ no botao `LIXO`. |
| **6. Homogeneidade, Semiotica e Coerencia Visual (Peirce)** | 5,4 | 8,2 | **8,2** | `38` icones pixel-art `16x16` e `164` sprites `HD64` elevaram o padrao, mas ainda coexistem com `47` glifos Unicode/emojis nativos do SO, `34` sprites `32x32` antigos e o termo `"reliquia"` usado por engano no Altar Sombrio. |
| **7. Legibilidade Tipografica e Contraste (WCAG 2.2)** | 4,6 | 8,5 | **8,3** | Zero fontes `<10px` e zero `Courier New`; `15/18` pares cromaticos batem `AAA (>=7:1)`. Contudo, `.btn-gold:disabled` cai para **`2.93:1` (FAIL WCAG)** justamente sobre os custos em Almas na Forja. |
| **8. Design Emocional, Audio e Prontidao Nativa (Norman)** | 7,2 | 8,4 | **8,0** | `15` trilhas sonoras procedurais, VFX dedicados, Selos A30 e Coroa Soberana brilham no nivel Visceral e Reflexivo. A nota nativa cai pela ausencia de `sw.js` (PWA falha offline) e `viewport-fit=cover`. |
| **MEDIA GLOBAL PONDERADA (UX / UI / ERGONOMIA)** | **5,94** | **8,25** | **8,18** | **Bom nivel de Beta avancado, mas exige correcao de 6 gargalos estruturais (P0/P1) antes do polimento final Q1 2027.** |

*(Nota metodologica: a leve oscilacao de `8,25` para `8,18` decorre da inclusao, nesta serie completa Tefo Games, das medicoes fisicas de oclusao espacial Canvas x DOM, luminancia WCAG de estados `:disabled`, auditoria offline PWA e verificacao de `safe-area-inset` para Capacitor Android).*

## 3. Auditoria Cirurgica por Superficie Interativa

### 3.1 Superficie 1: Taverna e Selecao de Classe (`#screen-menu`)
**O que funciona em alto nivel:**
* **Hierarquia de CTAs na Zona do Polegar:** A separacao entre `CONTINUAR PARTIDA` (verde `#288047`, visivel apenas quando ha save ativo), `ENTRAR NA MASMORRA` (carmesim primario `46px`), `+ EQUIP (AD)` (ouro compacto) e a doca secundaria (`Forja Eterna | Bau Almas | Feedback`) respeita a Lei de Fitts e evita poluicao de botoes equivalentes.
* **Economia de Espaco Vertical:** A barra compacta `#menu-relics-bar` (`min-height: 38px`) libera mais de `470px` para `#class-list`, exibindo `4,5 a 5` cards simultaneos com *affordance* clara de rolagem vertical.
* **Design Reflexivo (Norman / Desmet):** Os Selos dourados de conquista do Andar 30 (`.class-conquest-seal`), a pílula `Selos A30: X/10` e o desbloqueio da `Coroa Soberana` acima do logotipo criam meta tangivel de maestria de longo prazo.

**Problemas e atritos identificados:**
1. **Ausencia Critica de Previa da Arvore (*Tree Peek*) na Taverna (Violacao de Nielsen #6 e Desmet Autonomia):** Ao tocar num `.class-card` desbloqueado, o card apenas muda a selecao; ao tocar num card bloqueado (`450 ou 500 Almas` / `R$ 6,90 ou R$ 7,90`), abre-se o modal de compra sem mostrar os `2` ramos base, os `2` prestigios, os `4` sub-ramos de prestigio nem a Ultimate da classe. O jogador compra no escuro ou precisa iniciar uma partida apenas para tocar no retrato `ARV` e descobrir o que cada ramo faz. Em *Sinucation v0.8* (`Colecao 4 Abas`) e em *Rogue Adventure*, toda classe pode ter seu kit completo inspecionado antes do desbloqueio ou inicio da partida.
2. **Sobrecarga Textual de 4 Linhas por `.class-card`:** Cada card empilha Nome + Badges de Recorde/Status + Papel (`11px`) + Ramos e Evolucoes (`10,5px`) + Linha completa de 6 atributos (`HP | MP | ATQ/MAG | DEF/DEFM` em `10,5px`). Adicionar um botao compacto `Ver Arvore` (ou icone de livro/arvore `34x34px` a direita do card) permitiria enxugar o texto corrido do card e entregar profundidade sob demanda (*Progressive Disclosure*).
3. **Micro-alvo Visual do Botao de Genero (`♂/♀`):** Embora o pseudo-elemento `.gender-swap-btn::after` (`inset: -6px`) expanda inteligentemente a area de toque real para `42x42px` (excelente pratica tecnica), a caixa visivel (`30x30px`, `right: -6px; bottom: -6px`) sobrepoe `22%` do canto inferior direito do retrato `64x64` do heroi.

### 3.2 Superficie 2: Forja Eterna (`#screen-forge`)
**O que funciona em alto nivel:**
* **Correcao Exemplar da Semantica das Reliquias (`?v=140` a `?v=142`):** A funcao `formatRelicForgeDesc()` eliminou `100%` da ambiguidade historica de `"por nivel"` (onde jogadores confundiam nivel da reliquia na Forja com nivel do heroi na run). Todo card agora explicita o bonus fixo exato no nivel atual e no proximo nivel (`Nv.1..5` ou `Nv.1..10`).
* **Controle Explicito nos Slots (`0/3` vs Passiva Permanente):** A separacao entre `Forjar (Custo)` e `Equipar (X/3)` introduzida apos feedback real eliminou a confusao do auto-equip silencioso, e o tratamento ciano distinto (`PASSIVA ATIVA: Nao ocupa slot!`) para o `Olho do Cartografo` comunica imediatamente sua regra especial.

**Problemas e atritos identificados:**
1. **Falha WCAG 2.2 no Preco das Reliquias Desabilitadas (`2.93:1 FAIL`):** Quando o jogador nao possui Almas suficientes, `.btn-gold:disabled` aplica `opacity: 0.42` sobre o gradiente dourado escuro (`#b8821c -> #754e0b`), derrubando a razao de contraste do rotulo `Forjar (55)` ou `Melhorar Nv.6 (112)` para **`2.93:1`** (abaixo ate do piso `3.0:1` de texto grande). Justamente quando o jogador quer planejar quantas Almas faltam para a proxima meta, o numero fica apagado.
2. **Lista Linear de 11 Cards sem Agrupamento de Progressao (Trilha de Campanha):** As `11` reliquias aparecem numa lista unica vertical misturando itens iniciais (`Andar 0`), desbloqueios de `Andar 10`, `Andar 15` e `Andar 20`, equipadas e nao compradas. Em *Sinucation v0.8*, a Loja adotou divisores claros de trilha de campanha. Agrupar ou filtrar por `Equipadas (X/3)` -> `Disponiveis` -> `Marcos Futuros (Andar 10 / 15 / 20)` reduz rolagem e reforca o senso de progressao.
3. **Falta de Barra Visual de Nivel (`Nv.X/5` e `Nv.X/10`):** Com a coexistencia de tres tetos distintos na `?v=142` (`Nv.1` em `2` reliquias, `Nv.5` em `6` reliquias e `Nv.10` em `3` reliquias), exibir apenas texto `(Nv.4/10)` vs `(Nv.4/5)` exige leitura analitica; micro-segmentos visuais (ou barra de progresso sob o titulo) deixariam instantanea a distancia ate a maximizacao.

### 3.3 Superficie 3: Exploracao, Minimapa e Salas Especiais (`#panel-explore` e `#panel-event`)
**O que funciona em alto nivel:**
* **Minimapa Estilo *The Binding of Isaac* com Fast-Travel sem Backtracking (`game.js:8980..9630`):** A combinacao de zoom por pinca/scroll (`1.0x a 3.2x`), arraste (`pan`), botao `1.0x Reset`, teleporte direto para qualquer sala resolvida e entrada em `1` toque em qualquer sala descoberta adjacente a salas limpas resolveu um dos maiores atritos do genero dungeon crawler no celular.
* **Sinalizacao Antecipada do Chefe:** A `Fogueira Especial (Antecamara do Chefe)` com moldura rubra no minimapa e seta pulsante vermelha (`#ff2e63`) no canvas elimina mortes acidentais por entrar na sala do Boss sem curar ou refinar.
* **Desambiguação do Descanso Longo:** O rotulo `Descanso (100% HP | Risco 35%)` e a escalada explicita anti-farm (`35% -> 60% -> 85% -> 100%`) cumprem com rigor a Honestidade Preditiva.

**Problemas e atritos identificados:**
1. **Duplicacao Residual do Botao `MOCHILA` na Mesma Tela (Violacao de Carga Extrinseca de Sweller):** Durante a exploracao, o jogador ve simultaneamente `MOCHILA` no Top HUD (`#btn-open-equip`, `32px` azul) **e** `MOCHILA (1/10)` em largura total na base (`#btn-bag`, `44px` dourado). Da mesma forma, durante o combate, ve `MOCHILA` no Top HUD **e** `MOCHILA` no `.combat-dock` inferior. Enquanto `MOCHILA` ocupa dois botoes permanentes, a **Arvore de Habilidades (`ARV`)** nao possui botao dedicado e depende de um selo miniaturizado de `10px` no canto do retrato (`#hud-portrait-box`), cujo significado simbolico `"ARV"` nao e obvio na primeira partida. **Solucao limpa:** substituir o botao `MOCHILA` do Top HUD por `ARVORE` (com icone `16x16`), deixando `MOCHILA (X/10)` exclusivamente na zona inferior do polegar tanto na exploracao quanto no combate.
2. **Dupla Interface de Movimento (Setas no Canvas `~37x34px` CSS vs D-Pad `46x46px`):** No canvas `480x300` (renderizado em `372x222px` numa tela de `390px`), os botoes quadrados de seta `48x48` internos correspondem a **`37,2 x 35,5px` reais em CSS** (abaixo dos `44px` recomendados por Fitts/Apple HIG), enquanto logo abaixo ha o D-Pad dedicado de `46x46px` **e** o minimapa clicavel. Manter os tres atalhos e positivo para adaptabilidade, mas aumentar as setas do canvas de `48` para `56` coordenadas internas (`~43,4px` CSS) garante consistencia motora.
3. **Quebra de Honestidade Preditiva na `Fonte Arcana` e na `Fogueira (Ad)` (`game.js:triggerFountainEvent` / `triggerRestEvent`):**
   * Na `Fonte Arcana`, o botao diz apenas `Beber da Fonte`, ocultando que ha `45%` de cura (`+45% HP + 100% MP`), `33%` de buff permanente (`+12 HP Max e +2 ATQ/MAG`) e **`22%` de veneno/dano direto (`12 + andar * 4`)**, ao passo que a sala de Armadilha informa `(${disarmPct}% sucesso)`.
   * Na `Fogueira`, o botao `Descanso + Treino Completos (Ad)` omite no rotulo os valores exatos que entrega (`+50% HP, +60% MP, +2 ATQ/MAG, +1 DEF/DEFM e +50% XP`).
4. **Incoerencia Terminologica no `Altar Sombrio` e Salas Mortas em `dungeon.js`:**
   * O texto do Altar Sombrio promete `"em troca de poder ou reliquia"`, mas entrega `+4 ATQ/MAG` ou `Equipamento Raro` (colidindo com o termo reservado **Reliquia** da Forja Eterna; criterio de *Homogeneidade* de Bastien & Scapin).
   * `ROOM_TYPES.ENCHANTER` e `ROOM_TYPES.RIDDLE` continuam declarados em `dungeon.js` e `game.js` (caindo em `'Sala vazia.'`), deixando `eventPool` restrito a apenas `3` eventos repetitivos (`Armadilha`, `Altar`, `Fonte`) ao longo de `30` andares.

### 3.4 Superficie 4: Arena 16-bit e HUD de Combate (`#screen-game` + `#panel-combat`)
**O que funciona em alto nivel:**
* **Revolucao Ergonomica do Ciclo 1 -> Ciclo 2 (`?v=138`):** A adocao do combate direto em `1` toque com `.combat-dock` inferior de `44px` (`HABILIDADES | ITENS | ALVO 1/N | MOCHILA | FUGIR`), o ocultamento automatico de HP/MP no Top HUD via `.in-combat-slim`, a fatia listrada `.pkmn-preview-slice` com selo pulsante `LETAL`, o painel `.enemy-intent-window` de `2` linhas sem truncamento critico e a trava `.turn-locked` colocam o fluxo tatico central muito acima da media de RPGs indie mobile.

**Problemas e atritos identificados:**
1. **Oclusao Geometrica Comprovada no Palco `372x222px` em Lutas Multi-Inimigos com Evocacoes (Violacao Grave de Gestalt Figura e Fundo):**
   * Em uma tela mobile de `390px`, `.stage-wrap` (`aspect-ratio: 480 / 286`) mede `372 x 221,6px` em CSS.
   * No topo, `.enemy-plates-wrap.multi-3` ocupa toda a largura (`left: 4px; right: 4px`) e desce ate `~68 a 78px` CSS (`y = 92 a 105` no espaco do canvas `480x300`).
   * Na direita inferior, `#pkmn-hero-plate` (`bottom: 4px; right: 4px; width: 196px`) cobre horizontalmente `x = 222..475` no espaco do canvas. Quando uma classe invocadora (`Bruxo`, `Evocador`, `Druida`, `Mecanico`, `Guerreiro Totemico`) possui **2 evocacoes ativas** (`.summons-hud`: `~46px`) + **3 a 4 pilulas de status** (`~24 a 38px`), a altura da `.hero-plate` cresce para **`132 a 148px` CSS**, subindo ate `y = 74px` CSS (`y = 100` no espaco do canvas)!
   * Ora, em `sprites.js:242-255`, o **Inimigo #2** (`count=2`: `{x: 412, y: 204, size: 92}`) ocupa `y = 112..204` e o **Inimigo #3** (`count=3`: `{x: 432, y: 210, size: 82}`) ocupa `y = 128..210` exatamente sobre `x = 390..473`! Resultado matematico: **a placa HTML do proprio Heroi cobre metade ou quase todo o corpo dos sprites dos Inimigos #2 e #3** na direita da arena, alem de bloquear o toque direto sobre esses sprites no canvas.
   * **Solucao arquitetural recomendada:** Mover `.summons-hud` para fora da sobreposicao do palco (ou compactar as 2 evocacoes numa linha horizontal `2 colunas` de `20px` de altura) e aumentar levemente a razao de aspecto do palco em combate ou ancorar os slots de inimigos `2` e `3` `22px` mais acima quando `.summons-hud` estiver visivel.
2. **Ausencia de Toggle de `Velocidade 1x / 2x` (*Fast Mode*) em Combate:** O ritmo contemplativo de `~1s por acao + banner` introduzido na `?v=133` e excelente para leitura inicial nos Andares `1 a 5`, mas em builds de invocacao (`2` aliados + `3` inimigos + ticks de Veneno/Queimadura/Sangramento = `7 a 9` micro-acoes por rodada) multiplica o tempo de animacao ao longo de `~300` salas ate o Andar 30. Todo benchmark maduro do genero (*Slay the Spire Fast Mode*, *Slice & Dice*, *Card Guardians 1x/2x*, *Honkai Star Rail*) oferece um botao persistente `1x / 2x` no canto do palco ou HUD de combate.
3. **Descoberta Pouco Evidente do Atalho de Ultimate no Sprite do Heroi:** Clicar no heroi no canvas dispara a Ultimate (`game.js:9131`) e ha o botao `#btn-ultimate` dourado abaixo do grid de skills, mas quando `#skills-grid` tem `7 a 10` habilidades e cria barra de rolagem interna, o jogador pode nao perceber imediatamente a relacao entre a pilula `ultProg (7/10)` na placa do heroi e o botao `ULTIMATE` no rodape do subpainel.

### 3.5 Superficie 5: Ecossistema de `30` Modais (`#modal-overlay`), Arvore e Configuracoes
**O que funciona em alto nivel:**
* **Comparador de Equipamentos com Deltas Pre-Calculados (`offerEquipmentDrop`):** A retirada da vitrine duplicada (`?v=137`) somada a caixa `.equip-delta-box` (`+Verde / -Vermelho`) eliminou aritmetica mental no saque.
* **Janela Secundaria Empilhada na Subida de Atributos (`#modal-secondary-card`):** Mostrar os 8 atributos atuais acima das 4 opcoes de atributo no nivel par resolveu com elegancia a falta de contexto numerico naquele modal especifico.

**Problemas e atritos identificados:**
1. **Gargalo Arquitetural #1 de UX da `?v=142`: Container Unico `#modal-overlay` sem Pilha (`modalStack`) Bloqueando *Build Peek* (`game.js:9044`):**
   * Existem **`30` pontos de chamada de `openModal()`** compartilhando **um unico DOM `#modal-overlay`** que cobre `100%` da tela (`inset: 0; z-index: 50`) e sobrescreve `innerHTML` sem historico.
   * **Impacto real na gameplay:** Nos momentos de maior complexidade cognitiva da partida (**Escolha Livre de Habilidade nos Niveis 1, 3, 5, 7, 9, 11, 13, 15, 17 e 19**, **Escolha de Classe de Prestigio no Nivel 10** e **Escolha de Saque / Bau do Chefe**), o jogador **fica impedido de tocar em `ARV` (ver quais nos anteriores pegou e o que vem no Nv.19/20), em `MOCHILA` (checar seu Set atual, arma equipada e encantamentos) ou em `TIPOS`**. Isso viola frontalmente o principio de *Inspecao Universal sem Perda de Contexto* aplicado em *Sinucation v0.9* e o *Deck Peek* de *Balatro* e *Slay the Spire*.
   * **Solucao arquitetural simples e definitiva:** Implementar `modalStack = []` em `openModal()` / `closeModal()` (`push` ao abrir modal de consulta `isPeek: true`, `pop` ao fechar restaurando o modal anterior intacto com seus callbacks!) e inserir uma barra de consulta rapida (`[Ver Arvore] [Ver Mochila/Sets] [Tipos]`) no topo dos modais de Level-Up, Prestigio, Resetador e Recompensa de Chefe.
2. **Ausencia de Fechamento por `Esc` ou Toque no Backdrop em Modais de Consulta:** `has_modal_stack_or_history = false`, `backdrop_click_closes_modal = false`, `escape_key_closes_modal = false`. Modais puramente informativos (`Arvore`, `Tipos`, `Intencoes dos Monstros`, `Configuracoes`, `Mochila`) obrigam o polegar a buscar o botao `Fechar` na base, sem aceitar `Escape` no desktop nem toque fora do card.
3. **Poluicao de Opcoes Mortas e Ausencia de Opcoes Funcionais em `Configuracoes` (`game.js:9369`):**
   * O modal de Configuracoes exibe `4` pilulas tracejadas `"English (Em breve)"`, `"Espanol (Em breve)"`, `"日本語 (Em breve)"`, `"中文 (Em breve)"` sem funcao alguma (ruido visual desnecessario no Beta BR), enquanto **nao oferece**: (a) `Velocidade de Combate (1x Normal / 2x Rapido)`, (b) `Tremor de Tela e Flashes (Ligado / Reduzido)` e (c) controle gradual de volume BGM vs SFX.
4. **Risco de Erro Irreversivel no Botao `LIXO` da Mochila (`openEquipModal`):** Clicar em `LIXO` num equipamento **Lendario** ou **Cosmico** guardado na mochila descarta o item instantaneamente em `1` toque sem confirmacao (criterio de *Gestao de Erros* de Bastien & Scapin). Itens `Raro+` ou `Pedras de Encantamento` exigem confirmacao rapida antes da destruicao permanente.

## 4. Auditoria Tecnica de Tipografia, Contraste WCAG 2.2, Semiotica e Nativo Mobile

### 4.1 Distribuicao Tipografica Real (`131` regras em `style.css` + `8` inline em `game.js`)
* **Conquista mantida:** `0` regras abaixo de `10,0px` e `0` ocorrencias de `'Courier New'`. O par `--font-ui` (`Trebuchet MS / Segoe UI`) + `--font-num` (`Consolas` com `tabular-nums`) tem otima nitidez.
* **Compressao na Base da Escala (`79,4%` entre `10,0px` e `11,5px`):** Das `131` declaracoes `font-size` do CSS, **`42` (`32,1%`) estao cravadas no piso absoluto de `10,0px`**, `23` em `10,5px`, `27` em `11,0px` e `12` em `11,5px` (`104/131 = 79,4%`), sobrando apenas `27` regras `>= 12px`. Quando quase quatro quintos da interface compartilham o mesmo micro-tamanho (`10 a 11px`), a hierarquia tipografica perde contraste escalar (Fuentes: diferenciacao entre nivel primario, secundario e metadado) e cansa a vista em sessoes de `35` minutos. Subir descricoes primarias de cards, skills e escolhas para `11,5px a 12,5px` reservando `10px` estritamente para badges curtos (`NV`, `TIPO`, `PILULA`) melhora a leitura rapida.

### 4.2 Medicao Completa de Contraste WCAG 2.2 (Luminancia Relativa)

| Par Cromatico Auditado na `?v=142` | Cor Texto | Cor Fundo | Razao | Classe WCAG 2.2 |
| :-- | :-: | :-: | :-: | :-: |
| Texto primario (`--text`) sobre Painel | `#f4f6fc` | `#101321` | **17,09 : 1** | AAA (`>= 7:1`) |
| Delta Positivo de equipamento sobre Delta Box | `#7dff9b` | `#101628` | **14,26 : 1** | AAA (`>= 7:1`) |
| Botao Secundario ativo sobre fundo escuro | `#f4f6fc` | `#232a45` | **13,06 : 1** | AAA (`>= 7:1`) |
| Raridade Comum sobre Card | `#d5dae8` | `#15192b` | **12,46 : 1** | AAA (`>= 7:1`) |
| Ouro / Titulos (`--gold`) sobre Painel | `#f4c542` | `#101321` | **11,35 : 1** | AAA (`>= 7:1`) |
| Tag de bloqueio da Forja sobre Card | `#ffb870` | `#15192b` | **10,24 : 1** | AAA (`>= 7:1`) |
| Texto secundario (`--muted`) sobre Painel | `#b2bdd9` | `#101321` | **9,83 : 1** | AAA (`>= 7:1`) |
| Raridade Lendaria sobre Card | `#ffb338` | `#15192b` | **9,75 : 1** | AAA (`>= 7:1`) |
| Raridade Incomum sobre Card | `#45d86b` | `#15192b` | **9,36 : 1** | AAA (`>= 7:1`) |
| Subtag de card de classe sobre Card | `#a6b4d4` | `#15192b` | **8,38 : 1** | AAA (`>= 7:1`) |
| Botao Gold ativo (`#ffffff` s/ `#6f4c10`) | `#ffffff` | `#6f4c10` | **7,73 : 1** | AAA (`>= 7:1`) |
| Almas (`--soul`) e Raridade Cosmica sobre Painel/Card | `#c58cff` | `#101321` | **7,54 : 1** | AAA (`>= 7:1`) |
| Delta Negativo de equipamento sobre Delta Box | `#ff7d8c` | `#101628` | **7,34 : 1** | AAA (`>= 7:1`) |
| Botao Primario ativo (`#ffffff` s/ `#a8243a`) | `#ffffff` | `#a8243a` | **7,05 : 1** | AAA (`>= 7:1`) |
| Raridade Rara (`#4da6ff`) sobre Card | `#4da6ff` | `#15192b` | **6,81 : 1** | AA (`>= 4.5:1`) |
| Botao Secundario `:disabled` (`opacity: 0.42..0.45`) | `#818697` | `#232a45` | **3,89 : 1** | AA-Large (`< 4.5:1`) |
| **Botao Gold `:disabled` (`Forjar / Melhorar` sem Almas)** | `#b09d7c` | `#6f4c10` | **2,93 : 1** | **FAIL (`< 3.0:1`)** |

* **Diagnostico:** Em vez de reduzir `opacity: 0.42` no botao inteiro (o que mistura o texto claro com o fundo marrom-dourado medio e mata o contraste do preco), o estado `:disabled` deve usar fundo dessaturado escuro dedicado (`background: #1a1d2b; border-color: #3e445e; color: #9aa3bf; opacity: 1`), elevando o contraste do texto desabilitado para **`5,8:1` (AA pleno)** enquanto sinaliza inequivocamente que o botao esta inativo.

### 4.3 Coerencia Semiotica e Consistencia de Densidade Pixel-Art (`HD64`)
1. **Hibridismo entre Pixel-Art `16x16` e `47` Glifos Unicode do Sistema:** Enquanto os botoes de skill, baloes do canvas e HUD usam os `38` icones pixel-art (`pxIconHtml`), `index.html` e `game.js` ainda renderizam `⚙` (engrenagem), `▲ ▼ ◀ ▶` (D-Pad), `★` (`23` ocorrencias), `♀ / ♂`, `✦`, `◈` e dezenas de emojis coloridos do SO em `describeEnemyIntentPlain` e textos de log/eventos. Em aparelhos Android variados, emojis nativos quebram a estetica SNES/GBA 16-bit que *Sinucation v0.8* resolveu ao migrar `100%` da iconografia para biblioteca proprietaria unificada.
2. **Assimetria Residual de Sprites no Jogo (`164` HD64 nativos vs `34` sprites `32x32` dobrados + Bioma Distorcido):** Conforme auditado em `PENDENCIAS_SPRITES_E_BOSSES.md`, `9` monstros do Folclore BR (Leva 8) e `25` variantes elementais (Leva 9) ainda estao em densidade `32x32` reescalonada, e as **Salas Distorcidas** aplicam apenas um filtro roxo em canvas (`sprites.js:630,902`) sobre o bioma comum em vez de possuirem o background dedicado `biome_distortion` de carne cosmica lovecraftiana.

### 4.4 Prontidao Nativa Mobile (Capacitor 6, Android Gesture Bar, Offline PWA e Vestibular)
1. **Zero `safe-area-inset` e Ausencia de `viewport-fit=cover` (`P0 Mobile Nativo`):**
   * `index.html` nao declara `viewport-fit=cover` na meta viewport e `style.css` possui **`0`** regras `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`.
   * No APK Capacitor Android (tela cheia / *edge-to-edge* obrigatorio a partir do Android 15 / SDK 35 na Play Store) e no iOS PWA standalone, `.combat-dock` (`HABILIDADES | ITENS | ALVO | MOCHILA | FUGIR`) fica colado a `8px` da borda inferior fisica, colidindo diretamente com a barra de gesto *Swipe Home* do sistema. Basta adicionar `viewport-fit=cover` e `padding: max(8px, env(safe-area-inset-top)) 9px max(10px, env(safe-area-inset-bottom))` em `.screen`.
2. **Ausencia de `sw.js` (`Service Worker`) na PWA (`sw_exists = false`):**
   * Apesar de `manifest.json` declarar `"display": "standalone"`, nao existe Service Worker fazendo cache de `index.html`, `style.css`, `js/*.js` e dos `190+` PNGs. Se o jogador abrir a PWA instalada no metro ou aviao sem sinal, o jogo falha ao carregar na web.
3. **Zero Suporte a `prefers-reduced-motion` (`WCAG 2.2 SC 2.3.3`):**
   * `vfx.js` e `style.css` aplicam *screen shake* (`vfx.getShakeOffset()`), flashes de tela cheia (`vfx.flash`), borda vermelha pulsante em `lowHp` e `lethalPulse` continuo sem consultar `window.matchMedia('(prefers-reduced-motion: reduce)')` nem oferecer toggle nas Configuracoes.

## 5. Matriz de Verificacao Projetual (Metodo Rodolfo Fuentes x Tefo Games) e Plano de Acao UI/UX

| Prioridade | ID | Problema Auditado na `?v=142` | Referencial Teorico Violado | Solucao Cirurgica Recomendada |
| :-: | :-: | :-- | :-- | :-- |
| **P0** | **UX-01** | Container unico `#modal-overlay` impede *Build Peek* (`ARV`, `MOCHILA`, `TIPOS`) durante escolhas de Nivel, Prestigio e Bau | *Sinucation v0.9* / *Balatro* / Nielsen #6 / Bastien & Scapin (Controle Explicito) | Implementar `modalStack` (`push/pop` sem perder callbacks) + barra de consulta `[Arvore] [Mochila] [Tipos]` no topo dos modais de escolha. |
| **P0** | **UX-02** | Oclusao geometrica dos Inimigos #2 e #3 pela `#pkmn-hero-plate` (`196px x 145px`) quando ha 2 evocacoes + status | Gestalt (Figura e Fundo) / Hodent (Percepcao Espacial) / Fuentes | Compactar `.summons-hud` em grade `2 colunas` de `22px` (ou move-la para faixa abaixo do palco) e elevar slots de inimigos `2` e `3` em `18px`. |
| **P0** | **UX-03** | Zero `env(safe-area-inset-top/bottom)` e sem `viewport-fit=cover` (conflito com barra gestual Android 15 / iOS sobre `.combat-dock`) | Fitts / Hoober / Play Store SDK 35 Edge-to-Edge | Adicionar `viewport-fit=cover` no `<meta name="viewport">` e `env(safe-area-inset-*)` no padding de `.screen` e `.modal-overlay`. |
| **P1** | **UX-04** | Impossivel consultar a Arvore de Habilidades das 10 classes na Taverna antes de comprar (`450-500 Almas`) ou iniciar run | Nielsen #6 (Reconhecimento) / Desmet (Autonomia) / *Sinucation* Colecao | Adicionar botao `Arvore` em cada `.class-card` (e dentro do modal de desbloqueio de classe) abrindo `openClassPreviewTreeModal(cls)`. |
| **P1** | **UX-05** | Ausencia de `Velocidade 1x / 2x` em combate para sessoes longas (`~300` salas ate Andar 30) | Bastien & Scapin (Adaptabilidade) / *Slay the Spire Fast Mode* | Adicionar botao `1x / 2x` no HUD/Configuracoes dividindo tempos de `sleep` e duracao de frames VFX por `0,52`. |
| **P1** | **UX-06** | Duplicacao do botao `MOCHILA` (Top HUD + rodape) enquanto `ARV` fica escondido num micro-selo `10px` no retrato | Sweller (Carga Extrinseca) / Hodent (Signifiers) | Trocar `MOCHILA` do Top HUD por `ARVORE` (icone pixel-art `16x16`), mantendo `MOCHILA (X/10)` apenas na zona inferior do polegar. |
| **P1** | **UX-07** | Contraste `2.93:1` (**FAIL WCAG**) em `.btn-gold:disabled` apagando o custo em Almas na Forja Eterna | WCAG 2.2 SC 1.4.3 / Hodent (Legibilidade) | Substituir `opacity: 0.42` por paleta escura dedicada `:disabled` (`bg #1a1d2b`, `texto #a4aec9`, contraste `5,9:1 AA`). |
| **P1** | **UX-08** | Probabilidades ocultas na `Fonte Arcana`, bonus ocultos no botao `Ad` da Fogueira e termo `"reliquia"` no Altar Sombrio | *Sinucation* (Honestidade Preditiva) / Bastien & Scapin (Homogeneidade) | Explicitar `45% Cura / 33% Buff / 22% Veneno` na Fonte, valores no botao da Fogueira e corrigir `"reliquia"` para `"equipamento raro"` no Altar. |
| **P2** | **UX-09** | `47` glifos Unicode/emojis nativos, `4` idiomas `"Em breve"` mortos nas Configuracoes, descarte `LIXO` sem confirmacao em Raro+, falta de `prefers-reduced-motion` e falta de `sw.js` | Peirce (Coerencia Semiotica) / Bastien & Scapin (Gestao de Erros) / WCAG 2.3.3 | Substituir glifos principais por sprites `16x16`, limpar pilulas mortas de idioma, adicionar toggle `Reduzir Tremor`, confirmar `LIXO` em Raro+ e registrar `sw.js` offline. |

## Volume II: Revisao de Balanceamento, Economia e Gameplay (53.280 Partidas ?v=142)

**Projeto:** Cripta Infinita (`?v=142`, commit `7e51afda`)
**Estudio:** Tefo Games (subdivisao de jogos da Cames)
**Amostra Empirica:** **53.280 partidas completas** simuladas em 12 nucleos sobre os dados declarativos exatos da `?v=142` (`10` classes, `18` prestigios, `56` ramos, `72` combinacoes puras, `11` reliquias com novos tetos `Nv.1 / Nv.5 / Nv.10`, `11` conjuntos de armadura, `14` efeitos de arma, `83` monstros comuns/expansao, `16` elites, `12` raros de distorcao e `49` chefes).

> [!IMPORTANT]
> **Sintese Executiva de Balanceamento (`?v=142`):** A calibragem macro pos-Bulbapedia manteve a conquista do Andar 30 rigorosamente dentro da meta de design (**`0,80%` global** e **`1,67%` no Endgame Max**) e o tempo ate o Andar 10 entre **`14,3 e 17,7 minutos`** (abaixo do teto de `20 min`). Contudo, a reestruturacao das reliquias na `?v=141` e `?v=142` (`Nv.5` nos percentuais e `Nv.10` em Broquel, Espada Runica e Capa da Sombra) redesenhou profundamente o meta de fim de jogo e expôs **7 assimetrias criticas** na retencao D1 das classes gratuitas, no ROI por Alma das reliquias, na viabilidade da Coroa Soberana (`10/10` Selos A30) e no loop de anuncios da Fogueira.

## 1. Curva Macro de Dificuldade, Pacing Mobile e Causas de Morte (?v=142)

### 1.1 Progressao por Patamar de Conta (`22.800` runs na Suite 1)

| Patamar de Conta (?v=142) | Configuracao de Reliquias | A1 (%) | A5 (%) | A10 (%) | A15 (%) | A20 (%) | A25 (%) | A30 (%) | Andar Medio | Min ate A10 | Min ate A30 | Salas / Run |
| :-- | :-- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| **T0 Conta Nova** | `0` reliquias | 94,32 | 31,77 | 25,74 | 22,18 | 10,67 | 0,60 | **0,02** | **6,34** | **17,68m** | 37,81m | 76,5 |
| **T1 Pre-A10 Medio** | Rubi Nv.3 + Safira/Sabio Nv.3 + Broquel Nv.5 | 99,88 | 80,04 | 74,32 | 68,04 | 39,63 | 4,77 | **0,74** | **16,27** | **15,96m** | 40,73m | 195,7 |
| **T2 MidGame A15** | Espada Nv.7 + Dragao Nv.4 + Capa Nv.7 / Rubi Nv.4 + Cartografo | 99,91 | 86,04 | 81,75 | 75,60 | 49,16 | 8,18 | **0,75** | **18,04** | **14,46m** | 36,08m | 217,0 |
| **T3 Endgame Max** | Espada/Broquel/Capa **Nv.10** + Rubi/Dragao **Nv.5** + Fenix + Cartografo | 100,00 | 94,81 | 92,47 | 88,25 | 67,46 | 20,37 | **1,67** | **21,24** | **14,31m** | **38,40m** | 256,2 |
| **Media Global (4 Tiers)** | Consolidado Suite 1 | **98,53** | **73,17** | **68,57** | **63,52** | **41,73** | **8,48** | **0,80** | **15,47** | **15,60m** | **38,26m** | **186,4** |

**Leitura fria da curva macro:**
* **Abertura justa e progressao nitida de poder:** O primeiro combate amaciado (`?v=125`) garante `94,32%` de vitoria no Andar 1 em conta zerada e `100,00%` no Endgame. Cada degrau da Forja entrega salto palpavel de alcance (`6,34 -> 16,27 -> 18,04 -> 21,24` andares).
* **Funil real nos Atos V e VI (Andares 21 a 30):** Mesmo no `T3 Endgame Max`, a sobrevivencia cai de `67,46%` no Andar 20 para `20,37%` no Andar 25 e **`1,67%` no Andar 30** (`1,37%` no Andar 31 do Modo Infinito), preservando o prestigio real dos Selos A30.
* **Pacing Mobile validado:** Os mapas densos `5x5` de `8 a 13` salas cumprem a meta de `< 20 minutos` ate o Andar 10 em todos os perfis (`14,31 a 17,68 min`), com sessao completa ate o Andar 30 em `~38,4 minutos` (`~256` salas).

### 1.2 Desempenho por Estrategia (`OFFENSE` x `DEFENSE` x `HYBRID`)

| Patamar e Estrategia | A1 (%) | A5 (%) | A10 (%) | A15 (%) | A20 (%) | A25 (%) | A30 (%) | Andar Medio | Min ate A10 | Mortes Boss (%) | Mortes Comum/Elite (%) | Mortes DoT / Turno 40 (%) |
| :-- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| **T0 Conta Nova: OFFENSE** | 91,58 | 17,05 | 14,95 | 13,95 | 9,26 | 1,00 | 0,05 | **4,31** | 14,46m | 24,1 | 66,9 | 8,9 / 0,0 |
| **T0 Conta Nova: DEFENSE** | 98,89 | 47,95 | 35,58 | 27,89 | 9,63 | 0,21 | 0,00 | **8,20** | 20,32m | 51,7 | 38,5 | 9,7 / 0,0 |
| **T0 Conta Nova: HYBRID** | 92,47 | 30,32 | 26,68 | 24,68 | 13,11 | 0,58 | 0,00 | **6,51** | 15,98m | 34,8 | 55,3 | 9,9 / 0,0 |
| **T3 Endgame Max: OFFENSE** | 100,00 | 87,26 | 86,68 | 84,89 | 70,16 | 25,16 | **3,74** | **20,81** | 11,50m | 85,1 | 12,3 | 0,2 / 0,0 |
| **T3 Endgame Max: DEFENSE** | 100,00 | 97,47 | 91,79 | 85,95 | 49,11 | 6,68 | **0,05** | **19,61** | 18,09m | **97,0** | 0,7 | 1,1 / **1,1** |
| **T3 Endgame Max: HYBRID** | 100,00 | 99,68 | 98,95 | 93,89 | 83,11 | 29,26 | **1,21** | **23,31** | 13,28m | 98,3 | 0,9 | 0,2 / 0,1 |

**Diagnostico Estrategico (`?v=138` -> `?v=142`):**
* **Hibridizacao (`HYBRID`) e o estilo mais consistente do jogo (`avgFloor 23,31` no Endgame, `98,95%` A10 e `83,11%` A20)**, confirmando o sucesso do sistema livre de ramos modulares da `?v=130`.
* **Compressao de `DEFENSE` nos Andares 21 a 30 (`A30 caiu de 0,32% na ?v=138 para 0,05% na ?v=142`):** Enquanto `OFFENSE` saltou para `3,74%` de A30 graças a `Espada Runica Nv.10` (`+10 ATQ/MAG`) + `Capa da Sombra Nv.10` (`+20% Crit/Esq`), a estrategia `DEFENSE` perdeu sustentacao ofensiva com a reducao da `Presa Vampirica` (`14% -> 10%`) e esbarra num muro de DPS nos Bosses dos Andares `21 a 30` (`97,0%` das mortes em Bosses, `70,26 min` nas raras vitorias A30 e `1,1%` de morte subita no limite de `40` turnos). A conversao defensiva `univBastionConv` (`0,32` acima do limiar) precisa subir levemente para `0,40` ou escalar dano de contra-ataque/escudo nos Andares `20+`.

## 2. Auditoria das 11 Reliquias na `?v=142` e Retorno por 100 Almas (ROI)

A Suite 4 (`10.800` partidas controladas nas 9 classes regulares em build hibrida, testando `0` reliquias vs `1` unica reliquia no seu `maxLvl` exato da `?v=142`) revela como os novos tetos `Nv.5` e `Nv.10` reordenaram o poder relativo e o custo-beneficio na Forja:

| Ranking | Reliquia (`?v=142`) | Trava | Nivel Max | Bonus Maximo Fixo (`?v=142`) | Custo Compra | Custo Total Max | Andar Medio Isolada | Ganho (`Delta` Andares vs `0` Rel.) | `Delta` Anterior (`?v=138` Nv.7) | **ROI (`Delta` Andares / 100 Almas)** | Veredito de Balanceamento |
| :-: | :-- | :-: | :-: | :-- | --: | --: | --: | --: | --: | --: | :-- |
| **1** | **Broquel Antigo** | Inicial | **Nv.10** | `+10 DEF e +10 DEFM` | 30 | 1.042 | **18,96** | **+11,10** | +8,24 | **+1,07** | **Forte demais p/ item Inicial** (supera reliquias de A15/A20 sozinho) |
| **2** | **Capa da Sombra** | Andar 15 | **Nv.10** | `+20% Esquiva e +20% Critico` | 45 | **1.564** | **16,12** | **+8,26** | +5,12 | +0,53 | **Dominante no Late Game** (`0,67%` A30 solo), mas carissima (`24,4%` da Forja) |
| **3** | **Coracao de Fenix** | Andar 20 | **Nv.1** | `Revive 50% + 12 ESC + 4% Cura/luta` | 130 | **130** | **15,53** | **+7,67** | +7,67 | **+5,90** | **Subprecificada** (ROI 10x maior que media; deveria custar `240 a 280` Almas) |
| **4** | **Espada Runica** | Andar 10 | **Nv.10** | `+10 ATQ e +10 MAG` | 30 | 1.042 | **14,54** | **+6,68** | +4,80 | +0,64 | **Muito bem calibrada** como ancora ofensiva do Andar 10 |
| **5** | **Anel de Rubi** | Inicial | **Nv.5** | `+40% HP Max e +10 Barreira` | 25 | 262 | **11,90** | **+4,04** | +6,17 | **+1,54** | **Excelente ancora inicial** (alto ROI no Early Game e teto saudavel) |
| **6** | **Dente de Dragao** | Andar 15 | **Nv.5** | `+20% Dano de Habilidades` | 55 | 578 | **11,86** | **+4,00** | +7,38 | +0,69 | **Saudavel**, mas empata com Anel de Rubi sendo trava A15 e custando o dobro |
| **7** | **Presa Vampirica** | Andar 20 | **Nv.5** | `+10% Roubo de Vida` | 70 | 735 | **11,08** | **+3,22** | +4,70 | +0,44 | **Fraca p/ trava Andar 20** (rende menos que Anel de Rubi custando `2,8x` mais) |
| **8** | **Amuleto de Safira** | Inicial | **Nv.5** | `+40% MP Max e +3 MP/sala` | 25 | 262 | **10,43** | **+2,57** | +3,47 | +0,98 | **Saudavel** para conjuradores no Early Game |
| **9** | **Tomo do Sabio** | Inicial | **Nv.5** | `+25% XP ganho` | 35 | 368 | **9,79** | **+1,93** | +3,20 | +0,52 | **Moderada** (amortecida pelo fator anti-overlevel Bulbapedia `((2L+10)/(L+Lp+10))^2.5`) |
| **10** | **Olho do Cartografo** | Andar 10 | **Nv.1** | `Passiva (0 slots): revela salas adj.` | 50 | 50 | **8,00** | **+0,14** | +0,14 | +0,28 | **Perfeita** (qualidade de vida pura sem ocupar slot de combate) |
| **11** | **Moeda da Fortuna** | Inicial | **Nv.5** | `+25% Ouro ganho` | 35 | 368 | **7,80** | **-0,06** | +0,25 | **-0,02** | **Armadilha de Slot** (ocupa 1/3 de slot de combate sem gerar sobrevida real) |
| **Ref.** | **Sem Reliquias (`NONE`)** | Inicial | `0` | Nenhum bonus | 0 | 0 | **7,86** | **0,00** | 0,00 | 0,00 | Linha de base pura |

**Tres descobertas matematicas decisivas nas Reliquias `?v=142`:**
1. **`Broquel Antigo Nv.10` (`+10 DEF / +10 DEFM`) virou a reliquia individual mais forte do jogo (`+11,10` andares) estando liberada no Andar 0:** Na formula Bulbapedia (`d_eff = 10 + DEF * 1.45`), somar `+10 DEF` e `+10 DEFM` ja no Andar 1 dobra o denominador defensivo do heroi (`14 -> 28,5`), reduzindo todo dano recebido pela metade nos primeiros 12 andares.
2. **`Presa Vampirica Nv.5` (`Andar 20`, `735` Almas, `+3,22` andares) perdeu competitividade de slot:** Como o jogador so pode equipar `3` reliquias ativas, no Endgame o trio `Broquel Nv.10 + Espada Runica Nv.10 + Capa da Sombra Nv.10` (ou `Coracao de Fenix`) supera `Presa Vampirica Nv.5` em todos os cenarios. Adicionar `+4 HP curado ao abater inimigos` ou elevar o custo-beneficio (baixando base de `70` para `50` Almas) devolve seu prestigio de recompensa do Andar 20.
3. **`Moeda da Fortuna Nv.5` (`-0,06` andares) nao justifica ocupar 1 dos 3 slots:** Transforma-la em `passiveAccount: true` (0 slots, com teto menor `+15% Ouro` ou trava Andar 10) ou acoplar `+12% desconto no Mercador e Ferreiro + +2 Barreira por peça refinada` elimina a armadilha para iniciantes.

## 3. Economia de Almas (Retencao D1), Economia de Ouro e Monetizacao

### 3.1 Alerta de Retencao D1 na Primeira Morte e Paradoxo Classes Gratuitas x Classes Pagas
A `BIBLIA_GAMEDESIGN_E_MOTORES.md` estabelece como Regra de Retencao D1 que **a primeira derrota precisa entregar pelo menos `25` Almas** (custo do `Anel de Rubi` ou `Amuleto de Safira`) para ensinar o loop da Forja Eterna sem frustracao.

Na `?v=142`, como `getFloorSoulCap(1) = 15` Almas e `getFloorSoulCap(2) = 13` Almas:
* Na media geral de `T0_ContaNova`, **`44,4%` das runs sem anuncio terminam com menos de `25` Almas** (`pctSouls25NoAd = 55,6%`; com anuncio de `Dobrar Almas 2x`, sobe para `95,1%`).
* **O problema agrava-se drasticamente nas 3 Classes Gratuitas Iniciais (`Guerreiro`, `Mago` e `Ladino`), que sao a porta de entrada de `100%` dos novos jogadores:**

| Classe Base | Modo de Acesso | Media T0 (`0` Rel.) Andar Medio | T0 Vitoria Andar 1 (%) | T0 Vitoria Andar 10 (%) | T0 Almas Medias / Run | **T0 Runs c/ `>= 25` Almas sem Ad (%)** | Media T3 Endgame Andar Medio |
| :-- | :-- | --: | --: | --: | --: | --: | --: |
| **Ladino** (`rogue`) | **Gratuita Inicial** | **1,65** | **87,33%** | **3,00%** | **26,0** | **22,0%** | **24,71 (#1)** |
| **Mago** (`mage`) | **Gratuita Inicial** | **4,12** | 95,50% | 14,50% | 47,0 | **44,8%** | 21,04 |
| **Guerreiro** (`warrior`) | **Gratuita Inicial** | **4,31** | 92,00% | 14,67% | 49,2 | **49,7%** | 21,05 |
| **Bruxo** (`bruxo`) | `450 Almas` ou `R$ 6,90` | 3,43 | 95,83% | 7,83% | 44,5 | 51,9% | 19,64 |
| **Explorador** (`ranger`) | `450 Almas` ou `R$ 6,90` | 4,57 | 97,67% | 17,67% | 49,2 | 42,7% | 21,73 |
| **Druida** (`druid`) | `500 Almas` ou `R$ 7,90` | **7,75** | 96,00% | 30,33% | 78,4 | **73,9%** | 20,83 |
| **Clerigo** (`cleric`) | `500 Almas` ou `R$ 7,90` | **10,52** | 99,50% | 48,50% | 95,0 | **74,7%** | 23,00 |
| **Artifice** (`artificer`) | `500 Almas` ou `R$ 7,90` | **11,42** | 99,83% | 47,33% | 99,5 | **79,7%** | 22,85 |
| **Barbaro** (`barbarian`) | `500 Almas` ou `R$ 7,90` | **11,99** | 99,50% | **60,00%** | 107,0 | **80,3%** | 21,47 |
| **Campones** (`peasant`) | Desafio A10 (Beta `R$ 100`) | 0,98 | 65,67% | 1,33% | 19,8 | 17,7% | 11,02 |

**Por que isso e um achado critico de Game Design e Monetizacao:**
1. **`78%` dos iniciantes que escolhem `Ladino` na primeira partida morrem antes de juntar `25` Almas** (media de andar `1,65` em `T0`), voltando para a Taverna de maos abanando sem conseguir comprar o `Anel de Rubi` (`25` Almas). Ao mesmo tempo, no `T3 Endgame Max` com `Capa da Sombra Nv.10`, o mesmo `Ladino` salta de `#9` para **`#1` absoluto do jogo (`avgFloor 24,71`)**! Ou seja: o Ladino tem piso base excessivamente fragil (`HP 58, DEF 2, DEFM 2`) e escalonamento tardio excessivo.
2. **Risco involuntario de percepcao *Pay-to-Win* no Early Game:** As classes vendidas por `R$ 7,90 / 500 Almas` (`Barbaro 11,99`, `Artifice 11,42`, `Clerigo 10,52`, `Druida 7,75`) alcancam **2,5x a 7x mais andares em conta nova** do que as `3` classes gratuitas (`1,65 a 4,31`), porque ja nascem com kits hibridos de cura/barreira/totens e atributos base mais generosos. Elevar levemente o piso inicial (`Nv.0 a Nv.4`) de `Ladino` (`HP 58 -> 64, DEF 2 -> 3`), `Mago` e `Guerreiro`, e adicionar um **Bonus de Primeira Partida da Conta (`+12 Almas no primeiro Game Over historico`)** garante `100%` de conversao na Forja no D1 sem inflar a economia permanente!

### 3.2 Horizonte Total da Conta (`9.301` Almas) e Economia de Ouro (`Early / Mid / Late`)
* **Horizonte F2P de Almas na `?v=142`:**
  * Comprar as `11` reliquias no `Nv.1`: **`530` Almas**.
  * Maximizar todos os upgrades das `11` reliquias (`?v=142`): **`5.871` Almas** (`3.648` Almas concentradas nas `3` reliquias `Nv.10`: `Capa da Sombra 1.564`, `Broquel 1.042`, `Espada Runica 1.042`).
  * Desbloquear as `6` classes por Almas (`2 x 450 + 4 x 500`): **`2.900` Almas**.
  * **Custo Total de Completude 100% F2P:** **`9.301` Almas** (`~66` runs medias de Mid/Endgame sem anuncio, ou `~35 a 40` horas de jogo), um volume de meta-progressao solido para mobile.
* **Auditoria do Ouro (Validacao da Correcao da Hiperinflacao):**
  * No **Andar 17**, todas as classes e patamares estabilizaram em **`Nv. 23,2 a 24,0`** e **`1.083g a 1.199g` de saldo em maos** (ante o bug antigo de `Nv.54` e `30.000g+`). Ao longo de uma run completa Endgame, o heroi arrecada em media **`9.202g` brutos** e gasta **`6.375g` (`69,3%` de drenagem ativa)** em Mercador e Ferreiro, terminando com `~2.827g`.
  * **Descompasso pontual de preco nos 2 Sinks de Late Game:** Como o saldo liquido real nos Andares `18 a 26` gira entre **`1.150g e 2.800g`**, a **Camara do Resetador Astral** (`1.650 + 85 * andar = 3.350g a 4.200g`) e os niveis `+3 a +5` do **Refino Cosmico** (`890g, 1.480g, 2.350g, 3.600g, 5.400g`, multiplicados ainda por `1 + 0,6 * floorRefines`) frequentemente encontram o jogador sem liquidez no momento em que a sala rara aparece. Reduzir o Resetador para `950 + 45 * andar` (`~1.850g a 2.300g`) e a tabela Cosmica para `[750, 1.250, 1.850, 2.600, 3.500]` mantem o peso pesado de Late Game dentro da liquidez real da economia corrigida.

### 3.3 Exploit Critico no Loop de Anuncios da Fogueira (`triggerRestEvent`)
* Enquanto a Ressurreicao por Ad foi corretamente travada em `1x por run` (`?v=131`) e o Bau de Almas em `3x por dia`, a opcao **`Descanso + Treino Completos (Ad)`** na Fogueira esta liberada **ilimitadamente em todos os 30 andares**.
* Assistir 1 anuncio por andar entrega cumulativamente ate o Andar 30: **`+60 ATQ, +60 MAG, +30 DEF, +30 DEFM, +15 niveis inteiros de XP extra e +50% HP / +60% MP todo andar`** (equivalente a carregar **seis Espadas Runicas Nv.10 e tres Broqueis Nv.10 extras**!). Isso destroi a calibragem `< 1%` do Andar 30 para quem assiste `30` anuncios (`~15 minutos` de propaganda dentro de uma partida de `38 minutos`) e fere a diretriz de monetizacao etica do projeto (*Rogue Adventure*).
* **Correcao direta:** Limitar `Descanso + Treino Completos (Ad)` a **`2 usos por partida`** (`r.adCampfireUsedCount < 2`), exibindo o contador `(2/2 restantes na run)` e os numeros exatos no botao.

## 4. Ranking Completo das 19 Trilhas de Classe e 72 Combinacoes de Ramos (?v=142)

### 4.1 Desempenho das 19 Trilhas no Endgame Max (`T3`) vs Conta Nova (`T0`)

| Pos. | Classe e Prestigio | T0 Media Andar | T3 OFFENSE Andar | T3 DEFENSE Andar | T3 HYBRID Andar | **T3 Media Andar** | T3 A30 OFF (%) | T3 A30 DEF (%) | T3 A30 HYB (%) | Status p/ Selo A30 |
| :-: | :-- | --: | --: | --: | --: | --: | --: | --: | --: | :-- |
| 1 | **Ladino -> Trapaceiro Arcano** | 1,71 | 25,85 | 24,53 | 24,88 | **25,09** | 2,00 | 0,00 | 1,00 | Viavel (`15,0%` em B+A) |
| 2 | **Ladino -> Assassino** | 1,60 | 19,59 | 25,42 | 27,95 | **24,32** | 2,00 | 0,00 | **14,00** | Forte (pico c/ Capa Nv.10) |
| 3 | **Druida -> Xama** | 9,01 | 24,31 | 20,66 | 26,13 | **23,70** | 1,00 | 0,00 | 0,00 | Saudavel (`1,0%` A30) |
| 4 | **Clerigo -> Inquisidor** | 10,34 | 23,35 | 23,44 | 24,06 | **23,62** | 3,00 | 1,00 | 4,00 | Referencia de equilibrio |
| 5 | **Artifice -> Alquimista** | 11,24 | 22,74 | 22,29 | 25,80 | **23,61** | 0,00 | 0,00 | 0,00 | Falta punch final A26-A30 |
| 6 | **Explorador -> Cacador** | 4,50 | 20,02 | 23,82 | 25,15 | **23,00** | 1,00 | 0,00 | 0,00 | Saudavel (`5,0%` em B+A) |
| 7 | **Clerigo -> Sacerdote** | 10,70 | 24,34 | 20,98 | 21,79 | **22,37** | 6,00 | 0,00 | 1,00 | Forte em A+A (`23,8%` A30) |
| 8 | **Guerreiro -> Mercenario** | 5,34 | 19,06 | 23,30 | 24,34 | **22,23** | 0,00 | 0,00 | 0,00 | **0% A30** (trava Selo Guerreiro) |
| 9 | **Barbaro -> Guerreiro Totemico** | 11,85 | 22,55 | 19,75 | 24,23 | **22,18** | 1,00 | 0,00 | 0,00 | Saudavel (`1,0%` A30) |
| 10 | **Artifice -> Mecanico** | 11,59 | 22,21 | 19,17 | 24,85 | **22,08** | 1,00 | 0,00 | 0,00 | Saudavel (`2,5%` em A+A) |
| 11 | **Mago -> Arquimago** | 4,09 | 19,62 | 20,78 | 25,67 | **22,02** | 1,00 | 0,00 | 3,00 | Saudavel (`1,0% a 3,8%` A30) |
| 12 | **Barbaro -> Berzerker** | 12,13 | 20,30 | 19,17 | 22,82 | **20,76** | 0,00 | 0,00 | 0,00 | Auto-penalidade pesa no A25+ |
| 13 | **Explorador -> Patrulheiro** | 4,64 | 19,80 | 19,77 | 21,82 | **20,46** | 1,00 | 0,00 | 0,00 | Saudavel (`1,25%` em B+B) |
| 14 | **Bruxo -> Warlock** | 3,46 | 22,86 | 14,19 | 23,64 | **20,23** | **52,00** | 0,00 | 0,00 | **Outlier quebrado em Sacrificar** |
| 15 | **Mago -> Evocador** | 4,15 | 17,46 | 19,40 | 23,31 | **20,06** | 0,00 | 0,00 | 0,00 | Lacaios derretem em AoE A22+ |
| 16 | **Guerreiro -> Paladino** | 3,29 | 19,23 | 16,00 | 24,34 | **19,86** | 0,00 | 0,00 | 0,00 | **0% A30** (trava Selo Guerreiro) |
| 17 | **Bruxo -> Necromante** | 3,39 | 18,43 | 17,61 | 21,09 | **19,04** | 0,00 | 0,00 | 0,00 | Escalonamento tardio fraco |
| 18 | **Druida -> Guardiao Espiritual** | 6,48 | 19,39 | 16,64 | 17,81 | **17,95** | 0,00 | 0,00 | 0,00 | **Pior prestigio (`14,86` em A+A)** |
| 19 | **Campones (5 Oficios)** | 0,98 | 14,25 | 5,64 | 13,16 | **11,02** | 0,00 | 0,00 | 0,00 | **Inviavel p/ 10o Selo A30** |

### 4.2 Outliers nas 72 Combinacoes Puras de Ramos (`Suite 2: 5.760 runs`) e Viabilidade da Coroa Soberana
1. **Outlier Explosivo para Nerf Cirurgico (`Bruxo -> Warlock: Maldicao + Sacrificar B+B`):**
   * Alcança **`29,23` de andar medio** e **`42,50%` de vitoria no Andar 30** (`52,00%` na Suite 1 Offense), enquanto seu ramo irmao `Evocacao + Evocar (A+A)` faz apenas **`18,27` de andar medio e `0,00%` A30** (abismo interno de **`10,96` andares**!). A multiplicacao simultanea de `wl_blood_pact` (`1.28 + 0.45 * HP_perdido`) + `bx_torment` (`1.25x`) + `curse_detonate / warlock_explode / warlock_ult` (`fullPierce` + `forceCrit` garantido) apaga Bosses de Fase 2 em `2` turnos. Reduzir `wl_blood_pact` para `1.16 + 0.28 * HP_perdido` e limitar `pierce` de `warlock_explode` a `0.65` (em vez de `1.00` total) alinha o ramo ao restante do elenco.
2. **Segundo Outlier Ofensivo (`Clerigo -> Sacerdote: Exorcista + Excomungar A+A` com `23,75%` A30 e `Ladino` com `14% a 15%` A30):**
   * Em `Sacerdote A+A`, `priest_dome` soma dano baseado no escudo total (`+30%` da barreira acumulada) com multiplicadores `holyVsEvil` contra Bosses malignos. Em `Assassino` e `Trapaceiro`, `Capa da Sombra Nv.10` (`+20% Esq/+20% Crit`) dispara `as_dodge_scales_dmg` e estagio maximo de critico simultaneamente.
3. **Bloqueio Matematico na `Coroa Soberana` (`10/10` Selos A30):**
   * `index.html:18` exige concluir o Andar 30 com **todas as 10 classes** (`0/10` Selos) para conquistar a `Coroa Soberana`.
   * Porem:
     * **Guerreiro (`Paladino` e `Mercenario`)**: ambos registraram **`0,00%` A30** nas `900` runs Endgame da Suite 1 e nas `640` runs da Suite 2 (morrendo entre os Andares `23 e 27` por falta de *burst* perfurante contra Bosses de Fase 2).
     * **Campones (`peasant`)**: pensado originalmente como *joke/challenge class*, estagna no **Andar `14,25`** mesmo com reliquias maximizadas `Nv.10` (`0,00%` A20 e `0,00%` A30), tornando o `10o Selo` matematicamente inalcancavel em jogo limpo! **Decisao de design necessaria:** ou a `Coroa Soberana` exige os **`9/9` Selos das classes regulares** (tratando o Selo do Campones como `10/9` *Coroa Divina / Secreta*), ou o Campones precisa receber uma **Transcendencia de Nivel 20 ("Heroi do Povo": converte os 5 Oficios Nv.5 num multiplicador `+45%` global + Ultimate de 0 MP mais forte)** para ter `~0,5% a 1,0%` real de chance no Andar 30!
   * **Ramos de Invocacao Pura Punidos no Late Game (`Guardiao Espiritual A+A 14,86`, `Warlock Evocar A+A 18,27`, `Patrulheiro Matilha A+A 19,46`, `Evocador 20,06`):** Nos Andares `20+`, ataques `multi` / AoE dos Bosses destroem evocacoes (cujo HP escala linearmente `hb + andar * hf`, enquanto o ataque dos Bosses escala exponencialmente `1.106^(andar-10)`!). Dar as evocacoes um termo exponencial suave pos-Andar 12 (`* 1.055^max(0, andar-12)`) corrige todos os `4` ramos invocadores de uma so vez.

## 5. Auditoria de Equipamentos: 11 Conjuntos e 14 Efeitos de Arma

### 5.1 Conjuntos de Armadura (`Suite 3A: 7.200 runs controladas em MidGame`)

| Conjunto (`setId`) | Pecas | Andar Medio | Ganho vs Sem Set (`16,09`) | Vitoria A15 (%) | Vitoria A20 (%) | Vitoria A25 (%) | Vitoria A30 (%) | Diagnostico |
| :-- | :-: | --: | --: | --: | --: | --: | --: | :-- |
| **Cosmico (`cosmic`)** | 4p | **29,99** | **+13,90** | 100,00 | 100,00 | 100,00 | **98,83** | Jackpot ultra-raro (`10%` Secret Boss / `0,6%` Loja); 4p juntas vencem o jogo sozinhas |
| **Andarilho (`wanderer`)** | 3p | **23,85** | **+7,76** | 98,50 | 85,50 | 27,33 | 0,17 | Melhor set regular (cura pos-luta + economia de pocoes + regen MP) |
| **Arcano (`arcane`)** | 3p | **23,14** | **+7,05** | 96,83 | 91,67 | 18,17 | 0,00 | Excelente para builds de magia e habilidades caras |
| **Geleira (`glacier`)** | 3p | **22,64** | **+6,55** | 95,17 | 82,67 | 15,33 | 0,00 | Forte mitigacao (`15%` Red. Dano + Congelamento passivo) |
| **Fenix (`phoenix`)** | 3p | **22,50** | **+6,41** | 95,00 | 85,00 | 8,50 | 0,17 | Otimo hibrido de dano + cura pos-combate |
| **Sentinela (`sentinel`)** | 3p | **21,77** | **+5,68** | 94,67 | 72,83 | 6,83 | 0,00 | Solido graças a conversao `30% DEF -> ATQ/MAG` no `[3p]` |
| **Gladiador (`gladiator`)** | 3p | **21,28** | **+5,19** | 91,00 | 64,50 | 10,67 | 0,00 | Bom set fisico (`+22%` Pierce + `12%` Vamp) |
| **Esqueleto (`skeleton`)** | 3p | **20,69** | **+4,60** | 91,67 | 55,00 | 8,50 | 0,00 | Equilibrado (revive 1x por andar + crit/esq) |
| **Gargula (`gargoyle`)** | 3p | **19,38** | **+3,29** | 87,67 | 39,67 | 3,50 | 0,00 | Abaixo da media (refletir `32%` causa pouco dano em Boss de muito HP) |
| **Serafim (`seraph`)** | 3p | **19,28** | **+3,19** | 83,33 | 57,50 | 2,50 | 0,00 | Abaixo da media (`+18% healPower` escala menos que Red. Dano) |
| **Sombra (`shadow`)** | 3p | **19,18** | **+3,09** | 83,33 | 47,50 | 6,67 | 0,00 | Mais fraco dos 10 sets (`1` ilusao inicial gasta no Turno 1) |
| **Sem Conjunto (`none`)** | 3p mistas | **16,09** | **0,00** | 64,33 | 41,50 | 8,83 | 0,17 | Linha de base sem sinergia de conjunto |

### 5.2 Efeitos de Arma (`Suite 3B: 6.720 runs controladas`)
* **Dispersao excessiva de `7,34` andares entre o topo e a base:**
  * **Tier S (`18,5 a 20,2` andares):** `earth` (`+6 Barreira em todo acerto`, **`20,20`**), `bleed` (`Sangramento crescente N/16`, **`19,88`**), `dodge` (**`18,71`**) e `poison` (`1/12 HP max/turno`, **`18,59`**).
  * **Tier A/B (`16,1 a 17,5` andares):** `pierce` (`+30%` perfuracao, `17,54`), `burn` (`17,37`), `vamp` (`17,14`), `lightning` (`+25%` pierce, `16,70`), `arcane` (`+3 MP/t`, `16,58`), `crit` (`+0.20x` mult crit, `16,12`).
  * **Tier C Subdimensionados (`12,8 a 15,3` andares):** `heavy` (`+12%` skillDmg, `15,30`), `stun` (`14,45`, travado por imunidade de stun em Bosses), `chill` (`13,60`) e **`holy` (`12,86`, apenas `+8 Barreira fixa no inicio da luta`, que nao escala com o andar e se torna irrelevante apos o Andar 6!)**.
* **Ajuste simples:** Fazer o efeito de arma `holy` conceder `+(8 + andar * 2) Barreira inicial + +15% dano contra Malignos`, `chill` aplicar `-12% Esquiva` alem da reducao de ataque e `heavy` subir de `+12%` para `+20%` `skillDmgPct`.

## 6. Revisao de Gameplay, Variedade Procedural e Salas (Andares 1 a 30+)

1. **Baixa Variedade de Eventos Nao-Combate (`3` eventos para `30` andares):** Em `dungeon.js:239`, `eventPool` contem apenas `[TRAP, ALTAR, FOUNTAIN]`, enquanto `ROOM_TYPES.RIDDLE` (Enigma) e `ROOM_TYPES.ENCHANTER` estao desativados como `'Sala vazia.'`. Ao longo de uma run de `256` salas (`~27` eventos), repetir apenas Armadilha, Altar e Fonte gera fadiga narrativa no Mid/Late Game. Reativar `RIDDLE` (Enigmas taticos / Apostas do Bobo da Corte) e adicionar `2 a 3` eventos de decisao moral/mutacao de build enriquecera substancialmente os Atos III a VI.
2. **Excelente Controle Anti-Frustracao Topologica (`dungeon.js`):** As travas da `?v=125` e `?v=131` (combate inicial solo suavizado, Elites e Salas Distorcidas estritamente em `dist >= 2`, garantia de pelo menos `1` combate comum no caminho ate qualquer Elite raro de `5%` no Andar 1, e Fogueira Especial obrigatoria antes do Boss) eliminaram `100%` das mortes injustas de abertura sem tirar a tensao tatica.
3. **Teto de 40 Turnos e Curas de Bosses (`?v=136`):** Mortes por `turn40_collapse` representaram `0,0%` em `OFFENSE`, `0,0% a 0,1%` em `HYBRID` e apenas `1,1%` em `DEFENSE` no Endgame, provando que a restricao de cura a `12/49` chefes frageis e a Forma 2 em `68%` HP resolveram as lutas infinitas de atrito.

## 7. Plano Cirurgico de Acao de Balanceamento e Gameplay (Rumo ao Q1 2027)

| Prioridade | ID | Alvo no Sistema | Ajuste Numerico / Mecanico Recomendado |
| :-: | :-: | :-- | :-- |
| **P0** | **BAL-01** | **Fogueira (Ad Ilimitado)** | Limitar `Descanso + Treino Completos (Ad)` a **maximo `2` usos por partida** (`adCampfireUsed < 2`), preservando a integridade do desafio `< 1%` A30 e a etica de monetizacao. |
| **P0** | **BAL-02** | **Retencao D1 e Piso das 3 Classes Gratuitas** | Conceder **Bonus Unico de Primeira Derrota da Conta (`+12 Almas`)** para garantir `>= 25` Almas na 1a visita a Forja, e elevar atributos base Nv.0 do `Ladino` (`HP 58->65, DEF 2->3, DEFM 2->3`), `Mago` (`HP 60->65, DEF 2->3`) e `Guerreiro` (`ATQ 10->11`). |
| **P0** | **BAL-03** | **Coroa Soberana (`10/10` Selos A30) e Campones / Guerreiro** | (a) Definir `Coroa Soberana` nos `9/9` Selos das classes regulares + `Selo Secreto 10/9` p/ Campones **ou** dar ao Campones Nv.20 passiva *Heroi do Povo* (`+40%` atributos ao fechar 5 Oficios); (b) dar `+15%` pierce nas Ultimates/Capstones de `Paladino` e `Mercenario` para destravar o Selo A30 do Guerreiro. |
| **P1** | **BAL-04** | **Outlier `Warlock: Sacrificar` (`52%` A30)** | Reduzir `wl_blood_pact` de `1.28 + 0.45 * missPct` para `1.16 + 0.28 * missPct` e `pierce` de `warlock_explode` de `100%` para `65%`, mantendo o ramo forte (`~3% a 5%` A30) sem trivializar os Bosses finais. |
| **P1** | **BAL-05** | **Sobrevivencia de Evocacoes Pos-Andar 12** | Multiplicar o HP maximo das evocacoes por `1.055 ^ max(0, andar−12)` para acompanhar o crescimento exponencial dos Bosses e reerguer `Guardiao Espiritual`, `Evocador`, `Necromante` e `Warlock Evocar`. |
| **P1** | **BAL-06** | **Reequilibrio de ROI das Reliquias `?v=142`** | (a) `Coracao de Fenix`: ajustar custo de `130` para `240` Almas; (b) `Moeda da Fortuna`: converter em `passiveAccount: true` (0 slots) ou somar `15% desconto em lojas`; (c) `Presa Vampirica`: reduzir base de `70` para `50` Almas e somar `+4% cura ao abater`; (d) `Broquel Antigo`: considerar mover os niveis `Nv.8 a Nv.10` atras da conquista do Andar 10. |
| **P2** | **BAL-07** | **Armas Tier C, Sets Tier B e Liquidez de Reset/Cosmico** | Buffar efeito de arma `holy` (`8 + 2*andar` ESC + `+15% vs Maligno`), `heavy` (`+20% skillDmg`) e `chill`; melhorar `[3p]` de `Sombra`, `Serafim` e `Gargula`; ajustar Resetador p/ `950 + 45*andar` e Refino Cosmico p/ `[750, 1250, 1850, 2600, 3500]`. |

## Volume III: Roteiro Integrado de Execucao Tefo Games Rumo ao Lancamento Q1 2027

Alinhado ao calendario oficial do estudio (congelamento de grandes mecanicas concluido na `?v=130`, seguido por Balanceamento Numerico -> Refino de Encontros e Salas -> Polimento Estetico, HUD e Nativo Mobile para lancamento no **Q1 de 2027**):

| Fase do Calendario | Escopo Tecnico Prioritario | Entregaveis Verificaveis |
| :-- | :-- | :-- |
| **Sprint 1: Fechamento Matematico e Economia (`BAL-01` a `BAL-07`)** | Travar Fogueira Ad em `2x/run`; Bonus D1 `+12 Almas` na 1a morte + piso Nv.0 de `Ladino/Mago/Guerreiro`; calibrar `Warlock Sacrificar`; escalar HP de evocacoes pos-A12 (`1.055^c12`); reprecificar `Coracao de Fenix` (`240`), `Moeda da Fortuna` (passiva 0 slots) e `Presa Vampirica`; destravar Selo A30 de `Guerreiro` e `Campones`. | Nova rodada Monte Carlo (`50k+` runs) confirmando `10/10` classes com A30 entre `0,4% e 4,5%` no Endgame e `>= 85%` de conversao D1 na Forja sem Ad. |
| **Sprint 2: Variedade de Encontros e Salas (`Andares 1 a 30`)** | Reativar `ROOM_TYPES.RIDDLE` (Enigmas / Apostas) + `3` novos eventos taticos nos Atos III a VI; explicitar probabilidades na `Fonte Arcana` e valores no botao da `Fogueira`; finalizar Chefes pendentes do Andar 30 (*Nyarlathotep* e *Divindade Final*). | `6+` eventos nao-combate distintos distribuídos por ato e Honestidade Preditiva em `100%` das salas interativas. |
| **Sprint 3: Arquitetura de Interface, HUD e Ergonomia (`UX-01` a `UX-09`)** | Pilha `modalStack` liberando *Build Peek* (`[Arvore] [Mochila] [Tipos]`) dentro de todos os modais de escolha; `Tree Peek` na Taverna pre-compra/pre-run; fim da oclusao da `#pkmn-hero-plate` sobre Inimigos #2 e #3; troca do `MOCHILA` duplicado do Top HUD por `ARVORE`; toggle `Velocidade 1x / 2x` + `Reduzir Tremor`; correcao WCAG de `:disabled` (`5,9:1 AA`). | Nota global de Ergonomia/UX `>= 9,3 / 10`, zero oclusao espacial em `390x844px` e `18/18` pares cromaticos aprovados em WCAG 2.2 AA/AAA. |
| **Sprint 4: Unificacao Estetica HD64 e Empacotamento Play Store (Q1 2027)** | Concluir as `34` sprites restantes `HD64` (Levas 8 e 9) + `biome_distortion` de carne cosmica; substituir os glifos Unicode principais por sprites `16x16`; ativar `viewport-fit=cover` + `env(safe-area-inset-*)`; registrar `sw.js` offline; gerar AAB assinado Capacitor 6 (SDK 35). | `100%` de densidade visual retro uniforme, funcionamento `100%` offline e conformidade total com Edge-to-Edge Android 15 na Google Play Store. |

