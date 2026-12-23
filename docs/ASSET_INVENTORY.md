# Inventario y extracción de recursos — Fases 1 y 2

Generado con `node scripts/extract-assets.js` y validado con `node scripts/validate-assets.js`
(versión Node del validador; `scripts/validate_assets.py` se conserva, pero requiere Python y Pillow).
Vista previa: `docs/asset-contact-sheet.webp`, con cada recurso a 2x sobre el fondo oscuro de la app, un fondo claro y un fondo magenta para detectar halos.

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

## Fase 3: personajes animados (2026-11-15)
Hojas de sprites de 4×4 creadas por el usuario con ChatGPT. Los originales están en `design/sprites-src/`.
- **Recorte.** Se hizo en el navegador (canvas) con una herramienta temporal. Cada original es de 1254×1254 y ya traía fondo transparente; se quitó el halo claro del borde.
- **Encuadre.** Se calculó el encuadre común de las 16 celdas de cada hoja y se recortó igual en todas, para que el personaje no salte entre fotogramas. Las cinco hojas de Kalost comparten escala.
- **Salida.** WebP con transparencia, 4×4 fotogramas de unos 220 px de alto, en `public/assets/characters/*/anim/`. Las medidas y los nombres de cada fila están en `public/assets/characters/sprites.json`.
- **Validador.** Estas hojas no van en `asset-manifest.json`, porque el validador solo lee PNG.
- **Nitidez.** Son ilustraciones generadas por IA sin cuadrícula exacta. Se reescalaron con suavizado y no por múltiplos enteros, así que no son pixel art estricto.

| Hoja | Filas (4 fotogramas cada una) | Dónde se usa |
|---|---|---|
| kalost-1…6 (Viajero, Explorador, Guardián, Caballero de Lumen, Campeón de Magnar, Rey de Magnar) | idle, walk, attack, levelup | Hoy (panel del héroe; al tocarlo, ataca), Yggdrasil, ventana de subida de nivel |
| lumen | idle, talk, happy, point | Tutorial (habla mientras escribe) |
| brasa (Pequeño Monstruo) | hungry, agitated, calming, sleep | Impulso (la fila cambia con la fuerza) y pantalla «Se durmió» |
| rey | idle, talk, weak, defeated | Rey Demonio (según las mentiras caídas) y Cuestionar (talk) |
| yggdrasil (v2, con la cruz al estar completo; la v1 queda en `design/sprites-src/yggdrasil-v1.webp`) | grow, sway, fruits, runes | Árbol de habilidades (crece con las habilidades; al tocarlo, brillan las runas) |

`design/sprites-src/kalost-evolucion.webp` es la lámina de evolución. Se guarda solo como referencia; la app no la usa.

### Lugares de Magnar (2026-11-16)
Las hojas originales están en `design/sprites-src/lugar-*.webp` y `campamento.webp`, y los recortes en `public/assets/environments/magnar/anim/`.
- **Fondo.** El Claro y el Lago traían una bruma blanca semitransparente de fondo. Se quitó con un relleno desde los píxeles transparentes que avanza por los píxeles blanquecinos.
- **Escala.** Los seis lugares comparten la misma escala, con celdas de unos 150 px.

| Hoja | Filas | Dónde se usa |
|---|---|---|
| claro, aldea, bosque, puente, lago | ambient, locked, unlock, here | Ruta de Magnar: niebla si no se ha llegado, desbloqueo al alcanzarlo y brillo en «Estás aquí». También el lugar actual en grande, sobre los km |
| torre | ambient, locked, unlock, freed | Igual que los demás; pasa a `freed` cuando ya cayeron las 4 mentiras |
| campamento | fire, night, fade, relight | Panel «Descanso en el campamento» de Enfoque: `fire`, o `night` durante el descanso |

Las antiguas imágenes `img/iso_*.webp` y `img/camp.webp` se quitaron el 2 de diciembre de 2026: ya no las usaba ninguna vista.

## Blasones (escudos de logros)

