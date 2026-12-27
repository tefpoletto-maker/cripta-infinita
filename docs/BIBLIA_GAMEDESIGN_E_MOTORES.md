# Biblia de Game Design, Referencias e Motores Graficos: Cripta Infinita

Documento consolidado com os pilares comprovados de Game Design em roguelikes de turno mobile, catalogo ampliado de referencias e comparativo pratico de motores graficos para producao na Play Store.

## 1. Catalogo Ampliado de Referencias do Genero

O nosso jogo cruza quatro subgeneros de sucesso no mobile: **Combate de turno estilo Pokemon**, **Tatica e cadencia de Slay the Spire**, **Equipamentos com Sets de Card Guardians** e **Masmorra infinita de RPG de mesa**.

| Referencia | O que domina melhor | Sistema especifico para estudar |
| :--- | :--- | :--- |
| **Slay the Spire** | Quebra-cabeca tatico e risco vs recompensa | Intencao visivel do inimigo, HP tratado como moeda (fogueira: curar ou evoluir), Elites com loot garantido e curva de atos |
| **Card Guardians** | Equipamentos e retencao mobile | Conjuntos (Sets) com emblemas progressivos (2p e 3p), fusao 3->1, upgrades e reciclagem com reembolso de 100% |
| **Shattered Pixel Dungeon** | Masmorra procedural e gestao de recursos | Sensacao de sobrevivencia real, itens consumiveis escassos e classes com subclasses bem distintas |
| **Slice & Dice** | Evolucao ramificada de classes | Arvore de classes (Tier 1 -> Tier 2 -> Tier 3) onde cada nivel muda radicalmente como o heroi joga, somado a itens |
| **Dawncaster** | UX vertical (1 mao) e fantasia RPG | Interface retrato feita para celular, armas iniciais trocaveis e meta-progressao horizontal (novos talentos e opcoes) |
| **Rogue Adventure** | Monetizacao F2P justa com anuncios | Anuncios premiados opcionais que nao punem o jogador, mantendo avaliacoes altas na Play Store |
| **Buriedbornes** | Masmorra infinita e variedade de salas | Ritmo rapido de sala em sala, eventos de alto risco (altares/armadilhas) e construcao de builds exageradas em andares fundos |
| **Darkest Dungeon** | Tensao, status negativos e controle | Importancia real de purificar sangramento/veneno, atordoar inimigos perigosos e gerenciar desgaste acumulado |
| **Hades** | Ciclo de morte gratificante ("so mais uma run") | Mesmo perdendo, o jogador volta para a base com moeda suficiente para comprar algo novo ou desbloquear progresso |
| **Pokemon (GBA/DS)** | Clareza visual de turno e leitura instantanea | Enquadramento diagonal, barras de vida com mudanca de cor (verde/amarelo/vermelho) e caixa de comando de 4 botoes |

## 2. Sistemas Consolidados de Game Design

### A. Loop Duplo (Run vs Meta) e Retencao Mobile
Roguelikes puros de PC duram 45 minutos e perdem jogadores no celular. No mobile, o padrao vencedor divide o jogo em dois ciclos acoplados:

```mermaid
flowchart LR
  Base["Taverna e Forja (Meta)"] --> Run["Run na Masmorra (8 a 12 min)"]
  Run --> Combate["Combates, Elites e Eventos"]
  Combate --> Evolucao["Arvore Ramificada + Equipamentos"]
  Evolucao --> Boss["Chefe do Andar"]
  Boss -->|"Vitoria"| Prox["Proximo Andar Infinito"]
  Boss -->|"Derrota"| Reward["Almas Eternas + Reliquias"]
  Reward --> Base
```

* **Salvamento instantaneo no meio da run (Mid-Run Save)**: obrigatorio no mobile. Se o jogador fechar o app no onibus ou receber uma ligacao, precisa voltar exatamente para a sala ou turno onde parou.
* **Meta-progressao horizontal + vertical moderada**:
  * *Vertical* (Forja / Reliquias): bonus pequenos e controlados para nao quebrar o desafio do Andar 1.
  * *Horizontal* (mais importante para retencao D7/D30): desbloquear novos Conjuntos de equipamento, novas Reliquias no pool de drops, novos biomas e modos diarios.
