import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
}

import { FULL_NAME, BASE_URL } from '@/data/personal';

const BASE_TITLE = FULL_NAME;

export function useSEO({ title, description, canonical, ogImage, noIndex }: SEOProps = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${BASE_TITLE}` : `${BASE_TITLE} — Full Stack Developer Portfolio`;
    document.title = fullTitle;

    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };

    if (description) {
      setMeta('meta[name="description"]', description);
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[name="twitter:description"]', description);
    }

    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[name="twitter:title"]', fullTitle);

    if (canonical) {
      const url = `${BASE_URL}${canonical}`;
      setMeta('meta[property="og:url"]', url);
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (link) link.href = url;
    }

    if (ogImage) {
      const img = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;
      setMeta('meta[property="og:image"]', img);
      setMeta('meta[name="twitter:image"]', img);
    }

    if (noIndex) {
      setMeta('meta[name="robots"]', 'noindex, nofollow');
    } else {
      setMeta('meta[name="robots"]', 'index, follow');
    }
  }, [title, description, canonical, ogImage, noIndex]);
}
