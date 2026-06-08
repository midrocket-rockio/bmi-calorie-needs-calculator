import { Platform } from 'react-native';
import { InterstitialAd } from 'react-native-google-mobile-ads';
import { useCalorieStore } from '@/stores/calorieStore';

const INTERSTITIAL_AD_UNIT_ID =
  Platform.OS === 'android'
    ? 'ca-app-pub-3940256099942544/1033173712'
    : 'ca-app-pub-3940256099942544/4411468910';

let interstitial: any = null;
let lastShown = 0;
const MIN_INTERVAL_MS = 5 * 60 * 1000;

export function showInterstitial() {
  const settings = useCalorieStore.getState().settings;
  if (!settings?.adMobEnabled) return;

  const now = Date.now();
  if (now - lastShown < MIN_INTERVAL_MS) return;

  if (interstitial && interstitial.isReady) {
    interstitial.show();
    lastShown = now;
    requestInterstitial();
  }
}

export function requestInterstitial() {
  const settings = useCalorieStore.getState().settings;
  if (!settings?.adMobEnabled) return;

  interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_AD_UNIT_ID, {
    requestNonPersonalizedAdsOnly: true,
  });

  interstitial.setListener({
    onAdLoaded: () => console.log('[AdMob] Interstitial loaded'),
    onAdFailedToLoad: (error: any) => console.warn('[AdMob] Interstitial failed:', error.message),
    onAdOpened: () => console.log('[AdMob] Interstitial opened'),
    onAdClosed: () => console.log('[AdMob] Interstitial closed'),
  });

  interstitial.load();
}

export function destroyInterstitial() {
  if (interstitial) {
    interstitial.destroy();
    interstitial = null;
  }
}

requestInterstitial();
