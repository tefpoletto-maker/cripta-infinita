# Handoff Técnico (Desenvolvedor) : Cripta Infinita

**Versão atual:** `v1.0.0 Beta` (cache de assets `?v=110`)  
**Pacote Android:** `com.criptainfinita.game`  
**Repositório GitHub:** `https://github.com/tefpoletto-maker/cripta-infinita` (branch `main`)  
**Beta Web Online (GitHub Pages):** `https://tefpoletto-maker.github.io/cripta-infinita/`  
**Pasta local do projeto:** `C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita`

## 1. Resumo da Stack e Arquitetura

O projeto foi construído em **HTML5 + CSS3 + JavaScript ES Modules puro** (sem framework e sem etapa de bundler), usando **Canvas 2D** para a cena principal e minimapa, **Web Audio API** para música ambiente e efeitos sonoros procedurais, e **Capacitor 6** para empacotamento Android e integração com **Google AdMob**.

* **Runtime Web:** 0 dependências externas (carrega direto por servidor HTTP estático ou WebView).
* **Camada Nativa (Android):** `@capacitor/core ^6.1.2`, `@capacitor/android ^6.1.2`, `@capacitor-community/admob ^6.2.0` (`package.json` e `capacitor.config.json`).
* **Deploy Web:** GitHub Actions (`.github/workflows/pages.yml`) publica automaticamente o diretório `www/` no GitHub Pages a cada push na branch `main`.
* **Resolução gráfica:** Pixel art `64x64` para sprites, retratos e relíquias; `48x48` para ícones de itens e consumíveis; `image-rendering: pixelated`.

## 2. Estrutura do Projeto e Módulos

| Arquivo / Pasta | Linhas / Qtd | Responsabilidade |
| :--- | :---: | :--- |
| `www/index.html` | 217 | Shell HTML das 3 telas (`screen-menu`, `screen-forge`, `screen-game`), HUD superior, Canvas de cena/minimapa, modais globais e engrenagem de configurações |
| `www/css/style.css` | 1.180 | Tema dark fantasy 16-bit responsivo (mobile portrait first), layouts em grade de 2 colunas (Mochila e Mercador), cards clicáveis, tooltips de status e overlay simulador de anúncio |
| `www/js/game.js` | 6.505 | Núcleo da aplicação: estado global (`state`), loop de combate por turnos, IA de inimigos/chefes, progressão Nv. 0 a 20, inventário/mochila, forja, encantamento, meta progresso, persistência e renderização de UI |
| `www/js/data.js` | 1.137 | Definições de 3 classes iniciais (Guerreiro, Mago, Ladino), 6 prestígios iniciais, tabela de tipos (`TYPES`), 11 Relíquias Eternas, conjuntos de equipamentos (`EQUIP_SETS`), itens, poções, cristais, monstros, elites e chefes |
| `www/js/classes_extra.js` | 1.075 | Definições das 6 classes adicionais (Bruxo, Explorador, Druida, Clérigo, Artífice e Camponês com 5 ofícios), seus 10 prestígios, armas próprias e evocações dedicadas |
| `www/js/sprites.js` | 641 | Pré-carregamento assíncrono de sprites `64x64`, retratos `64x64` e fundos de bioma; mapeamento de chaves para arquivos PNG e desenho com flip/animações no Canvas |
| `www/js/vfx.js` | 397 | Sistema de partículas e efeitos visuais de combate (`spawnMultiHit`, cortes, projéteis, aura dourada de Ultimate, textos flutuantes de dano/cura/esquiva e screen shake) |
| `www/js/audio.js` | 383 | Sintetizador Web Audio procedural: música ambiente contínua e SFX de combate/UI, com toggles independentes (`Som Geral`, `Musica Ambiente`, `Efeitos Sonoros`) persistidos em `localStorage` |
| `www/js/dungeon.js` | 214 | Gerador procedural de labirintos estilo *The Binding of Isaac* (salas conectadas em grade, escalonamento de tamanho por andar, fogueira obrigatória adjacente ao chefe, biomas cíclicos) |
| `www/js/admob.js` | 114 | Ponte `AdMobBridge`: integra `@capacitor-community/admob` no Android nativo e usa overlay simulador realista (`_showSimulatedAd`) quando executado no navegador |
| `www/assets/` | 368 PNGs | `sprites/` (178), `portraits/` (26), `sprites_f/` (26), `portraits_f/` (26), `items/` (41), `items/sets/` (30), `items/enchants/` (15), `relics/` (11), `biomes/` (12), ícones raiz (3). Lista detalhada em `docs/inventario_imagens.txt` |
| `www/manifest.json`, `privacy.html`, `app-ads.txt` | 3 arquivos | Manifesto PWA, Política de Privacidade estática e placeholder de `app-ads.txt` para AdMob |

