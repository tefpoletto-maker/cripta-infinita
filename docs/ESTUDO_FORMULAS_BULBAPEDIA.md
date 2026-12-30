# Estudo das Formulas Internas de Batalha (Referencia Bulbapedia)

Este documento sintetiza os calculos matematicos internos documentados na **Bulbapedia** (jogos principais da franquia Pokemon, Geracoes III a IX) para servir de base tecnica na etapa de balanceamento numerico da **Cripta Infinita**.

## 1. Formula Central de Dano (Geracao V em diante)

A formula oficial calcula o dano a partir do **Nivel** do atacante, do **Poder Base** da habilidade, da razao entre **Ataque e Defesa** (Fisico contra Fisico ou Especial contra Especial) e de uma cadeia multiplicativa de modificadores, truncando casas decimais para inteiros em cada etapa:

$$\text{Dano Base} = \left\lfloor \frac{\left(\left\lfloor \frac{2 \times \text{Nivel}}{5} \right\rfloor + 2\right) \times \text{Poder} \times \frac{A}{D}}{50} \right\rfloor + 2$$

$$\text{Dano Final} = \text{Dano Base} \times \text{Alvos} \times \text{Clima} \times \text{Critico} \times \text{Aleatorio} \times \text{STAB} \times \text{Tipo} \times \text{Queimadura} \times \text{Outros}$$

### Papel de cada variavel
* **Nivel (`Level`)**: Nivel atual do atacante. O termo `(floor(2 * Nivel / 5) + 2)` faz o dano crescer de forma controlada conforme o nivel sobe (`+2` no Nv.1, `+6` no Nv.10, `+10` no Nv.20, `+14` no Nv.30, `+42` no Nv.100).
* **Poder (`Power`)**: Forca intrinseca do golpe (ex.: `40` golpe fraco, `60 a 80` golpe medio, `90 a 120` golpe pesado, `140+` ultimate ou golpe com recarga/penalidade).
* **Razao `A / D` (Ataque sobre Defesa)**:
  * Golpes **Fisicos** usam `ATQ` do atacante dividido pela `DEF` do alvo.
  * Golpes **Especiais (Magicos)** usam `ATQ Especial (MAG)` do atacante dividido pela `DEF Especial (DEFM)` do alvo.
  * **Vantagem matematica sobre subtracao pura**: Quando um jogo usa subtracao (`ATQ menos DEF`), qualquer defesa um pouco acima do ataque trava o dano no piso minimo (`1` ou `2`), enquanto ataques altos explodem. Usar a razao multiplicativa `A / D` garante que dobrar a Defesa sempre reduza o dano pela metade (`50%`), funcionando em qualquer faixa de andar ou nivel.
* **Alvos (`Targets`)**: Em golpes que atingem multiplos oponentes ao mesmo tempo, aplica multiplicador `0,75x` para compensar o alcance em area (`1,0x` em alvo unico).
* **Critico (`Critical`)**: `1,5x` da Geracao VI em diante (`2,0x` nas Geracoes II a V). Alem do multiplicador, o acerto critico **ignora penalidades de ataque do atacante e ignora bonus temporarios de defesa do defensor**.
* **Variacao Aleatoria (`Random`)**: Sorteio uniforme discreto entre `0,85` e `1,00` em passos de `0,01` (16 valores possiveis), dando textura organica sem causar injustica extrema.
* **STAB (Bonus de Mesmo Tipo)**: `1,5x` quando o elemento da habilidade coincide com um dos tipos do proprio personagem/monstro (`2,0x` com habilidade passiva dedicada, como *Adaptability*).
* **Efetividade de Tipo (`Type`)**: Multiplicador da tabela elemental (em Pokemon `0,5x` e `2,0x`, acumulando `0,25x` e `4,0x` em tipos duplos; na Cripta Infinita calibrado em `0,75x` e `1,25x`).
* **Queimadura (`Burn`)**: Reduz em `50%` (`0,5x`) o dano de ataques **Fisicos** causados por quem esta queimado (exceto passivas especificas como *Guts*, equivalente ao ramo *Imortal* do Berzerker).

## 2. Calculo de Atributos e Escalonamento por Nivel (Geracao III+)

