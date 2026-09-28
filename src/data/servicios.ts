/**
 * Servicios que se muestran en /servicios.
 *
 * Agregar un servicio = agregar un objeto a este arreglo. La página genera
 * las tarjetas automáticamente, no hay que copiar markup.
 *
 * `icono`  → nombre de Material Symbols (agrégalo también a `iconos` en site.ts)
 * `imagen` → nombre base dentro de /img, SIN sufijo de ancho ni extensión.
 *            La página arma el srcset con -800.webp y -1600.webp.
 * `alt`    → texto alternativo real, para accesibilidad y SEO
 *
 * Las tres fotos son trabajo real del cliente, optimizadas por
 * scripts/optimizar-fotos.mjs desde assets/jardines/.
 */

export interface Servicio {
  titulo: string;
  descripcion: string;
  icono: string;
  /** Base del archivo en /img (sin `-800.webp` / `-1600.webp`). */
  imagen: string;
  alt: string;
  cta: string;
  href: string;
}

/** Dimensiones del WebP grande de las tarjetas de servicio. Todas comparten recorte 3:2. */
export const imagenServicio = { ancho: 1600, alto: 1067 } as const;

export const servicios: Servicio[] = [
  {
    titulo: "Diseño",
    descripcion:
      "Planificación espacial personalizada. No creamos simples jardines, diseñamos paisajes emocionales que resuenan con tu estilo de vida. Cada planta y sendero se elige para aportar armonía y serenidad a tu entorno diario.",
    icono: "architecture",
    imagen: "servicio-diseno",
    alt: "Jardín con cascada de roca volcánica y estanque, rodeado de pasto y macetas con flores frente a un muro rojo",
    cta: "Descubrir más",
    href: "/contacto",
  },
  {
    titulo: "Instalación",
    descripcion:
      "Ejecución profesional impecable. Transformamos los planos en realidad con precisión técnica y un profundo respeto por la naturaleza. Nuestro equipo experto asegura que cada elemento se establezca con las mejores prácticas agronómicas.",
    icono: "yard",
    imagen: "servicio-instalacion",
    // El acervo del cliente no tiene fotos del equipo trabajando, así que esta
    // tarjeta muestra el resultado de una instalación, no el proceso.
    alt: "Patio recién entregado con pasto nuevo instalado en forma de rombo, dos palmas jóvenes y borduras de plantas a los costados",
    cta: "Ver proceso",
    href: "/contacto",
  },
  {
    titulo: "Mantenimiento y Limpieza",
    descripcion:
      "Manteniendo la belleza viva. Un jardín es un organismo vivo que requiere cuidado constante. Ofrecemos programas de mantenimiento personalizados para asegurar que tu espacio exterior siga floreciendo y evolucionando maravillosamente temporada tras temporada.",
    icono: "eco",
    imagen: "servicio-mantenimiento",
    alt: "Jardín en mantenimiento con macizos de plantas ornamentales floreadas, pasto parejo y una palma junto a la pérgola de la casa",
    cta: "Planes de cuidado",
    href: "/contacto",
  },
];
