# Lista de Pendencias: Novos Sprites, Salas Distorcidas e Bosses dos Marcos Multiplos de 5

Planejamento consolidado para a proxima sessao de criacao e revisao de artes (padrao estrito HD64 retro pixel art, densidade uniforme ate 64px, zero blur e zero mixels) e expansao dos Chefes de Marco.

## 1. Salas Distorcidas: Cenario Proprio Cosmico e Lovecraftiano
* **Estado atual no jogo:** Hoje as Salas Distorcidas nao possuem sprite/cenario proprio; elas reutilizam o cenario do bioma do andar com um filtro roxo pulsante e particulas no canvas (`sprites.js`).
* **Artes para criar na proxima sessao:**
  1. `biome_distortion.png` (Cenario completo de Sala Distorcida): tematica cosmica e lovecraftiana, com **paredes organicas que parecem de carne viva** (tendoes, nervuras pulsantes, olhos abissais incrustados na parede e uma fenda estelar do vazio ao fundo).
  2. `distortion_rift.png` (Elemento/prop `64x64`): fenda dimensional organica/cosmica para representar o altar ou portal rasgado dentro da Sala Distorcida.

## 2. Opcoes Alternativas de Bosses nos Multiplos de 5 (Todos com Fase 2 Desperta)
Em vez de apenas 1 Boss unico fixo nos andares multiplos de 5 (`5, 10, 15, 20, 25 e 30`), cada marco tera um pequeno pool proprio de grandes Chefes com Fase 2 para manter surpresa mesmo nos chefes principais:

### Andar 30 (Marco Final da Cripta)
* **Ja existente:** `Olho do Abismo, Soberano Eterno` (`boss_abyss`)
* **Novos Bosses solicitados para criar (sprites `64x64` Fase 1 + Fase 2 e kits proprios):**
  1. **Nyarlathotep, o Caos Rastejante** (`boss_nyarlathotep` / `boss_nyarlathotep_phase2`): entidade cosmica lovecraftiana imponente, silhueta faraonica distorcida em tentaculos astrais, mascara sem rosto e aura do vazio.
  2. **Divindade Astral Suprema** (`boss_astral_deity` / `boss_astral_deity_phase2`): inspirada nos deuses finais classicos de *Final Fantasy* (estilo Kefka / Chaos / Bhunivelze), figura angelica e profana com multiplas asas radiais, armadura sacra dourada/purpura e halo runico flutuante.

### Andares 5, 10, 15, 20 e 25 (Sugestoes de Opcoes Extras por Marco para Aprovar e Criar)
* **Andar 5 (atualmente `Dragao de Cinzas`):** adicionar 1 ou 2 opcoes de marco (ex.: **Colosso da Forja Primordial** e **Arquidemono Acorrentado**, todos com Fase 2).
* **Andar 10 (atualmente `Anubis, Senhor dos Mortos`):** adicionar opcoes (ex.: **Ammit, Devoradora de Almas** ou **Farao Solar Amaldicoado**, com Fase 2).
* **Andar 15 (atualmente `Kraken Abissal`):** adicionar opcoes (ex.: **Leviata das Fossas** ou **Dagon, Patriarca Submerso**, com Fase 2).
* **Andar 20 (atualmente `Fenix Solar Imortal`):** adicionar opcoes (ex.: **Behemoth Vulcânico** ou **Arcanjo Caido da Fornalha**, com Fase 2).
* **Andar 25 (atualmente `Siren Head, Eco do Abismo`):** adicionar opcoes (ex.: **Cronos, Tita do Relogio Quebrado** ou **Rei de Amarelo / Hastur**, com Fase 2).

## 3. Revisao de Sprites HD64 Pendentes (Padronizacao `32x32` para `64x64`)
* **Leva 8 (Folclore BR):** revisar os `5/14` ja gerados (`boitata`, `capelobo`, `chupa_cu_goianinha`, `et_varginha`, `pisadeira` em `docs/revisao_lotes/leva_08/`) e gerar os `9/14` restantes (`cuca`, `curupira`, `iara`, `javali`, `lobisomem`, `mapinguari`, `mula_sem_cabeca`, `saci`, `vitoria_regia_guardia`).
* **Leva 9 (Variantes Elementais):** gerar e revisar as `25` variantes (`bat_*`, `goblin_*`, `skeleton_*`, `slime_*`).

## 4. Interface do Menu
* **Logo Oficial em Pixel Art:** desenvolver o logo `CRIPTA INFINITA` em pixel art para o cabecalho do Menu Inicial (posicionando o novo `crown_master.png` logo acima dele).
