---
name: Jardín Arte
colors:
  surface: '#fbfcf8'
  surface-dim: '#dbe3cd'
  surface-bright: '#fbfcf8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f7ee'
  surface-container: '#edf2e3'
  surface-container-high: '#e6edd9'
  surface-container-highest: '#dfe8d0'
  on-surface: '#1a1c1c'
  on-surface-variant: '#3f4a38'
  inverse-surface: '#2c3128'
  inverse-on-surface: '#f1f3ec'
  outline: '#6f7a63'
  outline-variant: '#c3d1b0'
  surface-tint: '#4a7c26'
  primary: '#4a7c26'
  on-primary: '#ffffff'
  primary-container: '#81be41'
  on-primary-container: '#1f3d0c'
  inverse-primary: '#a7d96a'
  secondary: '#a85420'
  on-secondary: '#ffffff'
  secondary-container: '#f0c08f'
  on-secondary-container: '#6b3410'
  tertiary: '#3f6b1e'
  on-tertiary: '#ffffff'
  tertiary-container: '#a7d96a'
  on-tertiary-container: '#1f3d0c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dcf0bf'
  primary-fixed-dim: '#a7d96a'
  on-primary-fixed: '#1f3d0c'
  on-primary-fixed-variant: '#3f6b1e'
  secondary-fixed: '#fbe3c9'
  secondary-fixed-dim: '#f0c08f'
  on-secondary-fixed: '#3d1d06'
  on-secondary-fixed-variant: '#6b3410'
  tertiary-fixed: '#dcf0bf'
  tertiary-fixed-dim: '#a7d96a'
  on-tertiary-fixed: '#002117'
  on-tertiary-fixed-variant: '#0b513d'
  background: '#faf9f8'
  on-background: '#1a1c1c'
  surface-variant: '#e3e2e1'
typography:
  display-lg:
    fontFamily: Marcellus
    fontSize: 56px
    fontWeight: '400'
    lineHeight: '1.15'
    letterSpacing: 0em
  headline-lg:
    fontFamily: Marcellus
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Marcellus
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Marcellus
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Jost
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Jost
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 80px
  section-gap: 120px
---

## Brand & Style
El sistema de diseño de Jardín Arte se basa en la premisa de que el jardín no es solo un espacio exterior, sino un reflejo vibrante del alma y el estilo de vida de quien lo habita. La personalidad de la marca es **emocional, vital y luminosa**, alejándose de la frialdad técnica para abrazar la calidez humana.

El estilo visual es una mezcla de **Minimalismo Orgánico y Tactilidad Moderna**. Se utiliza el espacio en blanco generoso no como vacío, sino como aire para que la naturaleza respire. La interfaz debe sentirse viva, utilizando capas suaves y transiciones fluidas que imiten el movimiento de las hojas al viento. Se evita cualquier elemento visual "apagado" o excesivamente corporativo en favor de una estética que celebra la biodiversidad y el bienestar personal.

## Colors

> **Resuelto.** La paleta ya deriva del logotipo oficial. Antes convivían tres
> verdes distintos: el del logo (`#81be41`), una propuesta de esta guía que nunca
> se implementó (`#10B981`) y el verde bosque que Stitch había dejado en el sitio
> (`#006c49`). Se eliminaron los dos últimos.

Al contar los píxeles de `public/logo-jardin-arte.png` sólo aparecen tres colores
reales: `#81be41`, blanco y negro. Todo lo demás es antialiasing. La marca es
monocroma, así que la paleta no se interpreta: se construye escalando ese verde.

`#81be41` en HSL es 88° / 49% / 50°, un verde-amarillo vivo tipo manzana. No es
verde bosque ni verde salvia.

**La restricción que ordena toda la escala** es el contraste: `#81be41` da 2.24:1
contra blanco, muy por debajo del 4.5:1 de WCAG AA. El logotipo lo usa con texto
blanco y ahí está bien (los logotipos están exentos y el texto es grande), pero
en la interfaz no puede llevar texto blanco encima ni usarse como color de texto.
De ahí los tres escalones:

| Token | Hex | Papel | Contraste sobre blanco |
|---|---|---|---|
| `brand` | `#81be41` | El verde del logo. Protagonista visual: rellenos grandes, chips, insignias. **Siempre con texto oscuro.** | 2.24:1 — sólo como fondo |
| `primary` | `#4a7c26` | Verde hoja. Carga el texto, los enlaces y los botones sólidos. | 5.00:1 ✅ AA |
| `tertiary` | `#3f6b1e` | Oliva profundo. Hovers y enlaces secundarios. | 6.30:1 ✅ AA |
| `brand-deep` | `#2e5e1b` | Verde oscuro para bloques invertidos y hovers de botón. | 7.68:1 ✅ AA |
| `brand-soft` | `#eaf4dc` | Fondos suaves y superficies teñidas. | — |

- **Secundario (Barro — `#a85420`):** aporta la calidez terrenal que el logo, al
  ser monocromo, no puede dar. No es un color inventado: sale de las fotos reales
  del cliente, donde se repiten las macetas de barro, la corteza roja y la grava
  tepetate. 5.31:1 sobre blanco ✅ AA.
- **Neutro (`#fbfcf8`):** blanco desplazado hacia el verde, nunca blanco puro.

**Nota:** queda estrictamente prohibido el uso de grises puros. La escala de
superficies completa (`surface-*`) está teñida de verde por esta razón; la
anterior (`#faf9f8` → `#e3e2e1`) era gris neutro y contradecía esta regla.

