# Revisao Fria Ciclo 2: Ergonomia Cognitiva, UX/UI e Simulacao Completa (v1.0.0 Beta ?v=138 vs ?v=137)

Este documento registra o **Ciclo 2 de Auditoria Imparcial** da *Cripta Infinita* apos a implementacao integral das resolucoes extraidas do Ciclo 1 (`?v=137`), confrontando medicões reais de DOM em viewport mobile (`390x844`) e uma nova bateria empirica de **`53.280` partidas simuladas via Monte Carlo** na build corrigida (`?v=138`).

* **Codigo Auditado**: [index.html](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/index.html), [style.css](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/css/style.css), [game.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/game.js), [data.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/data.js), [classes_extra.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/classes_extra.js), [sprites.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/sprites.js) e [vfx.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/vfx.js).
* **Relatorio Base do Ciclo 1**: [REVISAO_ERGONOMIA_UX_UI_E_SIMULACAO_V137.md](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/docs/REVISAO_ERGONOMIA_UX_UI_E_SIMULACAO_V137.md).

> [!IMPORTANT]
> **Sintese Executiva Fria (`?v=137` para `?v=138`)**:
> 1. **Salto de Ergonomia e UI Mobile (`5,9 / 10` para `8,2 / 10`)**: `100%` das `72` regras tipograficas sub `10px` e `100%` das ocorrencias de `'Courier New'` foram eliminadas (`0` elementos `< 10px` em `139` regras; piso `10,0px`, mediana `11,0px`). O combate passou a operar em **1 toque na zona do polegar** (grade aberta no Turno 1 + dock inferior de `44px` com ciclador `ALVO 1/N`, `HAB.`, `ITENS`, `EQUIP` e `FUGIR`), eliminando a duplicacao de HP/MP do heroi, a triplicacao de intencao inimiga e os emojis vetoriais do sistema operacional (substituidos por `38` sprites autorais `16x16` em pixel art), alem de adicionar previa de dano e selo `LETAL` na barra de HP inimiga e deltas `+Verde / Vermelho` na comparacao de saque.
> 2. **Fim do Plato Pos Andar 10 e Meta `< 1%` Atingida (`0,81%` Global)**: A taxa de conclusao do Andar 30 caiu do plato artificial de `64,4%` (`13,1%` ate em Conta Nova!) para **`0,02%` em Conta Nova**, **`0,72%` no Pre Andar 10 (`Nv.4`)**, **`0,67%` no Mid Game (`Nv.5`)** e **`1,82%` no Endgame Maximo (`Nv.7`)**, totalizando **`0,81%` na media geral** com progressao monotona real andar a andar (`91,9%` A10 -> `87,5%` A15 -> `67,4%` A20 -> `21,4%` A25 -> `1,82%` A30 no Endgame) e tempo ate o Andar 10 preservado em **`14,55 a 17,68 min`**.
> 3. **Reabilitacao da Defesa e Compressao de Outliers**: A mortalidade por DoT no Endgame caiu de `23% a 39%` para **`0,4%`**, elevando *Defesa e Sustentacao* de `3,65` para **`8,21` andares medios** na Conta Nova (melhor estrategia inicial!) e de `10,31` para **`19,37` andares medios** no Endgame. Todos os `18` Prestigios regulares agora convergem na faixa estreita de **`17,57 a 24,84` andares medios** (amplitude reduzida de `16,66` para **`7,27` andares**), o `Druida Animismo + Evocador` saltou de `7,47` para **`19,39`**, a amplitude das `14` armas caiu pela metade (`13,88` para **`6,84` andares**) e o `Coracao da Fenix` subiu para o topo das reliquias (`+7,67` andares) ao lado do `Broquel de Ferro` (`+8,24`) e `Dente de Dragao` (`+7,38`).

## Parte 1: Resolucoes Implementadas e Nova Auditoria Fria de UX/UI (?v=138)

### 1.1 Matriz de Resolucoes Aplicadas na Interface e Ergonomia Cognitiva

