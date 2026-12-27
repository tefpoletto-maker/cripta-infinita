# Guia de Classes, Habilidades e Proposta de Ramificação de Prestígio

> [!NOTE]
> Documento baseado no estado atual de **Cripta Infinita (v0.9.11 Beta)** ([data.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/data.js) e [classes_extra.js](file:///C:/Users/Win10/.gemini/antigravity/scratch/masmorra-infinita/www/js/classes_extra.js)).

## Regra Atual de Progressão (Nv.0 a Nv.20)

* **Nível 0 (Início)**: toda classe começa com 1 **Ataque Básico** (0 MP, recupera MP) e 1 **Habilidade Defensiva/Evasiva Inicial** (substituível ao atingir o limite de 4 habilidades ativas).
* **Níveis Ímpares Base (1, 3, 5, 7, 9★)**: escolha livre entre o nó do **Ramo A** ou do **Ramo B** daquele degrau (1 escolha por degrau, podendo misturar os ramos).
* **Níveis Pares (2, 4, 6, 8, 12, 14, 16, 18)**: crescimento automático da classe + 1 ponto extra escolhido pelo jogador (+12 HP Max, +8 MP Max, +2 ATQ, +1 DEF, +4% CRIT ou +3% ESQ).
* **Nível 10**: evolução para 1 de **2 Classes de Prestígio** (ganha sprite, passiva de prestígio e modificação nas habilidades anteriores).
* **Níveis de Prestígio (11, 13, 15, 17, 19)**: atualmente seguem uma trilha linear única (alvo da proposta de ramificação dupla na Parte 2).
* **Nível 20**: desbloqueia a **Habilidade Ultimate** (com recarga própria).
* **Exceção (Camponês)**: não possui prestígio; escolhe livremente 1 passo por nível (Nv.1 a Nv.20) em uma escada linear de **5 Ofícios** (Nv.1 a 5★ cada).

# Parte 1: Lista Completa das Classes e Habilidades Atuais

## 1. Guerreiro (Gratuita)

* **Atributos iniciais**: 74 HP | 40 MP | 9 ATQ | 3 DEF | 9% CRIT | 6% ESQ
* **Crescimento por nível**: +6 HP Max, +2 MP Max, +1 ATQ
* **Ataque Básico**: **Corte Firme** (0 MP, 1 Alvo, Tipo da Arma, 1.0x): golpe confiável sem custo de mana que recupera 6 MP.
* **Defesa Inicial**: **Levantar Escudo** (4 MP, Próprio, Terra): +16 Barreira e reduz 30% do dano recebido neste turno.

### Ramo A: Lâmina Ágil (+Dano e +Esquiva)
* **Nv.1**: **Estocada Veloz** (Ativa + Passiva): Ativa (8 MP, 1 Alvo, Tipo da Arma, 1.38x, +18% CRIT) + Passiva (+3 ATQ, +7% ESQ).
* **Nv.3**: **Reflexo de Duelista** (Passiva): +7% Esquiva; esquivar concede +25% ATQ no turno seguinte.
* **Nv.5**: **Dança das Lâminas** (Ativa, 15 MP, CD 1t, 2 Alvos, Tipo da Arma): 2 golpes de 0.92x (acerta 2 inimigos ou 2x no mesmo alvo se houver só 1).
* **Nv.7**: **Fio Afiado** (Passiva): +20% dano em habilidades físicas e +8% Crítico.
* **Nv.9★**: **Mestre da Agilidade** (Estrela): +10% Esquiva e contra-ataque automático ao esquivar.

### Ramo B: Muralha Viva (+Vida e +Defesa)
* **Nv.1**: **Golpe de Escudo** (Ativa + Passiva): Ativa (9 MP, 2 Alvos, Terra, 0.98x + 16 Barreira) + Passiva (+24 HP Max, +3 DEF).
* **Nv.3**: **Pele de Aço** (Passiva): +3 DEF e reduz 14% de todo dano recebido.
* **Nv.5**: **Postura Inabalável** (Ativa, 15 MP, CD 2t, Próprio, Terra): gera 24 Barreira e cura 18 HP.
* **Nv.7**: **Vigor de Titã** (Passiva): +32 HP Max e cura 10 HP ao vencer cada combate.
* **Nv.9★**: **Bastião Supremo** (Estrela): começa todo combate com 24 Barreira e +4 DEF.

### Prestígio 1A: Paladino (Sustentação, Sagrado e Purificação)
* **Passiva (Aura Sagrada)**: +25% dano contra Malditos, +10% Roubo de Vida, +20 HP Max e +3 ATQ.
* **Modificação**: ataques prévios ganham `[Sagrado]` (viram tipo Sagrado, +0.12x dano e +10% cura leve); defesas ganham `[Purifica]`.
* **Nv.11**: **Martelo Purificador** (Ativa, 16 MP, CD 1t, 2 Alvos, Sagrado, 1.48x): onda sagrada em até 2 alvos, cura 20 HP e purifica penalidades.
* **Nv.13**: **Fé Inabalável** (Passiva): +22 HP Max, +3 DEF e +8% redução de dano.
* **Nv.15**: **Luz Redentora** (Passiva): curas e barreiras +20% mais fortes; +15% dano sagrado contra Malditos.
* **Nv.17**: **Escudo da Graça** (Passiva): recupera 4 MP e +8 Barreira ao usar habilidades sagradas ou de cura.
* **Nv.19**: **Bênção Eterna** (Passiva): +26 HP Max e +14% dano em habilidades.
* **Nv.20 (Ultimate)**: **Julgamento Celestial** (26 MP, CD 3t, Todos, Sagrado, 2.20x): crítico garantido perfurante em todos os inimigos, purifica penalidades e cura 38% HP.

### Prestígio 1B: Mercenário (Perfurante, Sangramento e Esquiva)
* **Passiva (Lâmina Serrilhada)**: +10% Esquiva, +35% perfuração de armadura e +4 ATQ.
* **Modificação**: ataques prévios ganham `[Sangra]` (aplicam Sangramento 2t e +35% perfuração).
* **Nv.11**: **Corte Perfurante** (Ativa, 16 MP, CD 1t, 1 Alvo, Tipo da Arma, 1.68x): ignora 100% da armadura, aplica Sangramento (3t) e causa +35% dano se o alvo já estiver sangrando.
* **Nv.13**: **Instinto Letal** (Passiva): +10% Esquiva e +18% Crítico contra inimigos com Sangramento.
* **Nv.15**: **Hemorragia** (Passiva): Sangramento causa +60% dano por turno e +15% dano em habilidades.
* **Nv.17**: **Passo Evasivo** (Passiva): usar golpe perfurante concede +14% Esquiva no turno seguinte.
* **Nv.19**: **Sede de Batalha** (Passiva): +6 ATQ e +12% Crítico.
* **Nv.20 (Ultimate)**: **Execução Sanguinária** (22 MP, CD 3t, Todos, Tipo da Arma, 2 golpes de 1.15x): ataques perfurantes em todos os inimigos que detonam o Sangramento acumulado.

## 2. Mago (Gratuita)

* **Atributos iniciais**: 56 HP | 58 MP | 10 ATQ | 2 DEF | 11% CRIT | 6% ESQ
* **Crescimento por nível**: +3 HP Max, +4 MP Max, +1 ATQ
* **Ataque Básico**: **Centelha Arcana** (0 MP, 1 Alvo, Tipo do Cajado, 0.90x): disparo básico que restaura 8 MP.
* **Defesa Inicial**: **Barreira Arcana** (5 MP, Próprio, Água/Gelo): +14 Barreira, +6 MP e reduz 25% do dano recebido neste turno.

### Ramo A: Fogo e Raio (Dano Explosivo)
* **Nv.1**: **Bola de Fogo** (Ativa + Passiva): Ativa (12 MP, 2 Alvos, Fogo, 1.38x + Queimadura 3t) + Passiva (+3 ATQ).
* **Nv.3**: **Chama Intensa** (Passiva): Queimadura causa +45% dano e +8% Crítico.
* **Nv.5**: **Relâmpago** (Ativa, 18 MP, CD 1t, Todos, Raio, 1.38x, +18% CRIT): descarga perfurante em todos os inimigos.
* **Nv.7**: **Sobrecarga Arcana** (Passiva): +18% dano em todas as habilidades ofensivas.
* **Nv.9★**: **Fúria Elemental** (Estrela): +12% Crítico e recupera 4 MP ao acertar crítico (1x/turno).

### Ramo B: Gelo e Terra (Controle e Proteção)
* **Nv.1**: **Lança de Gelo** (Ativa + Passiva): Ativa (11 MP, 1 Alvo, Água/Gelo, 1.34x + Congelamento 2t) + Passiva (+18 HP Max, +3 DEF).
* **Nv.3**: **Armadura de Rocha** (Passiva): ganha +10 Barreira sempre que lançar magia de Água/Gelo ou Terra.
* **Nv.5**: **Prisão de Pedra** (Ativa, 17 MP, CD 2t, 2 Alvos, Terra, 1.28x): esmaga até 2 inimigos com 55% de chance de Stun.
* **Nv.7**: **Domínio Glacial** (Passiva): inimigos congelados ou atordoados sofrem +25% de dano.
* **Nv.9★**: **Muralha Telúrica** (Estrela): +20 MP Max, +4 DEF e redução de 1 MP no custo das magias.

### Prestígio 2A: Arquimago (Dano Bruto Amplificado)
* **Passiva (Poder Arcano Supremo)**: +20% dano em habilidades, +20 MP Max e +3 ATQ.
* **Modificação**: magias prévias ganham `[Amplificada]` (+0.20x dano e +35% perfuração mágica).
* **Nv.11**: **Explosão Estelar** (Ativa, 22 MP, CD 2t, Todos, Neutro, 1.65x): energia pura em todos ignorando defesa.
* **Nv.13**: **Fluxo de Mana** (Passiva): +24 MP Max e regenera +3 MP por turno.
* **Nv.15**: **Ressonância** (Passiva): a cada 2 magias lançadas no combate, a próxima causa dano amplificado (+45%).
* **Nv.17**: **Mente Brilhante** (Passiva): +12% Crítico e redução de 1 MP no custo das magias.
* **Nv.19**: **Singularidade** (Passiva): +15% dano em habilidades e +4 ATQ.
* **Nv.20 (Ultimate)**: **Cataclismo Meteórico** (30 MP, CD 3t, Todos, Fogo, 2.55x): crítico perfurante em todos os inimigos com Queimadura (4t).

### Prestígio 2B: Evocador (Até 2 Elementais com Barra de Vida)
* **Passiva (Vínculo Elemental)**: +18 HP Max, +15 MP Max e suporte a até 2 Elementais vivos que atacam e absorvem golpes.
* **Modificação**: magias prévias ganham `[Evocação]` (evocam Elemental correspondente quando há espaço, ou curam 15% HP de um aliado ferido).
* **Nv.11**: **Golem Elemental** (Ativa, 18 MP, CD 2t, Próprio, Terra): invoca Golem de Terra tanque e gera 20 Barreira.
* **Nv.13**: **Pacto dos Espíritos** (Passiva): evocações ganham +30% HP Max e +30% ATQ.
* **Nv.15**: **Escudo Simbiótico** (Passiva): enquanto houver evocação viva, você sofre 18% menos dano.
* **Nv.17**: **Fúria Invocada** (Passiva): evocações atacam duas vezes contra alvos com qualquer penalidade.
* **Nv.19**: **Coro dos Elementos** (Passiva): evocações ganham +25% ATQ e +16 MP Max.
* **Nv.20 (Ultimate)**: **Avatar Elemental** (26 MP, CD 4t, Todos, Raio, 2.00x): invoca o Avatar Supremo e eletrocuta todos os inimigos.

## 3. Ladino (Gratuita)

* **Atributos iniciais**: 60 HP | 42 MP | 10 ATQ | 2 DEF | 17% CRIT | 13% ESQ
* **Crescimento por nível**: +4 HP Max, +3 MP Max, +1 ATQ, +1% CRIT
* **Ataque Básico**: **Corte Furtivo** (0 MP, 1 Alvo, Tipo da Adaga, 1.0x, +10% CRIT): corte ágil que restaura 5 MP.
* **Defesa Inicial**: **Passo Sombrio** (4 MP, Próprio, Neutro): +45% Esquiva neste turno e +6 Barreira.

### Ramo A: Mestre do Veneno (Veneno Acumulável)
* **Nv.1**: **Lâmina Tóxica** (Ativa + Passiva): Ativa (10 MP, 1 Alvo, Veneno, 1.25x + Veneno 3t) + Passiva (+20% dano de Veneno).
* **Nv.3**: **Toxina Corrosiva** (Passiva): inimigos envenenados perdem 35% da defesa contra seus ataques.
* **Nv.5**: **Frasco de Praga** (Ativa, 15 MP, CD 1t, Todos, Veneno, 1.08x): aplica Veneno (4t) e Congelamento em todos.
* **Nv.7**: **Veneno Letal** (Passiva): Veneno causa +55% dano por turno e +10% Esquiva.
* **Nv.9★**: **Mestre Alquimista** (Estrela): Corte Furtivo tem 70% de chance de aplicar Veneno (3t).

### Ramo B: Ataque Crítico (Críticos Devastadores)
* **Nv.1**: **Golpe Preciso** (Ativa + Passiva): Ativa (10 MP, 1 Alvo, Tipo da Adaga, 1.32x, +40% CRIT) + Passiva (+10% CRIT).
* **Nv.3**: **Ponto Vital** (Passiva): multiplicador de crítico sobe de 1.65x para 2.05x.
* **Nv.5**: **Emboscada** (Ativa, 17 MP, CD 1t, 2 Alvos, Maldito, 1.28x): crítico garantido em até 2 alvos e +Esquiva.
* **Nv.7**: **Frenesi Crítico** (Passiva): acertar crítico restaura 4 MP (1x/turno) e +6% Esquiva.
* **Nv.9★**: **Olho Mortal** (Estrela): +16% Crítico e acertos críticos ignoram 50% da defesa.

### Prestígio 3A: Assassino (Combos Encadeados)
* **Passiva (Cadeia Letal)**: +25% dano contra inimigos com penalidades e +3 ATQ.
* **Modificação**: ataques prévios ganham `[Combo]` (Veneno pode disparar Stun; Stun dispara Sangramento e dano extra).
* **Nv.11**: **Golpe do Gatilho** (Ativa, 15 MP, CD 1t, 2 Alvos, Veneno, 1.42x): encadeia Limpo (Veneno), Veneno (Stun), Stun (Sangramento 1.9x perfurante) e Sangramento (Crítico perfurante 1.4x).
* **Nv.13**: **Oportunista** (Passiva): cada penalidade diferente no inimigo concede +22% de dano extra.
* **Nv.15**: **Execução Silenciosa** (Passiva): ativar combo restaura 4 MP (1x/turno) e perfura 40% da defesa.
* **Nv.17**: **Marca da Morte** (Passiva): aplicar Stun ou Sangramento garante Crítico no próximo ataque.
* **Nv.19**: **Sombra Letal** (Passiva): +14% Crítico e +20% dano em habilidades.
* **Nv.20 (Ultimate)**: **Sinfonia das Sombras** (24 MP, CD 3t, Todos, Maldito, 0.85x em cadeia): aplica Veneno, Stun, Sangramento e finalização crítica em todos.

### Prestígio 3B: Trapaceiro Arcano (Esquiva Ilusória e Dano Elemental)
* **Passiva (Lâmina Ilusória)**: +12% Esquiva e ataques adicionam +22% de dano Elemental perfurante.
* **Modificação**: ataques prévios ganham `[Elemental]` (adicionam dano elemental perfurante e chance de Queimadura/Gelo).
* **Nv.11**: **Espelho das Sombras** (Ativa, 16 MP, CD 2t, Próprio, Raio): cria 2 cargas de Esquiva Ilusória (anula golpe e contra-ataca com Raio).
* **Nv.13**: **Manto Fantasma** (Passiva): começa todo combate com 1 Esquiva Ilusória e +5% Esquiva.
* **Nv.15**: **Lâmina Prismática** (Passiva): dano elemental adicional sobe +14%.
* **Nv.17**: **Contra-Ilusão** (Passiva): esquivar (normal ou ilusório) dispara contra-ataque de Raio e recupera 4 MP (1x/turno).
* **Nv.19**: **Mestre dos Espelhos** (Passiva): +8% Esquiva, +10% Crítico e +16 MP Max.
* **Nv.20 (Ultimate)**: **Tempestade Fantasma** (24 MP, CD 3t, Todos, Raio, 2.10x): gera 2 Ilusões e desfere tempestade prismática crítica em todos.

## 4. Bruxo (Desbloqueável: 450 Almas ou R$ 6,90)

* **Atributos iniciais**: 52 HP | 48 MP | 9 ATQ | 2 DEF | 9% CRIT | 5% ESQ
* **Crescimento por nível**: +4 HP Max, +3 MP Max, +1 ATQ
* **Ataque Básico**: **Seta Sombria** (0 MP, 1 Alvo, Tipo da Arma, 0.90x): disparo oculto que restaura 6 MP.
* **Defesa Inicial**: **Manto Oculto** (5 MP, Próprio, Maldito): +14 Barreira e reduz 30% do dano recebido neste turno.

### Ramo A: Evocação / Familiar (Aliados Sombrios)
* **Nv.1**: **Invocar Diabrete** (Ativa + Passiva): Ativa (14 MP, Próprio, Fogo: invoca Diabrete de Fogo) + Passiva (+15% HP em Evocações).
* **Nv.3**: **Laço Sombrio** (Passiva): evocações ganham +30% ATQ e você sofre 12% menos dano com aliado vivo.
* **Nv.5**: **Erguer Esqueleto** (Ativa, 14 MP, Próprio, Maldito): invoca Esqueleto tanque e gera +12 Barreira.
* **Nv.7**: **Pacto das Legiões** (Passiva): evocações ganham +35% HP Max e curam o Bruxo em 12% do dano que causam.
* **Nv.9★**: **Senhor dos Familiares** (Estrela): +20 MP Max e evocações causam +35% dano.

### Ramo B: Maldição / Debuffs (Pragas e Corrupção)
* **Nv.1**: **Praga Maldita** (Ativa + Passiva): Ativa (11 MP, 2 Alvos, Maldito, 1.12x + Veneno e Gelo) + Passiva (+25% dano de Veneno).
* **Nv.3**: **Agonia Persistente** (Passiva): Queimadura, Veneno e Sangramento causam +35% dano.
* **Nv.5**: **Detonar Maldição** (Ativa, 16 MP, Todos, Maldito, 1.05x): +40% dano por penalidade ativa em cada inimigo.
* **Nv.7**: **Olho do Tormento** (Passiva): inimigos com 2 ou mais penalidades sofrem +25% dano de todas as fontes.
* **Nv.9★**: **Maldição Suprema** (Estrela): +4 ATQ e ataques básicos aplicam Veneno e Queimadura.

### Prestígio 4A: Necromante (Esqueletos, Zumbis e Dreno de Vida)
* **Passiva (Colheita de Almas)**: +10% Roubo de Vida, +10 HP após vencer combate e +14 HP Max.
* **Modificação**: magias prévias ganham `[Dreno]` (+10% cura sobre dano e 35% chance de erguer Zumbi se houver espaço).
* **Nv.11**: **Sifão Necrótico** (Ativa, 18 MP, CD 1t, 2 Alvos, Maldito, 1.28x): suga 25% do dano como Vida e ergue um Zumbi (ou cura um aliado ferido).
* **Nv.13**: **Ossos Reforçados** (Passiva): mortos-vivos ganham +40% HP Max e +25% ATQ.
* **Nv.15**: **Pacto Fúnebre** (Passiva): ao receber cura, gera metade do valor em Barreira.
* **Nv.17**: **Toque da Tumba** (Passiva): +18% dano em habilidades e +8% Roubo de Vida.
* **Nv.19**: **Lorde Lich** (Passiva): +24 HP Max, +18 MP Max e +3 MP por turno.
* **Nv.20 (Ultimate)**: **Exército dos Mortos** (24 MP, CD 3t, Todos, Maldito, 2.15x): invoca Esqueleto + Zumbi e drena 35% do dano como Vida de todos.

### Prestígio 4B: Warlock (Pacto de Sangue e Sacrifício)
* **Passiva (Preço do Abismo)**: +24% dano em habilidades, +12% Crítico, +4 ATQ, +6% Roubo de Vida e até +45% dano conforme sua Vida diminui.
* **Modificação**: magias prévias ganham `[Pacto]` (+0.25x dano e +30% perfuração, custando 4% do HP atual).
* **Nv.11**: **Sacrifício Infernal** (Ativa, 16 MP, CD 1t, Todos, Fogo, 2.00x): sacrifica 1 evocação viva para explodir todos com Fogo e Queimadura (ou evoca Diabrete se não houver aliado).
* **Nv.13**: **Devorar Familiar** (Ativa, 8 MP, Próprio, Maldito): consome 1 evocação viva para curar 45% HP, +20 MP e +25% ATQ no próximo golpe.
* **Nv.15**: **Dor em Poder** (Passiva): pagar vida em Pacto concede +25% ATQ no próximo turno.
* **Nv.17**: **Chama do Caos** (Passiva): Pactos aplicam Queimadura (1t) em si mesmo, mas concedem +0.40x multiplicador crítico.
* **Nv.19**: **Avatar Abissal** (Passiva): +8 ATQ, +15% Crítico e +20 MP Max.
* **Nv.20 (Ultimate)**: **Apocalipse de Sangue** (22 MP, CD 3t, Todos, Fogo, 3.10x): paga sangue e explode todas as evocações extras em dano colossal em todos.

## 5. Explorador (Desbloqueável: 450 Almas ou R$ 6,90)

* **Atributos iniciais**: 56 HP | 42 MP | 9 ATQ | 2 DEF | 14% CRIT | 11% ESQ
* **Crescimento por nível**: +4 HP Max, +3 MP Max, +1 ATQ, +1% ESQ
* **Ataque Básico**: **Disparo Preciso** (0 MP, 1 Alvo, Tipo da Arma ou Munição, 1.0x, +8% CRIT): flecha certeira que restaura 5 MP.
* **Defesa Inicial**: **Rolamento Ágil** (4 MP, Próprio, Neutro): +45% Esquiva neste turno e +6 Barreira.

### Ramo A: Armadilhas (Debuff, Stun e Elemental)
* **Nv.1**: **Armadilha de Espinhos** (Ativa + Passiva): Ativa (11 MP, CD 1t, 2 Alvos, Terra, 1.10x, 35% Stun, Sangramento 2t) + Passiva (+2 DEF, +10 MP Max).
* **Nv.3**: **Mecanismo Elemental** (Passiva): +18% dano em habilidades e habilidades com custo de MP aplicam Congelamento (2t).
* **Nv.5**: **Mina Elemental** (Ativa, 16 MP, CD 1t, Todos, Fogo, 1.18x): detona armadilha ígnea com Queimadura em todos.
* **Nv.7**: **Campo Minado** (Passiva): +12 Barreira inicial todo combate e +16% dano contra alvos com debuff.
* **Nv.9★**: **Engenheiro de Caça** (Estrela): redução de 1 MP nas habilidades e +10% Esquiva.

### Ramo B: Tiro Crítico (Sangramento e Multi-Ataques)
* **Nv.1**: **Rajada Dupla** (Ativa + Passiva): Ativa (10 MP, 2 Alvos, Tipo da Arma, 2 flechas de 0.85x + Sangramento 2t) + Passiva (+8% CRIT).
* **Nv.3**: **Flecha Farpada** (Passiva): Sangramento causa +50% dano e +10% Crítico.
* **Nv.5**: **Chuva de Flechas** (Ativa, 17 MP, CD 1t, Todos, Tipo da Arma, 2 golpes de 0.65x, +12% CRIT): saraivada crítica em todos.
* **Nv.7**: **Olho de Falcão** (Passiva): +0.30x multiplicador crítico e +28% perfuração de armadura.
* **Nv.9★**: **Atirador Implacável** (Estrela): +12% Crítico e críticos recuperam 4 MP (1x/turno).

### Prestígio 5A: Caçador (Munição Elemental, Armadilhas e Lobo)
* **Passiva (Mestre da Caça)**: começa todo combate com Lobo aliado, +3 ATQ e +8% Crítico.
* **Modificação**: ataques prévios ganham `[Munição]` (usam a Munição Elemental selecionada: Fogo, Água/Gelo, Raio ou Veneno).
* **Nv.11**: **Flecha Elemental** (Ativa, 6 MP, 1 Alvo, 1.35x): alterna o tipo da munição (Fogo, Água, Raio, Veneno) e dispara no alvo selecionado.
* **Nv.13**: **Armadilheiro Nato** (Passiva): habilidades têm 18% de chance de Stun e +18% dano em habilidades.
* **Nv.15**: **Rede de Armadilhas** (Ativa, 18 MP, CD 2t, Todos, Terra, 1.15x, 35% Stun, Sangramento 3t): armadilhas simultâneas em todos.
* **Nv.17**: **Lobo Rastreador** (Passiva): companheiro animal ganha +30% HP Max e +25% ATQ.
* **Nv.19**: **Presa Marcada** (Passiva): +6 ATQ e +12% Crítico.
* **Nv.20 (Ultimate)**: **Caçada Elemental** (24 MP, CD 3t, Todos, Raio, 2.35x): saraivada multielemental que aplica Queimadura, Gelo e Veneno em todos.

### Prestígio 5B: Patrulheiro (Vínculo Animal Forte e Críticos)
* **Passiva (Vínculo Selvagem)**: começa todo combate com Lobo Alfa (+35% HP/ATQ em evocações) e +12% Crítico.
* **Modificação**: ataques prévios ganham `[Matilha]` (+10% Crítico e curam seus companheiros animais em 10 HP).
* **Nv.11**: **Chamado da Matilha** (Ativa, 16 MP, CD 2t, Próprio, Terra): evoca Lobo Alfa resistente (até 2 lobos ativos) e +14 Barreira.
* **Nv.13**: **Instinto Sincronizado** (Passiva): companheiros atacam 2x se o alvo tiver qualquer penalidade.
* **Nv.15**: **Presas Críticas** (Passiva): +0.35x multiplicador crítico e +8% Esquiva.
* **Nv.17**: **Guarda Fiel** (Passiva): enquanto houver companheiro vivo, você sofre 18% menos dano.
* **Nv.19**: **Líder da Floresta** (Passiva): +5 ATQ, +12% Crítico e +30% ATQ das evocações.
* **Nv.20 (Ultimate)**: **Fúria da Matilha** (22 MP, CD 3t, 2 Alvos, Tipo da Arma, 3 disparos de 1.15x): invoca Lobo Alfa e desfere rajada crítica perfurante.

## 6. Druida (Desbloqueável: 500 Almas ou R$ 7,90)

* **Atributos iniciais**: 60 HP | 48 MP | 9 ATQ | 2 DEF | 9% CRIT | 7% ESQ
* **Crescimento por nível**: +5 HP Max, +3 MP Max, +1 ATQ
* **Ataque Básico**: **Chicote de Vinha** (0 MP, 1 Alvo, Tipo do Cajado, 0.96x): golpe natural que restaura 5 MP.
* **Defesa Inicial**: **Casca de Carvalho** (4 MP, Próprio, Terra): +15 Barreira, +6 HP e reduz 25% do dano recebido neste turno.

### Ramo A: Magia da Natureza (Terra e Cura)
* **Nv.1**: **Raízes Esmagadoras** (Ativa + Passiva): Ativa (12 MP, 2 Alvos, Terra, 1.24x + cura 12 HP) + Passiva (+16 HP Max, +2 DEF).
* **Nv.3**: **Seiva Curativa** (Passiva): curas +20% mais fortes e recupera 8 HP ao vencer cada combate.
* **Nv.5**: **Terremoto Vivo** (Ativa, 17 MP, CD 2t, Todos, Terra, 1.28x): onda sísmica em todos com 42% de chance de Stun.
* **Nv.7**: **Pele de Carvalho** (Passiva): +4 DEF e +14 Barreira inicial todo combate.
* **Nv.9★**: **Bênção da Floresta** (Estrela): +18 HP Max, +14 MP Max e +2 MP por turno.

### Ramo B: Animismo (Evocação de Animais)
* **Nv.1**: **Invocar Lobo** (Ativa + Passiva): Ativa (12 MP, Próprio, Terra: evoca Lobo) + Passiva (+20% HP em Evocações).
* **Nv.3**: **Uivo da Selva** (Passiva): evocações ganham +35% ATQ e +15% HP Max.
* **Nv.5**: **Espírito da Mata** (Ativa, 15 MP, Próprio, Água/Gelo): evoca Espírito Guardião (+Barreira por turno) e +14 Barreira imediata.
* **Nv.7**: **Comunhão Animal** (Passiva): enquanto houver evocação viva, você sofre 18% menos dano.
* **Nv.9★**: **Alma Selvagem** (Estrela): evocações atacam 2x em alvos com debuff e ganham +30% ATQ.

### Prestígio 6A: Xamã (Magias Elementais e Forma de Fera)
* **Passiva (Totem dos Elementos)**: +25% dano em habilidades, +18 HP Max e +3 ATQ.
* **Modificação**: magias prévias ganham `[Totem]` (+0.22x dano elemental).
* **Nv.11**: **Forma de Fera** (Ativa, 16 MP, CD 2t, 1 Alvo, Terra, 1.25x): ataca e assume Forma Bestial por 4t (+45% ATQ, +4 DEF e +24 Barreira).
* **Nv.13**: **Tempestade Elemental** (Ativa, 18 MP, CD 1t, Todos, Raio, 1.55x): descarga de Raio perfurante em todos.
* **Nv.15**: **Fúria Bestial** (Passiva): em Forma de Fera, golpes curam 15% do dano e ganham +15% Crítico.
* **Nv.17**: **Harmonia Elemental** (Passiva): +18 MP Max e +2 MP por turno.
* **Nv.19**: **Xamã Ancestral** (Passiva): +6 ATQ e +22% dano em habilidades.
* **Nv.20 (Ultimate)**: **Cataclismo Primal** (24 MP, CD 3t, Todos, Terra, 2.45x): ativa Forma Bestial (4t) e devasta todos os inimigos.

### Prestígio 6B: Guardião Espiritual (Evocações Poderosas e Sustentação)
* **Passiva (Santuário dos Espíritos)**: +55% HP Max e +45% ATQ em evocações, +25% poder de cura.
* **Modificação**: magias prévias ganham `[Espiritual]` (curam você em +12% do dano e todas as evocações vivas em +14 HP).
* **Nv.11**: **Cura Ancestral** (Ativa, 15 MP, Próprio, Água/Gelo): cura 35% do seu HP, cura todas as evocações, purifica debuffs e gera +26 Barreira.
* **Nv.13**: **Espíritos Imortais** (Passiva): evocações recebem +40% HP Max e +35% ATQ.
* **Nv.15**: **Abrigo Natural** (Passiva): 16% de redução de dano recebido e +22 HP Max.
* **Nv.17**: **Eco Vital** (Passiva): +18 MP Max e regenera +3 MP por turno.
* **Nv.19**: **Guardião Supremo** (Passiva): +24 HP Max e +30% ATQ das evocações.
* **Nv.20 (Ultimate)**: **Despertar da Floresta** (26 MP, CD 4t, Todos, Água/Gelo, 1.95x): invoca 2 Espíritos/Aliados, cura 50% HP e atinge todos.

## 7. Clérigo (Desbloqueável: 500 Almas ou R$ 7,90)

* **Atributos iniciais**: 62 HP | 50 MP | 9 ATQ | 3 DEF | 8% CRIT | 5% ESQ
* **Crescimento por nível**: +5 HP Max, +3 MP Max, +1 ATQ
* **Ataque Básico**: **Golpe Abençoado** (0 MP, 1 Alvo, Tipo da Arma, 0.96x): impacto firme que restaura 5 MP.
* **Defesa Inicial**: **Escudo de Fé** (4 MP, Próprio, Sagrado): +16 Barreira, +5 HP e purifica penalidades.

### Ramo A: Exorcista (Bônus contra Maldito e Proteção)
* **Nv.1**: **Luz Exorcista** (Ativa + Passiva): Ativa (11 MP, 2 Alvos, Sagrado, 1.25x + 14 Barreira) + Passiva (+30% dano contra Malditos).
* **Nv.3**: **Manto Consagrado** (Passiva): +3 DEF e reduz 15% de todo dano recebido.
* **Nv.5**: **Selo de Banimento** (Ativa, 17 MP, CD 2t, Todos, Sagrado, 1.22x): atinge todos com 38% de chance de Stun.
* **Nv.7**: **Fúria Purificadora** (Passiva): +25% dano contra Malditos e +18% dano em habilidades.
* **Nv.9★**: **Égide Divina** (Estrela): +24 Barreira inicial todo combate e +3 DEF.

### Ramo B: Benzedeiro (Curas, Buffs e Purificação)
* **Nv.1**: **Prece de Cura** (Ativa + Passiva): Ativa (10 MP, Próprio, Sagrado: cura 24 HP, +12 Barreira e purifica) + Passiva (+20% poder de cura).
* **Nv.3**: **Ervas e Bênçãos** (Passiva): +20 HP Max, +15 MP Max e +10 HP após vencer combate.
* **Nv.5**: **Bênção de Coragem** (Ativa, 13 MP, 1 Alvo, Sagrado, 1.20x): cura 20 HP, purifica, concede +25% ATQ no próximo turno e ataca.
* **Nv.7**: **Graça Infinita** (Passiva): +2 MP por turno e curas +20% mais fortes.
* **Nv.9★**: **Aura Imaculada** (Estrela): +26 HP Max e 14% de redução de dano recebido.

### Prestígio 7A: Sacerdote (Proteção Suprema e Sustentação)
* **Passiva (Muralha da Fé)**: +30% poder de cura/barreira, +24 HP Max e 12% de redução de dano recebido.
* **Modificação**: habilidades prévias ganham `[Divino]` (purificação automática e +15% cura leve em ataques/magias).
* **Nv.11**: **Cúpula Sagrada** (Ativa, 18 MP, CD 2t, Todos, Sagrado, 1.05x): +28 Barreira, cura 20 HP, purifica e soma 30% da Barreira como dano Sagrado em todos.
* **Nv.13**: **Fé Inquebrável** (Passiva): +20 Barreira inicial todo combate e +4 DEF.
* **Nv.15**: **Luz Perpétua** (Passiva): regenera +3 MP por turno e +20% poder de cura.
* **Nv.17**: **Escudo Espelhado** (Passiva): 12% de redução de dano recebido e +22 HP Max.
* **Nv.19**: **Sumo Sacerdote** (Passiva): +28 HP Max, +18 MP Max e +16% dano em habilidades.
* **Nv.20 (Ultimate)**: **Milagre Solar** (26 MP, CD 3t, Todos, Sagrado, 2.05x): cura 50% HP, +40 Barreira, purifica tudo e castiga todos os inimigos.

### Prestígio 7B: Inquisidor (Combatente Sagrado de Dano Direto)
* **Passiva (Lâmina da Inquisição)**: +3 ATQ, +10% Crítico e +25% perfuração de armadura.
* **Modificação**: ataques e magias prévias ganham `[Inquisição]` (viram tipo Sagrado, +0.12x dano e +25% perfuração).
* **Nv.11**: **Sentença Flamejante** (Ativa, 18 MP, CD 1t, 2 Alvos, Sagrado, 1.40x, +30% perfuração): golpe perfurante que aplica Queimadura.
* **Nv.13**: **Zelo Implacável** (Passiva): +14% dano em habilidades e +8% Crítico.
* **Nv.15**: **Caçador de Hereges** (Passiva): +25% dano contra Malditos e +3 ATQ.
* **Nv.17**: **Fervor de Guerra** (Passiva): críticos recuperam 4 MP (1x/turno) e +8% Roubo de Vida.
* **Nv.19**: **Carrasco Divino** (Passiva): +4 ATQ e +0.30x multiplicador crítico.
* **Nv.20 (Ultimate)**: **Cruzada Final** (26 MP, CD 3t, Todos, Sagrado, 2.55x): execução crítica perfurante em todos + cura.

## 8. Camponês (Classe Desafio: Desbloqueada ao concluir o 5º Andar com todas as 7 classes)

* **Atributos iniciais**: 46 HP | 30 MP | 7 ATQ | 1 DEF | 6% CRIT | 6% ESQ
* **Crescimento por nível**: +3 HP Max, +2 MP Max
* **Ataque Básico**: **Golpe de Forcado** (0 MP, 1 Alvo, Tipo da Arma, 0.94x): estocada sem custo que restaura 5 MP.
* **Defesa Inicial**: **Abaixar e Cobrir** (0 MP, Próprio, Neutro): +35% Esquiva, +10 Barreira e 25% menos dano neste turno.
* **Árvore em Escada Livre (5 Ofícios, Nv.1 a Nv.5★ cada, 20 escolhas livres)**:
  * **Cozinheiro**: (1) *Marmita Caseira* (6 MP, cura 22 HP + 8 Barreira) | (2) *Tempero Forte* (+16 HP, +35% curas) | (3) *Panela de Pressão* (16 MP, CD 1t, Todos, Fogo, 1.65x + Queimadura) | (4) *Banquete de Campanha* (+12 HP pós-combate, +22 HP Max) | (5★) *Caldeirão Supremo* (22 MP, CD 2t, Todos, Fogo, 2.25x + cura 30% HP + Purifica).
  * **Ferreiro**: (1) *Martelo de Bigorna* (8 MP, Terra, 1.32x + 45% Stun + Refino próprio até +1) | (2) *Têmpera Caseira* (+3 ATQ, +2 DEF + Refino até +2 com 25% desconto) | (3) *Golpe Incandescente* (13 MP, 2 Alvos, Fogo, 1.40x + 18 Barreira) | (4) *Mestre da Bigorna* (+18 Barreira inicial + Refino até +3 com 40% desconto) | (5★) *Forja Viva* (+6 ATQ, +4 DEF, +28% dano em habilidades).
  * **Chaveiro**: (1) *Gazua Ágil* (100% sucesso em Armadilhas + 8% Esquiva) | (2) *Olho de Baú* (+1 raridade em Baús e +30% Ouro) | (3) *Chave Mestra* (10 MP, 1 Alvo, Neutro, 1.45x perfurante + rouba Ouro + 50% Stun) | (4) *Saqueador de Cofres* (+14% CRIT e 3x chance de Pedra de Encantamento em Baús) | (5★) *Mestre das Fechaduras* (revela mapa inteiro do andar + 14% ESQ + 14% CRIT).
  * **Pai de Pet**: (1) *Chamar Caramelo* (10 MP, evoca Cão Caramelo tanque de Terra) | (2) *Chamar Gatito* (10 MP, evoca Gato Laranja de Raio) | (3) *Ração Premium* (+50% HP e +45% ATQ nos pets) | (4) *Passeio no Parque* (12 MP, cura você e todos os pets + 20 Barreira + Purifica) | (5★) *Matilha do Amor* (18% menos dano com pet vivo e +35% ATQ nos pets).
  * **Professor**: (1) *Raio de Giz* (4 MP, Raio, 1.22x + devolve 10 MP + 16 MP Max) | (2) *Encantamento Próprio* (encanta itens direto no EQP) | (3) *Aula de Química* (12 MP, 2 Alvos, Veneno, 1.25x + Veneno/Gelo + 25% XP) | (4) *Didática Arcana* (redução de 2 MP, +22% dano em habilidades e encantamento próprio grátis) | (5★) *Prova Final* (20 MP, CD 2t, Todos, Água/Gelo, 1.95x perfurante + 24 MP Max + 3 MP/turno).

# Parte 2: Sugestão de Ramificação Dupla para as Classes de Prestígio

## Como Estruturar a Progressão dos Níveis 11 a 20

Para manter o jogo intuitivo e coerente com a árvore base (Nv.1 a Nv.9), a melhor arquitetura é espelhar exatamente a **mesma lógica de 2 colunas com escolha livre por degrau**:

* **Nível 10 (Evolução de Prestígio)**: escolhe a Classe de Prestígio (ex.: Paladino ou Mercenário), recebendo imediatamente a **Passiva de Prestígio**, o novo **Sprite** e a **Modificação nas skills prévias**.
* **Níveis 11, 13, 15, 17 e 19★**: a árvore de Prestígio abre em **Sub-ramo 1** e **Sub-ramo 2**. Em cada nível ímpar o jogador escolhe 1 dos 2 nós (podendo especializar tudo em um sub-ramo ou montar builds híbridas).
  * **Nv.11**: 1 habilidade ativa icônica em cada sub-ramo (ex.: no Paladino, escolher entre *Martelo Purificador* focado em dano/purificação ou *Égide Radiante* focado em barreira/reflexão).
  * **Nv.13 e Nv.17**: passivas ou ativas táticas que aprofundam a mecânica do sub-ramo.
  * **Nv.15**: passiva chave de sinergia (define o estilo de combate do mid/late game).
  * **Nv.19★**: estrela (capstone) de alto impacto antes da Ultimate.
* **Nível 20 (Ultimate)**: duas opções possíveis de design para você escolher:
  * **Opção A (Recomendada, mais leve para a UI e mais fácil de balancear)**: cada Prestígio mantém **1 Ultimate icônica**, mas ela recebe um **aprimoramento automático** conforme o sub-ramo em que o jogador investiu mais pontos (ou escolha entre 2 variantes no Nv.20).
  * **Opção B (Máxima personalização)**: cada Prestígio oferece **2 Ultimates distintas** no Nv.20 (uma ligada ao Sub-ramo 1 e outra ao Sub-ramo 2), somando 28 Ultimates no jogo.

> [!TIP]
> Com 7 classes base x 2 prestígios x 2 sub-ramos, o jogo passa de 14 trilhas finais para **28 arquétipos de endgame** (sem contar as combinações híbridas livres por degrau e o Camponês), multiplicando a rejogabilidade nos andares infinitos.

## Sugestões de Sub-ramificações para Todas as 14 Classes de Prestígio

### 1A. Paladino
* **Sub-ramo 1: Cruzado Solar (Ofensiva Sagrada e Execução)**
  * **Nv.11**: *Martelo Purificador* (Ativa, 16 MP, CD 1t, 2 Alvos, Sagrado): onda sagrada com cura leve e purificação.
  * **Nv.13**: *Chama do Julgamento* (Passiva): ataques Sagrados têm 40% de chance de aplicar Queimadura (2t) e +12% dano em habilidades.
  * **Nv.15**: *Inimigo do Mal* (Passiva): +20% dano contra Malditos e +25% perfuração em ataques Sagrados.
  * **Nv.17**: *Fervor Divino* (Passiva): derrotar um inimigo concede +20% ATQ no próximo turno e +4 MP (1x/turno).
  * **Nv.19★**: *Espada do Alvorecer* (Estrela): +6 ATQ, +10% Crítico e ataques Sagrados curam 10% do dano causado.
* **Sub-ramo 2: Guardião da Luz (Muralha, Cura e Reflexão)**
  * **Nv.11**: *Égide Radiante* (Ativa, 15 MP, CD 2t, Próprio, Sagrado): +30 Barreira, purifica penalidades e reflete 30% do dano por 2 turnos.
  * **Nv.13**: *Fé Inabalável* (Passiva): +24 HP Max, +3 DEF e +8% redução de dano.
  * **Nv.15**: *Luz Redentora* (Passiva): curas e barreiras +25% mais fortes; excesso de cura converte 35% em Barreira.
  * **Nv.17**: *Escudo da Graça* (Passiva): recupera 4 MP e +8 Barreira ao usar habilidades sagradas ou de cura.
  * **Nv.19★**: *Bastião Imortal* (Estrela): começa todo combate com +26 Barreira e +10% redução de dano enquanto tiver Barreira ativa.

### 1B. Mercenário
* **Sub-ramo 1: Carrasco Sangrento (Sangramento e Hemorragia)**
  * **Nv.11**: *Corte Perfurante* (Ativa, 16 MP, CD 1t, 1 Alvo): ignora 100% da defesa, aplica Sangramento (3t) e +35% dano se já sangrando.
  * **Nv.13**: *Instinto Letal* (Passiva): +18% Crítico contra alvos sangrando e +2 ATQ.
  * **Nv.15**: *Hemorragia* (Passiva): Sangramento causa +65% dano por turno e não perde turnos quando o alvo leva crítico.
  * **Nv.17**: *Sede de Sangue* (Passiva): golpes em alvos sangrando curam 10% do dano causado.
  * **Nv.19★**: *Rasgo Arterial* (Estrela): habilidades acertam todos os alvos com Sangramento com dano bônus de +30% ATQ.
* **Sub-ramo 2: Duelista Implacável (Esquiva, Velocidade e Crítico)**
  * **Nv.11**: *Finta Mortal* (Ativa, 14 MP, CD 1t, 2 Alvos): golpe rápido com +25% Crítico que concede +20% Esquiva por 1 turno.
  * **Nv.13**: *Passo Evasivo* (Passiva): +10% Esquiva e usar habilidade de dano físico concede +10% Esquiva no turno seguinte.
  * **Nv.15**: *Contra-Golpe Cirúrgico* (Passiva): esquivar dispara contra-ataque perfurante com +30% chance de Crítico.
  * **Nv.17**: *Precisão Brutal* (Passiva): +0.35x multiplicador crítico e +20% perfuração extra.
  * **Nv.19★**: *Mestre do Duelo* (Estrela): +6 ATQ, +12% Crítico e +8% Esquiva.

### 2A. Arquimago
* **Sub-ramo 1: Conjurador Cataclísmico (Explosão em Área e Elementos)**
  * **Nv.11**: *Explosão Estelar* (Ativa, 22 MP, CD 2t, Todos, Neutro, 1.65x): energia pura em todos ignorando defesa.
  * **Nv.13**: *Brasas Arcanas* (Passiva): magias de área aplicam Queimadura (2t) ou Congelamento (1t) aleatoriamente.
  * **Nv.15**: *Supernova* (Passiva): +22% dano em habilidades que atingem 2 ou mais alvos.
  * **Nv.17**: *Colapso Elemental* (Passiva): vantagens de tipo causam +15% de dano adicional.
  * **Nv.19★**: *Singularidade* (Estrela): +5 ATQ, +16% dano mágico e ignora 30% de resistências de tipo.
* **Sub-ramo 2: Sábio Arcano (Fluxo de Mana, Ressonância e Ritmo)**
  * **Nv.11**: *Pulso de Mana* (Ativa, 10 MP, 1 Alvo, Raio, 1.35x): dano perfurante que reduz em 1 turno a recarga de outra habilidade.
  * **Nv.13**: *Fluxo de Mana* (Passiva): +24 MP Max e regenera +3 MP por turno.
  * **Nv.15**: *Ressonância* (Passiva): a cada 2 magias lançadas no combate, a próxima causa +40% dano.
  * **Nv.17**: *Mente Brilhante* (Passiva): +12% Crítico e redução de 1 MP em todas as magias.
  * **Nv.19★**: *Arquitetura Perfeita* (Estrela): primeiro feitiço de cada combate custa 50% menos MP e tem crítico garantido.

### 2B. Evocador
* **Sub-ramo 1: Mestre dos Golens (Proteção, Tanques e Barreiras)**
  * **Nv.11**: *Golem Elemental* (Ativa, 18 MP, CD 2t, Próprio, Terra): invoca Golem tanque de alta Vida + 20 Barreira.
  * **Nv.13**: *Carapaça Mineral* (Passiva): evocações ganham +45% HP Max e geram +4 Barreira por turno para o herói.
  * **Nv.15**: *Escudo Simbiótico* (Passiva): enquanto houver evocação viva, você sofre 20% menos dano.
  * **Nv.17**: *Reconstrução Arcana* (Passiva): quando uma evocação morre, você ganha +18 Barreira e +4 MP.
  * **Nv.19★**: *Fortaleza Viva* (Estrela): +24 HP Max e evocações começam com +15% chance de atrair ataques.
* **Sub-ramo 2: Invocador Tempestuoso (Dano Elemental e Ataques Duplos)**
  * **Nv.11**: *Faísca Invocada* (Ativa, 16 MP, CD 1t, 2 Alvos, Raio, 1.25x): ataca 2 alvos e invoca Elemental de Raio ofensivo (ou fortalece os ativos).
  * **Nv.13**: *Pacto dos Espíritos* (Passiva): evocações ganham +40% ATQ e +15% chance de crítico.
  * **Nv.15**: *Sobrecarga Elemental* (Passiva): ataques das evocações têm 35% de chance de aplicar o status do seu elemento (Queima/Gelo/Veneno).
  * **Nv.17**: *Fúria Invocada* (Passiva): evocações atacam duas vezes contra alvos com qualquer penalidade.
  * **Nv.19★**: *Coro dos Elementos* (Estrela): +30% ATQ nas evocações e +16 MP Max.

### 3A. Assassino
* **Sub-ramo 1: Mestre das Cadeias (Controle e Acúmulo de Status)**
  * **Nv.11**: *Golpe do Gatilho* (Ativa, 15 MP, CD 1t, 2 Alvos, Veneno, 1.42x): encadeia Veneno, Stun, Sangramento e Crítico.
  * **Nv.13**: *Oportunista* (Passiva): cada penalidade diferente no alvo aumenta seu dano em +20%.
  * **Nv.15**: *Veneno Paralisante* (Passiva): Veneno e Sangramento duram +1 turno e aplicam Congelamento ao expirar.
  * **Nv.17**: *Execução Silenciosa* (Passiva): ativar combo restaura 4 MP (1x/turno) e +30% perfuração.
  * **Nv.19★**: *Teia Letal* (Estrela): começa todo combate envenenando 1 inimigo aleatório (3t) e +14% dano em habilidades.
* **Sub-ramo 2: Lâmina da Execução (Finalização Crítica e Bursts)**
  * **Nv.11**: *Degola Sombria* (Ativa, 16 MP, CD 1t, 1 Alvo, Maldito, 1.75x): perfura 80% da defesa e causa +40% dano se o alvo estiver abaixo de 50% HP.
  * **Nv.13**: *Lâmina Oculta* (Passiva): +12% Crítico e +3 ATQ.
  * **Nv.15**: *Marca da Morte* (Passiva): aplicar Stun ou Sangramento garante Crítico no próximo ataque.
  * **Nv.17**: *Passo Letal* (Passiva): +0.40x multiplicador crítico contra alvos com menos de 60% HP.
  * **Nv.19★**: *Sombra Letal* (Estrela): +14% Crítico, +15% dano em habilidades e +20% perfuração.

### 3B. Trapaceiro Arcano
* **Sub-ramo 1: Ilusionista Fantasma (Clones, Esquiva e Contra-Ataque)**
  * **Nv.11**: *Espelho das Sombras* (Ativa, 16 MP, CD 2t, Próprio, Raio): cria 2 cargas de Esquiva Ilusória.
  * **Nv.13**: *Manto Fantasma* (Passiva): começa todo combate com 1 Esquiva Ilusória e +6% Esquiva.
  * **Nv.15**: *Dança dos Clones* (Passiva): contra-ataques ilusórios atingem até 2 inimigos com Raio.
  * **Nv.17**: *Contra-Ilusão* (Passiva): esquivar dispara Raio e recupera 4 MP (1x/turno).
  * **Nv.19★**: *Mestre dos Espelhos* (Estrela): limite de Ilusões sobe de 3 para 4, +8% Esquiva e +16 MP Max.
* **Sub-ramo 2: Lâmina Prismática (Dano Elemental Híbrido e Debuffs)**
  * **Nv.11**: *Corte Prismático* (Ativa, 15 MP, CD 1t, 2 Alvos, Fogo/Gelo/Raio, 1.38x): atinge 2 inimigos aplicando Queimadura e Congelamento.
  * **Nv.13**: *Lâmina Prismática* (Passiva): dano elemental bônus dos ataques sobe +16%.
  * **Nv.15**: *Explosão de Runas* (Passiva): atacar um inimigo com Queimadura ou Gelo gera explosão adicional de Raio (+25% ATQ).
  * **Nv.17**: *Foco Arcano* (Passiva): +12% Crítico e dano elemental bônus também pode dar crítico.
  * **Nv.19★**: *Assassino Elemental* (Estrela): +5 ATQ, +12% dano elemental e +10% Crítico.

### 4A. Necromante
* **Sub-ramo 1: Senhor da Horda (Exército de Mortos-Vivos)**
  * **Nv.11**: *Convocar Legião* (Ativa, 17 MP, CD 2t, Próprio, Maldito): invoca 1 Esqueleto e 1 Zumbi (ou cura completamente os ativos + 14 Barreira).
  * **Nv.13**: *Ossos Reforçados* (Passiva): mortos-vivos ganham +45% HP Max e +30% ATQ.
  * **Nv.15**: *Muralha de Ossos* (Passiva): mortos-vivos têm +15% chance de interceptar golpes e geram +4 Barreira por turno.
  * **Nv.17**: *Levante Incessante* (Passiva): quando um inimigo morre, 60% de chance de erguer um Zumbi automaticamente.
  * **Nv.19★**: *General dos Mortos* (Estrela): mortos-vivos atacam 2x em alvos amaldiçoados e +25% ATQ.
* **Sub-ramo 2: Ceifador de Almas (Dreno de Vida e Escudos de Sangue)**
  * **Nv.11**: *Sifão Necrótico* (Ativa, 18 MP, CD 1t, 2 Alvos, Maldito, 1.35x): drena 28% do dano como Vida e ergue 1 Zumbi se houver espaço.
  * **Nv.13**: *Toque da Tumba* (Passiva): +18% dano em habilidades e +8% Roubo de Vida.
  * **Nv.15**: *Pacto Fúnebre* (Passiva): ao receber cura, gera 50% do valor em Barreira.
  * **Nv.17**: *Dreno Sombrio* (Passiva): inimigos com Veneno ou Sangramento sofrem +15% dano de magias Malditas.
  * **Nv.19★**: *Lorde Lich* (Estrela): +24 HP Max, +18 MP Max e +3 MP por turno.

### 4B. Warlock
* **Sub-ramo 1: Pacto de Sangue (Risco Extremo e Dano com Vida Baixa)**
  * **Nv.11**: *Lança de Sangue* (Ativa, 15 MP, CD 1t, 2 Alvos, Maldito, 1.65x): paga 6% do HP atual para causar dano perfurante massivo e Sangramento.
  * **Nv.13**: *Dor em Poder* (Passiva): pagar HP próprio concede +25% ATQ no próximo turno.
  * **Nv.15**: *Chama do Caos* (Passiva): Pactos aplicam Queimadura (1t) em si mesmo, mas dão +0.40x multiplicador crítico.
  * **Nv.17**: *Fúria Agonizante* (Passiva): abaixo de 50% HP, ganha +15% Crítico e +10% Roubo de Vida para sobreviver no limite.
  * **Nv.19★**: *Avatar Abissal* (Estrela): +8 ATQ, +14% Crítico e +20 MP Max.
* **Sub-ramo 2: Demologista Sacrificial (Diabretes, Detonações e Consumo)**
  * **Nv.11**: *Sacrifício Infernal* (Ativa, 16 MP, CD 1t, Todos, Fogo, 2.00x): explode 1 evocação em todos (ou invoca Diabrete se não houver).
  * **Nv.13**: *Devorar Familiar* (Ativa, 8 MP, CD 2t, Próprio, Maldito): sacrifica 1 evocação para curar 45% HP, +16 MP e +25% ATQ.
  * **Nv.15**: *Pacto de Cinzas* (Passiva): evocar um Diabrete custa 3 MP a menos e já aplica Queimadura (2t) em 1 inimigo.
  * **Nv.17**: *Explosão em Cadeia* (Passiva): sacrificar um aliado gera +16 Barreira e +20% dano na explosão.
  * **Nv.19★**: *Senhor dos Diabretes* (Estrela): começa todo combate com 1 Diabrete ativo e evocações ganham +35% ATQ.

### 5A. Caçador
* **Sub-ramo 1: Atirador Elemental (Munições e Fraquezas)**
  * **Nv.11**: *Flecha Elemental* (Ativa, 6 MP, 1 Alvo, 1.35x): alterna Munição (Fogo, Água, Raio, Veneno) e atira no alvo selecionado.
  * **Nv.13**: *Tiro Concentrado* (Passiva): disparos Super Efetivos (`1,25x`) recebem +20% de dano extra e ignoram 30% da defesa.
  * **Nv.15**: *Carregamento Rápido* (Passiva): usar *Flecha Elemental* aplica o debuff do elemento (Queima/Gelo/Veneno) ou +20% CRIT (Raio).
  * **Nv.17**: *Olho do Rastreador* (Passiva): +12% Crítico e +4 ATQ.
  * **Nv.19★**: *Presa Marcada* (Estrela): +6 ATQ e o primeiro disparo em cada alvo causa +25% dano.
* **Sub-ramo 2: Engenheiro de Emboscadas (Armadilhas em Área e Controle)**
  * **Nv.11**: *Rede de Armadilhas* (Ativa, 18 MP, CD 2t, Todos, Terra, 1.15x, 35% Stun, Sangramento 3t).
  * **Nv.13**: *Armadilheiro Nato* (Passiva): habilidades têm 18% de chance de Stun e +18% dano em habilidades.
  * **Nv.15**: *Lobo Rastreador* (Passiva): companheiro animal ganha +35% HP e +30% ATQ, atacando alvos presos.
  * **Nv.17**: *Estrepes Tóxicos* (Passiva): inimigos que atacam o Caçador sofrem Sangramento (2t).
  * **Nv.19★**: *Zona de Caça* (Estrela): +16 Barreira inicial, +12% Esquiva e +20% dano contra inimigos com penalidades.

### 5B. Patrulheiro
* **Sub-ramo 1: Alfa da Matilha (Sinergia Máxima com Lobos)**
  * **Nv.11**: *Chamado da Matilha* (Ativa, 16 MP, CD 2t, Próprio, Terra): evoca Lobo Alfa resistente (até 2 lobos) + 14 Barreira.
  * **Nv.13**: *Instinto Sincronizado* (Passiva): companheiros atacam 2x se o alvo estiver sangrando ou com penalidade.
  * **Nv.15**: *Guarda Fiel* (Passiva): enquanto houver companheiro vivo, você sofre 18% menos dano.
  * **Nv.17**: *Uivo Coordenado* (Passiva): ataques dos Lobos curam o Patrulheiro em 10% do dano e aplicam Sangramento (2t).
  * **Nv.19★**: *Líder da Floresta* (Estrela): +35% HP e +35% ATQ nas evocações.
* **Sub-ramo 2: Olho de Falcão (Arqueiro Crítico de Precisão)**
  * **Nv.11**: *Flecha Perfurante* (Ativa, 15 MP, CD 1t, 1 Alvo, Tipo da Arma, 1.68x, +25% CRIT): ignora 80% da defesa.
  * **Nv.13**: *Presas Críticas* (Passiva): +0.35x multiplicador crítico e +8% Esquiva.
  * **Nv.15**: *Saraivada Precisa* (Passiva): ataques multi-alvo ganham +15% chance de Crítico.
  * **Nv.17**: *Foco do Caçador* (Passiva): +10% Crítico e +4 MP ao acertar crítico (1x/turno).
  * **Nv.19★**: *Mestre do Arco* (Estrela): +6 ATQ, +12% Crítico e +20% perfuração de armadura.

### 6A. Xamã
* **Sub-ramo 1: Fera Primal (Transformação Bestial e Combate Físico)**
  * **Nv.11**: *Forma de Fera* (Ativa, 16 MP, CD 2t, 1 Alvo, Terra, 1.25x): vira Fera por 4t (+45% ATQ, +4 DEF e +24 Barreira).
  * **Nv.13**: *Fúria Bestial* (Passiva): em Forma de Fera, golpes curam 15% do dano e ganham +15% Crítico.
  * **Nv.15**: *Couro Selvagem* (Passiva): em Forma de Fera, recebe 15% menos dano e +24 HP Max.
  * **Nv.17**: *Garras Dilacerantes* (Passiva): golpes em Forma de Fera aplicam Sangramento (3t) e ignoram 30% da defesa.
  * **Nv.19★**: *Alfa Ancestral* (Estrela): começa todo combate já em Forma de Fera por 2 turnos e +5 ATQ.
* **Sub-ramo 2: Arauto da Tempestade (Magias Elementais em Área)**
  * **Nv.11**: *Tempestade Elemental* (Ativa, 18 MP, CD 1t, Todos, Raio, 1.55x): descarga de Raio perfurante em todos.
  * **Nv.13**: *Harmonia Elemental* (Passiva): +18 MP Max e +2 MP por turno.
  * **Nv.15**: *Totem de Magma* (Passiva): magias de Terra e Raio também aplicam Queimadura (2t).
  * **Nv.17**: *Fúria da Natureza* (Passiva): +20% dano em habilidades elementais e +10% Crítico.
  * **Nv.19★**: *Xamã Ancestral* (Estrela): +6 ATQ, +22% dano em habilidades e redução de 1 MP nas magias.

### 6B. Guardião Espiritual
* **Sub-ramo 1: Santuário Vivo (Cura em Grupo, Purificação e Defesa)**
  * **Nv.11**: *Cura Ancestral* (Ativa, 15 MP, CD 2t, Próprio, Água/Gelo): cura 35% HP, cura todas as evocações, purifica e gera +26 Barreira.
  * **Nv.13**: *Abrigo Natural* (Passiva): 16% redução de dano recebido e +22 HP Max.
  * **Nv.15**: *Eco Vital* (Passiva): +18 MP Max e regenera +3 MP por turno.
  * **Nv.17**: *Manto de Orvalho* (Passiva): curas +25% mais fortes e purificam 1 debuff aleatório automaticamente.
  * **Nv.19★**: *Guardião Imortal* (Estrela): +30 HP Max e +14 Barreira inicial todo combate.
* **Sub-ramo 2: Fúria Ancestral (Espíritos Ofensivos e Controle de Gelo)**
  * **Nv.11**: *Chamado Ancestral* (Ativa, 16 MP, CD 2t, 2 Alvos, Água/Gelo, 1.30x): ataca com Gelo e invoca Espírito Guardião ofensivo.
  * **Nv.13**: *Espíritos Imortais* (Passiva): evocações recebem +40% HP Max e +35% ATQ.
  * **Nv.15**: *Gelo Espiritual* (Passiva): ataques dos espíritos aplicam Congelamento (2t).
  * **Nv.17**: *Vínculo Feroz* (Passiva): evocações atacam 2x em inimigos congelados ou atordoados.
  * **Nv.19★**: *Guardião Supremo* (Estrela): +35% ATQ nas evocações e +15% dano em habilidades.

### 7A. Sacerdote
* **Sub-ramo 1: Bastião Divino (Barreiras Massivas e Conversão em Dano)**
  * **Nv.11**: *Cúpula Sagrada* (Ativa, 18 MP, CD 2t, Todos, Sagrado, 1.05x): +28 Barreira, cura 20 HP, purifica e soma 30% da Barreira como dano em todos.
  * **Nv.13**: *Fé Inquebrável* (Passiva): +20 Barreira inicial todo combate e +4 DEF.
  * **Nv.15**: *Escudo Espelhado* (Passiva): 12% redução de dano e reflete 20% do dano absorvido pela Barreira.
  * **Nv.17**: *Muralha Luminosa* (Passiva): habilidades de defesa concedem +25% de Barreira extra.
  * **Nv.19★**: *Fortaleza Celestial* (Estrela): +24 HP Max e dano bônus da *Cúpula Sagrada* sobe de 30% para 45% da Barreira.
* **Sub-ramo 2: Profeta da Graça (Curas Altas, Mana e Sustento)**
  * **Nv.11**: *Hino de Renovação* (Ativa, 14 MP, CD 1t, Próprio, Sagrado): cura 32 HP, purifica penalidades e concede +25% ATQ no próximo turno.
  * **Nv.13**: *Luz Perpétua* (Passiva): regenera +3 MP por turno e +20% poder de cura.
  * **Nv.15**: *Bênção Purificadora* (Passiva): toda vez que purificar uma penalidade, cura +14 HP e recupera +4 MP.
  * **Nv.17**: *Graça Abundante* (Passiva): +25% cura e +12 HP recuperados ao vencer cada combate.
  * **Nv.19★**: *Sumo Sacerdote* (Estrela): +28 HP Max, +20 MP Max e +18% dano Sagrado.

### 7B. Inquisidor
* **Sub-ramo 1: Chama Purgadora (Queimadura Sagrada e Área)**
  * **Nv.11**: *Sentença Flamejante* (Ativa, 18 MP, CD 1t, 2 Alvos, Sagrado, 1.40x, +30% perfuração): aplica Queimadura (3t).
  * **Nv.13**: *Fogueira da Fé* (Passiva): Queimadura causa +50% dano por turno e +12% dano em habilidades.
  * **Nv.15**: *Caçador de Hereges* (Passiva): +25% dano contra Malditos e +3 ATQ.
  * **Nv.17**: *Chama Inextinguível* (Passiva): inimigos queimando sofrem +18% dano de habilidades Sagradas.
  * **Nv.19★**: *Juiz das Cinzas* (Estrela): +5 ATQ e golpes Sagrados espalham Queimadura (2t) para 1 inimigo adjacente.
* **Sub-ramo 2: Algoz da Fé (Dano Direto Perfurante e Crítico)**
  * **Nv.11**: *Veredito Perfurante* (Ativa, 16 MP, CD 1t, 1 Alvo, Sagrado, 1.72x, +20% CRIT): ignora 100% da armadura inimiga.
  * **Nv.13**: *Zelo Implacável* (Passiva): +14% dano em habilidades e +10% Crítico.
  * **Nv.15**: *Fervor de Guerra* (Passiva): críticos recuperam 4 MP (1x/turno) e +8% Roubo de Vida.
  * **Nv.17**: *Lâmina Consagrada* (Passiva): +25% perfuração de armadura e +3 ATQ.
  * **Nv.19★**: *Carrasco Divino* (Estrela): +5 ATQ e +0.35x multiplicador crítico.

## Próximos Passos para Implementação

1. Definir se no **Nv.20** prefere **1 Ultimate com bônus do sub-ramo dominante** (Opção A) ou **2 Ultimates distintas por prestígio** (Opção B).
2. Revisar e ajustar nomes ou efeitos dos 28 sub-ramos acima.
3. Atualizar a tela `ARV` (Árvore Nv.0 a Nv.20) para exibir a parte inferior (Nv.11 a Nv.19★) em **2 colunas**, exatamente igual à parte superior (Nv.1 a Nv.9★), mantendo o visual limpo no celular.
