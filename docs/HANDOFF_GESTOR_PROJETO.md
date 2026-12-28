# Handoff Executivo e de Produto (Gestor de Projeto) : Cripta Infinita

**Projeto:** Cripta Infinita (Roguelike Mobile *Infinite Run* em Pixel Art 16-bit)  
**Versão Atual:** `v1.0.0 Beta`  
**Ambiente Beta Online:** `https://tefpoletto-maker.github.io/cripta-infinita/`  
**Repositório:** `https://github.com/tefpoletto-maker/cripta-infinita`  
**Objetivo Comercial:** Publicação na Google Play Store com monetização por anúncios premiados (AdMob) + compras opcionais dentro do app (IAP).

## 1. Visão Geral do Produto e Estágio Atual

**Cripta Infinita** é um RPG roguelike mobile vertical, pensado para sessões rápidas e alto fator replay. O jogador explora andares virtualmente infinitos gerados em labirinto (inspiração estrutural em *The Binding of Isaac*), enfrenta batalhas táticas por turnos contra até 3 inimigos simultâneos (inspiração em *Pokémon* e curva de desafio calibrada ao estilo *Slay the Spire*), evolui builds por árvore de habilidades até o nível 20 e acumula Almas Eternas para evoluir Relíquias permanentes entre runs.

* **Estágio atual:** **Beta Jogável Completo (Web/Mobile Browser)**, publicado gratuitamente no GitHub Pages e pronto para rodadas de testes com usuários reais no celular e desktop.
* **Prontidão de produção Android:** A estrutura Capacitor + AdMob está configurada no código, porém ainda operando com IDs de teste do Google. Faltam a configuração das contas comerciais (Play Console e AdMob), integração de pagamento real (Google Play Billing), geração do pacote `.aab` assinado e o cumprimento do período obrigatório de teste fechado da Google Play.

## 2. Escopo Já Entregue

### 2.1 Conteúdo e Sistemas de Jogo
* **9 Classes Base + 16 Classes de Prestígio:**
  * 3 classes iniciais gratuitas (Guerreiro, Mago e Ladino) para curva de entrada acessível.
  * 5 classes avançadas desbloqueáveis jogando (alta quantia de Almas) ou via pagamento futuro: Bruxo, Explorador, Druida, Clérigo e Artífice.
  * 1 classe secreta de desafio (Camponês, com 5 profissões combináveis em escada), liberada apenas ao vencer o Andar 5 com todas as outras 8 classes.
* **Combate Tático Profundo:**
  * Separação completa de dano/defesa Física e Mágica.
  * Sistema de 7 tipos (Neutro + ciclo Água/Fogo/Terra/Raio + ciclo Veneno/Sagrado/Maldito com bônus `1.25x` e resistência `0.75x`).
  * Lutas solo no Andar 1 (com 5% de chance de duplo/elite), duplas a partir do Andar 2 e trios a partir do Andar 3.
  * Até 2 evocações simultâneas com barra de vida própria; habilidade Ultimate recarregável a cada 10 turnos (mantida entre lutas) e ativada diretamente no herói; fuga tática; tooltips detalhados com valores numéricos de cada efeito.
* **Exploração, Equipamentos e Economia:**
  * 12 biomas distintos com rotação por run (Catacumbas, Deserto, Selva, Forja, Esgotos, Cripta Congelada, Floresta de Cogumelos, Mina de Cristais, Cemitério Maldito, Biblioteca Arcana, Templo Submerso e Torre do Relógio), mapas progressivamente maiores, teleporte em salas limpas e **Salas Distorcidas** em andares altos (Andar 6+) com criaturas anômalas/raras.
  * 30 Chefes distintos (Andares 1 a 30, com Fase 2 nos múltiplos de 5) + 7 **Chefes Secretos** raros em andares altos + 16 Elites + 60 monstros de expansão/folclore/variantes com elenco rotativo por run e afinidade de bioma + 19 Encontros Especiais Raros.
  * Alternância estética Masculino/Feminino por classe na tela inicial (26 sprites + 26 retratos femininos) sem impacto na jogabilidade.
  * 4 slots de equipamento (arma, capacete, armadura e acessório), 10 conjuntos temáticos (7 elementais/ocultos + 3 neutros), mochila de 10 espaços com empilhamento de consumíveis (até 5), refino até `+3` em forjas com preço escalonado por andar e encantamento livre com 15 cristais raros (incluindo pedras dedicadas de ATQ, MAG, DEF e DEFM).
  * Fogueira garantida antes de cada chefe e opção de descanso longo fora de combate com proteção contra abuso de farm.
