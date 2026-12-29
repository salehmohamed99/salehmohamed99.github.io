import { RenderMode, ServerRoute } from '@angular/ssr';

const PROJECT_IDS = [
  'furnimind-ai',
  'al-eman-grocery',
  'whatsapp-commerce',
  'ai-agents',
  'odoo-erp',
  'smart-attendance-system',
];

export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECT_IDS.map((id) => ({ id })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
