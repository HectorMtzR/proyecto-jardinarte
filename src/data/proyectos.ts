/**
 * Proyectos de la galería /portafolio.
 *
 * Todas las fotos son trabajo real del cliente. Las procesa
 * scripts/optimizar-fotos.mjs desde assets/jardines/ y las publica en
 * public/img/ como WebP en dos anchos (600 y 1200, o 600 y 1080 en las que
 * vienen de captura de pantalla).
 *
 * Para agregar un proyecto:
 *   1. Pon la foto en assets/jardines/
 *   2. Agrégala al MANIFIESTO de scripts/optimizar-fotos.mjs y corre el script
 *   3. Agrega un objeto aquí con su categoría y las medidas que imprimió
 * La galería masonry y los filtros se actualizan solos.
 *
 * `imagen`  nombre base en /img, sin sufijo de ancho ni extensión
 * `ancho`/`alto`  medidas del WebP grande. Van a los atributos width/height del
 *                 <img> para que el navegador reserve el espacio y la galería no
 *                 dé saltos mientras cargan las fotos.
 * `anchoMax`  el ancho mayor disponible: 1200 normalmente, 1080 en las capturas.
 *
 * `categoria` debe ser una de las definidas en `categorias` (abajo).
 */

/**
 * Las categorías describen lo que la empresa hace de verdad. Antes eran
 * "Mediterráneo / Minimalista / Mantenimiento", que venían del moodboard de
 * Stitch y no correspondían a ningún trabajo real.
 */
export const categorias = [
  "Todos",
  "Diseño",
  "Instalación de pasto",
  "Xerojardín",
  "Macetas e interiores",
  "Mantenimiento",
] as const;

export type Categoria = (typeof categorias)[number];

export interface Proyecto {
  titulo: string;
  descripcion: string;
  categoria: Exclude<Categoria, "Todos">;
  /** Base del archivo en /img (sin `-600.webp` / `-1200.webp`). */
  imagen: string;
  /** Ancho mayor publicado: 1200, o 1080 en las fotos que vienen de captura. */
  anchoMax: 1080 | 1200;
  ancho: number;
  alto: number;
  alt: string;
}

/**
 * El orden es el orden de la galería. Los seis primeros son los que se ven sin
 * pulsar "Cargar más", así que están repartidos entre categorías a propósito.
 */