* **Alvos de retencao do mercado**: D1 (30% a 40%), D7 (10% a 15%) e D30 (4% a 7%). Para bater D1, a **primeira morte** deve render Almas suficientes para o jogador comprar sua primeira melhoria permanente logo de cara.

### B. Combate por Turno: Por que a Intencao Visivel Muda Tudo
O grande marco de game design do *Slay the Spire* (apresentado na GDC) foi trocar a sorte cega dos RPGs antigos por **informacao transparente**:
* Quando o inimigo mostra `GOLPE PESADO (29)` ou `ATAQUE DUPLO (13x2)`, a batalha vira um quebra-cabeca justo. Se o jogador morre, ele sente que **errou a decisao**, e nao que o jogo "roubou".
* **Regra anti-frustracao da IA**: os inimigos usam padroes ciclicos ou sorteios com peso, nunca repetindo o golpe mais pesado 3 vezes seguidas sem aviso.
* **HP como recurso**: curar na fogueira precisa competir com ganhar poder (Meditar XP ou Afiar Equipamento). Quando curar e gratis demais, a tensao desaparece.

### C. Matematica de Masmorra Infinita (Escala e Curva de Poder)
Em jogos infinitos, escalas lineares simples ficam faceis demais ou impossiveis rapido demais. O padrao consolidado usa tres formulas complementares:

1. **Crescimento composto dos inimigos por andar**:
   $$Stat(f) = Base \times (1 + r)^f$$
   Com $r$ moderado (entre `0.14` e `0.22` por andar), os numeros crescem de forma constante sem explodir cedo demais.
2. **Defesa com retorno decrescente (evita imortalidade)**:
   $$Reducao = \frac{Defesa}{Defesa + Constante}$$
   Em vez de subtracao pura (que faz o jogador tomar 0 de dano se acumular DEF demais), a formula fracionaria garante que toda DEF ajude sem nunca zerar o perigo nos andares profundos.
3. **Curva em J para o jogador (Sinergias Multiplicativas)**:
   * Atributos base crescem de forma linear/lenta.
   * O salto de poder vem da **multiplicacao entre sistemas**: Arvore Ramificada + Modificacao da Classe de Prestigio + Conjunto de Equipamento + Reliquias.
   * **Modificadores de andar a cada 5 andares**: a partir do Andar 5, adicionar regras globais (ex: "Inimigos comecam com +10 Escudo" ou "Curas reduzidas em 25%") mantem runs longas interessantes alem de apenas aumentar HP.

### D. Economia Interna (Fontes e Sumidouros)
Uma boa economia de run precisa de **fontes claras** (Combates, Elites, Baus, Venda/Reciclagem de equipamentos) e **sumidouros competitivos** (Upgrade de pecas +1/+2/+3, Mercador, Pocoes, Pergaminho de Visao). O jogador deve sempre sentir que **falta um pouco de ouro** para comprar tudo o que quer.

### E. "Juice" em Jogos de Turno (Sensacao de Impacto)
Sem acao em tempo real, o peso dos golpes depende de micro-detalhes de polimento:
* **Camera Shake baseado em Trauma**: acertos leves tremem pouco; criticos e Ultimates aplicam tremor forte que decai suavemente ($Trauma^2$).
* **Hit Stop (pausa de impacto)**: congelar a animacao por 60 a 100 ms no momento exato de um Critico ou golpe fatal da peso absurdo ao ataque.
* **Feedback rapido**: texto flutuante com escala elastica, flash branco no sprite atingido e variacao de tom/pitch no audio conforme o tamanho do dano.
* **Velocidade de turno**: opcao `1x / 2x` para jogadores veteranos acelerarem animacoes.

## 3. Comparativo de Motores Graficos para Producao (Play Store + AdMob)

Avaliacao pratica para um jogo **2D Pixel Art 64x64 de turnos** voltado para **Android (Play Store)** com **monetizacao via AdMob**.

