# Export original de Stitch — archivo de referencia

Esta carpeta es el export tal como salió de Stitch, **sin modificar**. No forma
parte del sitio: nada aquí se compila ni se publica.

Se conserva por dos razones:

1. **Los `screen.png`** son la referencia visual de cómo Stitch pensó cada
   pantalla. Útiles para comparar si algo se ve distinto tras un cambio.
2. **Los `code.html`** guardan el markup original, por si hace falta recuperar
   algún detalle que se haya perdido en la migración.

El sitio real vive en `../src/`. Ver `../README.md`.

## Qué cambió al migrar

| Original de Stitch | Ahora |
|---|---|
| 4 HTML independientes | 4 páginas `.astro` con layout compartido |
| `tailwind.config` inline × 4 | Un `@theme` en `src/styles/global.css` |
| Nav y footer duplicados × 4 (y divergentes) | `src/components/Nav.astro` y `Footer.astro` |
| Todos los `href="#"` | Navegación real entre páginas |
| Tailwind desde `cdn.tailwindcss.com` | Tailwind compilado localmente |
| Imágenes desde URLs temporales de Google | Imágenes locales en `public/img/` |
| Menú móvil sin JS (no abría) | Funciona, con Escape y cierre automático |
| Chips de filtro decorativos | Filtran de verdad |
| Botón "Cargar más" sin función | Aparece sólo cuando hay más de 6 proyectos |
| Formulario sin destino | Abre WhatsApp con los datos prellenados |
| Precio del cotizador hardcodeado en el script | Se lee de `src/data/site.ts` |
