# Revisao Tecnica de Codigo : Cripta Infinita (`v1.0.0 Beta`)

Revisao completa de `www/index.html`, `www/css/style.css` e todos os 8 modulos JS (`game.js`, `data.js`, `classes_extra.js`, `dungeon.js`, `sprites.js`, `audio.js`, `vfx.js`, `admob.js`), realizada apos o deploy de `?v=118` (`5deba4f9`).

## 1. Integridade de Assets e Modulos
* **Sprites e Imagens:** 100% integros (88 sprites base + 90 sprites de expansao + 26 retratos masculinos + 26 sprites femininos + 26 retratos femininos + 12 biomas + 11 reliquias + todos os icones de itens/sets/cristais verificados sem nenhum PNG faltando).
* **Chamadas entre modulos:** 0 chamadas quebradas para `SoundEngine`, `VfxEngine` ou `AdMobBridge`.

## 2. Bugs Criticos Encontrados e Ja Corrigidos Localmente (`?v=119`)
1. **Softlock e corrida de turno na morte/revive (`game.js`):**
   * *Problema:* Ao clicar em Reviver por Propaganda, `closeModal()` fechava o modal antes de `await ads.showRewarded(...)`. Se o AdMob nativo retornasse `false` (erro de rede/sem anuncio/fechado antes), o jogador ficava preso com `HP = 0` e `turnLock = true`. Alem disso, reviver no meio do turno inimigo (Conjunto Esqueleto ou Coracao de Fenix) destravava `turnLock` cedo demais e pulava atualizacao de `intent`/`chill` do inimigo; reviver via Ad ou apos morte em Armadilha nao chamava `finishTurnCycle()` nem fechava o evento.
   * *Correcao:* Reabertura automatica do modal de morte se `ok === false`, atualizacao de `e.chill`/`e.intent` antes de `handleHeroDeath()`, e `finalizeReviveState()` coordenando corretamente revives sincronos, assincronos e em eventos de armadilha.
2. **`r.dodgeFury = 0` apagava buffs recem aplicados (`game.js`):**
   * *Problema:* `executeSkill()` zerava `r.dodgeFury = 0` incondicionalmente ao fim do turno, anulando imediatamente `Devorar Familiar` (`warlock_consume`), `Dor em Poder` (`wl_pain_power`) e `Bencao de Coragem` (`cleric_bless`).
   * *Correcao:* Controle `grantedDodgeFury` para preservar `r.dodgeFury = 1` para o proximo turno quando concedido na acao atual, mais disparo de `wl_pain_power` ao receber penalidade de inimigo.
3. **Capstone Nv.9 do Ladino `Mestre Alquimista` inativo (`game.js`):**
   * *Problema:* O teste de `rg_basic_poison` estava dentro de `skill.type === 'attack'`, mas `rg_base` (`Corte Furtivo`) tem `type: 'attack_regen'`.
   * *Correcao:* Movido para o bloco pos ataque junto a `bx_basic_curse`.
4. **Contra ataque de Ilusao pulava Fase 2 de Chefes (`game.js`):**
   * *Problema:* O contra ataque de Clone Ilusorio nao chamava `checkBossPhaseTransitions()` (permitindo matar chefes de fase dupla sem ativar a Fase 2) e escalava apenas em `eff.atk`.
   * *Correcao:* Adicionado `checkBossPhaseTransitions()` e escala em `Math.max(eff.atk, eff.mag)`.
5. **`skillMods` de Prestigio nao aplicados em skills aprendidas nos niveis 11, 13 e 15 (`game.js`):**
   * *Problema:* `applyPrestigeModifications()` rodava apenas no Nv.10; novas habilidades ativas aprendidas depois vinham sem os modificadores do Prestigio.
   * *Correcao:* Extraido `applyPrestigeModsToSkill()` e chamado tambem dentro de `unlockTreeNode()`.
6. **Passivas e efeitos com comportamento incompleto (`game.js`, `classes_extra.js`):**
   * `curse_detonate` (`Mina de Fosforo` / `Detonar Maldicao`) agora conta `e.acid` (igual a previa de dano) e exibe `skill.name` no log.
   * Passiva de Prestigio do **Cacador** (`+20%` em ataques Super Efetivos) implementada tanto em `computeDamageHit()` quanto em `estimateSkillDamage()`.
   * `Chuva de Flechas` (`type: 'multi'`, `targetMode: 'all'`) agora aplica todos os golpes (`hitCount`) por inimigo em grupos.
   * `Matilha do Amor ★` (Campones) agora aplica a flag propria `peasant_pack_love` garantindo ataque duplo dos pets em alvos com debuff e `25%` de reducao de dano com pet vivo.
   * `Mestre das Fechaduras ★` (`peasant_map_vision`) agora revela todas as salas do andar no minimapa e ao carregar novo andar.
