import { useEffect, useState } from 'react';

interface DataConnection extends EventTarget {
  saveData?: boolean;
}

interface NavigatorWithConnection extends Navigator {
  connection?: DataConnection;
  mozConnection?: DataConnection;
  webkitConnection?: DataConnection;
}

function getConnection(): DataConnection | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const connectionNavigator = navigator as NavigatorWithConnection;
  return connectionNavigator.connection ?? connectionNavigator.mozConnection ?? connectionNavigator.webkitConnection;
}

function matches(query: string): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false;
}

export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(() => matches('(prefers-reduced-motion: reduce)'));

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reducedMotion;
}

/** Check preferences before rendering a source, so opting out prevents a download. */
export function useSaveData(): boolean {
  const [saveData, setSaveData] = useState(
    () => getConnection()?.saveData === true || matches('(prefers-reduced-data: reduce)'),
  );

  useEffect(() => {
    const connection = getConnection();
    const media = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-data: reduce)')
      : undefined;
    const update = () => setSaveData(connection?.saveData === true || media?.matches === true);
    update();
    connection?.addEventListener('change', update);
    media?.addEventListener('change', update);
    return () => {
      connection?.removeEventListener('change', update);
      media?.removeEventListener('change', update);
    };
  }, []);

  return saveData;
}
