# Guia de Build para Android (.aab) e Google AdMob

O projeto **Cripta Infinita** foi construido em HTML5 Canvas + JavaScript moderno (sem dependencias pesadas) para rodar direto no navegador e empacotar com facilidade para Android via **Capacitor** + plugin oficial `@capacitor-community/admob`.

## 1. Pre-requisitos na sua maquina (quando for compilar o APK/AAB)
1. Instalar **Node.js LTS** (https://nodejs.org).
2. Instalar **Android Studio** (inclui Android SDK e JDK 17).

## 2. Empacotando o jogo para Android

Abra o terminal na pasta do projeto (`C:\Users\Win10\.gemini\antigravity\scratch\masmorra-infinita`) e execute:

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

## 3. Configurando o AdMob real

1. Abra `android/app/src/main/AndroidManifest.xml` e adicione dentro de `<application>`:
```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="ca-app-pub-SEU_ID_REAL_AQUI~1234567890"/>
```
2. Abra `www/js/admob.js` e substitua os `TEST_IDS` pelos seus IDs reais do AdMob apenas quando for gerar a versao de producao.
3. No Android Studio, va em **Build > Generate Signed Bundle / APK > Android App Bundle (.aab)**.
4. Suba o arquivo `.aab` gerado na faixa de **Teste Fechado** do Google Play Console.

## 4. Como testar agora no navegador (sem instalar nada)

Na pasta `www` do projeto, rode com Python:
```powershell
python -m http.server 8080 --directory www
```
E abra `http://localhost:8080` no navegador (ou teste em modo responsivo mobile com F12).