## 3. Mecânicas e Regras de Negócio Implementadas

### 3.1 Combate por Turnos e Fórmula de Dano
* **Encontros múltiplos:** 1 a 3 inimigos simultâneos com seleção de alvo e habilidades em área/multi-alvo. Andar 1 possui encontros solo (com `5%` de chance de encontro duplo e `5%` de chance de 1 Elite no andar); Andar 2 introduz duplas; Andar 3+ introduz trios.
* **Separação Física vs Mágica:** Personagens, equipamentos, relíquias, atributos de level-up e monstros diferenciam `ATQ` / `DEF` (físico, badge `[FIS]`) e `MAG` / `DEFM` (mágico, badge `[MAG]`). Existem monstros focados em drenar MP (`Armadura Animada`, `Espectro Sifao` e intenção `drain_mp`).
* **Tabela de Tipos (`TYPES`):**
  * Ciclo Elemental: `Agua > Fogo > Terra > Raio > Agua`.
  * Ciclo Místico: `Veneno > Sagrado > Maldito > Veneno`.
  * Multiplicadores: vantagem `1.25x`, resistência `0.75x`, demais combinações e `Neutro` em `1.0x`. Criaturas e jogadores podem possuir 1 ou 2 tipos (os multiplicadores se compõem; ex.: Fogo + Raio recebe dano neutro de Água).
* **Esquiva e Fuga:** Limite rígido de esquiva em `70%`. Ação `FUGIR` executa rolagem com 3 desfechos (fuga limpa, fuga sofrendo dano ou falha perdendo o turno).
* **Consumíveis em Combate:** Uso limitado a 1 item por turno, sem consumir a ação principal de ataque/habilidade.
* **Evocações:** Até 2 evocações ativas simultaneamente, com barra de HP própria, ataque automático no turno e chance de receber ataques inimigos no lugar do herói.
* **Habilidade Ultimate:** Carrega com contador persistente de 10 turnos (`r.ultCharge` de `0` a `10`) mantido entre combates, consome `36` a `42` MP, exibe aura dourada pulsante no herói no `#scene-canvas` quando pronta e é ativada clicando diretamente no herói.
* **Tooltips de Efeitos:** Hover ou toque nas caixas de status (`QUEIM`, `STUN`, `VEN`, `SANG`, `GOLEM`, etc.) exibe explicação com dano fixo ou percentual por turno e bônus/penalidades numéricas.

### 3.2 Classes, Progressão e Desbloqueio
* **9 Classes Base:**
  * Liberadas desde o início: `warrior` (Guerreiro), `mage` (Mago), `rogue` (Ladino).
  * Desbloqueáveis por Almas Eternas ou compra futura: `warlock_base` (Bruxo), `ranger` (Explorador), `druid` (Druida), `cleric` (Clérigo), `artificer` (Artífice).
  * Secreta/Desafio: `peasant` (Camponês), desbloqueada somente após concluir o **Andar 5 com todas as outras 8 classes**.
