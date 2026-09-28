/**
 * Convierte las fotos originales del cliente a WebP listos para web.
 *
 * Cuándo correrlo: cada vez que lleguen fotos nuevas o cambie el reparto de
 * imágenes del sitio. Sobrescribe lo que haya en public/img/.
 *
 *     node scripts/optimizar-fotos.mjs
 *
 * Los JPEG originales viven en assets/jardines/ y NO se tocan: son el respaldo.
 * assets/ no se publica, sólo public/ termina en el sitio.
 *
 * Cada entrada del MANIFIESTO dice de qué foto sale, con qué nombre se publica,
 * en qué proporción se recorta y a qué anchos. Al terminar, el script imprime el
 * ancho y alto reales de cada archivo para copiarlos a src/data/proyectos.ts y
 * src/data/servicios.ts (los atributos width/height evitan saltos de maquetación).
 *
 * Proporciones:
 *   "16:9"  fondos a sangre completa (hero, fondos de sección)
 *   "3:2"   tarjetas de servicio y la tarjeta grande de inicio
 *   null    sin recorte: conserva la proporción original. Lo usa la galería
 *           masonry, que necesita alturas distintas para no verse como rejilla.
 */

import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ORIGEN = "assets/jardines";
const DESTINO = "public/img";

/**
 * Calidad WebP por defecto. 80 es el punto donde deja de notarse la pérdida en
 * fotos de jardín (mucho follaje = mucho detalle fino).
 * Una entrada puede bajarla con `calidad`: las imágenes que se dibujan detrás de
 * una capa de opacidad no necesitan detalle y sí pesan igual.
 */
const CALIDAD = 80;

const MANIFIESTO = [
  // ----------------------------------------------------------------- FONDOS
  // Van como background-image en CSS, así que se publica un solo ancho grande.
  // El hero lleva el velo encima, así que aguanta calidad 66 sin que se note.
  { origen: "20240209_181438.jpg", nombre: "inicio-hero", proporcion: "16:9", anchos: [1920], calidad: 66 },
  // Estos dos se dibujan al 10% y 20% de opacidad: son textura, no fotografía.
  { origen: "20250208_145340-EDIT.jpg", nombre: "portafolio-fondo", proporcion: "16:9", anchos: [1200], calidad: 40 },
  { origen: "20211109_174558.jpg", nombre: "contacto-fondo-pasto", proporcion: "16:9", anchos: [1400], calidad: 48 },

  // ------------------------------------------------- TARJETAS (inicio + servicios)
  // Dos anchos para srcset: 800 cubre móvil, 1600 cubre escritorio a 2x.
  { origen: "20210708_121321.jpg", nombre: "inicio-espacios-que-respiran", proporcion: "3:2", anchos: [800, 1600] },
  { origen: "20220521_152020.jpg", nombre: "servicio-diseno", proporcion: "3:2", anchos: [800, 1600] },
  { origen: "20230728_111334.jpg", nombre: "servicio-instalacion", proporcion: "3:2", anchos: [800, 1600] },
  { origen: "20250505_111430.jpg", nombre: "servicio-mantenimiento", proporcion: "3:2", anchos: [800, 1600], calidad: 74 },

  // ---------------------------------------------------------------- GALERÍA
  // Sin recorte. Las columnas del masonry miden ~380 px en escritorio y el ancho
  // completo en móvil, así que 600/1200 cubre ambos casos a 2x.
  { origen: "20210801_123724.jpg", nombre: "proyecto-parterre-geometrico", proporcion: null, anchos: [600, 1200] },
  { origen: "20220805_133908.jpg", nombre: "proyecto-pasillo-suculentas", proporcion: null, anchos: [600, 1200] },
  { origen: "20221005_162107.jpg", nombre: "proyecto-patio-minimalista", proporcion: null, anchos: [600, 1200] },
  { origen: "20240209_181438.jpg", nombre: "proyecto-huellas-roca", proporcion: null, anchos: [600, 1200] },
  { origen: "20220308_141106.jpg", nombre: "proyecto-patio-bambu", proporcion: null, anchos: [600, 1200] },
  { origen: "20220708_172854.jpg", nombre: "proyecto-pasto-alberca", proporcion: null, anchos: [600, 1200] },
  { origen: "20250208_145340-EDIT.jpg", nombre: "proyecto-renovacion-amplia", proporcion: null, anchos: [600, 1200] },
  { origen: "20221008_144004.jpg", nombre: "proyecto-tapete-grava", proporcion: null, anchos: [600, 1200] },
  { origen: "20220428_160506.jpg", nombre: "proyecto-muro-cactus", proporcion: null, anchos: [600, 1200] },
  { origen: "20230309_160052.jpg", nombre: "proyecto-cactus-barro", proporcion: null, anchos: [600, 1200] },
  { origen: "20211122_145242.jpg", nombre: "proyecto-patio-cactaceas", proporcion: null, anchos: [600, 1200] },
  { origen: "20221005_164715.jpg", nombre: "proyecto-anturios-interior", proporcion: null, anchos: [600, 1200] },
  // Original de 1:2.16. Sin recortar ocuparía media columna del masonry ella
  // sola; a 3:4 se queda con la palma y el macizo, que es lo que importa.
  { origen: "20240510_094720.jpg", nombre: "proyecto-palma-bano", proporcion: "3:4", anchos: [600, 1200] },
  { origen: "20240115_171410.jpg", nombre: "proyecto-macetas-vestibulo", proporcion: null, anchos: [600, 1200] },
  // Estas dos son capturas de pantalla (~1080 px de origen): sólo alcanzan para
  // la galería, no para un fondo a sangre. No las asciendas a hero.
  { origen: "Screenshot_20210221-232237_Facebook.jpg", nombre: "proyecto-bordura-tricolor", proporcion: null, anchos: [600, 1080] },
  { origen: "Screenshot_20210221-232821_Facebook.jpg", nombre: "proyecto-bordura-sansevierias", proporcion: null, anchos: [600, 1080] },
];