## Typography

> **Actualizado.** La tipografía original de esta guía (Plus Jakarta Sans + Be Vietnam
> Pro) era una propuesta de Stitch hecha antes de conocer el logotipo. Ahora el
> sistema deriva del logo oficial.

El logotipo usa tres tipografías, ninguna con licencia libre para web:

| En el logo | Tipografía | Equivalente en el sitio |
|---|---|---|
| `JARDÍN` | Optima | **Marcellus** |
| `arte` | Vivaldi | **Yellowtail** |
| `DISEÑO, INSTALACIÓN & MANTENIMIENTO` | Futura Bold | **Jost** |

**Marcellus** para encabezados. Es una sans incisa: sin remates tradicionales pero
con las astas ligeramente acampanadas y ápices puntiagudos, exactamente el gesto
de la palabra "JARDÍN". Aporta la elegancia clásica de la marca.
Sólo existe en peso 400, por eso los títulos ya no usan bold: pedirlo obliga al
navegador a simularlo y deforma las letras.

**Jost** para cuerpo de texto, botones y etiquetas. Está diseñada explícitamente a
partir de Futura, así que hereda las formas geométricas puras del tagline —
círculos perfectos, vértices puntiagudos, la M de lados rectos. Tiene toda la
escala de pesos, así que carga el contraste jerárquico que Marcellus no puede dar.

**Yellowtail** para acentos decorativos y **nada más**. Antes aquí estaba Pinyon
Script, que es una copperplate formal: trazo fino, contraste altísimo, eje muy
vertical. El `arte` del logo es justo lo contrario — pincel fluido, casi
monolínea, bucles anchos y un trazo de salida largo —, así que Pinyon contradecía
el gesto que debía imitar. Yellowtail lo reproduce. Prohibido usarla en texto
corrido, botones, etiquetas o cualquier cosa informativa: a tamaños pequeños es
ilegible y penaliza a quien lee con dificultad. Hoy aparece en una sola palabra
del título de inicio.

La combinación reproduce el contraste del propio logotipo: mayúsculas incisas y
serenas contra una script expresiva, sobre una base geométrica funcional.

## Layout & Spacing
El sistema utiliza un **modelo de rejilla fluida** basado en una unidad base de 8px. 

- **Escritorio:** Rejilla de 12 columnas con márgenes laterales generosos (80px) para centrar la atención en la narrativa visual.
- **Móvil:** Rejilla de 4 columnas con márgenes de 20px. 

El ritmo vertical es amplio; se fomenta el uso de "espacios de respiración" entre secciones (section-gap) para evitar la saturación visual y permitir que las fotografías de los jardines tengan el protagonismo que merecen. Los elementos relacionados deben agruparse con proximidad clara, utilizando el espaciado para dictar la jerarquía de la información.

## Elevation & Depth
La profundidad en este sistema de diseño no se logra con sombras pesadas, sino mediante el uso de **Capas Tonales y Sombras Ambientales Difusas**.

- **Capas Tonales:** Se utilizan sutiles cambios en el color de fondo (de Arena Blanca a un Verde muy pálido) para separar secciones de contenido.
- **Sombras:** Se emplean sombras "aireadas", con un radio de desenfoque muy amplio y una opacidad baja (máximo 8%), teñidas ligeramente con el color verde primario para mantener la armonía cromática. 
- **Profundidad Fotográfica:** Las imágenes de jardines actúan como el plano más profundo de la interfaz, a menudo con elementos de UI flotando sobre ellas mediante el uso de desenfoques de fondo (backdrop-blur) muy ligeros para mantener la legibilidad.

## Shapes
El lenguaje de formas es **orgánico y suave**. Se evitan las esquinas agresivas de 90 grados en favor de radios de curvatura que recuerdan a los cantos rodados o a las formas de las hojas. 

Los contenedores de imágenes y las tarjetas de servicios utilizan el radio `rounded-lg` (1rem) para transmitir amabilidad. Los botones y elementos de interacción pequeños utilizan el radio base (0.5rem) para mantener la precisión sin perder la suavidad característica de la marca.

## Components

### Botones y Acciones
- **Primario:** Fondo Esmeralda con texto en Arena Blanca. Sin bordes, solo una elevación sutil al pasar el cursor (hover).
- **Secundario:** Fondo Terracota Suave. Utilizado para llamadas a la acción que implican "contacto" o "emoción".
- **Botón de Galería:** Estilo "Ghost" con borde fino en Verde Bosque y transiciones de opacidad.

### Tarjetas de Servicio
Deben incluir una imagen superior con esquinas redondeadas, seguida de un título en Marcellus y una descripción breve. El contenedor no lleva borde, sino una sombra ambiental muy suave para dar la sensación de que "flota" sobre el césped de la interfaz.

### Galería de Portfolio
Diseño tipo "Masonry" para reflejar la irregularidad natural de un jardín. Las imágenes deben tener un ligero zoom suave al hacer hover para invitar a la exploración.

### Calculadora Interactiva
Los campos de entrada (inputs) deben ser amplios, con bordes de color Verde Bosque de baja opacidad que se iluminan en Esmeralda al ser seleccionados. Los controles deslizantes (sliders) para dimensiones deben tener un diseño táctil, con el "thumb" en color Terracota para destacar su interactividad.

### Chips de Categoría
Pequeñas etiquetas redondeadas con fondo verde pálido y texto en Verde Bosque, utilizadas para filtrar el portfolio por tipo de planta o estilo de jardín (ej: "Mediterráneo", "Zen", "Vertical").