| Problema Diagnosticado no Ciclo 1 (?v=137) | Solucao Concreta Implementada (?v=138) | Medicao Real Verificada em Viewport `390x844` |
| :-- | :-- | :-- |
| **Microtipografia (`54,1%` regras `< 10px`, min `6,5px`) e fonte `'Courier New'`** | Nova pilha tipografica (`--font-ui: 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif` + `--font-num: 'Consolas', ui-monospace` com `tabular-nums`) e revisao das `139` regras CSS/JS. | **`0` regras `< 10px`** (`min 10,0px`, `mediana 11,0px`, `max 23,0px`) e **`0` ocorrencias de `'Courier New'`**. |
| **Alvos de toque subdimensionados (`16px a 22px`)** | Redimensionamento de `.gender-swap-btn`, `.hud-mini-btns`, `.gear-btn`, `.dpad-btn`, setas de porta do canvas e botoes de menu/combate. | Genero `30x30px`, `MOCHILA`/`TIPOS`/`SAIR` `32px` alt., D Pad `46x46px`, Setas Canvas `48x48px`, Dock Combate `44px` alt., Menu CTAs `46px a 50px` alt. |
| **Heroi duplicado no combate (`8` dados repetidos)** | Classe dinamica `.rpg-hud.in-combat-slim` oculta as barras superiores de HP e MP durante o combate, mantendo `#pkmn-hero-plate` como fonte unica. | **`0` barras duplicadas de HP/MP** em combate; header encolhe para `80px` exibindo retrato `ARV`, XP, Ouro e utilitarios. |
| **Intencao inimiga triplicada e emojis do SO** | Removida a `.intent-bar` duplicada de dentro de `.enemy-card`; baloes da arena e `#enemy-intent-panel` unificados com sprites `16x16` em pixel art + dano numerico nitido. | **`38` icones `16x16` pixel art** em [vfx.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/vfx.js); **`0` emojis vetoriais do SO** em baloes, banners, painel de intencao e botoes de combate; `minTop = 104` evita sobreposicao em lutas multiplas. |
| **Combate em `2` toques por turno (`~600` toques extras)** | `#pkmn-moves-menu` abre direto no Turno 1 (`1-Tap Combat`) com icones `16x16`, borda cromatica por elemento, barra de filtro (`TODAS / OFENSIVAS / SUPORTE`) a partir de `6+` skills e dock inferior fixo. | **`1` unico toque por turno** para atacar; dock inferior (`372x46px` em `y=790`) agrupa `HAB.`, `ITENS (N)`, `ALVO 1/N`, `EQUIP` e `FUGIR` no arco natural do polegar. |
| **Ausencia de previa visual de dano/morte e deltas de item** | Fatia listrada `.pkmn-preview-slice` + sufixo `(-N)` e pilula `LETAL` em tempo real na barra de HP do alvo; bloco `.equip-delta-box` (`Impacto ao Equipar`) nos saques. | Previa ao vivo validada (`7/32 (-12)` + selo `LETAL`; `33/33 (-18)`); deltas cromaticos `+1 DEF`, `+2 DEFM`, `+10 HP` e aviso de ativacao/perda de Set validados sem vitrine duplicada. |
| **Arvore oculta no retrato e Taverna poluida** | Selo verde `.tree-signifier-pill` (`ARV`, `28x16px`) ancorado no retrato; menu inicial reorganizado em `.menu-start-row` + `.menu-dock-row` sem botao de Forja ou versao duplicados; `Olho do Cartografo` convertido em passiva de `0` slots. | `1` unica referencia de Forja e `1` unica tag de versao no menu; toque no retrato `ARV` abre a Arvore na hora; zero overflow horizontal ou vertical (`bottom 836 <= 844`). |

### 1.2 Novo Placar Comparativo Frio (`0 a 10`: ?v=137 vs ?v=138 vs Benchmarks)

Avaliacao fria e imparcial mantendo exatamente a mesma regua de exigencia dos quatro benchmarks comerciais:

