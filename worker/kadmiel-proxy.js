// Worker "kadmiel-tone-generator": muestra el generador en kadmiel.cl/tone-generator
const ORIGIN = 'https://tone-generator-3n8.pages.dev';
const PREFIX = '/tone-generator';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === PREFIX) {
      url.pathname = `${PREFIX}/`;
      return Response.redirect(url.href, 301);
    }
    // La ruta también captura cosas como /tone-generator-otro: se dejan pasar
    if (!url.pathname.startsWith(`${PREFIX}/`)) return fetch(request);

    const target = new URL(url.pathname.slice(PREFIX.length) + url.search, ORIGIN);
    const response = await fetch(new Request(target, request), { redirect: 'manual' });
    const location = response.headers.get('location');
    if (!location?.startsWith('/') || location.startsWith(`${PREFIX}/`)) return response;
    const fixed = new Response(response.body, response);
    fixed.headers.set('location', PREFIX + location);
    return fixed;
  },
};
