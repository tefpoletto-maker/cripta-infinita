# Relatorio Tecnico: Padroes de Criacao Procedural e Arquitetura Semiscriptada (Andares 1 a 30 + Modo Infinito 31+)

Analise dos sistemas procedurais anteriores de **Cripta Infinita** (`dungeon.js`, `data.js`, `game.js`) e documentacao da nova arquitetura semiscriptada implementada na versao `?v=122`, cobrindo os **6 Atos (Andares 1 a 30, taxa de vitoria abaixo de 1% no Andar 30)**, **6 opcoes de Boss por bloco sem repeticao**, **Chefes Fixos de Marco nos multiplos de 5**, **Modo Infinito 100% randomizado (Andar 31+)** e **Selo de Coroa Soberana**.

## 1. Diagnostico dos Gargalos Anteriores e Correcoes Aplicadas

### A. Topologia e Crescimento do Mapa (`dungeon.js`)
* **Como funcionava antes:** Grade quadrada crescendo de `5x5` (A1 e A2) ate `8x8` ja no Andar 7, batendo o teto de 40 salas no Andar 10 e ficando congelada em `8x8` (~40 salas) do Andar 10 ao Andar 30.
* **Como ficou agora (Semiscriptado 1 a 30 + Infinito 31+):**
  * **Andares 1 e 2:** Grade `5x5` (`11` a `13` salas), mantendo o numero inicial agil dos primeiros andares.
  * **Andares 3 a 8:** Grade `6x6` (`15` a `20` salas).
  * **Andares 9 a 30:** Grade `7x7` crescendo com teto enxuto de `20` ate **no maximo `27` salas** nos Andares 26 a 30 (em vez das antigas 40 salas), evitando mapas arrastados no late game (**primeira Sala Distorcida garantida no Andar 7** e **Salas Distorcidas garantidas nos Andares 28 e 29**).
  * **Modo Infinito (31+):** Grade `7x7` com quantidade de salas (`20` a `28`), Elites (`2` a `4`), eventos (`2` a `3`) e fendas dimensionais (`75%`) totalmente randomizados.
  * **Minimapa:** Adicionado zoom de `1,0x` a `3,2x` (pinca com 2 dedos no celular ou roda do mouse no PC) e arraste livre para navegar mapas grandes com nitidez.

### B. Sistema de Chefes por Bloco sem Repeticao (`BOSS_BLOCKS` + `MILESTONE_BOSSES`)
* **Como funcionava antes:** Lista linear fixa de 30 chefes (`BOSSES[(floor - 1) % 30]`). O jogador enfrentava sempre o mesmo chefe no mesmo andar em toda partida, perdendo o fator surpresa nos andares intermediarios.
* **Como ficou agora:**
  * **6 Chefes Fixos de Marco (Multiplos de 5, todos com Fase 2 Desperta):** Andares `5, 10, 15, 20, 25 e 30` permanecem fixos como grandes marcos da jornada.
  * **6 Blocos Intermediarios com 6 Opcoes de Boss cada (36 Chefes de Bloco unicos):** Em cada bloco de 4 andares entre os multiplos de 5 (`1 a 4`, `6 a 9`, `11 a 14`, `16 a 19`, `21 a 24`, `26 a 29`), ha **6 opcoes tematicas de Boss**. A cada run, **4 desses 6 sao sorteados sem repeticao** (`360` ordens possiveis por bloco, deixando sempre 2 de fora para a proxima run). Se um Boss surge em um andar do bloco, ele jamais se repete em outro andar daquele bloco.
  * **Normalizacao do Bloco 1 (Andares 1 a 4):** Como qualquer um dos 6 Bosses do Bloco 1 pode cair tanto no Andar 1 quanto no Andar 4, os atributos base do Bloco 1 foram equilibrados por arquetipo (`300 a 355 HP` base) com multiplicador progressivo de andar inicial (`0,72x` no A1 ate `1,16x` no A4), mantendo o Andar 1 justo (`~220 a 255 HP`) e o Andar 4 desafiador (`~725 a 855 HP`).
  * **Total de Chefes Unicos:** `36` Chefes de Bloco + `6` Chefes de Marco + `7` Chefes Secretos = **49 Chefes com sprites exclusivos** (todos liberados no sorteio 100% livre do Modo Infinito 31+).

