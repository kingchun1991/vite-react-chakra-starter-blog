import { createFileRoute } from '@tanstack/react-router';

import Home from '@/lib/pages/home';
import { buildSeo } from '@/lib/utils/seo';

export const Route = createFileRoute('/')({
  component: Home,
  head: () => buildSeo({ path: '/' }),
});