* **Escala de Níveis (0 a 20):**
  * **Nv. 1 a 9 (Classes padrão):** 1 habilidade escolhida por degrau entre os 2 ramos (livre para misturar ramos, mas sempre 1 habilidade de cada degrau), alternando com ganhos de atributo fixos da classe + 1 ponto livre escolhido pelo jogador.
  * **Nv. 10:** Evolução para 1 das 2 **Classes de Prestígio** (16 prestígios no total). O modal de árvore (`openTreeModal`, aberto clicando no retrato HUD) exibe apenas a classe base + nomes das duas evoluções antes do Nv. 10, e a árvore base + prestígio escolhido após o Nv. 10.
  * **Camponês:** Não evolui para prestígio; possui 5 ofícios em escada linear (`Cozinheiro`, `Ferreiro`, `Chaveiro`, `Pet Dad`, `Professor`) com pré-requisito `Nv. N-1` no mesmo ofício.
* **Seleção por Cards:** Modais de escolha de habilidade, prestígio, ofícios e atributos usam `.choice-card.clickable` (seleção direta no card, sem botões extras embaixo).

### 3.3 Exploração, Salas, Equipamentos e Economia
* **Mapa (`dungeon.js`):** Estilo *The Binding of Isaac*; minimapa oculta o conteúdo das salas adjacentes (a menos que a Relíquia `Olho do Cartografo` esteja equipada). Clicar em qualquer sala já resolvida no minimapa teleporta o jogador instantaneamente para ela.
* **Fogueira Pré-Chefe:** Toda geração de andar posiciona uma fogueira especial na sala que dá acesso ao chefe.
* **Salas Removidas:** Salas de **Enigma** e **Encantador** foram removidas do gerador; saves antigos que ainda contenham esses tipos são resolvidos com segurança como salas vazias.
* **Encantamento Livre:** Qualquer jogador pode encantar equipamentos a qualquer momento na Mochila (`0` ouro) usando Cristais de Encantamento raros. Limite de 1 encantamento até raridade Raro e 2 em Lendário.
* **Armadilhas (`CLASS_TRAP_ODDS`):** Porcentagens distintas de desarme/esquiva/resistência para cada uma das 9 classes; não concedem XP.
* **Descanso Longo:** Permitido em salas limpas fora de combate com risco percentual de emboscada. Possui trava anti-farm (emboscadas de descanso não concedem XP nem loot explorável).
* **Equipamentos e Mochila:** 4 slots (`weapon`, `helm`, `armor`, `accessory`), 10 sets temáticos (7 elementais/ocultos: `gargoyle`, `phoenix`, `glacier`, `arcane`, `shadow`, `seraph`, `skeleton` e 3 neutros: `gladiator`, `sentinel`, `wanderer`), maioria neutra para reduzir carga cognitiva. 15 cristais de encantamento (11 padrão incluindo focados em ATQ, MAG, DEF e DEFM + 4 raros de imbuição de tipo). Mochila de 10 espaços (sem reciclagem direta ao coletar; o jogador equipa, guarda para vender no Mercador ou descarta escolhendo qual item sair se estiver cheia). Consumíveis empilham até 5 unidades por slot.
* **Mercador e Forja:** Mercador vende no máximo 6 itens por encontro e não realiza mais refino. Refino até `+3` ocorre apenas em ferreiros/forja, com preço crescente a cada refino e reset de preço ao avançar de andar.