| Dimensao Ergonomica e de UI | ?v=137 (Ciclo 1) | ?v=138 (Ciclo 2) | Evolucao | Slice & Dice | Card Guardians | Dawncaster | Shattered PD |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **1. Legibilidade e Tipografia Mobile** | `4,5` | **`8,0`** | `+3,5` | `9,5` | `8,5` | `8,5` | `8,5` |
| **2. Alvos de Toque e Zona do Polegar** | `5,0` | **`8,0`** | `+3,0` | `9,0` | `9,0` | `9,5` | `7,5` |
| **3. Economia de HUD (Zero Redundancia)** | `4,5` | **`8,0`** | `+3,5` | `10,0` | `8,5` | `8,5` | `8,5` |
| **4. Coesao de Iconografia e Semiotica** | `5,0` | **`8,5`** | `+3,5` | `9,5` | `9,0` | `8,5` | `9,5` |
| **5. Signifiers e Descoberta de Funcoes** | `5,5` | **`8,0`** | `+2,5` | `8,5` | `9,0` | `8,0` | `7,5` |
| **6. Arquitetura de Menus e Navegacao** | `6,0` | **`7,5`** | `+1,5` | `9,0` | `8,5` | `8,5` | `8,0` |
| **7. Economia de Toques por Turno** | `6,0` | **`9,0`** | `+3,0` | `9,5` | `9,0` | `9,0` | `8,5` |
| **8. Suporte Cognitivo a Decisao (Deltas/Previa)** | `5,5` | **`8,5`** | `+3,0` | `10,0` | `8,0` | `8,5` | `7,5` |
| **9. Feedback Audiovisual (*Game Feel* / *Juice*)** | `8,5` | **`8,5`** | `0,0` | `8,0` | `8,5` | `8,0` | `7,5` |
| **10. Ritmo de Sessao e Pacing Mobile** | `8,5` | **`8,5`** | `0,0` | `9,5` | `8,0` | `8,0` | `8,0` |
| **Media Geral de UX/UI Mobile** | **`5,9 / 10`** | **`8,25 / 10`** | **`+2,35`** | **`9,3 / 10`** | **`8,6 / 10`** | **`8,5 / 10`** | **`8,1 / 10`** |

```mermaid
flowchart TD
    subgraph Nova["Tela de Combate Corrigida (?v=138): Fluxo Limpo de 1 Toque"]
        N1["1. Header Compacto (80px): Retrato ARV + XP + Ouro + MOCHILA/TIPOS/SAIR (Sem HP/MP duplicado)"]
        N2["2. Placas Inimigas: Barra HP com Fatia de Previa (-N) + Selo LETAL + Status"]
        N3["3. Arena 480x300: Baloes Pixel Art 16x16 c/ Dano + Placa Unica do Heroi (HP/MP)"]
        N4["4. Painel de Intencao Unificado: Icones Pixel Art 16x16 + Descricao Clara"]
        N5["5. Grade de Habilidades Aberta no Turno 1: Icone 16x16 + Cor Elemental + Filtro (6+ skills)"]
        N6["6. Dock do Polegar (44px): HAB. | ITENS (N) | ALVO 1/N | EQUIP | FUGIR"]
        N1 --> N2 --> N3 --> N4 --> N5 --> N6
    end
```

### 1.3 Analise Fria das Lacunas Residuais de UX/UI (Por Que `8,25` e Nao `9,3`?)

Para manter rigor imparcial rumo a etapa final de polimento estetico do **Q1 de 2027**, restam quatro pontos que explicam a diferenca residual de `0,35 a 1,05` ponto frente a *Card Guardians* e *Slice & Dice*:
1. **Container Modal Unico (`#modal-overlay`)**: O jogo ainda utiliza uma unica camada modal. Abrir `TIPOS` durante uma decisao de Mercador ou Bau substitui o modal ativo em vez de empilhar uma gaveta leve (*bottom sheet*) sobre o contexto anterior.
2. **Fontes de Sistema vs Fonte Pixel Display Dedicada**: A troca de `'Courier New'` por `'Trebuchet MS' / 'Segoe UI'` + `'Consolas'` resolveu 100% da crise de leitura, mas incorporar um arquivo `.woff2` pixel art crisp para cabecalhos aliado a uma fonte *sans* humanista embarcada para corpo garantira identidade visual identica entre Android, iOS e Desktop.
3. **Ativacao de Ultimate na Zona Superior**: Quando a Ultimate carrega (`10/10`), o gatilho continua sendo tocar no sprite do heroi no canvas superior. Espelhar um botao dourado `ULT PRONTA` ao lado ou dentro do `.combat-dock` inferior trara 100% das acoes taticas para o polegar.
4. **Truncamento de Nomes Longos em Lutas Triplas**: Em combates com 3 inimigos de nomes compostos (`Esqueleto Arqueiro Vet.`), `.pkmn-name` trunca com reticencias em `390px`; abreviar sufixos de variante (`Vet.`, `Blind.`, `Somb.`) para mini selos economizara largura util.

## Parte 2: Simulacao Monte Carlo do Ciclo 2 (`53.280` Partidas na ?v=138)

