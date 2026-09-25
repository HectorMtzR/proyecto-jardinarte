---
name: Jardín Arte
colors:
  surface: '#faf9f8'
  surface-dim: '#dadad9'
  surface-bright: '#faf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f2'
  surface-container: '#eeeeed'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e1'
  on-surface: '#1a1c1c'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f0f0'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#8e4e14'
  on-secondary: '#ffffff'
  secondary-container: '#ffab69'
  on-secondary-container: '#783d01'
  tertiary: '#2b6954'
  on-tertiary: '#ffffff'
  tertiary-container: '#71af97'
  on-tertiary-container: '#004231'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#ffdcc4'
  secondary-fixed-dim: '#ffb780'
  on-secondary-fixed: '#2f1400'
  on-secondary-fixed-variant: '#6f3800'
  tertiary-fixed: '#b0f0d6'
  tertiary-fixed-dim: '#95d3ba'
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

> **⚠️ Conflicto sin resolver.** Existen TRES verdes distintos en juego:
>
> | Origen | Hex | Estado |
> |---|---|---|
> | **Logotipo oficial** | `#81be41` | El verde real de la empresa, medido del PNG |
> | Esta guía (propuesta Stitch) | `#10B981` | Nunca se implementó |
> | Implementación de Stitch | `#006c49` | Es lo que usa el sitio hoy |
>
> El sitio se ve con el verde bosque oscuro `#006c49`, que **no es el de la marca**
> y contradice el pedido del cliente de una paleta "vistosa y llamativa, no
> apagada". El verde del logo ya está registrado como `--color-brand` en
> `src/styles/global.css`, pero la interfaz todavía no lo adopta.
>
> **Nota de contraste:** `#81be41` da 2.24:1 contra blanco, por debajo del 4.5:1
> de WCAG AA. Sirve como fondo con texto oscuro encima, o como acento, pero no
> lleva texto blanco. Para botones con texto blanco usa `--color-brand-deep`.

La paleta está inspirada en un ecosistema saludable en pleno apogeo.

- **Primario (Esmeralda Vibrante - #10B981):** Representa el crecimiento y la energía vital. Se utiliza para acciones principales y acentos de marca.
- **Secundario (Terracota Suave - #F4A261):** Aporta calidez terrenal y contraste. Utilizado en elementos que requieren calidez, como botones secundarios o detalles decorativos.
- **Terciario (Bosque Profundo - #064E3B):** Proporciona profundidad y legibilidad. Reservado para textos de encabezado y fondos que necesitan un contraste sofisticado.
- **Neutro (Arena Blanca - #FDFCFB):** Un blanco con matices cálidos para evitar la frialdad del blanco puro (#FFFFFF), sirviendo como lienzo principal.

**Nota:** Queda estrictamente prohibido el uso de grises puros. Para estados desactivados o bordes, se deben utilizar versiones desaturadas del verde Bosque o tonos crema.

## Typography

> **Actualizado.** La tipografía original de esta guía (Plus Jakarta Sans + Be Vietnam
> Pro) era una propuesta de Stitch hecha antes de conocer el logotipo. Ahora el
> sistema deriva del logo oficial.

El logotipo usa tres tipografías, ninguna con licencia libre para web:

| En el logo | Tipografía | Equivalente en el sitio |
|---|---|---|
| `JARDÍN` | Optima | **Marcellus** |
| `arte` | Vivaldi | **Pinyon Script** |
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

**Pinyon Script** para acentos decorativos y **nada más**. Es una script formal de
alto contraste, del mismo género que la Vivaldi del logo. Prohibido usarla en
texto corrido, botones, etiquetas o cualquier cosa informativa: a tamaños
pequeños es ilegible y penaliza a quien lee con dificultad. Hoy aparece en una
sola palabra del título de inicio.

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
Deben incluir una imagen superior con esquinas redondeadas, seguida de un título en Plus Jakarta Sans y una descripción breve. El contenedor no lleva borde, sino una sombra ambiental muy suave para dar la sensación de que "flota" sobre el césped de la interfaz.

### Galería de Portfolio
Diseño tipo "Masonry" para reflejar la irregularidad natural de un jardín. Las imágenes deben tener un ligero zoom suave al hacer hover para invitar a la exploración.

### Calculadora Interactiva
Los campos de entrada (inputs) deben ser amplios, con bordes de color Verde Bosque de baja opacidad que se iluminan en Esmeralda al ser seleccionados. Los controles deslizantes (sliders) para dimensiones deben tener un diseño táctil, con el "thumb" en color Terracota para destacar su interactividad.

### Chips de Categoría
Pequeñas etiquetas redondeadas con fondo verde pálido y texto en Verde Bosque, utilizadas para filtrar el portfolio por tipo de planta o estilo de jardín (ej: "Mediterráneo", "Zen", "Vertical").