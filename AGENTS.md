# Diretrizes Permanentes Tefo Games para Cripta Infinita

Toda nova mudanca de **gameplay**, **balanceamento**, **UI/UX**, **ergonomia** ou **estetica** neste repositorio DEVE obedecer obrigatoriamente aos criterios abaixo (detalhados em `docs/DIRETRIZES_PERMANENTES_TEFO_GAMES.md` e `docs/SERIE_REVISAO_COMPLETA_TEFO_GAMES_V142.md`):

## 1. Ergonomia Cognitiva, UI e UX (Corpus Tefo Games e UFSC Design)
* **Inspecao Universal sem Perda de Contexto (*Build Peek* e *Tree Peek*):** Qualquer modal de decisao (Nivel, Prestigio, Saque, Bau do Chefe, Ferreiro, Encantamento, Resetador) deve preservar a pilha `modalStack`, permitindo consultar `[Arvore]`, `[Mochila]` e `[Tipos]` e retornar intacto para a escolha. Na Taverna, toda classe (mesmo bloqueada) deve ter a previa completa da sua Arvore acessivel antes da compra ou inicio da run.
* **Honestidade Preditiva Total (*Sinucation* / Hodent / Bastien & Scapin):** Todo botao de risco, evento aleatorio, descanso ou anuncio recompensado deve explicitar no proprio rotulo ou descricao os valores numericos, limites por partida e probabilidades reais do desfecho. Nunca ocultar penalidades nem usar o termo reservado `"Reliquia"` para equipamentos comuns/raros.
* **Zero Oclusao Geometrica e Zero Duplicacao de Controles (Gestalt e Sweller):** Placas HTML sobrepostas ao `#scene-canvas` (`372x222px` em telas `390x844px`) nunca podem encobrir sprites ou areas de clique dos inimigos (especialmente em lutas com 2 ou 3 monstros + 2 evocacoes). Cada funcao primaria (`ARVORE`, `MOCHILA`, `TIPOS`, `VELOCIDADE 1x/2x`) deve ocupar um unico slot claro, sem botoes duplicados simultaneos.
* **Ergonomia Fisica Mobile e Nativa (Lei de Fitts, Hoober e Safe Areas):** Acoes frequentes de combate e navegacao ficam na zona natural do polegar (`min-height: 44px` no dock inferior, `>= 38px` em botoes secundarios). Manter sempre `viewport-fit=cover` e `env(safe-area-inset-top/bottom)` para nao colidir com a barra gestual do Android 15 / iOS, alem de Service Worker (`sw.js`) funcional offline.
* **Acessibilidade WCAG 2.2 e Adaptabilidade:** Zero regras de fonte `< 10px` (`10px` restrito a badges curtos; textos descritivos `>= 11px a 12px`); contraste minimo `4.5:1` (AA) em textos e botoes ativos **e tambem em estados `:disabled`** (nunca usar `opacity` baixa que apague precos sobre fundo dourado/colorido); respeitar `prefers-reduced-motion` e manter toggles de `Velocidade 1x / 2x` e `Reduzir Tremor`.

## 2. Diretrizes Esteticas e Semioticas (16-bit SNES/GBA)
* **Densidade Pixel-Art Uniforme (`HD64` e `16x16`):** Todos os sprites de herois, monstros, lacaios e elementos de cena devem respeitar a grade retro `64x64` (`image-rendering: pixelated`, sem *mixels* e sem arte suavizada 128px+). Icones de interface, intencao e botoes devem usar sprites pixel-art `16x16` (`pxIconHtml`), evitando emojis nativos dependentes do sistema operacional.
* **Semantica Cromatica Invariavel:**
  * **Verde (`#45cc6a` / `#7dff9b`):** Ganho, cura, upgrade positivo, aliado e super-efetivo.
  * **Vermelho (`#e33b4f` / `#ff7d8c`):** Dano, perda, downgrade, ameaca e letalidade.
  * **Ouro / Ambar (`#f9d84e`):** Moeda, selecao ativa, destaque nobre e Ultimate pronta.
  * **Roxo / Ciano (`#d98bff` / `#5ce1ff`):** Almas, raridade Cosmica e passivas permanentes de conta (`0 slots`).

## 3. Diretrizes de Gameplay, Balanceamento e Monetizacao Etica
* **Matematica Transparente ( Padrao Bulbapedia Gen V a IX ):** Todo calculo de dano, estagios de precisao/esquiva (teto `70%`), critico (`1,5x` base com bypass de debuffs/Blindado), DoTs percentuais e XP anti-overlevel deve manter paridade estrita entre `computeDamageHit()` e a previa `estimateSkillDamage()`.
* **Curva de Dificuldade, Pacing Mobile e Viabilidade Universal:**
  * Tempo ate o Andar 10 `< 20 minutos` (mapas `5x5` enxutos de `8 a 13` salas).
  * Taxa de conquista do Andar 30 `< 1%` na media global e entre `0,4% e 5,0%` no Endgame Max para **todas as classes**, sem outliers quebrados (`> 10%` A30) nem classes trancadas em `0,0%` A30.
  * **Retencao D1:** A primeira partida de uma conta nova deve permitir forjar a 1a reliquia na Forja Eterna (`>= 25` Almas), e as classes gratuitas iniciais nunca devem parecer inferiores em piso inicial as classes pagas.
  * **Reliquias Permanentes:** Bonus fixos escalonados exclusivamente pelo Nivel da Reliquia na Forja (nunca pelo nivel do heroi na run); reliquias puramente utilitarias/economicas operam como `passiveAccount: true` (`0 slots`).
  * **Monetizacao Etica (*Rogue Adventure*):** Todo anuncio recompensado de poder/recuperacao dentro da run deve possuir trava estrita por partida (`1x` Ressurreicao, `max 2x` Fogueira Completa), impedindo farm infinito de atributos por anuncio.

## 4. Regra Editorial Obrigatoria
* Em documentacoes, textos de interface, changelogs e relatorios: **nunca utilizar travessao**; manter escrita concisa, direta e objetiva.