### 2.1 Escopo da Nova Bateria Empirica
* **Suite 1 (`22.800` runs)**: `19` caminhos (`18` Prestigios + `Campones`) x `3` Estrategias (*Ataque Total*, *Defesa e Sustentacao*, *Hibrida Modular*) x `4` Estagios de Conta (`Conta Nova`, `Pre A10 Nv.4`, `Mid Game Nv.5`, `Endgame Nv.7`) ate o Andar 32 (`0` anuncios).
* **Suite 2 (`5.760` runs)**: Todas as **`72` combinacoes puras de ramos** (`18 Prestigios x 4 pares [A+A, A+B, B+A, B+B]`) no Endgame `Nv.7`.
* **Suite 3 (`13.920` runs)**: Benchmark isolado dos **`11` Conjuntos de Armadura** (+ baseline sem conjunto) e dos **`14` Efeitos de Arma**.
* **Suite 4 (`10.800` runs)**: Ablacao individual das **`11` Reliquias Permanentes** isoladas no nivel maximo contra `0` reliquias.

### 2.2 Curva Global de Dificuldade, Estrategias e Tempo Real (?v=138 vs ?v=137)

| Estagio da Conta e Estrategia | A1 % | A5 % | A10 % | A15 % | A20 % | A25 % | A30 % (?v=138) | A30 % (?v=137) | Andar Medio (?v=138 vs ?v=137) | Min ate A10 | Min ate A30 |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Conta Nova (Media Geral)** | `94,3%` | `31,8%` | `25,7%` | `22,2%` | `10,7%` | `0,6%` | **`0,02%`** | `13,1%` | **`6,34`** (`5,65`) | **`17,7 min`** | `37,8 min` |
| Conta Nova: *Ataque Total* | `91,6%` | `17,1%` | `14,9%` | `13,9%` | `9,3%` | `1,0%` | **`0,05%`** | `13,6%` | **`4,31`** (`5,50`) | `14,5 min` | `37,8 min` |
| Conta Nova: *Defesa e Sustentacao* | `98,9%` | `48,0%` | `35,6%` | `27,9%` | `9,6%` | `0,2%` | **`0,00%`** | `5,0%` | **`8,21`** (`3,65`) | `20,3 min` | `*` |
| Conta Nova: *Hibrida Modular* | `92,5%` | `30,3%` | `26,7%` | `24,7%` | `13,1%` | `0,6%` | **`0,00%`** | `20,7%` | **`6,51`** (`7,81`) | `16,0 min` | `*` |
| **Pre Andar 10 Nv.4 (Media)** | `99,8%` | `81,5%` | `75,9%` | `68,7%` | `41,3%` | `4,4%` | **`0,72%`** | `35,6%` | **`16,55`** (`13,34`) | **`15,9 min`** | `35,1 min` |
| **Mid Game Nv.5 (Media)** | `99,9%` | `84,3%` | `79,5%` | `73,3%` | `47,6%` | `7,6%` | **`0,67%`** | `54,8%` | **`17,60`** (`19,39`) | **`14,7 min`** | `37,3 min` |
| **Endgame Max Nv.7 (Media)** | `100,0%` | `94,0%` | `91,9%` | `87,5%` | `67,4%` | `21,4%` | **`1,82%`** | `64,4%` | **`21,21`** (`22,18`) | **`14,6 min`** | **`39,4 min`** |
| Endgame Nv.7: *Ataque Total* | `100,0%` | `87,5%` | `86,8%` | `85,0%` | `72,0%` | `30,6%` | **`4,26%`** | `89,6%` | **`21,28`** (`29,07`) | `12,0 min` | `36,2 min` |
| Endgame Nv.7: *Defesa e Sustentacao* | `100,0%` | `95,9%` | `91,2%` | `84,6%` | `47,8%` | `6,4%` | **`0,00%`** | `22,8%` | **`19,37`** (`10,31`) | `18,7 min` | `*` |
| Endgame Nv.7: *Hibrida Modular* | `100,0%` | `98,5%` | `97,8%` | `92,8%` | `82,3%` | `27,3%` | **`1,21%`** | `80,8%` | **`22,97`** (`27,14`) | `13,0 min` | `50,5 min` |

