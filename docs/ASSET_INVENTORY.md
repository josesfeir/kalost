# Inventario y extracción de recursos — Fases 1 y 2

Generado con `node scripts/extract-assets.js` y validado con `node scripts/validate-assets.js`
(versión Node del validador; `scripts/validate_assets.py` se conserva, pero requiere Python y Pillow).
Vista previa: `docs/asset-contact-sheet.png`, con cada recurso a 2x sobre el fondo oscuro de la app, un fondo claro y un fondo magenta para detectar halos.

## Calidad de las referencias
- Las 21 láminas son ilustraciones generadas por IA con apariencia de pixel art. No tienen una cuadrícula exacta: un "píxel" mide entre 2 y 4 px reales y los bordes están suavizados.
- Ninguna tiene transparencia: todo está sobre fichas de color índigo oscuro.
- Las 11 láminas de recursos (REF-11 a REF-21) dibujan a los mismos personajes con diferencias de forma, color y proporción. **No son intercambiables.**
- Las filas marcadas como animación ("Reposo (4f)", "Caminar (8f)", "Vuelo (8f)") muestran poses sueltas de tamaño irregular, y a veces menos de las anunciadas (por ejemplo, 6 en lugar de 8 en Vuelo). **No se ha creado ninguna animación.**

## Fuente elegida: REF-14
REF-14 ("Guía Pixel Art de Kalost RPG") es la lámina más completa y la más limpia. Tiene los cuatro personajes, las expresiones de la Brasa Errante, los iconos de las cinco pestañas, objetos y lugares, con fichas separadas y poco solape.

Todo se extrajo de una sola lámina para que los recursos sean coherentes entre sí. Mezclar láminas daría, por ejemplo, un Lumen y una Brasa con estilos distintos.

## Método
1. **Recorte.** Cada caja se midió sobre la lámina con una rejilla de 10 px. La caja final de cada recurso queda en `sourceBox` dentro del manifest.
2. **Fondo (sprites e iconos).**
   - Desde los bordes del recorte se rellenan como fondo los píxeles parecidos al color de la ficha, con una tolerancia de 34.
   - Los brillos sobre ese fondo pasan a semitransparentes ("desmezcla"), sin halo oscuro.
   - Las islas sueltas de ruido se eliminan. Las chispas y las "z Z" se conservan porque son brillantes.
   - El interior de la figura no se toca.
3. **Huecos.** En el engranaje y en la llave también se vaciaron los huecos interiores. En los demás iconos no, porque eso borraba sus contornos oscuros.
4. **Opacos.** Las escenas y el retrato del héroe se recortan dentro del marco y conservan su fondo.
5. **Sin cambios de píxeles.** No se reescala, no se redibuja y no se inventan píxeles. `extractionMethod` es `crop` en todos los recursos.

## Extraído (31 recursos)
| Grupo | Recursos | Confianza | Notas |
|---|---|---|---|
| Brasa Errante (Pequeño Monstruo) | `brasa-idle`, `brasa-neutral`, `brasa-happy`, `brasa-calm`, `brasa-sleep`, `brasa-eat` | alta (eat: media) | El contorno oscuro de la llama es parte del dibujo. |
| Lumen | `lumen-idle` | media | Primera pose de "Vuelo". Conserva un brillo azul oscuro que se nota sobre fondos claros, pero no sobre los de la app. |
| Héroe | `hero-portrait` (112×166, opaco) | alta | Busto con el fondo de su ficha. Aislarlo exigiría inventar el contorno del pelo. |
| Navegación | `nav-hoy` (casa), `nav-enfoque` (diana), `nav-magnar` (castillo), `nav-diario` (libro), `nav-escudos` (escudo) | alta | La diana conserva su centro oscuro original. |
| Acciones | `icon-gear`, `icon-bolt`, `icon-dumbbell`, `icon-mountain`, `icon-trophy` | alta | — |
| Objetos | `potion-red/blue/teal`, `coin`, `gem`, `key`, `chest` | alta | — |
| Lugares | `bosque-de-bruma`, `lago-quieto`, `ruinas-antiguas`, `puente-de-piedra`, `campamento`, `torre-de-magnar` | media | Miniaturas de unos 140×85 px. Sirven para el mapa, no como fondo a pantalla completa. |

## No extraído todavía, y por qué
- **Rey Demonio:** se mantiene `public/img/rey-demonio.webp`, la ilustración oficial del usuario. Los retratos y expresiones de las láminas tienen otro diseño de corona y manto, así que no se sustituyen.
- **Sprites del héroe en movimiento** (reposo, caminar, correr, interactuar): miden unos 30 px, son poses sueltas y se solapan con las etiquetas. La app no tiene ninguna vista donde el héroe camine.
- **Tilesets, UI/HUD y efectos:** la app dibuja sus paneles y barras con CSS. Extraer marcos de las láminas no aporta y añade peso.
- **Claro del Despertar y Aldea del Alba:** no aparecen en REF-14. Ninguna lámina tiene una miniatura limpia con ese nombre.
- **Atributos de la app (Foco, Calma, Cuerpo, Vínculos):** las láminas no tienen iconos equivalentes con esos nombres. Se mantienen los SVG actuales.

## Zonas con solape o riesgo
- La 5.ª pose de la Brasa (`brasa-eat`) toca el borde inferior de su ficha.
- `lumen-idle` y las fichas de la Brasa estaban junto a líneas de marco. Las cajas se ajustaron para dejarlas fuera, y se comprobó en la hoja de contacto.
- Las miniaturas de lugares tienen marco con esquinas redondeadas. Se recortaron 3–5 px hacia dentro para no arrastrar la línea del marco.

## Integración en la app (Fase 3)
Se cargan con `<img>` desde `ART` y `art()` en `public/index.html`. No cambian IDs, estado guardado ni lógica. Las cuadrículas de letras (`AVATAR`, `PEQ`, `LUMEN`, `NAV_PX`…) siguen en el código como respaldo.

| Dónde | Recurso | Tamaño en pantalla |
|---|---|---|
| Cabecera (`#avatar`) | `hero-portrait`, recortado en círculo por la cara | 44 px |
| Hoy, tarjeta del Pequeño Monstruo | `brasa-idle` | 0,75x |
| Pequeño Monstruo (`#i-sprite`) | `brasa-idle` / `brasa-sleep` (la dormida ya trae «z Z», así que `#i-zz` queda oculto) | 2x, `pixelated` |
| Pequeño Monstruo, final | `brasa-sleep` | 2x, `pixelated` |
| Tutorial (`#tut-sprite`) | `lumen-idle` | 1x |
| Barra inferior | `nav-*`; la activa con brillo menta y las demás atenuadas | 0,5x (1:1 en pantallas de densidad 2x) |
| Mapa | Bosque, Puente, Lago y Torre como miniatura en el nodo. Las paradas no alcanzadas, en gris | 44 px |

Escalado: `image-rendering: pixelated` solo con factores enteros. Las reducciones usan el suavizado normal, porque las láminas no tienen una cuadrícula exacta y reducir con vecino más cercano perdería líneas.
