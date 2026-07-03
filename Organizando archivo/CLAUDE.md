# Sistema de Diseño — Guía de trabajo del proyecto

Instrucciones permanentes. **Antes de diseñar cualquier cosa en este proyecto, sigue esta guía.** Todos los valores provienen de las variables de Figma importadas en `ds/fig-tokens.css` (fuente de verdad).

## Archivos de referencia
- **`Sistema de Diseño.dc.html`** — documentación maestra viva (color, tipografía, espaciado, iconos, componentes). Punto de partida para cualquier mock. Forkéalo o copia sus bloques.
- **`Sistema de Diseño (standalone).html`** — versión offline de un solo archivo (para compartir/descargar).
- **`Sistema de Diseño BOON.dc.html`** y **`Sistema de Dise-o Optima Seguros.dc.html`** — aplicaciones de marca del sistema. Úsalos como UI kits a forkear cuando diseñes para esas marcas.
- **`ds/fig-tokens.css`** — tokens crudos de Figma (autoridad sobre valores). 3 modos: `:root` (escritorio), `[data-mode="tablet"]`, `[data-mode="mobile"]`, más tema `[data-theme="dark"]`.
- **`ds/icons/`** — librería de iconos (Icon.jsx + icon-data.js, set Phosphor). `_icons_grid.txt` tiene el grid renderizado.
- **`assets/optima-logo.png`** — logo Optima.

## Tipografía
- **Principal:** Poppins (UI, títulos). **Secundaria:** Inter (texto largo).
- **Pesos Poppins:** Light 300 · Regular 400 · Medium 500 · SemiBold 600 · Bold 700.
- **Escala (escritorio · size/line-height):** H2 40/48 · H5 24/32 · Párrafo grande 18/28 · Párrafo pequeño 14/20 · Caption 12/16 · Microcopy 10/14. (Display line-height 70, H1 56.)
- Tablet y móvil reducen tamaños — ver los modos en `fig-tokens.css`. No usar texto por debajo de la escala definida.

## Color (valores hex exactos)
**Primario · Durazno:** 500 `#D99B8F` · 200 `#FBEDE8` · 100 `#FDF6F4`
**Marca · Verde:** 500 `#0F6E56` · 600 `#0B5644` · 100 `#E3F1ED`
**Terciario · Salvia:** 700 `#547065` · 500 `#8CA899` · 400 `#B1C9BA` · 200 `#E3ECE7` · 100 `#F5F7F5`
**Neutrales:** Negro `#000000` · Tinta 900 `#1E1E1E` · Pizarra 600 `#2B2F33` · Gris 700 `#4D4D4D` · 500 `#7D7D7D` · 400 `#989898` · 300 `#D4D4D4` · 200 `#E5E5E5` · 100 `#F5F5F5` · Blanco `#FFFFFF`
**Párrafo:** 700 `#2B2B2B` · 500 `#4D4D4D` · 200 `#7D7D7D`
**Éxito:** 800 `#5D861E` · 300 `#94CF2C` · 200 `#E2F3BE` · 100 `#F5FBE9` · (900 `#2F460E`)
**Error:** 800 `#B23A4C` · 300 `#F9A3AB` · 200 `#FCD7DA` · 100 `#FEF3F4` · (900 `#731F2A`)
**Alerta:** 400 `#E29B2A` · 300 `#FFC856` · 200 `#FFEFC6` · 100 `#FFF9ED`

## Espaciado y forma
- **Espaciado (base 4):** xs 4 · sm 8 · 300 12 · md 16 · lg 24.
- **Radios:** sm 4 · md 8 · 10 · full 9999. Borde estándar 1px.

## Iconos (20 · Phosphor, trazo uniforme `currentColor`)
ArrowCounterClockwise (Revertir) · ArrowLineDown (Bajar) · ArrowRight (Continuar) · BellSlash (Silenciar) · CaretDown (Desplegar) · CheckCircle (Éxito) · ClockCountdown (Pendiente) · Control (Ajustes) · DotOutline (Punto) · DownloadSimple (Descargar) · Info (Información) · Link (Enlace) · MagnifyingGlass (Buscar) · Minus (Restar) · PaperPlaneTilt (Enviar) · PencilSimple (Editar) · WarningCircle (Advertencia) · Menu (Menú) · Star (Destacar) · X (Cerrar).
- Los SVG con `viewBox="0 0 24 24"` (Menu, Star, X) traen un rect de lienzo completo que tapa el glifo — **eliminar** `<path d="M 0 0 L 24 0 L 24 24 L 0 24 L 0 0 Z" .../>` al reutilizarlos.

## Componentes
- **Botón:** variantes Primary (`#1E1E1E`, texto blanco, hover `#2B2F33`), White (fondo blanco + borde `rgba(35,24,20,0.2)`), Outline (borde `#2B2F33`), Disabled (`#D4D4D4`). Tamaños Medium (radio 10, padding 12) y Small (radio 8, padding 8/12). SemiBold.
- **Campo de texto:** label Medium 13; default borde `#D4D4D4`; foco borde 2px `#1E1E1E`; error fondo `#FEF3F4` + borde `#F9A3AB` + texto `#B23A4C`.
- **Mensajes de estado / badges:** usan rampas semánticas (éxito/alerta/error 100 fondo + 200 borde + 800/900 texto).
- **Stepper:** pasos completos `#5D861E`, activo durazno `#D99B8F`, pendiente `#E5E5E5`.
- **Radio:** seleccionado borde 2px `#1E1E1E` + punto; no seleccionado borde `#D4D4D4`.

## Convenciones
- Estilos **inline** siempre (es un Design Component). Sin hojas de estilo ni clases.
- No inventar colores, tipos o espaciados fuera de esta paleta. Si necesitas un matiz nuevo, derivarlo con oklch a partir de los existentes.
- Sin emojis. Iconos = del set Phosphor de arriba.
- `run_script` rechaza rutas con `ñ`: trabajar sobre una copia ASCII temporal y mover el resultado.