- **Origen.** Seis hojas 4×4 de 1254×1254 creadas con ChatGPT, guardadas sin cambios en `design/sprites-src/escudo-1-camino.webp` … `escudo-6-leyendas.webp`.
- **Estructura.** Un blasón por fila y un estado por columna: bloqueado, rompiéndose, ganado y brillando. En la app, `data-frame` 0 a 3.
- **Recorte.** Las 16 celdas de cada hoja se alinean por la punta inferior del escudo (ventana de 264×303 px), para que no salten al animarse, y se reducen al 70 % (185×212 px por celda). Como el resto de hojas, la reducción es suavizada.
- **Salida.** `public/assets/objects/blasones/{camino,verdades,enfoque,calma,atributos,leyendas}.webp`; medidas en `public/assets/characters/sprites.json` (`blason-*`).
- **Datos.** `S.blasones` (id → fecha) se añade a `kalost.v1` sin tocar lo anterior; si falta, se crea al abrir la app. Un blasón ganado no se pierde aunque se deshaga la misión.

## Generales del Rey Demonio (expansión RPG)

- **Origen.** Doce hojas 4×4 de 1254×1254 con transparencia, generadas con ChatGPT a partir de `docs/expansion/04-prompts-spritesheets.md` (prompts 1–12). Se guardan sin cambios en `design/sprites-src/jefe-<id>.webp`.
- **Filas.** `idle`, `ataque`, `golpe` y `derrota`, con 4 fotogramas cada una. La derrota termina en humo y chispas, y en la ventana de victoria se queda en el último fotograma.
- **Recorte.** Cada hoja usa su propia caja común para las 16 celdas y se reduce a 220 px de alto: celdas de 200 a 245 px de ancho, WebP 0.92, entre 217 y 373 KB. Ninguna celda trae restos de la vecina (revisado a mano).
- **Salida.** `public/assets/bosses/<id>/jefe-<id>.webp`; las medidas están en `public/assets/characters/sprites.json` (`jefe-*`).
- **Uso.**
  - Vivo: `idle` en las listas de contratos y en la mazmorra; `ataque` al reconocer la mentira.
  - Vencido: el primer fotograma, apagado con un filtro.
  - Victoria: `derrota` en la ventana al cobrar el contrato.

## Blasones de la expansión (generales, regiones y epílogo)

- **Origen.** Cuatro hojas 4×4 de 1254×1254 hechas con ChatGPT a partir de los prompts 13–16, guardadas sin cambios en `design/sprites-src/escudo-7-generales-a.webp` … `escudo-10-epilogo.webp`.
- **Recorte.** Igual que los 24 primeros: alineadas por la punta, celdas de 185×212 y WebP 0.9. Además, los píxeles con opacidad menor de 150 se vuelven transparentes para quitar el borde rojizo semitransparente que traían.
- **Salida.** `public/assets/objects/blasones/{generales-a,generales-b,regiones,epilogo}.webp`, registradas en `sprites.json` como `blason-*`.

## Mazmorras de los generales

- **Origen.** Doce hojas 4×4 de 1254×1254 con transparencia, hechas a partir de los prompts 17–28 y guardadas sin cambios en `design/sprites-src/mazmorra-<id>.webp`.
- **Filas.** `sellada`, `abierta`, `presencia` (ojos en la entrada) y `liberada` (luz turquesa).
- **Recorte.** Las 12 comparten la misma escala, así que guardan su tamaño relativo. Celdas de unos 125–154 × 145–160 px (como los lugares de Magnar), en WebP 0.85, entre 117 y 152 KB cada una.
- **Salida.** `public/assets/bosses/<id>/mazmorra-<id>.webp`, registradas como `mazmorra-*` en `sprites.json`.
- **Uso.** En la vista de cada mazmorra: `abierta` si el general está avistado o reconocido, `presencia` durante el desafío, `liberada` cuando está vencido y `sellada` si aún no se ha avistado.

## Regiones, Fortaleza, Rey final, ecos, guardianes, objetos y efectos

Las 20 hojas son 4×4 de 1254×1254 en WebP con transparencia y están en `design/sprites-src/`. Se renombraron con el nombre del recurso; los de ChatGPT traían títulos descriptivos o el sufijo `_alpha0`.

| Recurso | Origen | Salida | Celda | Filas |
|---|---|---|---|---|
| 4 regiones | `region-<id>.webp` | `environments/regions/region-<id>.webp` | ~148×150 | locked, ambient, unlock, here |
| Fortaleza del Velo | `fortaleza.webp` | `environments/regions/fortaleza.webp`, registrada como `mazmorra-rey` | 159×160 | sellada, abierta, presencia, liberada |
| Rey Demonio final | `rey-final.webp` | `characters/rey-demonio/anim/rey-final.webp`, registrado como `jefe-rey` | 214×220 | idle, ataque, golpe, derrota |
| 12 ecos | `eco-<id>.webp` | `bosses/<id>/eco-<id>.webp` (misma escala para todos) | ~98–138×81–120 | idle, acercarse, golpe, disolverse |
| Guardianes | `guardianes.webp` | `characters/guardianes/guardianes.webp` | 195×220 | foco (Orin), calma (Sael), cuerpo (Brann), vinculos (Mira) |
| Objetos | `objetos-rpg.webp` | `objects/rpg/objetos-rpg.webp` | 160×160 | codice, portal, cofre, sello |
| Efectos | `fx-rpg.webp` | `fx/fx-rpg.webp` | 153×160 | verdad, disipar, impacto, recompensa |