| Motor | Linguagem | Custo / Royalties | Tamanho base `.aab` | Pixel Art 2D | Integracao AdMob + UMP | Melhor cenario de uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Godot 4** (4.3+) | GDScript (ou C#) | 100% gratis (MIT), 0% royalties | 15 MB a 25 MB | Excelente (nativo, nitido, shaders 2D faceis) | Muito boa via plugin Poing Studios (suporta AdMob + UMP/LGPD) | Melhor equilibrio geral para indie 2D pixel art na Play Store |
| **Unity (Unity 6)** | C# | Gratis ate US$ 200k/ano | 35 MB a 50 MB+ | Muito boa (mas pesada para 2D simples) | **Melhor do mercado** (SDK oficial Google + mediacao AppLovin/LevelPlay) | Quando a prioridade maxima e mediacao avancada de anuncios e LiveOps |
| **HTML5 Canvas / Phaser + Capacitor** (prototipo atual) | JS / TS | 100% gratis (MIT) | 5 MB a 20 MB | Boa (Canvas pixelado + UI HTML/CSS super agil) | Boa via `@capacitor-community/admob` | Ideal para prototipacao ultrarrapida e ate lancamento de jogos 2D de turno leves |
| **Defold** | Lua | 100% gratis, 0% royalties | 5 MB a 12 MB | Muito boa | Boa via extensoes oficiais/comunidade | Foco extremo em APK microscopico e celulares antigos |
| **GameMaker** | GML | Pago para exportar comercialmente | 15 MB a 25 MB | Excelente | Media/Boa via extensoes | Devs ja habituados ao ecossistema GameMaker |

### Qual motor escolher para o Cripta Infinita?

Existem **dois caminhos muito solidos** dependendo do nivel de polimento grafico e escala que voce busca:

1. **Caminho 1: Manter HTML5 + Capacitor (e evoluir com Phaser/Pixi ou Canvas proprio) para o MVP na Play Store**
   * **Por que faz sentido**: nosso jogo e **por turnos** (nao exige fisica complexa nem 60fps de mil particulas 3D). A UI de RPG (arvore ramificada, comparacao de equipamentos, listas, modais, placas Pokemon) e **muito mais rapida de iterar em HTML/CSS** do que em qualquer engine tradicional. Voce ja tem o jogo rodando e pode empacotar em `.aab` com Capacitor + AdMob em poucas semanas para validar mercado, eCPM e retencao real na Play Store.
   * **Limite**: shaders avancados, iluminacao 2D dinamica complexa e mediacao pesada de multiplas redes de anuncio sao menos fluidos em WebView do que em engine nativa.

2. **Caminho 2: Migrar para Godot 4 (Recomendacao principal se quiser motor nativo 2D)**
   * **Por que e o favorito para 2D pixel art indie**: totalmente gratuito (licenca MIT, sem surpresas de cobranca), leve na maquina, gera `.aab` pequeno (15 a 25 MB), tem editor visual excelente para **particulas 2D, iluminacao de tochas, shaders de veneno/fogo/critico, animacoes de sprite sheet e UI responsiva**, alem do plugin maduro da **Poing Studios** para AdMob + UMP (LGPD).
   * **Quando escolher Unity em vez de Godot 4**: apenas se voce ja tiver experiencia em C#/Unity ou quiser plugar desde o primeiro mes mediacao pesada (AppLovin MAX + Unity LevelPlay + Firebase Analytics avancado) com zero risco de manutencao de plugin comunitario.

### Estrategia Recomendada em 2 Fases
* **Fase Atual (Validacao de Design)**: continuar refinando as mecanicas, balanceamento, sprites, juiciness e mid-run save aqui no prototipo web (iteracao instantanea em segundos!).
* **Fase de Producao Play Store**: decidir entre (a) empacotar direto com **Capacitor + AdMob** para colocar o v1.0 na loja o quanto antes e testar retencao real, ou (b) portar o design ja validado e balanceado para **Godot 4** com sprite sheets de Aseprite, particulas nativas e shaders 2D.
