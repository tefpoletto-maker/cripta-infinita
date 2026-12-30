# Simulacao de Dificuldade e Desempenho das Classes (Pos Rebalanceamento de Nivel e Ouro)

## 1. Metodologia da Simulacao

Para medir o impacto real da nova curva de experiencia (teto exponencial apos o `Nv.20` e reducao de `xpScale`) e da revisao de economia de Ouro, foi executado um simulador Monte Carlo fiel as formulas do codigo atual (`data.js`, `classes_extra.js`, `dungeon.js` e `game.js`), totalizando **26.600 partidas completas** (`200` runs por build em `7` cenarios de progressao).

O simulador reproduz turno a turno:
* Separacao completa entre `ATQ/DEF` fisicos e `MAG/DEFM` magicos, ciclos de fraqueza elemental e oculta (`1,25x` / `0,75x`), critico e teto de `70%` de esquiva.
* Degradacao de Barreira no fim do turno (`50% + 5`), trava anti spam de invocacoes repetidas, divisao uniforme de alvo entre heroi e invocacoes (`50/50` ou `33/33/33`) e Ultimate com recarga persistente de `10` turnos.
* Mecanicas completas de Boss: escalonamento `+6% ATQ/MAG` a cada `2` turnos, limite de `3` lacaios nos Andares `1` e `2`, carga de `2` turnos para explosao regenerativa (`16%` de cura) e Segunda Forma nos marcos multiplos de `5`.
* Contagem real de salas (`11` no Andar `1` ate `27` no Andar `30`), primeiro combate suavizado, compra inteligente de pocoes, cristais e equipamentos no Mercador e refinos no Ferreiro com os novos precos escalonados.

Foram mapeadas **19 builds distintas** cobrindo todas as **9 classes**, todas as **16 classes de prestigio** e **3 combinacoes de oficios do Campones**.

## 2. Visao Geral da Curva de Dificuldade por Faixa de Progressao

Media agregada das `19` builds em cada estagio da conta (`A1%` a `A30%` indicam a porcentagem de partidas que venceram o Boss daquele andar):

| Faixa de Progressao da Conta | A1 % | A2 % | A5 % | A10 % | A15 % | A20 % | A25 % | A30 % | Nivel Medio (A17) | Ouro Medio (A17) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Conta Nova** (`0` Reliquias, sem Ad) | `0,6%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `n/a` | `n/a` |
| **2A. Pre Andar 10 Medio** (`Rubi + Safira + Broquel Nv.5`, sem Ad) | `4,0%` | `0,4%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `n/a` | `n/a` |
| **2B. Pre Andar 10 Maximo Legal** (`Rubi + Safira + Broquel Nv.7` + `1` Ad/Andar) | `6,1%` | `1,1%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `n/a` | `n/a` |
| **3. Mid Progressao** (`Rubi + Espada Runica + Dente Nv.5`, sem Ad) | `23,5%` | `5,9%` | `0,2%` | `0,1%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `n/a` | `n/a` |
| **4. Endgame Critico** (`Rubi + Dente + Presa Vampirica Nv.7`, sem Ad) | `18,2%` | `7,3%` | `1,8%` | `1,3%` | `0,3%` | `0,0%` | `0,0%` | `0,0%` | `23,8` | `3.762g` |
| **5. Endgame Sustentacao** (`Dente + Presa Nv.7 + Fenix` + `1` Ad/Andar) | `13,1%` | `4,5%` | `1,2%` | `1,0%` | `0,5%` | `0,03%` | `0,0%` | `0,0%` | `24,1` | `3.791g` |
| **6. Endgame Otimizado** (`Espada Runica + Rubi + Presa Nv.7` + `1` Ad/Andar) | `19,9%` | `6,3%` | `0,7%` | `0,5%` | `0,1%` | `0,03%` | `0,0%` | `0,0%` | `24,3` | `3.802g` |

