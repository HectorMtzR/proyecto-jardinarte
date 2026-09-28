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
| `npm run preview:cf` | Sirve `dist/` con Cloudflare, igual que en producción |
| `npm run deploy` | Build + publica en Cloudflare a mano |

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
   ├─ contacto.astro      → /contacto
   └─ 404.astro           → cualquier URL que no exista

public/img/               ← fotos ya optimizadas en WebP (se sirven desde /img/...)
assets/jardines/          ← fotos originales del cliente (JPEG de cámara, NO se publican)
scripts/optimizar-fotos.mjs ← convierte assets/jardines/ → public/img/
public/_headers           ← cabeceras de seguridad y caché (Cloudflare)
wrangler.jsonc            ← despliegue en Cloudflare Workers
DESIGN.md                 ← sistema de diseño: la intención detrás de cada decisión
```

### Tabla rápida: el cliente pide → tú editas

| El cliente pide… | Archivo | Nota |
|---|---|---|
| Cambiar el número de WhatsApp | `src/data/site.ts` → `whatsapp.numero` | Se actualiza en los 6 botones del sitio |
| Cambiar el precio del pasto | `src/data/site.ts` → `cotizador.costoPorM2` | Cambia el cálculo y el texto "Basado en $X por m²" |
| Agregar/quitar redes sociales | `src/data/site.ts` → `redes` | Si está vacío `""`, el icono no aparece |
| Agregar un servicio | `src/data/servicios.ts` | La tarjeta se genera sola |
| Agregar un proyecto al portafolio | `src/data/proyectos.ts` | Primero pasa la foto por `scripts/optimizar-fotos.mjs` |
| Agregar una categoría de filtro | `src/data/proyectos.ts` → `categorias` | Los chips se generan solos |
| Cambiar el verde de la marca | `src/styles/global.css` → `--color-primary` | Un solo lugar, todo el sitio |
| Reemplazar una foto del sitio | `scripts/optimizar-fotos.mjs` → `MANIFIESTO` | Corre el script y actualiza las medidas en `src/data/` |
| Cambiar una tipografía | `src/styles/global.css` → `--font-*` | Actualiza también el `<link>` en `Layout.astro` |
| Reordenar el menú | `src/data/site.ts` → `nav` | El orden aquí es el orden en menú y footer |
| Cambiar textos de una sección | la página en `src/pages/` | Los títulos y párrafos largos viven ahí |
| Agregar una página nueva | crea `src/pages/nombre.astro` | La URL es `/nombre`, automático |

### Agregar un proyecto al portafolio (ejemplo completo)

Las fotos NO se ponen a mano en `public/img/`: se pasan por el optimizador, que
las convierte a WebP en dos anchos y respeta la orientación EXIF (varias fotos de
teléfono vienen marcadas como giradas y sin eso se publican acostadas).

1. Guarda el JPEG original en `assets/jardines/jardin-lopez.jpg`.
2. Agrégalo al `MANIFIESTO` de `scripts/optimizar-fotos.mjs`:

```js
{ origen: "jardin-lopez.jpg", nombre: "proyecto-jardin-lopez", proporcion: null, anchos: [600, 1200] },
```

3. Corre `node scripts/optimizar-fotos.mjs`. Al final imprime el ancho y alto de
   cada archivo generado.
4. Agrega en `src/data/proyectos.ts`, copiando esas medidas:

```ts
{
  titulo: "Jardín Residencia López",
  descripcion: "Rediseño integral con especies nativas de bajo consumo de agua.",
  categoria: "Diseño",
  imagen: "proyecto-jardin-lopez",
  anchoMax: 1200,
  ancho: 1200,
  alto: 900,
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
- [ ] **Más fotos de mantenimiento.** La categoría "Mantenimiento" del portafolio
      sólo tiene dos entradas, y las dos vienen de capturas de pantalla de
      Facebook (~1080 px). Alcanzan para la galería, pero no para un hero ni un
      fondo. Convendría pedir fotos de cámara de trabajos de mantenimiento.
- [ ] **Fotos del equipo trabajando.** No hay ninguna en el acervo, así que la
      tarjeta "Instalación" de `/servicios` muestra el resultado y no el proceso.
- [ ] **Fotos de antes y después.** No hay pares en el acervo actual.
- [ ] **Dominio final.** Se configura con la variable `SITE_URL` en el panel de
      Cloudflare, sin tocar código (ver "Publicar"). Mientras no esté puesta, el
      sitio asume `jardinarte.mx` y la miniatura al compartir por WhatsApp no
      cargará.
- [ ] **Logo en vectorial (SVG o AI/EPS).** El PNG actual (491×520) funciona,
      pero un SVG se vería nítido a cualquier tamaño y pesaría ~10× menos.
- [ ] **Textos legales** si aplican (aviso de privacidad).

---

## Logo

El archivo oficial es `public/logo-jardin-arte.png` (491×520, con transparencia).
Es casi cuadrado y trae el tagline en negro en el 5% inferior, lo que obliga a
usar variantes distintas según el tamaño:

| Archivo | Qué es | Dónde se usa |
|---|---|---|
| `logo-jardin-arte.png` | Original intacto, con tagline | Tamaños grandes (≥200 px) |
| `logo-marca.png` | Sólo el bloque verde, sin tagline | Nav y footer |
| `favicon.png` | 32×32 | Pestaña del navegador |
| `apple-touch-icon.png` | 180×180 | Icono al guardar en iOS |
| `og-image.png` | 1200×630 | Miniatura al compartir el enlace |

**Por qué el nav no usa el logo completo:** a 64 px de alto, el tagline del PNG
mediría ~6 px, ilegible. En el footer se resuelve distinto: se muestra el bloque
verde y el tagline va como **texto real** en Jost bold con `tracking`, que se lee
nítido a cualquier tamaño. El texto sale de `site.tagline`.

Todo se usa a través de `src/components/Logo.astro`:

```astro
<Logo variante="marca" class="h-16 w-auto" decorativo />
```

**Si llega el logo en SVG** (recomendado), reemplaza el `<img>` de `Logo.astro`
por el SVG inline y ya: nav, footer, y cualquier otro lugar quedan actualizados.

**Si cambia el PNG oficial**, reemplaza `public/logo-jardin-arte.png` y regenera
las variantes:

```bash
pip install pillow
python scripts/generar-variantes-logo.py
```

Si el logo nuevo tiene otras proporciones, ajusta `FIN_BLOQUE_VERDE` dentro del
script (es la última fila que todavía es verde, antes del tagline negro).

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

El sitio se despliega en **Cloudflare Workers** desde el repositorio de GitHub:
cada `git push` a `main` reconstruye y publica el sitio solo.

Es un sitio 100% estático, así que no hay código de servidor: Cloudflare sólo
sirve los archivos de `dist/` desde su red. La configuración vive en
`wrangler.jsonc`.

### Conectar el repositorio (una sola vez)

1. Sube el repositorio a GitHub.
2. En el [panel de Cloudflare](https://dash.cloudflare.com) →
   **Compute (Workers)** → **Create** → pestaña **Import a repository**.
3. Autoriza GitHub y elige este repositorio.
4. Configura el build:

   | Campo | Valor |
   |---|---|
   | **Worker name** | `jardin-arte` — debe ser idéntico al `name` de `wrangler.jsonc` |
   | **Build command** | `npm run build` |
   | **Deploy command** | `npx wrangler deploy` |
   | **Root directory** | *(vacío)* |
   | **Branch** | `main` |

5. En **Settings → Build → Variables and Secrets**, agrega la variable
   `SITE_URL` con la URL real del sitio (ver abajo).
6. **Create and deploy.**

A partir de ahí, cada push a `main` publica. Los pushes a otras ramas generan
una *preview* con URL propia, sin tocar producción.

### La variable `SITE_URL`

`astro.config.mjs` lee `SITE_URL` para armar las URLs absolutas del `og:image`
(la miniatura que se ve al compartir el enlace por WhatsApp o Facebook). Si no
está definida, usa `https://jardinarte.mx`, que hoy **no existe**.

Mientras no haya dominio propio, ponla con la URL que Cloudflare asigna:

```
SITE_URL = https://jardin-arte.<tu-subdominio>.workers.dev
```

Cuando el cliente compre el dominio, se cambia esa variable (y se conecta el
dominio en **Settings → Domains & Routes → Add custom domain**). No hay que
tocar código.

### Desplegar a mano

Sirve para probar sin pasar por GitHub:

```bash
npx wrangler login    # sólo la primera vez
npm run deploy        # build + publicar
```

Y para ver el sitio exactamente como lo servirá Cloudflare (con las cabeceras
de `public/_headers` y la página 404 real):

```bash
npm run preview:cf
```

### Archivos que intervienen

| Archivo | Para qué |
|---|---|
| `wrangler.jsonc` | Nombre del Worker, carpeta de assets, manejo de 404 |
| `public/_headers` | Cabeceras de seguridad y caché (se copia a `dist/`) |
| `.node-version` | Versión de Node que usa el build de Cloudflare |
| `src/pages/404.astro` | La página que se ve en una URL inexistente |

### Otros hostings

El `dist/` son archivos estáticos: también funciona en
[Netlify](https://netlify.com) o [Vercel](https://vercel.com) con
`build: npm run build`, `publish: dist`. Nada de lo anterior estorba.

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