```mermaid
xychart-beta
    title "Curva de Sobrevivencia Pos Resolucoes (?v=138 Endgame Nv.7): Hibrida vs Ataque vs Defesa (%)"
    x-axis ["A1", "A5", "A10", "A15", "A20", "A25", "A30"]
    y-axis "Taxa de Sobrevivencia (%)" 0 --> 100
    line [100.0, 98.5, 97.8, 92.8, 82.3, 27.3, 1.21]
    line [100.0, 87.5, 86.8, 85.0, 72.0, 30.6, 4.26]
    line [100.0, 95.9, 91.2, 84.6, 47.8, 6.4, 0.0]
```

#### Leitura Fria dos Resultados Globais
1. **Eliminacao Completa do Plato Pos Andar 10**: Com a suavizacao das raridades (`[1,00 / 1,24 / 1,50 / 1,82 / 2,32]`) e o novo escalonamento pos Andar 10 (`1,106^c10` HP, `1,091^c10` ATQ, `+1,92*c10` DEF), cada bloco de 5 andares agora cobra maestria real. Uma conta nova sem reliquias alcanca o Andar 10 em `25,7%` das tentativas (destravando reliquias e o Campones), mas praticamente nao vence o Andar 30 (`0,02%`). Mesmo com reliquias no nivel maximo (`Nv.7`), vencer o Andar 30 exige execucao impecavel (`1,82%`, media global `0,81% < 1%`).
2. **Identidade Tatica Real entre as 3 Estrategias**:
   * **Defesa e Sustentacao** deixou de ser armadilha: com a mitigacao de DoTs por `DEF + DEFM + Red.Dano` e absorcao de `50%` na Barreira, as mortes por DoT em *Defesa* cairam para **`9,7%` na Conta Nova e `0,4%` no Endgame**. Em contas novas, *Defesa* e agora a **estrategia numero 1 de progressao** (`8,21` andares medios e `35,6%` de sucesso no Andar 10, contra `4,31` e `14,9%` de *Ataque Total*). No Endgame, seu andar medio quase dobrou (`10,31 -> 19,37`) e o tempo ate A10 caiu de `23,1 min` para **`18,7 min`** (`<= 20 min`).
   * **Hibrida Modular** consolidou se como a estrategia mais consistente do jogo inteiro no Endgame (`22,97` andares medios, `97,8%` no A10 e `82,3%` no A20), recompensando quem combina habilidades ofensivas e defensivas entre os ramos.
   * **Ataque Total** assumiu o papel classico de *canhao de vidro* (*high risk, high reward*): sofre `12,5%` de mortes precoces antes mesmo do Andar 5 no Endgame (`82,9%` na Conta Nova), mas detem o maior teto explosivo contra os chefes dos Andares 25 a 30 (`4,26%`).
3. **Economia e Tempo de Sessao Intactos**: No Andar 17 o jogador permanece no **`Nv.23,2`** com **`1.083g a 1.160g`** liquidos, o Andar 10 leva **`14,55 min`** no Endgame (`11,97 min` em *Ataque*, `12,99 min` em *Hibrida*) e uma campanha completa ate o Andar 30 caiu de `44,9 min` para **`39,35 min`** gracas ao combate em 1 toque.

### 2.3 Ranking Completo das 10 Classes e 19 Caminhos na ?v=138 (Comparado a ?v=137)

Como o Andar 30 agora e um pico de maestria (`~1,8%`), a metrica primaria de equilibrio entre classes e o **Andar Medio Alcancado no Endgame (`Nv.7`)** combinado as taxas de sobrevivencia em A20, A25, A30 e Conta Nova A10:

