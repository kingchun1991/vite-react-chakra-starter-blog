import { Box } from '@chakra-ui/react';
import { useEffect, useRef } from 'react';

import { useColorMode } from '@/lib/components/ui/color-mode';
import { siteConfig } from '@/site.config';

const GISCUS_SCRIPT_SRC = 'https://giscus.app/client.js';

/**
 * GitHub Discussions comments (https://giscus.app). Off until
 * `siteConfig.giscus` is filled in. The script is added after hydration: it
 * inserts an <iframe> as soon as it runs, which React does not expect.
 */
export const GiscusComments = () => {
  const { colorMode } = useColorMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { category, categoryId, enabled, repo, repoId } = siteConfig.giscus;

  useEffect(() => {
    const container = containerRef.current;
    if (!(enabled && container)) {
      return;
    }

    const script = document.createElement('script');
    script.src = GISCUS_SCRIPT_SRC;
    script.async = true;
    script.crossOrigin = 'anonymous';
    const attributes: Record<string, string> = {
      'data-category': category,
      'data-category-id': categoryId,
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-lang': siteConfig.language,
      'data-loading': 'lazy',
      'data-mapping': 'pathname',
      'data-reactions-enabled': '1',
      'data-repo': repo,
      'data-repo-id': repoId,
      'data-strict': '1',
      'data-theme': colorMode === 'dark' ? 'dark' : 'light',
    };
    for (const [name, value] of Object.entries(attributes)) {
      script.setAttribute(name, value);
    }
    container.append(script);

    return () => {
      container.replaceChildren();
    };
  }, [category, categoryId, colorMode, enabled, repo, repoId]);

  if (!enabled) {
    return null;
  }

  return <Box className="giscus" ref={containerRef} width="full" />;
};
