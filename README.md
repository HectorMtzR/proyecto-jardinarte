# Jardín Arte — sitio web

Sitio estático de 4 páginas para una empresa de diseño y mantenimiento de jardines.
Construido con [Astro](https://docs.astro.build) + [Tailwind CSS](https://tailwindcss.com) v4.

Partió de un export de [Stitch](https://stitch.withgoogle.com); el export original quedó
archivado en `_stitch-original/` como referencia visual (incluye los screenshots).

---

## Cómo correrlo

Requiere Node 22.12 o superior (`node -v` para comprobar).

```bash
npm install       # solo la primera vez
npm run dev       # servidor local con recarga automática
```

Abre **http://localhost:4321**. Al guardar cualquier archivo, el navegador se
actualiza solo.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en vivo |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm run preview` | Sirve `dist/` tal como quedará en producción |
| `npm run check` | Revisa errores de tipos y plantillas |

---

## Dónde se edita cada cosa

La regla general: **el contenido está en `src/data/`, el diseño en
`src/styles/global.css`, y la estructura en `src/pages/`.**

```
src/
├─ data/                  ← EMPIEZA AQUÍ para cambios de contenido
│  ├─ site.ts             ← nombre, WhatsApp, redes, navegación, precios
│  ├─ servicios.ts        ← los 3 servicios
│  └─ proyectos.ts        ← galería del portafolio
├─ styles/
│  └─ global.css          ← colores, tipografías, espaciados (fuente única)
├─ layouts/
│  └─ Layout.astro        ← <head>, metadatos, fuentes
├─ components/
│  ├─ Nav.astro           ← barra de navegación (una sola, para las 4 páginas)
│  └─ Footer.astro        ← pie de página
└─ pages/                 ← una página = un archivo = una URL
   ├─ index.astro         → /
   ├─ servicios.astro     → /servicios
   ├─ portafolio.astro    → /portafolio
   └─ contacto.astro      → /contacto

public/img/               ← imágenes (se sirven tal cual desde /img/...)
DESIGN.md                 ← sistema de diseño: la intención detrás de cada decisión
```

### Tabla rápida: el cliente pide → tú editas

| El cliente pide… | Archivo | Nota |
|---|---|---|
| Cambiar el número de WhatsApp | `src/data/site.ts` → `whatsapp.numero` | Se actualiza en los 6 botones del sitio |
| Cambiar el precio del pasto | `src/data/site.ts` → `cotizador.costoPorM2` | Cambia el cálculo y el texto "Basado en $X por m²" |
| Agregar/quitar redes sociales | `src/data/site.ts` → `redes` | Si está vacío `""`, el icono no aparece |
| Agregar un servicio | `src/data/servicios.ts` | La tarjeta se genera sola |
| Agregar un proyecto al portafolio | `src/data/proyectos.ts` | Pon la foto en `public/img/` primero |
| Agregar una categoría de filtro | `src/data/proyectos.ts` → `categorias` | Los chips se generan solos |
| Cambiar el verde de la marca | `src/styles/global.css` → `--color-primary` | Un solo lugar, todo el sitio |
| Cambiar una tipografía | `src/styles/global.css` → `--font-*` | Actualiza también el `<link>` en `Layout.astro` |
| Reordenar el menú | `src/data/site.ts` → `nav` | El orden aquí es el orden en menú y footer |
| Cambiar textos de una sección | la página en `src/pages/` | Los títulos y párrafos largos viven ahí |
| Agregar una página nueva | crea `src/pages/nombre.astro` | La URL es `/nombre`, automático |

### Agregar un proyecto al portafolio (ejemplo completo)

1. Guarda la foto en `public/img/proyecto-jardin-lopez.jpg` (~1000 px de ancho).
2. Agrega en `src/data/proyectos.ts`:

```ts
{
  titulo: "Jardín Residencia López",
  descripcion: "Rediseño integral con especies nativas de bajo consumo de agua.",
  categoria: "Mediterráneo",
  imagen: "/img/proyecto-jardin-lopez.jpg",
  alt: "Jardín con especies nativas y sendero de piedra",
},
```

Listo. La galería, el filtro y el botón "Cargar más" se ajustan solos.

### Agregar un icono nuevo

Los iconos son de [Material Symbols](https://fonts.google.com/icons). Para que se
descarguen sólo los necesarios, la lista está en `src/data/site.ts` → `iconos`.

1. Agrega el nombre del icono a ese arreglo.
2. Úsalo: `<span class="material-symbols-outlined">nombre_del_icono</span>`
   (agrega la clase `icon-filled` si lo quieres relleno).

Si te olvidas del paso 1, el icono se ve como texto.

---

## Pendientes con el cliente

Están marcados con `⚠️` en `src/data/site.ts`:

- [ ] **Número de WhatsApp real** — ahora es `5210000000000`, un placeholder.
      Los botones no funcionan hasta que se reemplace.
- [ ] **Correo de contacto** y teléfono fijo.
- [ ] **URLs de Facebook e Instagram**.
- [ ] **Fotos reales.** Las 12 imágenes en `public/img/` son las que generó
      Stitch con IA: sirven de placeholder, pero no son jardines del cliente.
- [ ] **Confirmar la paleta.** `DESIGN.md` describe la marca con unos hex
      (primary `#10B981`) y Stitch implementó otros (`#006c49`). El sitio usa los
      de Stitch, que son los de los screenshots. Ver el comentario en
      `src/styles/global.css`.
- [ ] **Textos legales** si aplican (aviso de privacidad).

---

## Formularios

El formulario de `/contacto` **no manda correos** — al enviarlo abre WhatsApp con
los datos ya escritos en el mensaje. Es lo que funciona en un sitio estático sin
servidor, y encaja con el botón "Agendar visita por WhatsApp".

Si el cliente pide recibirlos por correo, las opciones sin montar backend son
[Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/manage/forms/setup/)
o [Web3Forms](https://web3forms.com): se cambia el `<form>` para que apunte a su
endpoint y se quita el handler de `submit` en `src/pages/contacto.astro`.

---

## Publicar

`npm run build` deja el sitio listo en `dist/` — son archivos estáticos, se
pueden subir a cualquier hosting.

Lo más simple es conectar el repositorio a [Netlify](https://netlify.com) o
[Vercel](https://vercel.com) (plan gratis suficiente para este sitio). Detectan
Astro solo; la configuración es `build: npm run build`, `publish: dist`.

También sirve arrastrar la carpeta `dist/` a Netlify Drop, sin repositorio.

---

## Notas técnicas

- **Sin CDN de Tailwind.** El original de Stitch cargaba Tailwind desde
  `cdn.tailwindcss.com`, que no es para producción. Ahora se compila localmente y
  sólo se incluyen las clases que realmente se usan (~39 KB).
- **Nav y footer viven en un solo lugar.** En el export estaban duplicados en las
  4 páginas y ya habían divergido entre sí.
- **`@source not "../../_stitch-original"`** en `global.css` evita que Tailwind
  escanee los HTML viejos y genere CSS muerto.
- **Las fuentes vienen de Google Fonts.** Si el cliente necesita que el sitio
  funcione sin internet o quiere máxima velocidad, se pueden autoalojar con
  [`astro-font`](https://www.npmjs.com/package/astro-font) o descargándolas a `public/`.