### C. Coerencia de Biomas e Modificadores de Andar (`game.js`)
* **Como funcionava antes:** Os biomas 2 a 12 eram embaralhados globalmente (fazendo Anubis surgir na Cripta Congelada ou o Kraken na Tumba do Deserto), e os 8 modificadores tinham peso uniforme desde o Andar 2.
* **Como ficou agora:**
  * Cada Ato embaralha seus biomas intermediarios sem repeticao e trava o bioma assinatura no Chefe Fixo multiplo de 5 (`A5 Forja Infernal`, `A10 Tumba do Deserto`, `A15 Templo Submerso`, `A20 Forja Infernal`, `A25 Torre do Relogio`, `A30 Catacumbas de Pedra`).
  * Os modificadores seguem faixas de intensidade: suaves no A2 a A4 (sem `Nevoa Arcana` precoce), completos no A6 a A14, sem `Andar Estavel` do A15 ao A29, e apenas modificadores hostis no **Andar 30** para sustentar a taxa de vitoria abaixo de 1%.

### D. Curva Matematica Pos Andar 30 para o Modo Infinito
* **Ajuste critico aplicado:** Antes, o Andar 31 tinha um muro artificial de `2.35^(f - 30)` criado quando o jogo nao tinha Modo Infinito. Agora, ao vencer o Andar 30 e escolher continuar no Modo Infinito (`31+`), a escala segue exponencial agressiva porem jogavel (`1.10^(f - 30)` em HP/ATQ e `+3 * (f - 30)` em DEF/DEFM).

## 2. Tabela Completa dos 6 Atos Semiscriptados (Andares 1 a 30)

| Ato e Andares | Pool de 6 Bosses do Bloco (4 sorteados sem repeticao) | Chefe Fixo do Marco (Fase 2) e Bioma |
| :--- | :--- | :--- |
| **Ato I (A1 a A5)** | Rei Goblin, Lich Antigo, Minotauro Rei, Golem de Magma, Urso Coruja Alfa, Abominacao de Carne | **A5:** Dragao de Cinzas (`Forja Infernal`) |
| **Ato II (A6 a A10)** | Boitata Guardiao, Esfinge do Deserto, Cerbero Infernal, Fenrir Glacial, Grifo Soberano, Basilisco Rei | **A10:** Anubis, Senhor dos Mortos (`Tumba do Deserto`) |
| **Ato III (A11 a A15)** | Cuca Arquifeiticeira, Hidra das Profundezas, Medusa Imperatriz, Mapinguari Ancestral, Capelobo Devorador, Imperatriz Naga | **A15:** Kraken Abissal (`Templo Submerso`) |
| **Ato IV (A16 a A20)** | Quimera Alfa, Conde Vampiro, Oni Shogun, Valquiria Suprema, Kitsune de Nove Caudas, Arquidemonio da Forja | **A20:** Fenix Solar Imortal (`Forja Infernal`) |
| **Ato V (A21 a A25)** | Manticora Real, Ciclope Tita, Devorador de Mentes Ancestral, Tengu Lorde dos Ventos, Mothman Profeta do Vazio, Olho Tirano Arcano | **A25:** Siren Head, Eco do Abismo (`Torre do Relogio`) |
| **Ato VI (A26 a A30)** | SCP 049 Doutor da Peste, SCP 106 O Velho do Abismo, SCP 096 O Timido Enfurecido, SCP 682 Reptil Indestrutivel, SCP 939 Matriarca das Vozes, SCP 087 Entidade da Escadaria | **A30:** Olho do Abismo, Soberano Eterno (`Catacumbas de Pedra`) |

## 3. Progressao de Metas, Reliquias, Selos de Classe e Coroa Soberana

* **Andares Iniciais (Livres):** 5 reliquias basicas liberadas (`Anel de Rubi`, `Amuleto de Safira`, `Broquel Antigo`, `Moeda da Fortuna`, `Tomo do Sabio`).
* **Superar Andar 10:**
  * Libera **Espada Runica** e **Olho do Cartografo** na Forja Eterna.
  * Conta no checklist das 8 classes para desbloquear a classe desafio **Campones**.
* **Superar Andar 15:** Libera **Capa da Sombra** e **Dente de Dragao** na Forja Eterna.
* **Superar Andar 20:** Libera **Presa Vampirica** e **Coracao de Fenix** na Forja Eterna.
* **Superar Andar 30:**
  * Concede o **Selo de Conquista (`★`)** dourado permanente no canto superior direito do card da classe no Menu.
  * Abre a escolha no Portal do Andar 30 entre **Finalizar Partida (Vitoria da Cripta)** ou **Continuar no Modo Infinito (Andar 31+, 100% randomizado)**.
* **Concluir Andar 30 com Todas as 9 Classes (Todos os Selos):**
  * Concede o **Selo de Coroa Soberana** em pixel art (`crown_master.png`) exibido em destaque no topo do Menu Inicial, acima do logo do jogo.