### 3.4 Balanceamento de Chefes, Endgame e Almas
* **Chefes Andares 1 e 2 (`Rei Goblin`, `Lich Antigo`):** Iniciam solo, invocam em ritmo mais lento (a cada 8 turnos) e têm teto rígido `maxSummons = 3` na luta toda.
* **Chefes Gerais e Múltiplos de 5:** Escalam `+6%` a cada 2 turnos, carregam por 2 turnos (`CARREGANDO 1/2` e `2/2!`) para golpe regenerativo. Nos andares múltiplos de 5, o chefe entra em **Fase 2 Desperta** (`boss_dragon_phase2.png`) ao zerar o HP da Fase 1.
* **Curva Pós Andar 10:** Aceleração calibrada em simulação (`earlyQuad = min(7, max(0, floor - 3))`, `lateHpMult = 1.064^over10 * 2.35^over30`, `lateAtkMult = 1.068^over10 * 2.35^over30`) para entregar ~`0.88%` de taxa de vitória no Andar 30 com conta no máximo (Relíquias Nv. 7 + Lendário `+3`) e `0%` a partir do Andar 31.
* **Economia de Almas:** Média máxima de ~15 almas por andar com decaimento progressivo, garantindo teto de ~200 almas em uma run até o Andar 30.

## 4. Persistência (`localStorage`) e Monetização (`AdMobBridge`)

### 4.1 Chaves de `localStorage`
* `cripta_infinita_save_v4` (com fallback/migração automática de `cripta_infinita_save_v3`): guarda `souls`, níveis das 11 Relíquias (`0..7`), até 3 relíquias equipadas, `unlockedClasses`, `bestFloor`, `bestFloorByClass`, `clearedFloor5ByClass` e contador diário de anúncios de almas (limite 3/dia).
* `cripta_infinita_run_v1`: snapshot serializado da run ativa (salvo automaticamente após ações/salas e limpo ao morrer ou encerrar), permitindo retomar a partida ao reabrir o app.
* `AUDIO_PREF_KEY` (em `www/js/audio.js`): preferências booleanas de som geral, música ambiente e efeitos sonoros.

### 4.2 Placements de Anúncios já Conectados (`www/js/admob.js` e `game.js`)
Atualmente `AD_IDS` em `www/js/admob.js` usa **IDs de teste do Google** e `capacitor.config.json` está com `"initializeForTesting": true`.

| Tipo | Método | Gatilho em `game.js` |
| :--- | :--- | :--- |
| Rewarded | `ads.showRewarded` | Equipamento aleatório inicial (Incomum/Raro) antes da run |
| Rewarded | `ads.showRewarded` | Reviver com `1/3` da vida (`33%` HP) |
| Mega Rewarded | `ads.showMegaRewarded` | Reviver com `2/3` da vida (`67%` HP) + purificar penalidades |
| Rewarded | `ads.showRewarded` | Fogueira Completa (recuperação plena + treino leve no mesmo descanso) |
| Rewarded | `ads.showRewarded` | Mega Baú do Chefe (upgrade controlado de recompensa pós-chefe) |
| Rewarded | `ads.showRewarded` | Dobrar Almas Eternas ao encerrar a run |
| Rewarded | `ads.showRewarded` | Baú Dourado de `+35` Almas no Menu (teto de 3 vezes por dia) |
| Interstitial | `ads.maybeShowInterstitial` | Exibido automaticamente a cada 2 mortes (`deathsSinceInterstitial >= 2`) |

## 5. Como Rodar, Versionar e Buildar

### 5.1 Desenvolvimento Local (Web)
```powershell
python -m http.server 8095 --directory "C:\Users\Win10\.gemini\antigravity\scratch\masmorra-infinita\www"
# Abrir http://localhost:8095
```
* **Atenção ao Cache Busting:** Sempre que alterar JS, CSS ou sobrescrever um PNG com o mesmo nome, incrementar o sufixo `?v=NNN` nas referências correspondentes (`www/index.html`, `www/js/game.js`, `www/js/sprites.js`, `www/js/data.js`).

### 5.2 Deploy Web (GitHub Pages)
* Basta realizar commit e push na branch `main` de `tefpoletto-maker/cripta-infinita`. O workflow `.github/workflows/pages.yml` faz o deploy da pasta `www/` automaticamente em ~20 segundos.