## 3. Diagnostico Geral da Dificuldade e da Economia

### O que funcionou perfeitamente na atualizacao
* **Fim da inflacao de Nivel e de Ouro no Mid/Late Game**: Nas partidas que alcancaram o Andar `17`, o nivel do jogador estabilizou entre **`Nv.23,5` e `Nv.25,0`** (contra o antigo `Nv.54` do print de betatester) e o Ouro acumulado na carteira ficou entre **`2.858g` e `4.563g`** (reducao de cerca de `87%` frente aos `30.067g` anteriores). Nessa faixa, tanto o refino Cosmico (`890g` a `5.400g`) quanto o Resetador Astral (`1.650g + 85g * andar`) funcionam como drenos reais e valiosos de fim de jogo.

### Os 2 gargalos criticos gerados pela nova curva de nivel
1. **Trava de Progressao nos Andares 1 a 5 (Gargalo de XP Inicial)**:
   * O Andar `1` possui `11` salas totais, das quais `8` sao salas especiais ou sem luta comum (`Hub`, `Fogueira`, `Mercador`, `Ferreiro`, `Bau`, `2 Eventos` e `Boss`). Restam apenas **3 combates comuns** no Andar `1`.
   * Com o corte de `xpScale` (`0,78` no Andar `1`) somado a tabela inicial mais alta (`24 XP` para `Nv.1` e `36 XP` para `Nv.2`), o jogador chega ao Boss do Andar `1` ainda no **`Nv.1`** (`~44 XP` totais) e com apenas **`7g` a `18g`** sobrando, enfrentando um Boss de `215` a `243 HP`, `14` a `16 ATQ/MAG` e `6` a `8 DEF` que escala `+6%` a cada `2` turnos e se cura em `16%`.
   * **Impacto na meta progressao**: Mesmo maximizando no `Nv.7` todas as reliquias permitidas antes do Andar `10` (`Anel de Rubi`, `Amuleto de Safira` e `Broquel Antigo`) com `1` Revive por andar (Cenario `2B`), **nenhuma partida (`0,0%` em `3.800` runs) conseguiu vencer o Andar `5` ou o Andar `10`**. Como `Espada Runica` exige o Andar `10`, `Dente de Dragao` e `Capa da Sombra` exigem o Andar `15` e `Presa Vampirica` e `Coracao de Fenix` exigem o Andar `20`, contas novas ficam matematicamente travadas antes de destravar as reliquias ofensivas.
2. **Muro do Andar 30 antecipado para os Andares 16 a 20**:
   * O multiplicador exponencial dos monstros apos o Andar `10` (`1,064^(andar - 10)` de Vida, `1,068^(andar - 10)` de Ataque e `+1,4 * (andar - 10)` de Defesa fixa) havia sido calibrado anteriormente para segurar personagens que chegavam ao `Nv.45` ou `Nv.60`.
   * Com o personagem agora contido de forma saudavel entre `Nv.23` e `Nv.28` nos andares altos, a parede de `< 1%` de taxa de vitoria deslocou do **Andar 30** para os **Andares 15 a 20** (`0,3%` a `0,5%` no Andar `15`, `0,03%` no Andar `20` e `0,0%` nos Andares `25` e `30`).

## 4. Desempenho Detalhado de Todas as 9 Classes e 19 Builds

Tabela comparativa completa combinando **Endgame Critico sem Ad (Cenario 4)** e **Endgame Otimizado com Espada Runica + Ad (Cenario 6)**:

