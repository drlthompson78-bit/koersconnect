import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../auth';
import { buildRooster } from './demo';
import { loadRooster, type LiveRooster } from './graph';

/** Rooster uit Microsoft 365 als je bent aangemeld; anders (of bij een fout) de voorbeeldgegevens. */
export function useRooster() {
  const { account } = useAuth();
  const [live, setLive] = useState<LiveRooster | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!account) return;
    let stop = false;
    setLoading(true);
    loadRooster().then((r) => { if (!stop) { setLive(r); setError(null); } })
      .catch((e: unknown) => { if (!stop) setError(e instanceof Error ? e.message : 'Onbekende fout'); })
      .finally(() => { if (!stop) setLoading(false); });
    return () => { stop = true; };
  }, [account]);

  const rooster = useMemo(() => buildRooster(new Date(), live ?? undefined), [live]);
  const source: 'live' | 'demo' = live ? 'live' : 'demo';
  return { ...rooster, source, error, loading, signedIn: !!account };
}
