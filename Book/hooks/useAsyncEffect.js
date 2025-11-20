import { useEffect } from 'react';

export default function useAsyncEffect(effect, deps) {
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!mounted) return;
      await effect();
    })();
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