| Rank | Classe e Prestigio | Andar Medio Endgame (?v=138) | Andar Medio (?v=137) | Atq / Def / Hib (Andar Medio) | A20 % (End) | A25 % (End) | A30 % (End) | Conta Nova A10 (?v=138 vs ?v=137) |
| :-: | :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **1** | **Ladino: Trapaceiro Arcano** | **`24,84`** | `19,98` | `25,5` / `24,3` / `24,7` | `93,7%` | `53,0%` | `5,00%` | `3,3%` (`1,0%`) |
| **2** | **Ladino: Assassino** | **`24,24`** | `20,04` | `21,2` / `25,7` / `25,9` | `91,0%` | `48,3%` | `3,67%` | `2,7%` (`0,5%`) |
| **3** | **Artifice: Alquimista** | **`23,35`** | `23,04` | `22,5` / `21,8` / `25,7` | `92,0%` | `21,0%` | `0,00%` | `44,3%` (`32,3%`) |
| **4** | **Explorador: Cacador** | **`23,33`** | `27,77` | `21,9` / `23,3` / `24,8` | `90,0%` | `33,3%` | `1,00%` | `16,7%` (`16,3%`) |
| **5** | **Clerigo: Inquisidor** | **`23,25`** | `27,11` | `21,7` / `23,5` / `24,6` | `83,3%` | `31,3%` | `3,00%` | `45,0%` (`12,8%`) |
| **6** | **Druida: Xama** | **`23,14`** | `20,56` | `23,0` / `20,3` / `26,1` | `73,7%` | `35,3%` | `1,00%` | `35,0%` (`3,3%`) |
| **7** | **Mago: Arquimago** | **`22,87`** | `21,12` | `22,2` / `21,3` / `25,1` | `80,3%` | `33,3%` | `1,33%` | `12,7%` (`8,7%`) |
| **8** | **Clerigo: Sacerdote** | **`22,73`** | `22,13` | `24,9` / `21,2` / `22,1` | `70,3%` | `24,7%` | `2,67%` | `52,0%` (`13,2%`) |
| **9** | **Barbaro: Guerreiro Totemico** | **`22,31`** | `26,88` | `22,8` / `19,3` / `24,9` | `74,0%` | `28,7%` | `1,33%` | `57,7%` (`44,2%`) |
| **10** | **Artifice: Mecanico** | **`22,24`** | `23,49` | `23,9` / `17,8` / `25,0` | `72,3%` | `25,3%` | `0,00%` | `50,3%` (`30,7%`) |
| **11** | **Explorador: Patrulheiro** | **`22,05`** | `28,31` | `23,7` / `19,7` / `22,7` | `74,3%` | `14,7%` | `1,00%` | `18,7%` (`20,7%`) |
| **12** | **Guerreiro: Mercenario** | **`21,65`** | `23,20` | `18,1` / `23,2` / `23,7` | `80,3%` | `5,0%` | `0,00%` | `20,0%` (`3,7%`) |
| **13** | **Barbaro: Berzerker** | **`21,29`** | `30,31` | `21,7` / `19,3` / `22,8` | `65,7%` | `3,3%` | `0,00%` | `62,3%` (`51,8%`) |
| **14** | **Mago: Evocador** | **`19,96`** | `21,36` | `17,6` / `19,7` / `22,6` | `56,7%` | `1,0%` | `0,00%` | `16,3%` (`9,7%`) |
| **15** | **Bruxo: Warlock** | **`19,78`** | `20,08` | `23,2` / `13,4` / `22,7` | `56,3%` | `28,3%` | **`13,67%`** | `7,7%` (`2,0%`) |
| **16** | **Guerreiro: Paladino** | **`19,70`** | `19,99` | `20,2` / `16,0` / `23,0` | `52,0%` | `10,0%` | `1,00%` | `9,3%` (`1,0%`) |
| **17** | **Bruxo: Necromante** | **`18,70`** | `19,98` | `18,1` / `17,2` / `20,8` | `49,0%` | `10,0%` | `0,00%` | `8,0%` (`4,0%`) |
| **18** | **Druida: Guardiao Espiritual** | **`17,57`** | `13,65` | `17,7` / `17,1` / `17,9` | `23,7%` | `0,0%` | `0,00%` | **`25,7%`** (`0,3%`) |
| **19** | **Campones (Desafio)** | **`9,93`** | `12,32` | `14,5` / `4,1` / `11,2` | `1,7%` | `0,0%` | `0,00%` | `1,3%` (`0,5%`) |

### 2.4 Auditoria das `72` Combinacoes Puras de Ramos (Suite 2)
* **Compressao Drastica de Assimetria**: No Ciclo 1 (`?v=137`), os `72` pares puros iam de `7,47` ate `32,00` andares medios (**`24,53` andares de distancia**). Na `?v=138`, todos os `72` pares ficaram contidos entre **`15,06` e `28,60`** (mediana **`23,30`**, distancia reduzida para **`13,54` andares**):
  * **Antigos Ramos Armadilha Reabilitados**: `Druida Animismo + Evocador` (`B+A`) saltou de `7,47` para **`19,39`** (`100%` de vitoria no Andar 10!); `Druida Magia da Natureza + Evocador` (`A+A`) subiu de `8,21` para **`15,06`** (`90%` no A10); `Guerreiro Muralha Viva + Penitencia` (`B+A`) subiu de `16,44` para **`19,16`** (`98,8%` no A10).
  * **Antigos Outliers Contidos**: `Barbaro Resistente + Imortal` (`B+B`), que tinha `100,0%` de vitoria no Andar 30 (`32,00` andares) por resetar *Furia Imortal* em toda sala, estabilizou em **`20,41` andares** com a trava de `1x por andar`.

