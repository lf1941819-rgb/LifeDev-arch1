import { useSyncExternalStore } from 'react';

// During SSR and the first hydration render, match the emitted HTML.
// Subsequent client renders (including SPA navigation) use normal browser behavior.
const subscribe = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

export function usePrerender() {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}