**Dónde se usan:**
- **Ecos:** en el desafío, uno por paso; los cumplidos se ven disueltos.
- **Guardianes:** en la vista de su región.
- **Objetos:** el Códice abierto encabeza su vista. El portal, el cofre y el sello quedan registrados para usarlos más adelante.
- **Efectos:** el estallido de recompensa acompaña la derrota al cobrar un contrato.

## Gremio de Aventureros: exterior, salas y emblemas de rango E–B

Siete hojas en WebP de `design/sprites-src/`, hechas con los prompts 50–56. Se renombraron con el nombre del recurso (ChatGPT les puso títulos descriptivos).

| Recurso | Origen | Salida | Formato final | Uso |
|---|---|---|---|---|
| Exterior del gremio (50) | `gremio-exterior.webp`, 4×4 con transparencia | `assets/environments/magnar/anim/gremio.webp`, registrado como `gremio` | celda 157×160; filas ambient, aviso, cobrar y rango | Tarjeta del gremio en Magnar: `cobrar` si hay recompensas, `aviso` si hay contratos nuevos y `ambient` en otro caso. La fila `rango` queda registrada. |
| Vestíbulo (51) | `gremio-interior.webp`, 2×2 de 768×512 | `img/gremio-interior.webp` (fija, 852×439) y `img/gremio-interior-anim.webp` (1536×792) | banner con fundido, como el de Hoy | Sala Registro |
| Recepción (52) | `gremio-recepcion.webp` | `img/gremio-recepcion(-anim).webp` | igual | Sala Recepción |
| Tablero (53) | `gremio-tablero.webp` | `img/gremio-tablero(-anim).webp` | igual | Sala Tablero |
| Recompensas (54) | `gremio-recompensas.webp` | `img/gremio-recompensas(-anim).webp` | igual | Sala Trofeos |
| Archivo (55) | `gremio-archivo.webp` | `img/gremio-archivo(-anim).webp` | igual | Sala Archivo |
| Emblemas E–B (56) | `rangos-1.webp`, 4×4 con transparencia | `assets/objects/rangos/rangos-1.webp`, registrado como `rangos-1` | celda 194×212; filas E, D, C y B; columnas bloqueado, rompiéndose, ganado y brillando | Registro y Trofeos (ganado o bloqueado); en la ceremonia de rango se reproduce la fila y se queda en «brillando». A y S siguen con la letra hasta que llegue el prompt 57. |

- **Banners.** De cada fotograma de 768×512 se recortan 58 px arriba y abajo, como permitía el prompt. La imagen fija es el primer fotograma a 852 px de ancho. `.bn-anim` toma la hoja animada de la variable `--a`; si no la tiene, usa la de Hoy.
- **Peso.** Exterior 232 KB y emblemas 305 KB (WebP 0.92); banners animados de 266–348 KB y fijos de 68–88 KB (0.88). Solo se descargan al abrir el gremio.

## Gremio: rangos A y S, personal, aventureros, objetos y decoración

Cinco hojas 4×4 con transparencia de `design/sprites-src/`, hechas con los prompts 57–61 y renombradas con el nombre del recurso.