* **Curva de Dificuldade e Longevidade:**
  * Chefes dos Andares 1 e 2 ajustados para boa entrada (máximo 3 lacaios por luta).
  * Chefes com escalonamento por turno, ataque carregado regenerativo e **Segunda Forma Desperta** nos andares múltiplos de 5.
  * Curva pós Andar 10 validada por simulação: taxa de vitória cai para ~1% no Andar 30 (mesmo com Relíquias no nível máximo 7 e equipamentos Lendários `+3`) e 0% a partir do Andar 31, garantindo desafio real no endgame.
* **Meta Progressão e Qualidade de Vida:**
  * 11 Relíquias Eternas (níveis 1 a 7) na Forja Eterna, recordes salvos por classe, salvamento automático no meio da partida para retomar depois, música ambiente e efeitos sonoros com controles independentes na engrenagem global de configurações, botão de feedback e página de política de privacidade.

### 2.2 Produção de Arte e Documentação de Apoio
* **368 assets gráficos em PNG** (`www/assets/`): 178 sprites `64x64` (incluindo NPC do Ferreiro, variantes elementais, folclore brasileiro e monstros raros), 26 retratos masculinos + 26 retratos femininos + 26 sprites femininos, 30 peças exclusivas dos 10 sets, 15 cristais de encantamento exclusivos, 41 itens/armas/poções `64x64`, 11 ícones de Relíquias Eternas, 12 fundos de bioma `512x512` e 3 ícones de app.
* **4 catálogos visuais para revisão rápida** em `docs/`: `catalogo_imagens_usadas.png`, `catalogo_retratos.png`, `catalogo_reliquias.png` e `catalogo_cenarios_e_equipamentos.png`.
* **Documentação estratégica pronta** em `docs/`: pesquisa de mercado RPG na Play Store, análise competitiva (*Card Guardians* e similares), bíblia de game design e avaliação de motores, guia completo de classes e ramificações, e mapeamento de burocracia Play Store + AdMob.

## 3. Modelo de Monetização Projetado

A monetização foi desenhada priorizando **anúncios premiados opt-in** (alta aceitação em roguelikes mobile, sem interromper o combate), complementados por intersticial leve e desbloqueio pago opcional de classes.

| Canal | Oferta ao Jogador | Regra / Limite | Status no Código |
| :--- | :--- | :--- | :--- |
| Rewarded AD | Equipamento inicial aleatório | Início da run | Integrado (teste) |
| Rewarded AD | Reviver com `1/3` da vida | Ao morrer na run | Integrado (teste) |
| Mega Rewarded AD | Reviver com `2/3` da vida + purificar | Ao morrer na run | Integrado (teste) |
| Rewarded AD | Fogueira Completa (cura + treino) | Em salas de fogueira | Integrado (teste) |
| Rewarded AD | Mega Baú pós-chefe | Após derrotar chefe | Integrado (teste) |
| Rewarded AD | Dobrar Almas da run | Fim da partida | Integrado (teste) |
| Rewarded AD | Baú de `+35` Almas no Menu | Limite de 3x ao dia | Integrado (teste) |
| Interstitial AD | Intervalo pós-partida | A cada 2 mortes | Integrado (teste) |
| Compra In-App (IAP) | Desbloqueio imediato de 5 classes extras | Alternativa ao grind de Almas | Pendente (Billing) |

## 4. Pendências, Riscos e Decisões Necessárias

### 4.1 Burocracia e Compliance (Caminho Crítico da Play Store)
1. **Conta Google Play Console:** Cadastro de desenvolvedor (taxa única de US\$ 25) e verificação de identidade.
2. **Regra de Teste Fechado Obrigatório (Contas Pessoais Novas):** A Google exige no mínimo **12 testadores opt-in ativos por 14 dias consecutivos** antes de liberar o botão de publicação em Produção. Esse prazo precisa entrar no cronograma com antecedência.
3. **Conta Google AdMob e Recebimento:** Criação da conta, geração dos blocos reais de anúncio, publicação do `app-ads.txt` no domínio de desenvolvedor, verificação fiscal/bancária e fluxo de consentimento UMP (LGPD/GDPR).
4. **Ficha da Loja e Compliance:** Classificação indicativa (IARC), preenchimento do formulário de Segurança dos Dados (declarando SDK AdMob e dados coletados), URL definitiva da Política de Privacidade e definição de e-mail de suporte.