### 5.3 Build Android (Capacitor + Play Store)
```bash
npm install
npx cap add android     # apenas na primeira configuracao
npx cap sync android    # copiar www/ e plugins para android/
npx cap open android    # abrir no Android Studio para gerar APK/AAB
```
Detalhes completos de assinatura, manifesto e requisitos de loja estão em `docs/BUILD_PLAYSTORE.md`.

## 6. Pendências Técnicas e Recomendações Prioritárias

### 6.1 Bloqueadores para Lançamento na Play Store
1. **AdMob Produção + Consentimento UMP:** Substituir os IDs de teste em `www/js/admob.js`, remover `initializeForTesting: true` em `capacitor.config.json`, atualizar `www/app-ads.txt` com o `pub-id` real e integrar fluxo de consentimento UMP (GDPR/LGPD).
2. **Google Play Billing (IAP):** Integrar plugin de compras in-app (ex.: RevenueCat ou `@capgo/native-purchases` / Cordova Purchase) para o desbloqueio pago das 5 classes extras (`Bruxo`, `Explorador`, `Druida`, `Clerigo`, `Artifice`) e validação de restauração de compras.
3. **Testes em Aparelhos Android Reais:** Validar ciclo de vida do WebView (pausa/retomada de áudio ao minimizar app, botão físico Voltar, safe area / notch, performance de Canvas em aparelhos intermediários Android 10 a 15).
4. **Política de Privacidade hospedada:** Publicar e apontar a URL estável de `www/privacy.html` na ficha da Google Play Console e dentro da engrenagem de configurações.

### 6.2 Dívida Técnica e Evolução Arquitetural
1. **Modularização de `www/js/game.js` (Alta prioridade):** Com `6.505` linhas, o arquivo concentra estado, combate, renderização, modais e persistência. Recomenda-se dividir em módulos menores (`state.js`, `combat.js`, `inventory.js`, `ui_modals.js`, `progression.js`, `renderer.js`) antes de adicionar novos sistemas.
2. **Ramificação das 16 Classes de Prestígio:** O criador está desenhando a árvore dupla pós Nv. 10 (ver especificações e sugestões em `docs/guia_classes_e_ramificacoes.md`). A estrutura de UI de `openTreeModal()` já separa base e prestígio para facilitar essa expansão.
3. **Internacionalização (i18n):** A engrenagem de configurações já lista `Portugues (BR)`, `English`, `Espanol`, `日本語` e `中文` (marcados como `Em breve`). Será necessário extrair strings hardcoded de `index.html`, `game.js`, `data.js` e `classes_extra.js` para dicionários de tradução.
4. **Polimento de Assets Opcional:** Em `docs/catalogo_cenarios_e_equipamentos.png`, 9 consumíveis (`item_pot_hp_major`, `item_pot_armor`, `item_pot_fire`, `item_pot_water`, `item_pot_poison`, `item_pot_cursed`, `item_pot_elixir`, `item_scroll_spell`, `item_scroll_creature`) ainda usam pixel art procedural simples e podem ser elevados ao padrão 16-bit detalhado dos demais 146 assets.
5. **Testes Automatizados:** Criar suíte leve de testes unitários (ex.: Vitest/Node) para fórmula de dano físico/mágico, multiplicadores de tipo, geração de mapa sem softlock, teto de almas e curva de escalonamento de chefes.

## 7. Documentos de Referência no Repositório
* `docs/guia_classes_e_ramificacoes.md` (Catálogo completo de todas as classes, habilidades e sugestões de ramificação de prestígio)
* `docs/inventario_imagens.txt` (Inventário dos 155 PNGs em `www/assets/`)
* `docs/catalogo_imagens_usadas.png`, `docs/catalogo_retratos.png`, `docs/catalogo_reliquias.png`, `docs/catalogo_cenarios_e_equipamentos.png`
* `docs/BUILD_PLAYSTORE.md`, `docs/BIBLIA_GAMEDESIGN_E_MOTORES.md`, `docs/ANALISE_CARD_GUARDIANS_E_SIMILARES.md`