Nos jogos principais, cada criatura possui **Atributos Base** da especie/classe, somados a variacoes individuais (`IV`, de `0 a 31`) e pontos de treino (`EV`, de `0 a 252`, divididos por `4`):

### Vida Maxima (`HP`)
$$\text{HP} = \left\lfloor \frac{\left(2 \times \text{Base} + \text{IV} + \left\lfloor \frac{\text{EV}}{4} \right\rfloor\right) \times \text{Nivel}}{100} \right\rfloor + \text{Nivel} + 10$$

### Demais Atributos (`ATQ, DEF, MAG, DEFM, VEL`)
$$\text{Atributo} = \left\lfloor \left(\left\lfloor \frac{\left(2 \times \text{Base} + \text{IV} + \left\lfloor \frac{\text{EV}}{4} \right\rfloor\right) \times \text{Nivel}}{100} \right\rfloor + 5\right) \times \text{Natureza} \right\rfloor$$

* **Natureza (`Nature`)**: Amplifica um atributo em `1,10x` (`+10%`) e reduz outro em `0,90x` (`10%`), parecido com a identidade de perfil entre classes/ramos da Cripta.
* **Proporcao HP vs Defesa**: Observe que o `HP` recebe `+ Nivel + 10` (enquanto os demais atributos recebem `+ 5`), mantendo a Vida cerca de `2,5x a 3,5x` maior que `ATQ` e `DEF` nos niveis iniciais e medios. Isso estabiliza o combate em `3 a 6` turnos contra inimigos comuns.

## 3. Estagios de Combate (`Buffs` e `Debuffs` Temporarios de `-6` a `+6`)

Em vez de somar numeros fixos que ficam fracos no fim do jogo, buffs e debuffs em batalha alteram **estagios inteiros** entre `-6` e `+6`:

### Atributos Regulares (`ATQ, DEF, MAG, DEFM, VEL`)
* **Estagio positivo (`0 a +6`)**: $\text{Multiplicador} = \frac{2 + \text{Estagio}}{2}$
  * `+1` = `1,50x` | `+2` = `2,00x` | `+3` = `2,50x` | `+4` = `3,00x` | `+5` = `3,50x` | `+6` = `4,00x`
* **Estagio negativo (`-1 a -6`)**: $\text{Multiplicador} = \frac{2}{2 + |\text{Estagio}|}$
  * `-1` = `0,67x` | `-2` = `0,50x` | `-3` = `0,40x` | `-4` = `0,33x` | `-5` = `0,29x` | `-6` = `0,25x`

## 4. Precisao (`Accuracy`) e Esquiva (`Evasion`)

Da Geracao III em diante, Precisao e Esquiva sao resolvidas em um unico **Estagio Liquido**:

$$\text{Estagio Liquido} = \text{clamp}(\text{Estagio Precisao Atacante} - \text{Estagio Esquiva Alvo}, -6, +6)$$

$$\text{Chance de Acerto} = \text{Precisao da Habilidade} \times \text{Multiplicador do Estagio Liquido} \times \text{Modificadores Externos}$$

### Tabela do Multiplicador de Precisao/Esquiva (Base `3/3`)
* **Estagios positivos (`0 a +6`)**: $\frac{3 + \text{Estagio}}{3}$ (`1,00x`, `1,33x`, `1,67x`, `2,00x`, `2,33x`, `2,67x`, `3,00x`).
* **Estagios negativos (`-1 a -6`)**: $\frac{3}{3 + |\text{Estagio}|}$:
  * `-1`: `3/4` = `75,0%` de acerto (`25,0%` de esquiva)
  * `-2`: `3/5` = `60,0%` de acerto (`40,0%` de esquiva)
  * `-3`: `3/6` = `50,0%` de acerto (`50,0%` de esquiva)
  * `-4`: `3/7` = `42,9%` de acerto (`57,1%` de esquiva)
  * `-5`: `3/8` = `37,5%` de acerto (`62,5%` de esquiva)
  * `-6`: `3/9` = `33,3%` de acerto (`66,7%` de esquiva maxima!)

