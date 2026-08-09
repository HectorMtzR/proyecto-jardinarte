/**
 * Servicios que se muestran en /servicios.
 *
 * Agregar un servicio = agregar un objeto a este arreglo. La página genera
 * las tarjetas automáticamente, no hay que copiar markup.
 *
 * `icono`  → nombre de Material Symbols (agrégalo también a `iconos` en site.ts)
 * `imagen` → ruta dentro de /public
 * `alt`    → texto alternativo real, para accesibilidad y SEO
 */

export interface Servicio {
  titulo: string;
  descripcion: string;
  icono: string;
  imagen: string;
  alt: string;
  cta: string;
  href: string;
}

export const servicios: Servicio[] = [
  {
    titulo: "Diseño",
    descripcion:
      "Planificación espacial personalizada. No creamos simples jardines, diseñamos paisajes emocionales que resuenan con tu estilo de vida. Cada planta y sendero se elige para aportar armonía y serenidad a tu entorno diario.",
    icono: "architecture",
    imagen: "/img/servicio-diseno.jpg",
    alt: "Jardín residencial moderno con helechos, senderos de concreto y una fuente de agua serena",
    cta: "Descubrir más",
    href: "/contacto",
  },
  {
    titulo: "Instalación",
    descripcion:
      "Ejecución profesional impecable. Transformamos los planos en realidad con precisión técnica y un profundo respeto por la naturaleza. Nuestro equipo experto asegura que cada elemento se establezca con las mejores prácticas agronómicas.",
    icono: "yard",
    imagen: "/img/servicio-instalacion.jpg",
    alt: "Jardineros profesionales plantando árboles maduros y arbustos en un espacio exterior recién terraceado",
    cta: "Ver proceso",
    href: "/contacto",
  },
  {
    titulo: "Mantenimiento y Limpieza",
    descripcion:
      "Manteniendo la belleza viva. Un jardín es un organismo vivo que requiere cuidado constante. Ofrecemos programas de mantenimiento personalizados para asegurar que tu espacio exterior siga floreciendo y evolucionando maravillosamente temporada tras temporada.",
    icono: "eco",
    imagen: "/img/servicio-mantenimiento.jpg",
    alt: "Manos podando con cuidado una planta verde y saludable en un jardín iluminado por el sol",
    cta: "Planes de cuidado",
    href: "/contacto",
  },
];