export const proyectos: Proyecto[] = [
  {
    titulo: "Jardín de huellas y roca",
    descripcion:
      "Intervención completa: huellas de piedra sobre pasto, borduras de roca y macizos de follaje de color que cambian con la temporada.",
    categoria: "Diseño",
    imagen: "proyecto-huellas-roca",
    anchoMax: 1200,
    ancho: 1200,
    alto: 554,
    alt: "Jardín interior con pasto, huellas de piedra que cruzan el césped, borduras de roca y macizos de plantas de follaje rojo y verde junto a una escalera de caracol",
  },
  {
    titulo: "Patio de bambú",
    descripcion:
      "Instalación de pasto en un patio nuevo, con una pantalla de bambú que da privacidad sin cerrar la vista.",
    categoria: "Instalación de pasto",
    imagen: "proyecto-patio-bambu",
    anchoMax: 1200,
    ancho: 1200,
    alto: 675,
    alt: "Patio moderno con pasto recién instalado, una hilera de bambú contra el muro blanco, una palma joven y el borde de una alberca",
  },
  {
    titulo: "Tapete de grava y agaves",
    descripcion:
      "Jardín de bajo consumo de agua: grava negra y blanca en damero, agaves y cactus columnares. Cero riego, todo carácter.",
    categoria: "Xerojardín",
    imagen: "proyecto-tapete-grava",
    anchoMax: 1200,
    ancho: 1200,
    alto: 900,
    alt: "Jardín de piedra con grava negra y blanca dispuesta en damero, agaves, cactus columnares y un árbol al centro",
  },
  {
    titulo: "Parterre geométrico",
    descripcion:
      "Setos recortados que dibujan una figura sobre el pasto, con grava blanca y corteza roja marcando el recorrido.",
    categoria: "Diseño",
    imagen: "proyecto-parterre-geometrico",
    anchoMax: 1200,
    ancho: 1200,
    alto: 675,
    alt: "Jardín con setos bajos recortados que forman una figura geométrica sobre el pasto, rellenos de grava blanca y corteza roja",
  },
  {
    titulo: "Renovación de jardín amplio",
    descripcion:
      "Recuperación integral de un jardín grande: pasto nuevo, camas de corteza y rescate del arbolado existente.",
    categoria: "Instalación de pasto",
    imagen: "proyecto-renovacion-amplia",
    anchoMax: 1200,
    ancho: 1200,
    alto: 895,
    alt: "Jardín amplio recién renovado con pasto nuevo, camas curvas de corteza roja y árboles adultos frente a una casa rústica",
  },
  {
    titulo: "Patio de cactáceas",
    descripcion:
      "Composición de cactus y suculentas en macetas de barro sobre grava volcánica, para un patio techado sin luz directa.",
    categoria: "Macetas e interiores",
    imagen: "proyecto-patio-cactaceas",
    anchoMax: 1200,
    ancho: 1200,
    alto: 675,
    alt: "Patio interior con muros ocre, cactus columnares y suculentas en macetas de barro y cerámica dorada sobre un lecho de grava negra",
  },
  {
    titulo: "Pasillo de suculentas",
    descripcion:
      "Un pasillo angosto convertido en recorrido: grava blanca, cuencos de barro con suculentas y un muro de piedra bola.",
    categoria: "Diseño",
    imagen: "proyecto-pasillo-suculentas",
    anchoMax: 1200,
    ancho: 1200,
    alto: 1600,
    alt: "Pasillo lateral con piso de grava blanca, cuencos de barro plantados con suculentas, un muro de piedra bola con macetas colgantes y una cícada en maceta",
  },
  {
    titulo: "Muro de cactus",
    descripcion:
      "Xerojardín frente a un muro de tabique: cactus columnares sobre grava negra y tepetate, con agaves de remate.",
    categoria: "Xerojardín",
    imagen: "proyecto-muro-cactus",
    anchoMax: 1200,
    ancho: 1200,
    alto: 675,
    alt: "Franja de jardín con cactus columnares plantados sobre grava negra y grava clara, frente a un muro de tabique rojo",
  },
  {
    titulo: "Pasto junto a la alberca",
    descripcion:
      "Instalación de pasto en el perímetro de una alberca, con una bordura lineal que acompaña el muro.",
    categoria: "Instalación de pasto",
    imagen: "proyecto-pasto-alberca",
    anchoMax: 1200,
    ancho: 1200,
    alto: 528,
    alt: "Jardín con pasto nuevo junto a una alberca, una bordura de plantas al pie de un muro ocre y un árbol frutal joven",
  },
  {
    titulo: "Anturios de interior",
    descripcion:
      "Vegetación de interior bajo la escalera: anturios, lirio de paz y sansevieria en macetas negras de gran formato.",
    categoria: "Macetas e interiores",
    imagen: "proyecto-anturios-interior",
    anchoMax: 1200,
    ancho: 1200,
    alto: 1600,
    alt: "Rincón interior bajo una escalera con macetas negras grandes plantadas con anturios rojos, un lirio de paz en flor y una sansevieria",
  },
  {
    titulo: "Patio minimalista",
    descripcion:
      "Un solo árbol, grava y luz. Cuando el espacio es estrecho, el jardín se resuelve quitando, no agregando.",
    categoria: "Diseño",
    imagen: "proyecto-patio-minimalista",
    anchoMax: 1200,
    ancho: 1200,
    alto: 1600,
    alt: "Patio interior minimalista de muros blancos con un árbol esbelto plantado sobre grava clara y un círculo de grava negra",
  },
  {
    titulo: "Cactus en barro",
    descripcion:
      "Alineación de cactus columnares en macetas de barro sobre cama de corteza, para una fachada comercial.",
    categoria: "Xerojardín",
    imagen: "proyecto-cactus-barro",
    anchoMax: 1200,
    ancho: 1200,
    alto: 676,
    alt: "Hilera de cactus columnares en macetas de barro alineadas sobre una cama de corteza roja, junto a la banqueta de una fachada",
  },
  {
    titulo: "Verde en el interior",
    descripcion:
      "Palma areca y un macizo de follaje tropical integrados a la obra, no colocados encima de ella.",
    categoria: "Macetas e interiores",
    imagen: "proyecto-palma-bano",
    anchoMax: 1200,
    ancho: 1200,
    alto: 1600,
    alt: "Interior con muro de madera donde una palma areca crece detrás de un lavabo, sobre un macizo de plantas tropicales de follaje verde y rojo",
  },
  {
    titulo: "Bordura tricolor",
    descripcion:
      "Mantenimiento de una bordura de tres colores: el recorte constante es lo que sostiene el dibujo.",
    categoria: "Mantenimiento",
    imagen: "proyecto-bordura-tricolor",
    anchoMax: 1080,
    ancho: 1080,
    alto: 812,
    alt: "Bordura de setos recortados en tres tonos —verde, amarillo y morado— siguiendo el contorno del pasto contra un muro blanco",
  },
  {
    titulo: "Macetas de vestíbulo",
    descripcion:
      "Composiciones en maceta de barro para un vestíbulo: altura, textura y color en un espacio sin tierra.",
    categoria: "Macetas e interiores",
    imagen: "proyecto-macetas-vestibulo",
    anchoMax: 1200,
    ancho: 1200,
    alto: 554,
    alt: "Cinco macetas de barro alineadas en un vestíbulo, plantadas con sansevierias altas y follaje bajo de colores",
  },
  {
    titulo: "Bordura de sansevierias",
    descripcion:
      "Franja lineal de sansevierias y coleos al pie de un muro, mantenida para que el contraste no se pierda.",
    categoria: "Mantenimiento",
    imagen: "proyecto-bordura-sansevierias",
    anchoMax: 1080,
    ancho: 1080,
    alto: 810,
    alt: "Bordura lineal de sansevierias y coleos morados al pie de un muro blanco, con pasto podado al frente",
  },
];