| Recurso | Origen | Salida | Celda | Filas | Uso |
|---|---|---|---|---|---|
| Rangos A y S, sello e insignia (57) | `rangos-2.webp` | `assets/objects/rangos/rangos-2.webp` | 207×212 | A, S, sello, contrato | A y S como los demás rangos; el sello encima del título del gremio; la insignia de contrato junto a cada mazmorra vencida del Archivo. S lleva una cruz en lugar de la corona sobre la estrella del prompt. |
| Personal (58) | `gremio-personal.webp` | `assets/characters/gremio/gremio-personal.webp` | 202×220 | aldara, pip, garrick, vell | Sustituye a la inicial en círculo de `npc()` en todas las salas y en la ceremonia de rango. |
| Aventureros (59) | `gremio-aventureros.webp` | `assets/characters/gremio/gremio-aventureros.webp` | 188×211 (misma escala que el personal) | rina, bors, teo, nadia | Panel «En el salón» en Registro. |
| Objetos (60) | `gremio-objetos.webp` | `assets/objects/gremio/gremio-objetos.webp` | 149×160 | campana, cartel, sello, bolsa | Campanilla en el aviso de Hoy, cartel en cada amenaza avistada de Recepción y bolsa en «Contrato cumplido». El sello de cumplido queda registrado. |
| Decoración (61) | `gremio-deco.webp` (Gemini, 2048×2048) | `assets/objects/gremio/gremio-deco.webp` | 152×160 | chimenea, estandarte, farol, vitrina | Iconos animados de cabecera: estandarte en los contratos del Tablero, farol y chimenea en el Archivo, vitrina en los blasones de Trofeos. |

**Arreglos de la hoja 61 antes del recorte (documentados, no son frames inventados):**
- **Estandarte:** los fotogramas 3 y 4 cambiaban de forma (de estandarte con punta a bandera cuadrada); se sustituyeron por copias de los fotogramas 1 y 2, así que la animación alterna dos fotogramas.
- **Vitrina:** traía una franja verde del fondo de recorte dentro del cristal. Cada píxel verde se pintó con el color del cristal que tiene a su izquierda (48.046 píxeles).
- **Farol:** conserva el trozo de pared oscura que dibujó Gemini detrás, porque no se puede separar del farol sin inventar píxeles.

## Banner de Hoy según la hora (3 de diciembre de 2026)

| Franja | Horas | Imagen fija | Animación (2 × 2, fundido) | Origen |
|---|---|---|---|---|
| Mañana | 6:00 – 13:59 | `img/hoy-manana.webp` (852 × 439) | `img/hoy-manana-anim.webp` (1536 × 792) | `design/sprites-src/banner-hoy-manana.webp` |
| Atardecer | 14:00 – 19:59 | `img/hoy-atardecer.webp` (852 × 439) | `img/hoy-atardecer-anim.webp` (1536 × 792) | `design/sprites-src/banner-hoy-atardecer.webp` |
| Noche | 20:00 – 5:59 | `img/hoy.webp` (852 × 440, sin cambios) | `img/hoy-anim.webp` (1528 × 786, sin cambios) | `design/sprites-src/banner-hoy.webp` |

- **Recorte:** las hojas nuevas (1536 × 1024) se recortaron como los banners del gremio: a cada fotograma de 768 × 512 se le quitan 58 px arriba y 58 abajo. La imagen fija es el primer fotograma escalado a 852 px. WebP 0.88.
- **En la app:** `hoyTime()` elige la franja. Si la app sigue abierta cuando cambia la franja, cada minuto se comprueba y se cambia solo el banner.

## La Coronación, el Papa, la catedral y el espadón del Rey (9 de diciembre de 2026)

Cuatro imágenes hechas con ChatGPT a partir de `docs/expansion/08-prompts-coronacion.md`. Los PNG se guardaron en WebP sin pérdida (0 píxeles visibles distintos) con el nombre del recurso.

| Recurso | Origen | Salida | Celda | Filas | Uso |
|---|---|---|---|---|---|
| Rey de Magnar con espadón | `kalost-6-espadon.webp` | `assets/characters/kalost/anim/kalost-6c.webp` | 220×220 (celda entera, como las demás evoluciones) | idle, walk, attack, levelup | Sustituye a `kalost-6.webp` (después `kalost-6b.webp`). El nombre cambia para saltar la caché de 7 días. La hoja anterior sigue en `design/sprites-src/kalost-6.webp` y en git. |
| El Papa | `papa.webp` | `assets/characters/papa/papa.webp` | 206×220 | idle, habla, bendice, corona | `bendice` en la bendición final de la Coronación; `habla` en la tarjeta de la catedral. |
| Catedral de Magnar | `lugar-catedral.webp` | `assets/environments/magnar/anim/catedral.webp` | 163×160 | ambient, locked, unlock, here | `locked` con niebla antes del nivel 50; `unlock` una vez la primera vez que se abre; después `here`. |
| Coronación (banner) | `banner-coronacion.webp` (1536×1024) | `img/coronacion.webp` (1536×1024, WebP 0.86) | 4 escenas de 768×512 | arrodillado, corona alzada, coronación, «¡Viva el Rey!» | Se muestran una tras otra (2,8 s cada una, fundido) en la ventana de la Coronación. |