const PROPORCIONES = { "16:9": 16 / 9, "3:2": 3 / 2, "3:4": 3 / 4 };

fs.mkdirSync(DESTINO, { recursive: true });

const resumen = [];
let totalBytes = 0;

for (const entrada of MANIFIESTO) {
  const rutaOrigen = path.join(ORIGEN, entrada.origen);
  if (!fs.existsSync(rutaOrigen)) {
    console.error(`  ✗ falta ${rutaOrigen}`);
    process.exitCode = 1;
    continue;
  }

  // .rotate() sin argumentos aplica la orientación EXIF. Varias fotos vienen
  // marcadas como giradas (las tomadas en vertical con el teléfono); sin esto
  // se publicarían acostadas.
  const base = sharp(rutaOrigen).rotate();
  const meta = await base.metadata();

  // Con EXIF 5-8 el ancho y alto declarados vienen intercambiados.
  const girada = (meta.orientation ?? 1) >= 5;
  const anchoReal = girada ? meta.height : meta.width;
  const altoReal = girada ? meta.width : meta.height;

  const razon = entrada.proporcion ? PROPORCIONES[entrada.proporcion] : anchoReal / altoReal;

  for (const ancho of entrada.anchos) {
    const alto = Math.round(ancho / razon);
    const sufijo = entrada.anchos.length > 1 ? `-${ancho}` : "";
    const salida = path.join(DESTINO, `${entrada.nombre}${sufijo}.webp`);

    await sharp(rutaOrigen)
      .rotate()
      .resize({ width: ancho, height: alto, fit: "cover", position: entrada.posicion ?? "centre" })
      .webp({ quality: entrada.calidad ?? CALIDAD, effort: 5 })
      .toFile(salida);

    const bytes = fs.statSync(salida).size;
    totalBytes += bytes;

    // Sólo interesa anotar las dimensiones del ancho mayor: es el que se pone
    // en los atributos width/height del <img>.
    if (ancho === Math.max(...entrada.anchos)) {
      resumen.push({ nombre: entrada.nombre, ancho, alto, origen: entrada.origen });
    }

    console.log(`  ✓ ${path.basename(salida).padEnd(42)} ${ancho}×${alto}  ${(bytes / 1024).toFixed(0)} KB`);
  }
}

console.log("\n--- width/height para src/data/ ---");
for (const r of resumen) {
  console.log(`  ${r.nombre.padEnd(34)} ancho: ${r.ancho}, alto: ${r.alto}`);
}
console.log(`\nTotal publicado: ${(totalBytes / 1024 / 1024).toFixed(2)} MB en ${MANIFIESTO.length} fotos.`);
