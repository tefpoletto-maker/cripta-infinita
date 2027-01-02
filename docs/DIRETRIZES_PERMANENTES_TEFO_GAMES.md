# Constituicao de Design, Ergonomia, Estetica e Gameplay | Tefo Games (Cripta Infinita)

**Estudio:** Tefo Games (subdivisao de jogos da Cames)
**Status:** Diretriz Permanente Obrigatoria (vigente a partir da `?v=143`)
**Base Teorica:** Celia Hodent, John Sweller, Nelson Cowan (`4 +- 1`), Lei de Fitts, Steven Hoober, Lei de Hick Hyman, Jakob Nielsen, Bastien & Scapin (`8` Criterios), Donald Norman, Pieter Desmet, Gestalt, Semiotica de Peirce, Bruce Archer, Matriz de Verificacao de Rodolfo Fuentes, WCAG 2.2, Ontologia *Sinucation* (`v0.5` a `v1.0`) e Matematica Bulbapedia (`Gen V a IX`).

## 1. Dez Mandamentos de Interface, Ergonomia e Estetica
1. **Zero Perda de Contexto (*Build Peek* & *Tree Peek*):** O jogador jamais deve ser obrigado a decidir um no de habilidade, prestigio, item, encantamento ou compra de classe no escuro. A pilha `modalStack` deve permitir abrir `Arvore`, `Mochila` e `Tipos` sobre qualquer decisao e voltar sem perder estado; a Taverna deve expor a `Arvore` completa de todas as `10` classes antes da partida.
2. **Honestidade Preditiva Inegociavel:** Toda escolha com aleatoriedade, sacrificio ou anuncio exibe suas chances percentuais, custos, ganhos exatos e usos restantes na partida. A fatia `.pkmn-preview-slice` e o selo `LETAL` devem refletir com fidelidade a equacao real de dano.
3. **Integridade Espacial Figura e Fundo (`390x844px`):** Em nenhum estado de combate (mesmo com `3` monstros, `2` evocacoes e `5` status ativos) placas HTML podem encobrir o corpo ou a hitbox dos inimigos na arena `480x300`.
4. **Unicidade de Controles (Zero Carga Extrinseca):** Nenhum comando aparece duplicado na mesma tela (`ARVORE` e `1x/2x` vivem no Top HUD; `MOCHILA` vive exclusivamente na zona inferior do polegar).
5. **Zona do Polegar e Safe Areas Nativas:** Comandos primarios respeitam `44px` de altura minima na base, com `viewport-fit=cover` e `env(safe-area-inset-top/bottom)` ativos para protecao contra gestos de sistema no Android 15 e iOS.
6. **Contraste WCAG 2.2 em Todos os Estados:** Textos e precos devem atingir no minimo `4.5:1` (AA) e preferencialmente `7.0:1` (AAA), **inclusive em botoes `:disabled`** (usar fundo escuro dessaturado dedicado em vez de `opacity` baixa). Nenhuma fonte pode ser menor que `10px`.
7. **Adaptabilidade de Ritmo e Conforto Vestibular:** O jogo deve manter sempre acessiveis os controles de `Velocidade 1x / 2x` (para runs longas) e `Tremor e Flashes Reduzidos` (respeitando `prefers-reduced-motion`).
8. **Pureza Semiotica 16-bit (`HD64` + `16x16`):** Sprites de cena seguem densidade retro uniforme ate `64x64` (`image-rendering: pixelated`, zero *mixels*, zero pintura suave alta resolucao). Icones de UI usam matrizes pixel-art `16x16`, sem emojis soltos do sistema operacional.
9. **Semantica Cromatica Fixa:** Verde = ganho/cura/vantagem; Vermelho = perda/dano/letal; Ouro = moeda/selecao/Ultimate; Roxo e Ciano = Almas, Cosmico e passivas permanentes `0 slots`.
10. **Funcionamento Offline Real e Protecao contra Erros:** A PWA mantem Service Worker (`sw.js`) com fallback offline, confirma sobrescrita de run salva antes de rodar anuncio e pede confirmacao antes de descartar (`LIXO`) equipamentos `Raro+` ou cristais.

## 2. Sete Mandamentos de Gameplay, Economia e Balanceamento
1. **Pacing Mobile Denso (`< 20 min` ate o Andar 10):** Mapas `5x5` mantem entre `8 e 13` salas por andar ate o Andar 30+, evitando corredores vazios e fadiga de backtracking.
2. **Prestigio Real do Andar 30 (`< 1%` Global, `0,4% a 5,0%` Endgame por Classe):** Todas as classes e estilos (`Ataque`, `Defesa` e `Hibrido`) devem possuir caminho viavel mas arduo ao Selo do Andar 30. Qualquer combinacao acima de `8%` A30 em simulacao Monte Carlo sofre ajuste cirurgico; qualquer classe cravada em `0,0%` A30 recebe perfuracao ou escalonamento tardio.
3. **Escalonamento Coerente de Evocacoes e Defesa:** Como os Bosses escalam exponencialmente apos o Andar 10, o HP de evocacoes e a conversao defensiva (`univBastionConv`) devem acompanhar suavemente no Late Game para evitar tanto a morte instantanea de lacaios quanto lutas travadas em `40` turnos.
4. **Retencao D1 Garantida e Piso Justo nas Classes Gratuitas:** A primeira partida de uma conta nova sempre permite forjar a 1a reliquia (`>= 25` Almas via bonus unico de 1a incursao), e as `3` classes gratuitas iniciais (`Guerreiro`, `Mago`, `Ladino`) mantem sobrevivencia inicial competitiva frente as classes desbloqueaveis.
5. **Reliquias de Bonus Fixo por Nivel da Forja e Zero Armadilha de Slot:** Reliquias escalam apenas pelo nivel da propria reliquia na Forja; reliquias puramente economicas ou de mapa (`Olho do Cartografo`, `Moeda da Fortuna`) sao `passiveAccount: true` (`0 slots`).
6. **Liquidez Real nos Sinks de Ouro Late Game:** Os custos de `Refino Cosmico (+1 a +5)` e da `Camara do Resetador Astral` devem permanecer exigentes mas pagaveis dentro da liquidez real (`1.150g a 3.200g`) dos Andares `18 a 30`.
7. **Monetizacao Etica com Tetos por Run:** Anuncios recompensados nunca vendem poder cumulativo ilimitado na mesma partida (`Ressurreicao: 1x/run`; `Fogueira Completa: max 2x/run`; `Bau de Almas: 3x/dia`).