- **Recorte:** igual que las hojas anteriores: una caja común para las 16 celdas y altura de 220 px (160 px la catedral). Ninguna celda trae restos de la vecina (revisado sobre fondo magenta).
- **Rey, versión del 12 de diciembre:** hoja nueva (`Héroe pixel art con espadón gigante.png`, guardada sobre `kalost-6-espadon.webp`). En la fila `walk` ahora lleva el espadón en la mano en lugar de una espada pequeña. Salida `kalost-6c.webp`; el nombre cambia otra vez para saltar la caché.

## Bestiario: Dullahan y bestias aliadas (20 de diciembre de 2026)

Siete hojas hechas con ChatGPT con los prompts de esta conversación, usando la lámina «Bestiario de Magnar» solo como referencia de estilo. Los PNG se guardaron en WebP sin pérdida en `design/sprites-src/bestia-*.webp`. En la app como `jefe-<id>` (ver `docs/expansion/07-implementado.md`, «Bestiario»).

| Recurso | Origen | Salida | Celda | Filas |
|---|---|---|---|---|
| Dullahan (`jefe-dullahan`) | `bestia-dullahan.webp` | `assets/characters/bestias/dullahan.webp` | 229×220 | idle, ataque (galope), golpe, derrota |
| Grifo | `bestia-grifo.webp` | `assets/characters/bestias/grifo.webp` | 244×220 | idle, ataque, golpe, aliado |
| Coloso | `bestia-coloso.webp` | `assets/characters/bestias/coloso.webp` | 269×220 | idle, ataque, golpe, aliado |
| Wyvern | `bestia-wyvern.webp` | `assets/characters/bestias/wyvern.webp` | 239×220 | idle, ataque, golpe, aliado |
| Oso Colosal | `bestia-oso.webp` | `assets/characters/bestias/oso.webp` | 249×220 | idle, ataque, golpe, aliado |
| Fenrir | `bestia-fenrir.webp` | `assets/characters/bestias/fenrir.webp` | 263×220 | idle, ataque, golpe, aliado |
| Sleipnir | `bestia-sleipnir.webp` | `assets/characters/bestias/sleipnir-b.webp` | 229×220 | idle, ataque, golpe, aliado |
| Kitsune | `bestia-kitsune.webp` | `assets/characters/bestias/kitsune.webp` | 243×220 | idle, ataque, golpe, aliado |
| Kirin | `bestia-kirin.webp` | `assets/characters/bestias/kirin.webp` | 242×220 | idle, ataque, golpe, aliado (llamas celestes) |
| Mantícora | `bestia-manticora.webp` | `assets/characters/bestias/manticora.webp` | 239×220 | idle, ataque, golpe, aliado |
| Brann en la forja (`brann-forja`) | `brann-forja.webp` | `assets/characters/brann/brann-forja.webp` | 212×220 | idle, habla, forja, lista |
| Mithril (`mithril`) | `mithril.webp` | `assets/objects/mithril/mithril.webp` | 248×220 | lingote, collar, alforjas, corona |
| Lord Vampiro (`jefe-vampiro`) | `jefe-vampiro.webp` | `assets/characters/bestias/vampiro.webp` | 228×220 | idle, ataque, golpe, derrota |

- **Recorte:** las celdas se separan por las bandas vacías de cada fila; cada celda conserva la posición que le dio el artista y todas comparten una caja común, escalada a 220 px de alto (WebP 0.92). Los píxeles con alfa ≤ 40 se descartan: Grifo y Sleipnir traían un velo blanco casi invisible.
- **Sleipnir, versión del 21 de diciembre:** hoja nueva (`Hoja de sprites del carnero púrpura.png`, guardada sobre `bestia-sleipnir.webp`; la anterior sigue en git). Sus celdas tienen bandas vacías entre sí y no se pierde ningún píxel. Salida `sleipnir-b.webp`: el nombre cambia para saltar la caché de 7 días.
- **Kitsune (22 de diciembre):** en la fila de ataque las llamas se cruzan entre columnas, así que se recortó por trazos conexos y no por líneas rectas. Se descartan los píxeles con alfa ≤ 128 (halo de las llamas).
- **Lord Vampiro (22 de diciembre):** recortado por trazos conexos, igual que el Kitsune. Kirin, Mantícora, Brann y el mithril (misma fecha), también.
- Todas miran a la izquierda. En el Dullahan, la espada que cae en la fila de derrota queda dentro de su celda.
