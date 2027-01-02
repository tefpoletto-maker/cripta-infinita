# Serie Completa de Revisao Tefo Games (?v=142) | Volume II: Balanceamento, Economia e Gameplay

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