7. **Bypass de imunidade a Atordoamento em chefes (`game.js`):**
   * *Problema:* Armas com efeito `stun` e `Chave Mestra` (`peasant_steal`) aplicavam `e.stun = 1` direto, ignorando resistencia de chefe e `stunImmune`. `assassin_ult` tambem nao marcava `e.stunImmune = 2`.
   * *Correcao:* Todos roteados via `tryApplyStun()` e `stunImmune = 2` adicionado no ultimate do Assassino.
8. **Perda de Bau de Chefe e crash ao retomar saves antigos (`game.js`):**
   * *Problema:* Recarregar a aba durante o modal de Level Up pos Chefe perdia `postLevelCallback` (Bau de Chefe ou Lendario de Chefe Secreto); saves antigos sem chaves novas podiam quebrar `heroDebuffs`, `summons` ou `passives`.
   * *Correcao:* Adicionado `pendingReward` serializavel no save ativo + preenchimento completo de valores padrao em `resumeSavedRun()`.
9. **Timers `setTimeout` orfaos ao sair para o Menu em combate (`game.js`, `vfx.js`):**
   * *Problema:* Sair para o Menu com turnos ou VFX agendados podia disparar `winCombat()`/`enemyTurnPhase()` com `state.run === null` ou atingir uma nova partida.
   * *Correcao:* Contador monotonico `combatSeq` validando todos os `setTimeout` de combate + limpeza de timers em `VfxEngine.clear()` ao iniciar/encerrar run ou trocar de andar.

## 3. Bugs Medios e Vazamentos Corrigidos Localmente (`?v=119`)
* **Mutex de Propaganda (`admob.js`):** Trava `isShowingAd` impede clique duplo que burlava limite diario de anuncios ou duplicava recompensas de fogueira; `textContent` usado no simulador de anuncio.
* **Geracao de Masmorra (`dungeon.js`):** Reserva 1 combate adjacente ao Hub antes de alocar salas especiais, evitando sobrescrever Ferreiro/Mercador/Bau em andares pequenos.
* **Placa de Chefe morto atras do modal (`game.js`):** `winCombat()` muda `r.mode = 'event'` antes de `gainXp()` e limpa `#enemy-plates-wrap` fora de combate.
* **Vazamento de canvas e flash branco quebrado (`sprites.js`):** Fallback 64x64 agora e cacheado (antes alocava 60 `<canvas>/s` se algum sprite estivesse carregando) e `whiteCache` e invalidado quando o sprite real termina de carregar; removido pre carregamento morto de `riddle.png`.
* **Audio em Mobile/iOS (`audio.js`, `game.js`):** Desbloqueio de `AudioContext` escuta `pointerdown`, `touchend`, `click` e `keydown` ate ficar `running`; `setBackgroundPaused` pausa e retoma o `bgmTimer`; `playTone`/`playNoise` ignoram chamadas com contexto suspenso.
* **Bateria em Mobile (`game.js`):** `animationLoop()` so processa `vfx.update()` e animacoes quando `#screen-game` esta ativa.
* **Sincronizacoes pontuais:** Log de `priest_ult` corrigido para `+40 ESC`; previa de `shaman_beast` corrigida (`35%` magico vs `45%` fisico); animacao de invocacao inicial (`hunter_start_wolf`/`mech_start_bot`) preservada; resumo de `Raio de Giz` sincronizado para `7 MP`; imports `?v=119` uniformizados em todos os modulos.

## 4. Pontos Opcionais para Proximas Rodadas (Sem Risco Imediato)
* **Divisao modular de `game.js` (6.900 linhas):** Quando for implementar a nova arvore de ramificacao das classes de prestigio, vale separar `combat.js`, `events.js`, `ui.js` e `save.js`, e unificar `computeDamageHit()` e `estimateSkillDamage()` num unico calculador puro para eliminar divergencias futuras de tooltip.
* **Limpeza de codigo morto antigo:** Remover blocos inalcancaveis de `RIDDLES`, `triggerRiddleEvent`, `triggerEnchanterEvent`, `pickBranch`, `btn-open-tree` e `btn-sound-*`.
* **Ajustes finos de descricao numerica em `data.js`/`classes_extra.js`:** Alinhar pequenas diferencas de texto vs codigo (`am_resonance` 35% vs 45%, `mg_control_amp` 25% vs 30%, `mg_rock_shield` 12 vs 10, `necro_siphon` 35% vs 25%, `inquisitor` 16%/35% vs 12%/25%, `dr_b7` 22% vs 18%) conforme o balanceamento desejado na proxima iteracao.
