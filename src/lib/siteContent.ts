import { useEffect, useState } from 'react';
import { asset as assetHelper, setSiteUrl, contentFallback } from '../data/mockData';

const trimSlash = (value: string) => value.replace(/\/+$/, '');
const joinApi = (base: string, path: string) => {
  const cleanBase = trimSlash(base || '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
};

export type SiteContent = typeof contentFallback;

export const useSiteContent = () => {
  const [data, setData] = useState<SiteContent>(contentFallback);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiBase = import.meta.env.VITE_API_BASE || '';
        const res = await fetch(joinApi(apiBase, '/api/site'));
        if (!res.ok) throw new Error(`Failed to load site content (${res.status})`);

        const text = await res.text();
        let json: any;
        try {
          json = JSON.parse(text);
        } catch (err) {
          throw new Error('Invalid JSON returned from /api/site');
        }

        if (json?.siteUrl) {
          setSiteUrl(json.siteUrl);
        }

        setData({
          ...contentFallback,
          ...json,
        });
      } catch (e) {
        // Fallback to bundled content, but surface the error message
        setData(contentFallback);
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { data, loading, error, asset: assetHelper };
};