*Observacao importante para a Cripta Infinita*: O teto natural de `-6` na Bulbapedia resulta em **`66,7%` de esquiva maxima** contra golpes de `100%` de precisao, praticamente identico ao teto de **`70%` de esquiva maxima** ja adotado na Cripta! Alem disso, golpes poderosos e instaveis em Pokemon equilibram seu alto Poder Base (`110 a 120`) usando Precisao menor (`70% a 85%`), enquanto golpes ageis/certeiros possuem `100%` ou ignoram checagem de esquiva (*Aerial Ace / Swift*).

## 5. Probabilidade de Acerto Critico por Estagios (Geracao VI+)

Em vez de porcentagens lineares soltas, Pokemon agrupa fontes de critico em `4` degraus:
* **Estagio `+0` (Padrao)**: `1 / 24` (`4,17%`)
* **Estagio `+1` (Golpe de alto critico ou item de critico)**: `1 / 8` (`12,5%`)
* **Estagio `+2` (Foco de Energia ou combinacao de item + golpe)**: `1 / 2` (`50,0%`)
* **Estagio `+3` ou superior**: `1 / 1` (`100,0%` garantido)

## 6. Condicoes de Status Proporcionais a Vida Maxima

Para que efeitos continuos (`DOT`) funcionem tanto no Nivel 1 quanto contra criaturas de milhares de HP sem quebrar o jogo, a Bulbapedia mostra que todos os danos de status escalam por **fracao do HP Maximo**:
* **Queimadura (`Burn`)**: `1/16` (`6,25%`) do HP Maximo por turno (Geracao VII+; era `1/8` ate a Geracao VI) + corta `50%` do dano fisico causado pelo alvo queimado.
* **Veneno Comum (`Poison`)**: `1/8` (`12,5%`) do HP Maximo por turno.
* **Veneno Grave (`Badly Poisoned / Toxic`)**: Progressivo (`1/16` no 1o turno, `2/16` no 2o, `3/16` no 3o...), ideal para punir lutas muito arrastadas (com trava ou teto reduzido em Chefes de Raid/Andar).
* **Paralisia (`Paralysis`)**: Reduz Velocidade em `75%` e impoe `25%` de chance de perder a acao no turno.
* **Congelamento (`Freeze` / `Frostbite` em Legends Arceus)**: Em *Legends Arceus*, `Frostbite` funciona como a contraparte magica da Queimadura: causa `1/16` de HP por turno e reduz `50%` do dano **Magico** causado pelo alvo!

## 7. Curvas de Experiencia e Ganho Escalonado por Diferenca de Nivel

### Grupos de Crescimento de XP Total ate o Nivel `L`
* **Rapido (`Fast`)**: $0,8 \times L^3$
* **Medio Rapido (`Medium Fast`)**: $L^3$ (portanto o XP para subir do nivel $L$ para $L+1$ vale $(L+1)^3 - L^3 \approx 3L^2 + 3L + 1$, um crescimento quadratico suave!)
* **Medio Lento (`Medium Slow`)**: $1,2 L^3 - 15 L^2 + 100 L - 140$
* **Lento (`Slow`)**: $1,25 \times L^3$

### Formula Escalonada de XP Ganho em Batalha (Geracoes V, VII, VIII e IX)
$$\text{XP Ganho} = \left( \frac{a \times b \times L}{5 \times s} \right) \times \left( \frac{2L + 10}{L + L_p + 10} \right)^{2,5} \times \text{Multiplicadores}$$

Onde $L$ e o nivel equivalente do inimigo derrotado e $L_p$ e o nivel atual do jogador:
* Se o jogador esta **abaixo** do nivel esperado do andar ($L_p < L$), o termo $((2L + 10)/(L + L_p + 10))^{2,5}$ fica **maior que `1,0x`**, ajudando o jogador a recuperar o ritmo (*catch-up*).
* Se o jogador ja farmou salas demais e esta **acima** do nivel do andar ($L_p > L$), o termo cai **abaixo de `1,0x`** automaticamente, impedindo que alguem chegue no Andar 17 no Nivel 54 sem precisar de travas abruptas!

## 8. Aplicacoes Diretas Sugeridas para o Balanceamento da Cripta Infinita (Q1 2027)

