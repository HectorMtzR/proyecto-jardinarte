# Jardín Arte — notas para Claude Code

Sitio estático en Astro 7 + Tailwind CSS v4. Cuatro páginas, sin backend.
Ver `README.md` para el detalle de comandos y estructura.

## Development

Para levantar el dev server, usa modo background:

```
astro dev --background
```

Se administra con `astro dev stop`, `astro dev status` y `astro dev logs`.

Antes de dar por terminado un cambio: `npm run build` y `npm run check`
(ambos deben salir sin errores).

## Convenciones de este proyecto

- **El contenido va en `src/data/`, no en el markup.** Textos cortos, precios,
  teléfonos, listas de servicios y proyectos se editan ahí. Si vas a agregar un
  dato que el cliente podría querer cambiar, ponlo en `src/data/` y consúmelo
  desde la página.
- **Los tokens de diseño viven sólo en `src/styles/global.css`** (bloque `@theme`).
  Nunca hardcodees un hex en una página; usa las clases del theme
  (`text-primary`, `bg-surface-container`, `px-margin-desktop`, …).
- **Nav y Footer son componentes únicos** (`src/components/`). No los dupliques
  en las páginas; el layout ya los incluye.
- **Código y comentarios en español**, igual que el resto del proyecto.
- **Iconos:** al usar un Material Symbol nuevo hay que agregarlo al arreglo
  `iconos` en `src/data/site.ts`, o no se descarga y se ve como texto.
- **Las fotos no se ponen a mano en `public/img/`.** Los originales viven en
  `assets/jardines/` (no se publican) y se convierten con
  `node scripts/optimizar-fotos.mjs`, que genera WebP en dos anchos y aplica la
  orientación EXIF. Agregar una foto = agregarla al `MANIFIESTO` de ese script.
- **`_stitch-original/`** es el export original de Stitch, archivado como
  referencia visual. Es de solo lectura: no lo edites ni importes nada de ahí.
  Está excluido del escaneo de Tailwind vía `@source not`.
- **`DESIGN.md`** documenta la intención del diseño (paleta, formas, sombras
  "aireadas", reglas de componentes). Consúltalo antes de inventar estilos
  nuevos; hay reglas explícitas, como no usar grises puros.

## Estado

El número de WhatsApp, el correo y las redes sociales son placeholders marcados
con `⚠️` en `src/data/site.ts`.

Las imágenes generadas con IA por Stitch ya se reemplazaron por fotos reales del
cliente. Lo que falta en el acervo: fotos del equipo trabajando, pares de "antes
y después", y más material de mantenimiento (esa categoría del portafolio sólo
tiene dos entradas, ambas de capturas de pantalla).

## Documentación

- [Rutas y páginas](https://docs.astro.build/en/guides/routing/)
- [Componentes Astro](https://docs.astro.build/en/basics/astro-components/)
- [Estilos y Tailwind](https://docs.astro.build/en/guides/styling/)
