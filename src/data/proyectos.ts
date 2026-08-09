/**
 * Proyectos de la galería /portafolio.
 *
 * Para agregar un proyecto del cliente:
 *   1. Pon la foto en public/img/ (recomendado: JPG, ~1000px de ancho)
 *   2. Agrega un objeto aquí con su categoría
 * La galería masonry y los filtros se actualizan solos.
 *
 * `categoria` debe ser una de las definidas en `categorias` (abajo).
 */

export const categorias = [
  "Todos",
  "Mediterráneo",
  "Minimalista",
  "Mantenimiento",
] as const;

export type Categoria = (typeof categorias)[number];

export interface Proyecto {
  titulo: string;
  descripcion: string;
  categoria: Exclude<Categoria, "Todos">;
  imagen: string;
  alt: string;
}

export const proyectos: Proyecto[] = [
  {
    titulo: "Senderos de Lavanda",
    descripcion:
      "Intervención completa y diseño de paisajismo resistente a sequías.",
    categoria: "Mediterráneo",
    imagen: "/img/proyecto-senderos-lavanda.jpg",
    alt: "Sendero de jardín mediterráneo bordeado de arbustos de lavanda y olivos jóvenes",
  },
  {
    titulo: "Patio Zen Moderno",
    descripcion:
      "Rediseño de espacio interior para meditación, enfocándose en texturas y geometría orgánica.",
    categoria: "Minimalista",
    imagen: "/img/proyecto-patio-zen.jpg",
    alt: "Patio minimalista con banca de concreto, piedras de río y un arce japonés",
  },
  {
    titulo: "Renovación Verde",
    descripcion:
      "Recuperación integral de césped y establecimiento de borduras florales.",
    categoria: "Mantenimiento",
    imagen: "/img/proyecto-renovacion-verde.jpg",
    alt: "Césped renovado con borduras herbáceas recortadas y una pérgola de madera",
  },
  {
    titulo: "Respiración Vertical",
    descripcion:
      "Instalación de jardín vertical en terraza urbana para maximizar el contacto natural.",
    categoria: "Minimalista",
    imagen: "/img/proyecto-muro-verde.jpg",
    alt: "Muro verde vertical densamente poblado de helechos, musgos y enredaderas",
  },
  {
    titulo: "Cuidado Estacional",
    descripcion:
      "Servicios de mantenimiento premium para asegurar la vitalidad continua del ecosistema.",
    categoria: "Mantenimiento",
    imagen: "/img/proyecto-cuidado-estacional.jpg",
    alt: "Manos de un jardinero profesional podando un arbusto florido con tijeras",
  },
];
