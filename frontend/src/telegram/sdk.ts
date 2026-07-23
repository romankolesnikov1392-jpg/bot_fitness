import { init as initSDK, initData, miniApp, themeParams, viewport } from '@tma.js/sdk-react';

/**
 * Boots the Telegram Mini App SDK, restores initData and binds Telegram's
 * theme/viewport CSS variables. Safe to call outside Telegram (e.g. local
 * browser preview) — falls back silently since no launch params are present.
 */
export function initTelegram(): void {
  try {
    initSDK();
    initData.restore();

    if (miniApp.mount.isAvailable()) {
      themeParams.mount();
      miniApp.mount();
      themeParams.bindCssVars();
    }

    if (viewport.mount.isAvailable()) {
      void viewport.mount().then(() => viewport.bindCssVars());
    }
  } catch {
    // Not running inside Telegram — global.css already falls back to standalone defaults.
  }
}
