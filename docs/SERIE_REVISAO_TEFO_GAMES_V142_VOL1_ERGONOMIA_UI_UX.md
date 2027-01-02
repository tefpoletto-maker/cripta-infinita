# Serie Completa de Revisao Tefo Games (?v=142) | Volume I: Ergonomia Cognitiva, UI, UX e Interface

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
