// Camada de monetizacao AdMob com suporte a Propaganda Normal e Mega Propaganda
// (nativo via @capacitor-community/admob no Android + simulador realista no navegador).

const AD_IDS = {
  rewarded: 'ca-app-pub-3940256099942544/5224354917',
  megaRewarded: 'ca-app-pub-3940256099942544/5224354917',
  interstitial: 'ca-app-pub-3940256099942544/1033173712',
};

export class AdMobBridge {
  constructor() {
    this.isNative = Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    this.plugin = null;
    this.deathsSinceInterstitial = 0;
    this.isShowingAd = false;
  }

  async init() {
    if (this.isNative && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) {
      this.plugin = window.Capacitor.Plugins.AdMob;
      try {
        await this.plugin.initialize({
          requestTrackingAuthorization: false,
          initializeForTesting: true,
        });
      } catch (e) {
        console.warn('AdMob init fallback:', e);
      }
    }
  }

  // Propaganda normal (ex: 1/3 HP revive, equip inicial, fogueira completa, mega bau)
  async showRewarded(label = 'Recompensa') {
    if (this.isShowingAd) return false;
    this.isShowingAd = true;
    try {
      if (this.plugin) {
        try {
          await this.plugin.prepareRewardVideoAd({ adId: AD_IDS.rewarded, isTesting: true });
          await this.plugin.showRewardVideoAd();
          return true;
        } catch (e) {
          console.warn('AdMob rewarded error:', e);
          return false;
        }
      }
      return await this._showSimulatedAd('PROPAGANDA PREMIADA', label, 3);
    } finally {
      this.isShowingAd = false;
    }
  }

  // Mega Propaganda (anuncio mais longo / duplo -> 2/3 HP revive)
  async showMegaRewarded(label = 'Mega Recompensa') {
    if (this.isShowingAd) return false;
    this.isShowingAd = true;
    try {
      if (this.plugin) {
        try {
          await this.plugin.prepareRewardVideoAd({ adId: AD_IDS.megaRewarded, isTesting: true });
          await this.plugin.showRewardVideoAd();
          return true;
        } catch (e) {
          console.warn('AdMob mega rewarded error:', e);
          return false;
        }
      }
      return await this._showSimulatedAd('MEGA PROPAGANDA (2x)', label, 6);
    } finally {
      this.isShowingAd = false;
    }
  }

  async maybeShowInterstitial() {
    if (this.isShowingAd) return false;
    this.deathsSinceInterstitial += 1;
    if (this.deathsSinceInterstitial < 2) return false;
    this.deathsSinceInterstitial = 0;

    this.isShowingAd = true;
    try {
      if (this.plugin) {
        try {
          await this.plugin.prepareInterstitial({ adId: AD_IDS.interstitial, isTesting: true });
          await this.plugin.showInterstitial();
          return true;
        } catch (e) {
          console.warn('AdMob interstitial error:', e);
          return false;
        }
      }
      return await this._showSimulatedAd('ANUNCIO INTERSTICIAL', 'Intervalo entre partidas', 2);
    } finally {
      this.isShowingAd = false;
    }
  }

  _showSimulatedAd(title, subtitle, seconds) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'ad-sim-overlay';
      overlay.innerHTML = `
        <div class="ad-sim-box">
          <div class="ad-badge">ADMOB TESTE</div>
          <h3 class="ad-sim-title"></h3>
          <p class="ad-sim-sub"></p>
          <div class="ad-timer">Aguarde <span class="ad-sec">${seconds}</span>s...</div>
          <button class="ad-close btn btn-gold" disabled>Concluir</button>
        </div>
      `;
      overlay.querySelector('.ad-sim-title').textContent = String(title || '');
      overlay.querySelector('.ad-sim-sub').textContent = String(subtitle || '');
      document.body.appendChild(overlay);
      let left = seconds;
      const secEl = overlay.querySelector('.ad-sec');
      const btn = overlay.querySelector('.ad-close');
      const timer = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          clearInterval(timer);
          secEl.textContent = '0';
          btn.disabled = false;
          btn.textContent = 'Resgatar e Fechar';
        } else {
          secEl.textContent = String(left);
        }
      }, 1000);

      btn.addEventListener('click', () => {
        overlay.remove();
        resolve(true);
      });
    });
  }
}