### 2.5 Conjuntos de Armadura, Efeitos de Arma e Reliquias Permanentes (?v=138 vs ?v=137)

#### A. Conjuntos de Armadura (Suite 3A: `7.200` runs)

| Conjunto (Set) | Andar Medio (?v=138) | Ganho vs Sem Set (?v=138) | Ganho vs Sem Set (?v=137) | A15 % (?v=138) | A20 % (?v=138) | A25 % (?v=138) |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: |
| **Cosmico (4p Endgame)** | **`29,99`** | **`+12,79`** | `+11,19` | `100,0%` | `100,0%` | `100,0%` |
| **Andarilho (3p)** | **`24,34`** | **`+7,14`** | `+10,75` | `99,2%` | `89,5%` | `31,2%` |
| **Arcano (3p)** | **`23,94`** | **`+6,74`** | `+10,76` | `99,7%` | `95,5%` | `26,2%` |
| **Geleira (3p)** | **`23,29`** | **`+6,09`** | `+8,52` | `97,0%` | `87,2%` | `18,5%` |
| **Fenix (3p)** | **`22,78`** | **`+5,58`** | `+10,88` | `95,7%` | `84,8%` | `9,3%` |
| **Sentinela (3p)** | **`22,35`** | **`+5,15`** | `+5,93` | `96,8%` | `75,0%` | `12,7%` |
| **Gladiador (3p)** | **`21,87`** | **`+4,67`** | `+9,63` | `93,2%` | `67,8%` | `12,8%` |
| **Esqueleto (3p)** | **`21,29`** | **`+4,09`** | `+4,77` | `94,0%` | `62,0%` | `9,2%` |
| **Serafim (3p)** | **`20,26`** | **`+3,06`** | `+5,96` | `87,7%` | `65,0%` | `2,8%` |
| **Sombra (3p)** | **`19,90`** | **`+2,70`** | `+5,97` | `85,8%` | `56,5%` | `7,0%` |
| **Gargula (3p)** | **`19,84`** | **`+2,64`** | `+5,33` | `89,3%` | `43,3%` | `4,7%` |
| *Sem Conjunto (Misto)* | `17,20` | `+0,00` | `+0,00` | `68,0%` | `47,5%` | `12,5%` |

#### B. Efeitos de Arma (Suite 3B: `6.720` runs)
* A distancia entre o melhor e o pior efeito de arma caiu de **`13,88` andares** (`?v=137`) para **`6,84` andares** (`?v=138`):
  * **Topo Equilibrado (`19,28 a 21,50`)**: `earth` (`21,50`), `bleed` (`21,17`, contido de `27,69`), `dodge` (**`19,78`**, saltou `+5,02` andares com o contra ataque de `0,55x`!), `poison` (`19,64`, contido de `26,22`) e `burn` (`19,28`, contido de `25,75`).
  * **Pelotao Intermediario (`16,26 a 18,53`)**: `pierce` (`18,53`), `lightning` (`18,13`), `vamp` (**`17,99`**, subiu `+2,14` andares com `13%` de roubo de vida), `arcane` (`17,89`), `crit` (**`16,94`**, subiu `+3,13` andares com `+0,20x` dano critico), `heavy` (`16,57`) e `stun` (`16,26`).
  * **Base (`14,66 a 14,81`)**: `chill` (`14,81`) e `holy` (`14,66`, `+8` ESC inicial unico).

#### C. Reliquias Permanentes Isoladas (Suite 4: `10.800` runs)

