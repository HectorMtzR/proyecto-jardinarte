/**
 * Datos globales del sitio.
 *
 * Aquí vive el contenido que el cliente suele querer cambiar: nombre, teléfono,
 * redes sociales, precios del cotizador y textos de cada sección.
 * Edita este archivo antes de tocar el markup de las páginas.
 */

export const site = {
  nombre: "Jardín Arte",
  /** El tagline del logotipo. En el pie de página se dibuja como texto real
   *  (en Jost, el equivalente de la Futura del logo) y no como imagen. */
  tagline: "Diseño, Instalación & Mantenimiento",
  lema: "El jardín es un reflejo vibrante del alma y el estilo de vida.",
  descripcion:
    "Diseño, instalación y mantenimiento de jardines. Creamos espacios que comunican emociones y transforman tu hogar en un estilo de vida vibrante y natural.",

  /** Año que aparece en el footer. Se calcula solo, no hay que actualizarlo cada enero. */
  get anio() {
    return new Date().getFullYear();
  },

  /**
   * ⚠️ PENDIENTE CON EL CLIENTE: número de WhatsApp real.
   * Formato internacional sin +, sin espacios ni guiones.
   * México: 52 + 1 + LADA + número → ej. "5213311223344"
   */
  whatsapp: {
    numero: "5210000000000",
    mensaje: "¡Hola! Me interesa conocer más sobre sus servicios de jardinería.",
  },

  /** ⚠️ PENDIENTE CON EL CLIENTE */
  email: "contacto@jardinarte.mx",
  telefono: "",

  /** ⚠️ PENDIENTE CON EL CLIENTE. Deja "" para ocultar el icono en el footer. */
  redes: {
    facebook: "",
    instagram: "",
  },

  /** Navegación principal. El orden aquí es el orden en el menú y en el footer. */
  nav: [
    { texto: "Inicio", href: "/" },
    { texto: "Servicios", href: "/servicios" },
    { texto: "Portafolio", href: "/portafolio" },
    { texto: "Contacto", href: "/contacto" },
  ],

  /**
   * Cotizador de pasto de la página de contacto.
   * Cambiar el precio aquí actualiza el cálculo y el texto "Basado en $X por m²".
   */
  cotizador: {
    costoPorM2: 95,
    moneda: "MXN",
    /** Por cada `porMetros` m² se requieren `bultos` bultos de abono. */
    abono: { bultos: 25, porMetros: 100 },
    nota: "En caso de desmontar o cambiar el escenario actual, se cobra un monto adicional.",
  },
} as const;

/** Construye el link de WhatsApp con el mensaje prellenado. */
export function whatsappUrl(mensaje: string = site.whatsapp.mensaje): string {
  return `https://wa.me/${site.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Iconos de Material Symbols que se usan en el sitio.
 * La fuente se pide a Google restringida a esta lista, así el navegador
 * descarga ~8 KB en vez de la fuente completa (varios cientos de KB).
 * Si agregas un icono nuevo al markup, agrégalo también aquí o no se verá.
 */
export const iconos = [
  "architecture",
  "arrow_forward",
  "arrow_upward",
  "calendar_month",
  "chat",
  "close",
  "eco",
  "expand_more",
  "forum",
  "grass",
  "info",
  "menu",
  "nature_people",
  "spa",
  "water_drop",
  "yard",
] as const;
