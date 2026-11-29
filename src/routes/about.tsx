import { createFileRoute } from '@tanstack/react-router';

import AboutPage from '@/lib/pages/about';
import { buildSeo } from '@/lib/utils/seo';

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => buildSeo({ path: '/about', title: 'About' }),
});
