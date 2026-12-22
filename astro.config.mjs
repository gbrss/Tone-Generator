import { defineConfig } from 'astro/config';
import serviceWorker from './src/integrations/service-worker.mjs';

// https://astro.build/config
export default defineConfig({
  // Necesario para las URL absolutas de la vista previa al compartir (Open Graph)
  // Conserva los espacios entre palabras y etiquetas (Astro 7 los elimina por defecto)
  compressHTML: true,
  integrations: [serviceWorker()],
  site: 'https://tone-generator-3n8.pages.dev',
});
