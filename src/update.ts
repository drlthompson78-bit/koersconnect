/** Haalt de nieuwste versie op: controleert de service worker, wist de app-cache en herlaadt. */
export async function forceUpdate(): Promise<void> {
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    reg?.waiting?.postMessage({ type: 'SKIP_WAITING' });
  } catch { /* geen service worker */ }
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  } catch { /* geen cache */ }
  const url = new URL(window.location.href);
  url.searchParams.set('v', Date.now().toString());
  window.location.replace(url.toString());
}

export const BUILD_TIME: string = __BUILD_TIME__;