| Tier | Classe e Build | A1 % (Cen.4 / Cen.6) | A2 % (Cen.4 / Cen.6) | A5 % (Cen.4 / Cen.6) | A10 % (Cen.4 / Cen.6) | A15 % (Cen.4 / Cen.6) | A20 % (Max) | Andar Medio |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S** | **Mago: Arquimago** (Fogo e Raio) | `69,5%` / `65,0%` | `48,5%` / `34,5%` | `22,5%` / `10,0%` | `18,5%` / `8,0%` | `4,0%` / `0,5%` | `0,0%` | `4,1` |
| **A** | **Guerreiro: Mercenario** (Sangramento e Multi) | `43,0%` / `33,0%` | `23,5%` / `10,0%` | `4,5%` / `0,5%` | `1,5%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `1,2` |
| **A** | **Ladino: Assassino** (Combo e Critico) | `22,5%` / `27,0%` | `7,5%` / `8,5%` | `2,0%` / `1,0%` | `1,0%` / `1,0%` | `0,0%` / `1,0%` | **`0,5%`** | `0,5` |
| **A** | **Bruxo: Warlock** (Maldicoes e Pacto) | `20,5%` / `24,5%` | `5,0%` / `7,5%` | `1,5%` / `1,5%` | `1,0%` / `0,5%` | `0,5%` / `0,0%` | `0,0%` | `0,5` |
| **A** | **Explorador: Patrulheiro** (Armadilhas e Lobo) | `21,5%` / `23,5%` | `8,5%` / `9,0%` | `1,5%` / `0,0%` | `1,5%` / `0,0%` | `0,5%` / `0,0%` | `0,0%` | `0,6` |
| **A** | **Explorador: Cacador** (Critico e Municao) | `26,5%` / `33,0%` | `8,5%` / `7,5%` | `1,5%` / `0,0%` | `0,5%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,5` |
| **A** | **Druida: Xama** (Natureza e Forma Fera) | `17,0%` / `18,0%` | `6,5%` / `7,5%` | `1,0%` / `0,0%` | `1,0%` / `0,0%` | `1,0%` / `0,0%` | `0,0%` | `0,4` |
| **B** | **Ladino: Trapaceiro** (Veneno e Ilusoes) | `29,5%` / `27,0%` | `10,0%` / `3,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,5` |
| **B** | **Guerreiro: Paladino** (Sagrado e Muralha) | `26,5%` / `21,5%` | `7,0%` / `4,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,4` |
| **B** | **Druida: Guardiao Espiritual** (Animismo e Cura) | `17,0%` / `24,5%` | `5,0%` / `13,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,4` |
| **C** | **Mago: Evocador** (Elementais e Controle) | `16,5%` / `15,0%` | `4,0%` / `2,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,2` |
| **C** | **Artifice: Mecanico** (Robo de Vapor e Bombas) | `8,0%` / `18,0%` | `1,0%` / `4,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,2` |
| **C** | **Artifice: Alquimista** (Acido e Pocoes) | `6,5%` / `13,5%` | `1,5%` / `3,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,2` |
| **C** | **Clerigo: Sacerdote** (Luz e Cura) | `7,5%` / `12,5%` | `0,5%` / `2,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,1` |
| **C** | **Clerigo: Inquisidor** (Exorcista e Julgamento) | `9,0%` / `7,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,1` |
| **C** | **Bruxo: Necromante** (Mortos Vivos e Sifao) | `5,5%` / `13,0%` | `1,5%` / `1,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,1` |
| **D** | **Campones: Pai de Pet + Prof. + Cozinha** | `0,0%` / `1,0%` | `0,0%` / `0,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,02` |
| **D** | **Campones: Ferreiro + Chaveiro + Cozinha** | `0,0%` / `1,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,01` |
| **D** | **Campones: Ferreiro + Cozinha + Pet** | `0,0%` / `0,5%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` / `0,0%` | `0,0%` | `0,01` |

## 5. Analise por Classe: Por que algumas sobressaem e outras travam cedo

* **Tier S (`Mago -> Arquimago`)**: Comeca com `11 MAG` (maior atributo ofensivo inicial do jogo), `Bola de Fogo` no `Nv.1` aplicando Queimadura que ignora `DEF/DEFM` (`6 + 2 * andar` por turno) e `Relampago` no `Nv.5` ignorando `100%` da defesa magica em todos os alvos. Como os Bosses tem defesa alta e se curam em `16%`, dano que ignora defesa vence a corrida de DPS com enorme folga frente as demais classes (`18,5%` de vitoria no Andar `10` contra `0%` a `1,5%` do resto).
* **Tier A (`Mercenario`, `Assassino`, `Warlock`, `Patrulheiro`, `Cacador`, `Xama`)**: Todas essas builds possuem alguma ferramenta para furar defesa ou multiplicar dano em alvos longos: Sangramento perfurante (`Mercenario`), execucao com critico/stun (`Assassino`, unica build a vencer o Andar `20` na simulacao), detonacao de maldicoes (`Warlock`), crítico com Lobo dividindo agro (`Cacador` e `Patrulheiro`) e Forma de Fera com atordoamento (`Xama`).
* **Tier B (`Paladino`, `Guardiao Espiritual`, `Trapaceiro`)**: Sobrevivem muito bem aos combates comuns, mas perdem corridas longas contra Bosses. Como o Boss ganha `+6% ATQ/MAG` a cada `2` turnos e recupera `16%` da Vida maxima a cada ciclo de carga, builds puramente defensivas sem perfuracao ou dano continuo forte acabam superadas pelo escalonamento do chefe entre os Andares `3` e `5`.
* **Tier C (`Evocador`, `Alquimista`, `Mecanico`, `Sacerdote`, `Inquisidor`, `Necromante`)**: Sofrem um gargalo severo entre o `Nv.1` e o `Nv.9` antes de chegar ao Prestigio:
  * **Ramo Familiar do Bruxo (`Necromante`)**: Recebe `2` magias de invocacao (`Diabrete` no `Nv.1` e `Esqueleto` no `Nv.5`) e **nenhuma magia de ataque direto** ate o `Nv.11` (`Sifao Necrotico`). Com a trava anti spam de invocacao, o Bruxo de `52 HP` fica preso no ataque basico de `0,90x` durante todo o inicio da run.
  * **Ramo Controle do Mago (`Evocador`)**: Nao invoca nenhum Elemental antes do `Nv.10` (`Lanca de Gelo` e `Prisao de Pedra` tem multiplicadores contidos e nao tem Queimadura nem perfuracao), tendo `4x` menos vitorias no Andar `1` que o ramo de Explosao do mesmo Mago (`16,5%` contra `69,5%`).
  * **Atributos hibridos divididos (`Clerigo` e `Artifice`)**: Comecam com `8 ATQ` e `9 MAG`, usando ataque basico fisico (`8 ATQ`) enquanto metade da arvore escala com `MAG` (`9 MAG`). Contra a defesa fixa dos chefes iniciais, perder `2` a `3` pontos no atributo principal derruba o dano liquido por golpe em quase `35%`.
* **Tier D (`Campones`)**: Mesmo sendo propositalmente a Classe Desafio (`46 HP`, `30 MP`, `7 ATQ`, `6 MAG`, `1 DEF`, `1 DEFM` e crescimento por nivel sem `+ATQ/MAG`), no ritmo lento de XP atual ele chega ao Boss `1` com apenas `1` oficio no grau `1`, vencendo `0,5%` a `1,0%` do Andar `1` mesmo com reliquias maximas no `Nv.7`.

## 6. Recomendacoes de Ajuste (Para Aprovacao)

Caso deseje calibrar a curva mantendo **intactos** a nova economia de Ouro e o freio exponencial apos o `Nv.20`:

1. **Destravar a Progressao Inicial (Andares 1 a 5)**:
   * Ajustar os primeiros degraus de `xpRequiredForLevel` (`Nv.1` a `Nv.6`: por exemplo `14, 22, 34, 48, 66, 88` subindo gradualmente ate `1.750` no `Nv.20`, mantendo o salto exponencial `1,34x` apos o `Nv.20`) para que os `3` a `4` combates do Andar `1` levem o jogador ao **`Nv.2` ou `Nv.3`** antes do primeiro Boss, e ao **`Nv.10` (Prestigio)** por volta do **Andar `6` ou `7`**.
   * Suavizar em cerca de `18%` o HP e `12%` o ATQ/DEF dos Bosses dos Andares `1` a `4`, permitindo que contas novas (sem reliquias de Andar `10+`) consigam progredir ate o Andar `10` com esforço e estrategia para destravar as reliquias bloqueadas.
2. **Alinhar o Muro do Andar 30 com o Novo Teto de Nivel (`Nv.23` a `Nv.28`)**:
   * Reduzir o crescimento exponencial pos Andar `10` dos monstros de `1,064x HP / 1,068x ATQ / +1,4 DEF` por andar para cerca de **`1,042x HP / 1,045x ATQ / +0,9 DEF`** ate o Andar `30` (mantendo o salto brutal `1,10x` no Modo Infinito `31+`). Isso leva as melhores runs de Endgame ate os Andares `25` a `30`, deixando a taxa de vitoria no **Andar 30 entre `0,4%` e `1,0%`** conforme planejado.
3. **Equilibrar as Classes Tier C e Tier S**:
   * **Bruxo (Ramo A / Necromante)**: Fazer `Invocar Diabrete` ou `Erguer Esqueleto` causar um pulso de dano sombrio no alvo ao invocar (ou liberar um disparo de comando quando a invocacao ja estiver viva), evitando turnos mortos no basico ate o `Nv.11`.
   * **Clerigo e Artifice**: Subir o atributo primario base em `+1` (`Clerigo: 10 MAG` e ataque basico magico/sagrado; `Artifice: 9 ATQ / 10 MAG` e `+1 DEF`) para compensar a divisao hibrida nos primeiros andares.
   * **Mago (Ramo B / Evocador vs Arquimago)**: Permitir que `Prisao de Pedra` (`Nv.5` do Ramo B) ja evoque um Elemental menor ou conceda perfuracao parcial, e ajustar levemente a `Ressonancia Arcana` do Arquimago de `+45%` para `+35%` para aproximar os dois ramos.
   * **Paladino e Guardiao Espiritual**: Adicionar escalonamento ofensivo leve baseado em Defesa/Barreira nos golpes principais para nao perderem por exaustao para a cura de `16%` dos Bosses.

## 7. Resultados Pos Aplicacao do Rebalanceamento (?v=129)

Todos os ajustes da Secao 6 foram aplicados ao codigo (`data.js`, `classes_extra.js` e `game.js`) e revalidados no simulador Monte Carlo (`11.400` novas partidas completas nas 4 faixas principais):

### Nova Curva Global de Dificuldade (Media das 19 Builds)

| Faixa de Progressao da Conta | A1 % | A2 % | A5 % | A10 % | A15 % | A20 % | A25 % | A30 % | Nivel / Ouro no A17 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Conta Nova** (`0` Reliquias, sem Ad) | `19,5%` | `6,1%` | `1,0%` | `0,4%` | `0,1%` | `0,0%` | `0,0%` | `0,0%` | `Nv.24,5` / `4.445g` |
| **2. Pre Andar 10** (`Rubi + Safira + Broquel Nv.5`, sem Ad) | `35,9%` | `20,4%` | `5,0%` | `1,7%` | `0,7%` | `0,0%` | `0,0%` | `0,0%` | `Nv.24,4` / `3.784g` |
| **3. Endgame sem Ad** (`Espada Runica + Rubi + Dente Nv.7`) | `93,2%` | `86,5%` | `53,4%` | `36,4%` | `22,5%` | `3,2%` | `0,4%` | `0,0%` | `Nv.24,5` / `4.084g` |
| **4. Endgame Maximo com Ad** (`Espada + Dente + Presa Nv.7` + `1` Ad/Andar) | `95,4%` | `91,7%` | `78,5%` | `64,9%` | `50,0%` | `18,7%` | `5,9%` | **`0,7%`** | `Nv.24,6` / `3.998g` |

### Novo Desempenho das 19 Builds no Endgame Maximo (`?v=129`)

| Classe e Build | A1 % | A5 % | A10 % | A15 % | A20 % | A25 % | A30 % | Andar Medio |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Ladino: Assassino** | `98,0%` | `85,3%` | `82,7%` | `78,7%` | `64,7%` | `18,7%` | `0,7%` | `19,8` |
| **Artifice: Alquimista** | `100,0%` | `97,3%` | `93,3%` | `80,0%` | `28,7%` | `0,7%` | `0,0%` | `18,7` |
| **Druida: Guardiao Espiritual** | `100,0%` | `94,7%` | `91,3%` | `68,7%` | `32,7%` | `7,3%` | `0,0%` | `18,4` |
| **Clerigo: Inquisidor** | `100,0%` | `97,3%` | `95,3%` | `89,3%` | `4,0%` | `2,7%` | `1,3%` | `18,3` |
| **Explorador: Patrulheiro** | `98,0%` | `77,3%` | `73,3%` | `69,3%` | `34,7%` | `22,7%` | `3,3%` | `17,4` |
| **Bruxo: Necromante** | `100,0%` | `99,3%` | `75,3%` | `72,0%` | `11,3%` | `2,7%` | `0,0%` | `17,0` |
| **Mago: Evocador** | `99,3%` | `66,7%` | `52,0%` | `51,3%` | `47,3%` | `34,7%` | `8,0%` | `16,1` |
| **Guerreiro: Mercenario** | `100,0%` | `96,0%` | `85,3%` | `48,7%` | `16,0%` | `0,7%` | `0,0%` | `16,0` |
| **Druida: Xama** | `99,3%` | `83,3%` | `76,7%` | `70,7%` | `16,7%` | `4,0%` | `0,0%` | `16,0` |
| **Artifice: Mecanico** | `100,0%` | `91,3%` | `58,7%` | `52,0%` | `26,0%` | `14,7%` | `0,0%` | `15,8` |
| **Explorador: Cacador** | `98,7%` | `73,3%` | `70,7%` | `57,3%` | `35,3%` | `2,0%` | `0,0%` | `15,4` |
| **Clerigo: Sacerdote** | `100,0%` | `84,7%` | `76,0%` | `57,3%` | `0,0%` | `0,0%` | `0,0%` | `14,5` |
| **Mago: Arquimago** | `100,0%` | `81,3%` | `77,3%` | `41,3%` | `4,0%` | `0,0%` | `0,0%` | `13,9` |
| **Bruxo: Warlock** | `100,0%` | `70,7%` | `65,3%` | `47,3%` | `11,3%` | `0,0%` | `0,0%` | `13,3` |
| **Ladino: Trapaceiro** | `98,0%` | `74,7%` | `54,7%` | `30,0%` | `21,3%` | `0,7%` | `0,0%` | `12,5` |
| **Guerreiro: Paladino** | `99,3%` | `68,7%` | `56,0%` | `34,0%` | `0,0%` | `0,0%` | `0,0%` | `10,8` |
| **Campones: Ferreiro + Chaveiro + Cozinha** | `77,3%` | `67,3%` | `20,7%` | `0,7%` | `0,0%` | `0,0%` | `0,0%` | `7,4` |
| **Campones: Ferreiro + Cozinha + Pet** | `68,0%` | `50,7%` | `16,0%` | `1,3%` | `0,7%` | `0,0%` | `0,0%` | `5,9` |
| **Campones: Pai de Pet + Prof. + Cozinha** | `77,3%` | `30,7%` | `12,0%` | `0,0%` | `0,0%` | `0,0%` | `0,0%` | `5,1` |