| Reliquia Isolada (Nv.Max) | Andar Medio (?v=138) | Ganho vs 0 Reliquias (?v=138) | Ganho vs 0 Reliquias (?v=137) | A10 % (?v=138) | A20 % (?v=138) |
| :-- | :-: | :-: | :-: | :-: | :-: |
| **Broquel de Ferro (`Nv.7`)** | **`16,10`** | **`+8,24`** | `+5,21` | `71,3%` | `49,2%` |
| **Coracao da Fenix (`Nv.1`, A20)** | **`15,53`** | **`+7,67`** | `+2,15` | `66,8%` | `52,3%` |
| **Dente de Dragao (`Nv.7`, A15)** | **`15,24`** | **`+7,38`** | `+11,17` | `63,2%` | `54,3%` |
| **Anel de Rubi (`Nv.7`)** | **`14,03`** | **`+6,17`** | `+3,29` | `61,7%` | `41,2%` |
| **Manto das Sombras (`Nv.7`, A10)** | **`12,98`** | **`+5,12`** | `+6,23` | `55,2%` | `41,8%` |
| **Lamina Runica (`Nv.7`, A10)** | **`12,66`** | **`+4,80`** | `+6,13` | `54,9%` | `37,2%` |
| **Presa do Vampiro (`Nv.7`, A15)** | **`12,56`** | **`+4,70`** | `+5,39` | `54,3%` | `37,6%` |
| **Amuleto de Safira (`Nv.7`)** | **`11,33`** | **`+3,47`** | `+5,14` | `48,9%` | `33,2%` |
| **Tomo do Sabio (`Nv.5`)** | **`11,06`** | **`+3,20`** | `+4,41` | `46,9%` | `34,1%` |
| **Moeda da Fortuna (`Nv.5`)** | **`8,11`** | **`+0,25`** | `+0,83` | `33,9%` | `21,7%` |
| **Olho do Cartografo (`0 Slots`, A10)** | **`8,00`** | **`+0,14` (Gratis!)** | `queda de 0,58` | `33,1%` | `21,4%` |
| *Sem Reliquias (`NONE`)* | `7,86` | `+0,00` | `+0,00` | `32,3%` | `19,6%` |

### 2.6 Diagnostico Frio de Microajustes Residuais para o Ciclo Final (Q1 2027)

A nova bateria de `53.280` runs comprova que os dois problemas estruturais graves da `?v=137` foram resolvidos, mas expoe com transparencia quatro pontos finos para o proximo passe de sintonia:
1. **Outlier Pontual de Teto no `Bruxo: Warlock` (`Maldicao + Sacrificar`, `41,0%` A30 em *Ataque Total*)**: Embora seu andar medio geral seja equilibrado (`19,78`, `#15` de `19` por ser fragil nos primeiros andares), quando sobrevive ate o late game no ramo *Sacrificar*, a combinacao `wl_blood_pact` (`1,28 + 0,45 * vidaPerdida`) + `100%` de perfuracao (`fullPierce`) + `35%` de dreno em `warlock_consume` ignora toda a curva de `DEF/DEFM` dos chefes 25 a 30. Limitar a perfuracao de `warlock_consume` a `50%` alinhara seu teto de A30 aos demais DPS (`3% a 11%`).
2. **Teto dos Andares 26 a 30 para *Defesa Pura* (`6,4%` A25 / `0,0%` A30)**: *Defesa Pura* tornou se excelente ate o Andar 20 (`91,2%` A10, `47,8%` A20, `19,37` andares medios), mas nos ultimos 5 andares ainda esbarra na falta de escalonamento ofensivo pos `Nv.20` antes do corte de cura do Turno 30. Elevar levemente `univBastionConv` de `0,32` para `0,38` a partir do Andar 22 permitira que tanques puros conquistem `~1%` de selos do Andar 30 sem depender exclusivamente de builds hibridas.
3. **Subida de `Guardiao Espiritual` (`17,57`) nos Andares 20+**: O ramo saiu do colapso (`13,65 -> 17,57`, `0,3% -> 25,7%` em Conta Nova A10!), mas ainda fecha em `#18` entre os Prestigios no Andar 20 (`23,7%` vs media `67,4%`) porque o limite de `2` espiritos sofre dano em area pesado dos chefes tardios. Dar `+25%` de resistencia a ataques AoE para espiritos do *Guardiao Espiritual* o colocara na faixa `20 a 22`.
4. **Efeito de Arma `holy` (`14,66`) vs `earth` (`21,50`)**: Enquanto `earth` concede `+6 ESC` a cada golpe desferido, `holy` concede apenas `+8 ESC` uma unica vez no inicio da luta. Trocar o efeito `holy` para `+4 ESC por golpe + 12% dano contra Malditos` equilibrara a cauda inferior das armas.
