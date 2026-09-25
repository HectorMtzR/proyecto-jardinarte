// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

/**
 * ⚠️ PENDIENTE: dominio final del sitio.
 *
 * Se usa para armar URLs absolutas. La miniatura que aparece al compartir el
 * sitio por WhatsApp o Facebook (og:image) NO funciona si esto está mal,
 * porque los crawlers exigen una URL absoluta y accesible.
 *
 * En Cloudflare se puede fijar sin tocar el código: agrega la variable de
 * build `SITE_URL` en el panel del Worker (Settings → Build → Variables) con
 * la URL real, por ejemplo https://jardin-arte.<tu-subdominio>.workers.dev
 * mientras no haya dominio propio. Ver README → "Publicar".
 */
const site = process.env.SITE_URL ?? 'https://jardinarte.mx';

// https://astro.build/config
export default defineConfig({
  site,

  vite: {
    plugins: [tailwindcss()]
  }
});
