import { useEffect, useState } from 'react';

export interface Release { version: string; assets: { name: string; url: string }[] }

/** The latest GitHub release, or null until it is known (and forever, when GitHub cannot be reached). */
export function useRelease(api: string) {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    const stop = new AbortController();
    fetch(api, { signal: stop.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (typeof data?.tag_name !== 'string' || !Array.isArray(data.assets)) return;
        const assets = data.assets.map((a: { name: string; browser_download_url: string }) => ({ name: a.name, url: a.browser_download_url }));
        setRelease({ version: data.tag_name, assets });
      })
      .catch(() => {});
    return () => stop.abort();
  }, [api]);
  return release;
}
