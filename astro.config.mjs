// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://wychwood-partners.com',
  redirects: {
    '/concepts': '/services',
    '/concepts/operational-context-layer': '/services/operational-systems',
    '/concepts/company-operating-system': '/services/operational-systems',
    '/concepts/execution-architecture': '/services/operational-systems',
    '/concepts/decision-governance': '/services/operational-systems',
    '/frameworks': '/services',
    '/frameworks/operating-system': '/services/operational-systems',
    '/frameworks/leadership-cadence': '/services/leadership-cadence',
    '/frameworks/forecasting-discipline': '/services/forecasting-frameworks',
    '/case-studies/crisis-operations-restructuring': '/case-studies',
    '/insights/execution-discipline': '/services/leadership-cadence',
    '/insights/q2-plans-die': '/services/leadership-cadence',
    '/insights/board-pack-diagnostic': '/insights/metric-disagreement',
    '/insights/founder-bottleneck': '/fractional-coo',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx(), sitemap()],
});