1. **Migrar ou hibridizar `ATQ menos DEF` para razao hiperbolica `ATQ * (100 / (100 + DEF * k))` ou `ATQ / DEF` estilo Bulbapedia**: elimina casos onde monstros ou classes tanques zeram o dano para `1` ou onde perfuracao de armadura distorce demais.
2. **Adotar o redutor de Area (`0,75x` para `2 Alvos` / `0,65x` para `TODOS`) padronizado como o fator `Targets` da Bulbapedia**: facilita calibrar habilidades de alvo unico versus area com precisao matematica.
3. **Adotar o amortecedor de XP relativo ao nivel esperado do andar (`((2*L_andar + 10) / (L_andar + L_heroi + 10))^2.5`)**: mantem a progressao natural dos niveis `1 a 20` sem inflar niveis absurdos em runs longas.
4. **DOTs hibridos (Base + `%` moderada de HP Maximo com teto em Chefes)**: inspirados em `1/16` e `1/8` da Bulbapedia, mantendo Veneno, Queimadura e Sangramento relevantes do Andar 1 ao Andar 30.
5. **Variacao aleatoria controlada (`0,90 a 1,00` ou `0,85 a 1,00`) e Criticos ignorando buffs defensivos do inimigo**: valoriza classes de Critico contra inimigos `Blindados` e Chefes com alta defesa.

## 9. Implementacao Ativa na Cripta Infinita (?v=134)

Todas as equacoes acima foram adaptadas e integradas diretamente ao motor de combate e progressao da **Cripta Infinita** em `www/js/data.js` e `www/js/game.js`:

* **Equacao Central de Dano (`calcBulbapediaDamage`)**: Substituiu a subtracao linear antiga (`ATQ menos DEF`) pela formula oficial com termo de nivel (`floor(2 * Nivel / 5) + 2`), **Poder Base** de cada habilidade (`65 * mult` no heroi e `35 a 96` nos golpes dos monstros), razao multiplicativa `A_eff / D_eff` (Fisico sobre Fisico e Magico sobre Magico) e rolagem aleatoria discreta em `16` passos de `0,85 a 1,00` (`rollBulbapediaRandom`).
* **Fator de Multiplos Alvos (`Targets`) e Afinidade `STAB`**: Habilidades que atingem `2` ou `3+` inimigos vivos simultaneamente aplicam o fator de dispersao (`0,92x` em 2 alvos; `0,84x` em 3+ alvos; `1,00x` contra alvo unico), e usar golpes do mesmo elemento dos seus equipamentos defensivos concede bonus `STAB` (`1,12x` com 1 peca; `1,18x` com 2 pecas do elemento).
* **Estagios de Critico e Regra de Bypass (`calcBulbapediaCritChance`)**: Chance critica mapeada nos degraus da Bulbapedia (`1/24`, `1/8`, `1/2`, `100%`) com multiplicador base `1,50x` (Geracao VI+), **ignorando penalidades ofensivas de Queimadura/Gelo no atacante e ignorando o bonus defensivo da variante Blindado no alvo**.
* **Precisao e Esquiva por Estagios Liquidos (`getBulbapediaAccEvaMult`)**: Golpes pesados/especiais dos monstros possuem Precisao propria (`93% a 96%`) combinada aos estagios temporarios de esquiva do heroi pela curva `3 / (3 + estagio)` respeitando o limite maximo de `70%` de esquiva.
* **Status Proporcionais ao HP Maximo e Simetria Fisico/Magico**:
  * **Queimadura (`Burn`)**: `1/16` (`6,25%`) do HP Maximo por turno e reduz em `22%` o dano **Fisico** causado (exceto com *Recusa em Cair / Imortal*).
  * **Gelo (`Frostbite / Chill`)**: Reduz em `22%` o dano **Magico** causado (e `10% a 12%` do Fisico).
  * **Veneno (`Poison`)**: `1/12` (`8,33%`) do HP Maximo por turno nos monstros (`~1/13` no heroi).
  * **Sangramento (`Bleed / Toxic`)**: Progressivo a cada turno consecutivo (`1/16`, `2/16`, `3/16` do HP Maximo, com teto calibrado em Chefes).
* **Curva Cubica de Nivel (`xpRequiredForLevel`) e XP Escalonado (`calcBulbapediaScaledXp`)**: Cada monstro possui `Nv.` proprio exibido na placa de combate, e o XP recebido aplica `((2*L + 10) / (L + Lp + 10))^2,5`, acelerando quem esta atras da curva e amortecendo naturalmente o supernivelamento.
