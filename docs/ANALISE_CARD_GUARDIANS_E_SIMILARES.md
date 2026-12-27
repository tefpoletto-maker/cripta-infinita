# Analise Profunda: Card Guardians e Jogos Similares

Pesquisa aprofundada sobre o sistema de equipamentos de **Card Guardians** e comparativo dos principais roguelikes de turno mobile para orientar o design de **Cripta Infinita**.

## 1. Analise do Sistema de Equipamentos de Card Guardians

O grande diferencial de retencao do **Card Guardians** frente a roguelikes puros e a camada de equipamentos. Os pilares que funcionam muito bem:

### O que copiar (pontos fortes)
1. **Conjuntos (Sets) com Emblemas Progressivos**:
   * Cada peca pertence a um conjunto (ex: Cavaleiro, Esqueleto, Gnoll, Bruxa).
   * Equipar 2 pecas do mesmo conjunto ativa o bonus intermediario; 3+ pecas ativa o bonus completo (ex: comecar luta com Barreira, cura passiva, reviver 1x como o *Skeleton Set*).
   * Isso cria um quebra-cabeca divertido: vale mais uma peca Rara avulsa ou completar 2 pecas de um Conjunto Comum?
2. **Raridades Claras e Evolucao de Peca (Upgrade / Fusao)**:
   * Escala visual imediata por cor: Cinza (Comum) -> Verde (Incomum) -> Azul (Raro) -> Roxo/Dourado (Epico/Heroico).
   * Possibilidade de subir o nivel da peca com ouro/materiais e fundir duplicatas (3 iguais -> 1 raridade acima).
3. **Reciclagem com Reembolso de 100%**:
   * Ao trocar um equipamento evoluido por outro melhor, o jogo devolve todo o ouro gasto nos upgrades. Isso elimina o medo de investir ouro em itens iniciais.

### O que EVITAR (principais criticas dos jogadores)
* **Paredes de dificuldade artificiais (paywall)**: jogadores reclamam no Reddit e MiniReview que nos capitulos avancados o Card Guardians sobe o dano dos inimigos de forma injusta para forcar compra de baus ou assistir anuncios obrigatorios.
* **Anuncios forcados demais**: geram avaliacoes ruins (1 estrela) e queda forte de retencao apos o dia 3.

## 2. Comparativo dos Principais Jogos Similares na Play Store

| Jogo | Combate e Ritmo | Progressao / Equipamento | Monetizacao | Licao Principal para o Cripta Infinita |
| :--- | :--- | :--- | :--- | :--- |
| **Slay the Spire** | Turnos com **Intencao Visivel** do inimigo, salas de Elite, poucas fogueiras | Reliquias na run, zero farm fora da run | Pago (Premium) | Referencia maxima de dificuldade justa, leitura tatica de turno e cadencia de encontros |
| **Card Guardians** | Turnos mobile retrato rapido | 6 slots, Sets com emblemas, fusao 3->1, reciclagem 100% | F2P + Ads pesados + IAP | Melhor referencia de equipamento e Sets; evitar a agressividade nos ads |
| **Dawncaster** | RPG de turno retrato, classes com talentos e armas iniciais | Desbloqueio de talentos, retratos e armas entre runs | Pago + DLC | Excelente UX vertical de 1 mao e identidade forte de RPG de mesa |
| **Rogue Adventure** | Turnos rapidos, classes classicas (Guerreiro, Mago, Ladino, Paladino) | Evolucao de classe + bonus opcionais por anuncio | F2P justo + Rewarded Ads | Melhor referencia de monetizacao F2P com anuncios sem afastar jogadores |
| **Slice & Dice** | Turnos taticos, arvore de evolucao de classes (Tier 1 -> Tier 2 -> Tier 3) | Itens equipaveis por heroi durante a run | Demo gratis + desbloqueio | Prova que evolucao ramificada de classe + itens gera rejogabilidade absurda |
| **Buriedbornes** | Masmorra infinita sombria em salas com eventos e bosses | Equipamentos constantes com efeitos unicos + builds quebradas | F2P + Ads opcionais | Referencia em masmorra infinita mobile leve e viciante |

## 3. Formula Ideal Aplicada no Cripta Infinita

Combinando o melhor de cada referencia para maximizar retencao e receita com anuncios:
1. **Combate e Dificuldade (Slay the Spire)**: Intencao do inimigo visivel a cada turno (Ataque, Golpe Pesado, Ataque Duplo, Defesa, Furia, Penalidade), salas de combate frequentes (~60% do andar), salas de **Elite** arriscadas com recompensa alta e apenas **1 Fogueira** por andar.
2. **Equipamentos (Card Guardians adaptado em 4 slots)**: Slots de **Arma, Capacete, Armadura e Acessorio**, raridades coloridas, **4 Conjuntos (Cavaleiro, Esqueleto, Arcanista, Carniceiro)** com bonus para 2 e 3+ pecas, upgrade com ouro e reembolso de 100% ao trocar a peca.
3. **Classes e Evolucao (Slice & Dice + RPG de Mesa)**: 3 classes base com arvore ramificada Nv.0 a Nv.10, 6 classes de prestigio livres no Nv.5 e Ultimates no Nv.10.
4. **Monetizacao (Rogue Adventure)**: F2P justo, anuncios premiados opcionais de alto valor (Reviver, Dobrar Almas, Bau Gratis) e baixa friccao.
