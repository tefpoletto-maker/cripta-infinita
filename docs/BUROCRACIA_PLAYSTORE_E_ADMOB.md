# Burocracia para Publicar na Google Play Store e Monetizar com AdMob (Brasil)

Guia pratico e atualizado para tirar um jogo mobile do zero, subir na Google Play Store e receber em dolar via Google AdMob operando do Brasil.

## 1. Conta Google Play Console

Para publicar aplicativos na Play Store voce precisa de uma conta de desenvolvedor no Google Play Console.

| Item | Pessoa Fisica (CPF) | Organizacao (CNPJ) |
| :--- | :--- | :--- |
| Taxa de cadastro | US$ 25 (pagamento unico, sem anuidade) | US$ 25 (pagamento unico, sem anuidade) |
| Documento exigido | RG/CNH, comprovante de residencia e perfil de pagamentos Google | CNPJ ativo, numero D-U-N-S (gratuito, leva ate 30 dias) e documentos da empresa |
| Teste fechado obrigatorio | **Sim**: minimo de **12 testadores** ativos por **14 dias consecutivos** antes de liberar producao | **Isento** da regra dos 12 testadores |
| Verificacao de celular | Exige validar um aparelho Android real no app Play Console | Exige validacao corporativa e site oficial |

### Pontos de atencao no teste fechado (Conta Pessoal)
* Contas pessoais criadas apos novembro de 2023 nao publicam direto em producao.
* O teste precisa ser na faixa **Teste Fechado** (Teste Interno nao conta).
* Recrute pelo menos 15 a 20 pessoas para ter margem caso alguem desinstale antes dos 14 dias.
* Apos os 14 dias, voce preenche um formulario pedindo acesso a producao (analise do Google leva de 2 a 7 dias).

## 2. Requisitos Tecnicos e Politicas da Google Play

Antes de enviar o jogo para revisao, o pacote precisa cumprir os padroes obrigatorios da loja:

1. **Formato do arquivo**: Android App Bundle (`.aab`), assinado com chave de upload (Play App Signing ativado).
2. **Nivel de API (targetSdkVersion)**: Sempre apontar para a versao mais recente exigida pelo Google (Android 15 / API 35 em diante).
3. **Politica de Privacidade**: URL publica e acessivel (pode ficar hospedada gratis no GitHub Pages ou Cloudflare Pages) informando uso de AdMob e coleta de identificadores de anuncio.
4. **Seguranca dos Dados (Data Safety)**: Formulario no Play Console declarando que o SDK do AdMob coleta ID de publicidade, diagnosticos e dados de interacao para exibir anuncios.
5. **Classificacao Indicativa (IARC)**: Questionario gratuito dentro do console (para um roguelike pixel art sem sangue realista, costuma sair Livre ou 10+).
6. **Declaracao de Anuncios**: Marcar explicitamente "Sim, meu app contem anuncios".
7. **Consentimento LGPD/GDPR (UMP SDK)**: Integrar o Google User Messaging Platform para pedir consentimento de anuncios personalizados, evitando queda no preenchimento (match rate).

## 3. Configuracao do Google AdMob

1. Criar conta no Google AdMob vinculada a mesma conta Google.
2. Cadastrar o app Android e gerar os IDs reais dos blocos de anuncio (Rewarded Video e Interstitial).
3. **Arquivo `app-ads.txt`**: Publicar o arquivo `app-ads.txt` na raiz do dominio informado como "site do desenvolvedor" na Play Store. Sem ele, anunciantes bloqueiam lances e sua receita despenca.
4. **Verificacao de endereco (PIN)**: Quando o saldo atingir US$ 10, o Google envia uma carta com PIN para o endereco cadastrado.
5. **Pagamento minimo**: Os repasses sao feitos mensalmente quando o saldo atinge **US$ 100**.
6. **Regras anti-banimento**: Nunca clique nos proprios anuncios; use sempre os Test Ad Unit IDs durante o desenvolvimento; nao coloque anuncios cobrindo botoes de jogo.

## 4. Impostos, MEI e CNPJ no Brasil

Os ganhos do Google AdMob chegam como **pagamento internacional em dolar** (Google LLC / Irlanda), o que exige regularizacao fiscal no Brasil.

### Posso usar MEI?
**Nao.** Desenvolvimento de jogos e aplicativos e classificado como atividade intelectual, vedada no MEI pelo Simples Nacional. Usar CNAEs genericos (como digitacao ou comercio) gera risco real de desenquadramento retroativo e multa da Receita Federal.

### Caminho pratico recomendado
1. **Fase 1 (Validacao como Pessoa Fisica / CPF)**:
   * Voce nao precisa abrir CNPJ antes de validar se o jogo da dinheiro.
   * Receba via conta internacional/banco de cambio (ex: Remessa Online, Husky, Banco Inter, Nomad) informando o codigo de natureza de receita de publicidade/servicos.
   * Se o faturamento mensal passar da faixa de isencao do IR, declare mensalmente no **Carne-Leao** (aliquota progressiva de 7,5% ate 27,5%).
2. **Fase 2 (Escala como Microempresa / ME no Simples Nacional)**:
   * Assim que a receita ficar recorrente (acima de R$ 2.500 a R$ 3.500/mes), vale abrir uma **ME (SLU)** com contador digital.
   * CNAEs comuns: `6201-5/01` (Desenvolvimento de programas de computador sob encomenda) ou `6203-1/00` (Desenvolvimento e licenciamento de programas de computador nao customizaveis).
   * Com o **Fator R** bem configurado ou exportacao de servicos (isencao de ISS/PIS/COFINS em diversos municipios para receita do exterior), a carga tributaria cai para a faixa de **3% a 6%**, muito menor que os 27,5% da Pessoa Fisica.

## 5. Checklist Rapido de Lancamento

* [ ] Conta Google Play Console criada (US$ 25) e identidade verificada
* [ ] Jogo compilado em `.aab` com Capacitor + plugin AdMob configurado
* [ ] Pagina simples no GitHub Pages com `privacy.html` e `app-ads.txt`
* [ ] Formulario de Seguranca de Dados, Classificacao IARC e assets da loja prontos (icone 512x512, banner 1024x500, 4+ screenshots)
* [ ] 15 testadores convidados para o Teste Fechado por 14 dias
* [ ] Solicitacao de acesso a Producao aprovada
* [ ] IDs de teste do AdMob trocados pelos IDs de producao na versao final