### 4.2 Decisões de Produto em Aberto
* **Árvore Dupla das Classes de Prestígio:** Em elaboração pelo idealizador do jogo (sugestões estruturadas em `docs/guia_classes_e_ramificacoes.md`). Definir se entra antes do lançamento v1.0 na loja ou como grande atualização v1.1.
* **Estratégia de Preço (IAP):** Definir preço em reais/dólares das 5 classes pagas e avaliar pacote "Todas as Classes" ou opção "Remover Intersticiais".
* **Idiomas no Lançamento:** O menu já prevê PT-BR, Inglês, Espanhol, Japonês e Chinês (`Em breve`). Recomenda-se lançar com **PT-BR + Inglês** para ampliar alcance orgânico e receita de eCPM (anúncios em mercados tier-1 rendem 3x a 6x mais), adicionando ES, JA e ZH na sequência.
* **Polimento Visual Final:** 9 ícones de poções/pergaminhos ainda estão em versão simplificada (visíveis em `docs/catalogo_cenarios_e_equipamentos.png`); também será necessário produzir as artes de vitrine da Play Store (Feature Graphic `1024x500`, ícone final `512x512` e 4 a 8 screenshots promocionais).

### 4.3 Riscos Técnicos a Monitorar
* **Concentração de código em `game.js` (6.505 linhas):** Aumenta risco de regressão ao incluir novas features. Recomenda-se reservar uma sprint curta de modularização antes de implementar IAP, i18n e árvores de prestígio.
* **Métricas e Telemetria:** Hoje o beta não possui analytics (ex.: Firebase Analytics / Crashlytics). Para otimizar retenção (D1/D7), balanceamento por classe e conversão de anúncios na Play Store, recomenda-se adicionar eventos básicos de telemetria antes do teste fechado.

## 5. Plano de Execução Sugerido (4 Fases até Produção)

| Fase | Foco Principal | Entregáveis Chave |
| :--- | :--- | :--- |
| **Fase 1 : Beta Web e Produto** | Validação com jogadores reais e fechamento de escopo v1.0 | Rodada de beta com amigos no GitHub Pages, coleta de feedback, definição das ramificações de prestígio, revisão final dos 9 ícones de poções/pergaminhos |
| **Fase 2 : Engenharia de Produção** | Estabilidade, monetização real e escala | Modularização de `game.js`, integração Google Play Billing (IAP), troca para IDs reais AdMob + UMP, telemetria básica e camada de tradução (PT-BR + EN) |
| **Fase 3 : Empacotamento e Teste Fechado** | Conformidade Google Play e QA em hardware real | Build `.aab` assinado via Capacitor/Android Studio, QA em aparelhos Android, materiais de loja (ASO + artes), **14 dias de teste fechado com 12+ testadores** |
| **Fase 4 : Lançamento e Pós-Lançamento** | Publicação pública e otimização comercial | Aprovação em Produção na Play Store, monitoramento de crashes/ANRs, retenção D1/D7, eCPM de anúncios e expansão para ES, JA e ZH |

## 6. Índice de Documentos no Projeto
* **Handoff Técnico (Dev):** `docs/HANDOFF_DEV.md`
* **Burocracia Play Store e AdMob:** `docs/BUROCRACIA_PLAYSTORE_E_ADMOB.md`
* **Guia de Build Android:** `docs/BUILD_PLAYSTORE.md`
* **Pesquisa de Mercado RPG Mobile:** `docs/PESQUISA_MERCADO_RPG_PLAYSTORE.md`
* **Análise Competitiva e Game Design:** `docs/ANALISE_CARD_GUARDIANS_E_SIMILARES.md` e `docs/BIBLIA_GAMEDESIGN_E_MOTORES.md`
* **Guia Completo de Classes e Habilidades:** `docs/guia_classes_e_ramificacoes.md`
* **Inventário e Catálogos Visuais:** `docs/inventario_imagens.txt`, `docs/catalogo_imagens_usadas.png`, `docs/catalogo_retratos.png`, `docs/catalogo_reliquias.png`, `docs/catalogo_cenarios_e_equipamentos.png`
