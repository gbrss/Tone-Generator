import { defineConfig } from 'astro/config';
import serviceWorker from './src/integrations/service-worker.mjs';

// https://astro.build/config
export default defineConfig({
  // Necesario para las URL absolutas de la vista previa al compartir (Open Graph)
  // Conserva los espacios entre palabras y etiquetas (Astro 7 los elimina por defecto)
  compressHTML: true,
  integrations: [serviceWorker()],
  site: 'https://kadmiel.cl',
  // Se publica en kadmiel.cl/tone-generator (ver worker/ y public/_redirects)
  base: '/tone-generator',
});
