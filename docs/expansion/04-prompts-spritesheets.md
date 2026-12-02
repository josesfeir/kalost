# D. Paquete de prompts para spritesheets

## Cómo usar este paquete (léelo antes de generar)

**Lo que ChatGPT puede y no puede garantizar.** Ninguna herramienta de generación de imágenes garantiza una cuadrícula alineada al píxel ni medidas exactas por fotograma. Por eso estos prompts **no piden medidas en píxeles**, sino lo que sí cumple bien:
- una imagen cuadrada de 4 × 4;
- la misma figura y escala en todas las celdas;
- márgenes amplios;
- nada fuera de su celda.

La precisión la pone la etapa siguiente.

**Procedimiento por etapas (el mismo que ya usamos con éxito):**
1. **Una hoja por chat**, con las referencias indicadas adjuntas.
2. **El primer general primero.** Cuando esté bien, adjúntalo como referencia de escala en los otros 11, para que todos parezcan del mismo juego.
3. **Guárdala** en WebP con el nombre indicado y mándamela (si ChatGPT la entrega en PNG, también sirve: yo la paso a WebP). La herramienta de recorte:
   - quita el fondo (también el verde #00FF00 y la bruma blanca);
   - alinea las 16 celdas a una caja común (o por la base);
   - reduce a la celda final y exporta WebP.
4. **Si una hoja sale mal**, pide en el mismo chat: *«Repite la hoja con 4 × 4 celdas exactas, la misma figura del mismo tamaño en la misma posición en todas, márgenes amplios y fondo transparente real.»*
5. **Lo que no se puede arreglar recortando**: hay que regenerarlo. Esto incluye diseños distintos entre fotogramas, una figura cortada por el borde o 3 × 4 celdas.

**Lo que tienes que aceptar del formato:**
- Las celdas finales son de ~220 px (personajes) o ~160 px (escenarios) y se reducen con suavizado, igual que las hojas actuales; no es pixel art de escalado entero.
- **4 animaciones por hoja.** Por eso cada recurso lleva solo las 4 que tienen sentido: los jefes no caminan, porque no hay mapa por el que moverse.

**Lo que NO hace falta generar:**
- **Kalost:** sus 6 hojas (idle, walk, attack, levelup) cubren todo; no recibe daño, porque en Kalost no hay castigo.
- **Lumen** (idle, talk, happy, point).
- **El Rey Demonio en el trono.**
- **Los 4 blasones de las verdades del Acto I**, que ya existen.

## Resumen de las 61 hojas

| Grupo | Hojas | Prioridad |
|---|---|---|
| Generales | 12 | Fase 5a (imprescindible) |
| Blasones nuevos | 4 | Fase 5a |
| Mazmorras | 12 | Fase 5b |
| Regiones | 4 | Fase 5b |
| Rey final + Fortaleza | 2 | Fase 5b |
| Ecos (enemigos menores) | 12 | Fase 5c (opcional) |
| Guardianes, objetos y efectos | 3 | Fase 5c |
| Gremio de Aventureros: exterior, 5 banners de sala, 2 de emblemas de rango, 2 de NPC y 2 de objetos | 12 | Fase 4 (exterior, banners y emblemas) y 5c (el resto) |

Mientras falte arte, la app muestra el sprite de la mazmorra o la silueta del general, para que el sistema se pueda implementar y probar antes de tener las 49 hojas.

## 1. Generales (12)

### 1. General 1: El Susurrador (Bosque de la Calma)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-susurrador.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp` y `design/sprites-src/kalost-6.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/susurrador/jefe-susurrador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 1: El Susurrador (Bosque de la Calma).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Espíritu encapuchado, alto y delgado, flotando a ras de suelo. Túnica lila desgastada que termina en jirones sólidos (no humo). En vez de cara, una máscara pálida con solo una boca sonriente cosida. Dedos muy largos y finos. Cuelga de su cinturón un pequeño reloj de arena cuya arena SUBE. Lleva bordado en el pecho el sello del Rey Demonio: un ojo dorado.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8 y lila #D8B4FF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, murmura: se inclina hacia delante, acerca la mano a la boca y de ella sale una pequeña cinta lila de palabras sin letras que se queda dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 2. General 2: El Hipnotizador (Reino del Foco)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-hipnotizador.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/hipnotizador/jefe-hipnotizador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 2: El Hipnotizador (Reino del Foco).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Mago de feria alto y delgado, sonrisa amplia. Sombrero de copa morado con una espiral dorada, monóculo con espiral girando sobre un ojo magenta. Capa de terciopelo violeta con espirales ámbar. En una mano balancea un reloj de bolsillo dorado como péndulo. Broche con el sello del Rey Demonio (un ojo dorado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, hipnotiza: balancea el péndulo de lado a lado y de él salen anillos en espiral ámbar que crecen y se desvanecen dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 3. General 3: El Devorador de Recompensas (Cumbres del Cuerpo)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-devorador.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/devorador/jefe-devorador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 3: El Devorador de Recompensas (Cumbres del Cuerpo).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Cofre mímico grande y gordo de madera oscura con herrajes dorados, sobre dos patas cortas. La tapa es una boca con dientes hechos de monedas de oro y una lengua larga violeta. Encima lleva una corona hecha de cajas de regalo con lazos. Dos ojos magenta brillan en la ranura de la cerradura. El cierre tiene la forma del sello del Rey Demonio (un ojo dorado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, tienta: abre la tapa de golpe, saca la lengua y escupe tres monedas y un caramelo que caen y rebotan dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 4. General 4: El Eterno (Ciudad de los Vínculos)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-eterno.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/eterno/jefe-eterno.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 4: El Eterno (Ciudad de los Vínculos).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Serpiente uróboros enroscada en círculo vertical mordiéndose la cola, de escamas violeta oscuro con reflejos rosa. Varios ojos magenta pequeños a lo largo del anillo. Una cadena de hierro rota atraviesa el círculo. En su frente, el sello del Rey Demonio (un ojo dorado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, atrapa: el anillo gira y se aprieta, y la cadena se tensa con un destello rosa.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 5. General 5: El Señor del Mañana (Reino del Foco)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-manana.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/manana/jefe-manana.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 5: El Señor del Mañana (Reino del Foco).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Aristócrata elegante y delgado cuya cabeza es un reloj de bronce redondo con las agujas a un minuto de la medianoche; dos ojos magenta brillan detrás de la esfera. Capa larga hecha de hojas de calendario superpuestas (sin números ni letras legibles), guantes blancos, bastón con un reloj de arena en la punta. Sello del Rey Demonio (un ojo dorado) en el pecho.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, pospone: hace una reverencia, levanta el bastón y una hoja de calendario en blanco sale volando y gira dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 6. General 6: El Perfeccionista (Reino del Foco)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-perfeccionista.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/perfeccionista/jefe-perfeccionista.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 6: El Perfeccionista (Reino del Foco).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Caballero-estatua de mármol blanco con vetas doradas. Máscara de porcelana con una grieta fina y ojos magenta. Empuña una regla larga de oro como espada y lleva un cincel enorme en la otra mano. Hombreras talladas como molduras. Sello del Rey Demonio (un ojo dorado) grabado en el peto.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y blanco mármol #F1EEFF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, corrige: alza la regla y lanza un tajo recto que deja una línea dorada de medición dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 7. General 7: El Espectro de la Desesperanza (Bosque de la Calma)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-espectro.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/espectro/jefe-espectro.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 7: El Espectro de la Desesperanza (Bosque de la Calma).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Fantasma con forma de nube de lluvia gris azulada, con brazos largos de niebla sólida (con contorno). Sus ojos son dos gotas de agua magenta. En el centro del pecho, dentro de una jaula de nubes, brilla un pequeño sol poniente naranja. El sello del Rey Demonio (un ojo dorado) flota en su frente.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8 apagado y gris azulado como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, apaga: se encoge, deja caer una cortina corta de lluvia gris y el sol de su pecho se oscurece un momento.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 8. General 8: La Hidra del Exceso (Bosque de la Calma)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-hidra.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/hidra/jefe-hidra.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 8: La Hidra del Exceso (Bosque de la Calma).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Hidra de cinco cabezas sobre un cuerpo compacto de escamas lila y vientre turquesa. Cada cabeza muerde un pergamino de tareas enrollado (sin texto legible). Ojos magenta. En el pecho, el sello del Rey Demonio (un ojo dorado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con lila #D8B4FF y turquesa #7CF0C8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, abruma: las cinco cabezas se lanzan hacia delante a la vez y los pergaminos se despliegan un poco, siempre dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 9. General 9: El Carcelero (Cumbres del Cuerpo)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-carcelero.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/carcelero/jefe-carcelero.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 9: El Carcelero (Cumbres del Cuerpo).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Carcelero enorme y robusto. Su torso es una jaula de hierro con un pequeño reloj encerrado dentro. Un llavero gigante de llaves que en lugar de cabezas tienen relojes cuelga de su cinto, y cadenas cortas rodean sus brazos. Casco de hierro con dos ojos magenta. El sello del Rey Demonio (un ojo dorado) está remachado en el cinturón.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C y hierro como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, encierra: golpea el suelo con el llavero y unas cadenas cortas salen disparadas y se cruzan delante de él dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 10. General 10: El Titán de la Inercia (Cumbres del Cuerpo)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-titan.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/titan/jefe-titan.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 10: El Titán de la Inercia (Cumbres del Cuerpo).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Gólem de roca enorme y redondeado, sentado y medio hundido en una roca con forma de sillón. Cubierto de musgo verde y pequeñas flores. Párpados de piedra pesados, casi cerrados, con ojos magenta tenues. Una runa con el sello del Rey Demonio (un ojo dorado) brilla en su pecho.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C y musgo verde como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, pesa: bosteza enorme y suelta una ola de aire pesado (anillos de polvo marrón con contorno) que se queda dentro de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 11. General 11: El Cuervo de la Comparación (Ciudad de los Vínculos)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-cuervo.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/cuervo/jefe-cuervo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 11: El Cuervo de la Comparación (Ciudad de los Vínculos).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Cuervo gigante posado, de plumas negras violáceas. Algunas plumas de las alas son esquirlas de espejo que reflejan siluetas pequeñas de otros viajeros (solo siluetas, sin caras). Ojos magenta. Collar con el sello del Rey Demonio (un ojo dorado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, compara: abre las alas de golpe y las plumas-espejo destellan en rosa.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 12. General 12: El Espejo (Ciudad de los Vínculos)

| Dato | Valor |
|---|---|
| Archivo para guardar | `jefe-espejo.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma) |
| Dirección | Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/espejo/jefe-espejo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: General 12: El Espejo (Ciudad de los Vínculos).

REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.

DESCRIPCIÓN: Espejo vivo de cuerpo entero con un marco de espinas oscuras y dos patas de garra. En el cristal se ve una silueta gris y congelada de un joven aventurero (sin rasgos detallados). Encima del marco, el sello del Rey Demonio (un ojo dorado) con un ojo magenta abierto.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 y plata como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.
2. ATAQUE, refleja: el cristal se ilumina y la silueta gris se estira hacia fuera como un reflejo, sin salir de la celda.
3. GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.
4. DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 2. Blasones nuevos (4)

### 13. Blasones de generales A

| Dato | Valor |
|---|---|
| Archivo para guardar | `blasones-generales-a.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/escudo-6-leyendas.webp` |
| Celda final tras recorte | 185 × 212 px (igual que los 24 blasones actuales) |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/blasones/generales-a.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Blasones de generales A.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. La silueta del escudo, su tamaño, su contorno y su acabado deben ser IDÉNTICOS a los de las referencias.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo escudo heráldico de frente, centrado en cada celda, que ocupe el 75 % de la celda, siempre con el mismo tamaño, posición y silueta (escudo clásico con punta abajo y borde metálico grueso). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo escudo, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un escudo por fila, borde de PLATA, fondo azul noche):
1. Ahora (El Señor del Mañana): reloj de arena dorado volcado y una flecha que sale hacia delante.
2. Hecho (El Perfeccionista): estatua sencilla terminada con un cincel cruzado.
3. Aún queda luz (El Espectro): sol poniente naranja que asoma bajo una nube.
4. Un paso a la vez (La Hidra): tres pergaminos ordenados en fila con un sello de cera.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes completos; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 14. Blasones de generales B

| Dato | Valor |
|---|---|
| Archivo para guardar | `blasones-generales-b.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/escudo-6-leyendas.webp` |
| Celda final tras recorte | 185 × 212 px (igual que los 24 blasones actuales) |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/blasones/generales-b.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Blasones de generales B.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. La silueta del escudo, su tamaño, su contorno y su acabado deben ser IDÉNTICOS a los de las referencias.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo escudo heráldico de frente, centrado en cada celda, que ocupe el 75 % de la celda, siempre con el mismo tamaño, posición y silueta (escudo clásico con punta abajo y borde metálico grueso). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo escudo, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un escudo por fila, borde de PLATA, fondo azul noche):
1. Quince minutos (El Carcelero): llave dorada dentro de un reloj abierto.
2. En marcha (El Titán): bota en marcha sobre una roca partida.
3. Mi propio camino (El Cuervo): pluma única blanca sobre un sendero.
4. Quien elijo ser (El Espejo): espejo partido del que sale luz turquesa.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes completos; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 15. Blasones de las regiones

| Dato | Valor |
|---|---|
| Archivo para guardar | `blasones-regiones.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/escudo-6-leyendas.webp` |
| Celda final tras recorte | 185 × 212 px (igual que los 24 blasones actuales) |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/blasones/regiones.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Blasones de las regiones.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. La silueta del escudo, su tamaño, su contorno y su acabado deben ser IDÉNTICOS a los de las referencias.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo escudo heráldico de frente, centrado en cada celda, que ocupe el 75 % de la celda, siempre con el mismo tamaño, posición y silueta (escudo clásico con punta abajo y borde metálico grueso). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo escudo, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un escudo por fila, borde de ORO, fondo del color de cada región):
1. Reino del Foco liberado: torre de observatorio con una estrella ámbar (fondo azul noche).
2. Bosque de la Calma liberado: árbol turquesa sobre un lago (fondo lila oscuro).
3. Cumbres del Cuerpo liberadas: pico nevado con un martillo (fondo brasa oscuro).
4. Ciudad de los Vínculos liberada: dos faroles unidos por un puente (fondo rosa oscuro).

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes completos; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 16. Blasones del epílogo

| Dato | Valor |
|---|---|
| Archivo para guardar | `blasones-epilogo.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/escudo-6-leyendas.webp` |
| Celda final tras recorte | 185 × 212 px (igual que los 24 blasones actuales) |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/blasones/epilogo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Blasones del epílogo.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. La silueta del escudo, su tamaño, su contorno y su acabado deben ser IDÉNTICOS a los de las referencias.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo escudo heráldico de frente, centrado en cada celda, que ocupe el 75 % de la celda, siempre con el mismo tamaño, posición y silueta (escudo clásico con punta abajo y borde metálico grueso). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo escudo, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un escudo por fila, borde de ORO ornamentado con gemas, fondo púrpura real):
1. Magnar liberado: el sol saliendo sobre la Fortaleza del Velo vacía.
2. Códice completo: libro abierto con una llama turquesa.
3. El regreso: farol encendido sobre una puerta abierta.
4. Peregrino: bastón de viajero cruzado con un mapa.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes completos; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 3. Mazmorras (12)

### 17. Mazmorra: La Gruta de los Murmullos

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-susurrador.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/susurrador/mazmorra-susurrador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Gruta de los Murmullos.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Entrada de una gruta de roca violeta entre raíces de árbol, con helechos y pequeños hongos turquesa luminosos. Sobre la entrada, el sello del Rey Demonio (un ojo dorado) tallado en la roca.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8 y lila #D8B4FF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 18. Mazmorra: El Teatro de las Espirales

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-hipnotizador.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/hipnotizador/mazmorra-hipnotizador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Teatro de las Espirales.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Pequeño teatro de piedra con telón violeta y focos de linterna ámbar; espirales doradas pintadas en el arco del escenario, con el sello del ojo en la cima.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 19. Mazmorra: La Despensa Sin Fondo

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-devorador.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/devorador/mazmorra-devorador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Despensa Sin Fondo.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Despensa de piedra excavada en la montaña, con barriles, sacos, montones de monedas y cajas de regalo; una gran puerta redonda con el sello del ojo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 20. Mazmorra: El Círculo Sin Salida

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-eterno.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/eterno/mazmorra-eterno.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Círculo Sin Salida.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Plaza circular de adoquines rodeada por un muro en anillo sin puertas, con una cadena gigante enroscada alrededor y el sello del ojo en el centro del suelo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 21. Mazmorra: El Palacio del Reloj Parado

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-manana.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/manana/mazmorra-manana.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Palacio del Reloj Parado.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Pequeño palacio con una torre de reloj grande en el centro, con las agujas paradas a un minuto de la medianoche; hojas de calendario en blanco por el suelo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 22. Mazmorra: El Taller de las Obras Inacabadas

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-perfeccionista.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/perfeccionista/mazmorra-perfeccionista.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Taller de las Obras Inacabadas.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Taller de escultor al aire libre lleno de estatuas de mármol a medio terminar, andamios y cinceles; una gran estatua sin cabeza en el centro.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y mármol como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 23. Mazmorra: El Pantano del Ocaso

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-espectro.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/espectro/mazmorra-espectro.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Pantano del Ocaso.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Pantano gris con árboles muertos, charcos y una nube de lluvia baja; detrás, un sol poniente naranja medio tapado.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa apagado y naranja como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 24. Mazmorra: El Lago de las Mil Tareas

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-hidra.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/hidra/mazmorra-hidra.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: El Lago de las Mil Tareas.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Pequeño lago oscuro con montones de pergaminos flotando y un islote rocoso en el centro con el sello del ojo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con lila #D8B4FF y turquesa #7CF0C8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 25. Mazmorra: La Prisión de las Horas

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-carcelero.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/carcelero/mazmorra-carcelero.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Prisión de las Horas.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Prisión de piedra en un risco nevado, con celdas de barrotes que guardan relojes de arena; antorchas y cadenas.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con hierro y brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 26. Mazmorra: La Cantera Dormida

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-titan.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/titan/mazmorra-titan.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Cantera Dormida.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Cantera de piedra con bloques a medio cortar, herramientas abandonadas cubiertas de musgo y un gran asiento de roca vacío.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con piedra y musgo verde como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 27. Mazmorra: La Torre de los Espejos Ajenos

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-cuervo.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/cuervo/mazmorra-cuervo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Torre de los Espejos Ajenos.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Torre fina y alta de piedra con ventanas de espejo que reflejan siluetas; nido de ramas negras en la cima.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 28. Mazmorra: La Sala del Reflejo

| Dato | Valor |
|---|---|
| Archivo para guardar | `mazmorra-espejo.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia (bucles) y liberada (bucle) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/bosses/espejo/mazmorra-espejo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Mazmorra: La Sala del Reflejo.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Salón pequeño de mármol oscuro con un único espejo grande de marco de espinas al fondo y suelo pulido que refleja.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 y plata como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.
2. ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.
3. PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.
4. LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes, criaturas o el general (solo sus ojos en la fila 3); cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 4. Regiones (4)

### 29. Región: Reino del Foco

| Dato | Valor |
|---|---|
| Archivo para guardar | `region-foco.webp` |
| Adjuntar | `design/sprites-src/lugar-2-aldea.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | bloqueada, ambiente, desbloqueo (una vez), liberada |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/environments/regions/region-foco.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Región: Reino del Foco.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño. Esta región es un poco más grande y rica en detalles que un lugar normal, pero cabe en la misma celda.

DESCRIPCIÓN: Ciudad-academia dorada sobre una colina, con torres de observatorio con cúpulas, faroles ámbar y un gran telescopio.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. BLOQUEADA: cubierta por niebla violeta sólida con contorno, colores apagados; la niebla se mueve despacio.
2. AMBIENTE: colores normales con animaciones suaves de ambiente en bucle (faroles, agua, humo de chimenea con contorno).
3. DESBLOQUEO: la niebla se abre del centro hacia fuera en 4 pasos hasta mostrar la región completa.
4. LIBERADA: como AMBIENTE, con una luz turquesa y dorada más intensa y chispas sólidas que suben.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 30. Región: Bosque de la Calma

| Dato | Valor |
|---|---|
| Archivo para guardar | `region-calma.webp` |
| Adjuntar | `design/sprites-src/lugar-2-aldea.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | bloqueada, ambiente, desbloqueo (una vez), liberada |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/environments/regions/region-calma.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Región: Bosque de la Calma.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño. Esta región es un poco más grande y rica en detalles que un lugar normal, pero cabe en la misma celda.

DESCRIPCIÓN: Bosque de árboles turquesa y lila alrededor de un pequeño lago quieto, con luciérnagas y una cabaña de ermitaña.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8 y lila #D8B4FF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. BLOQUEADA: cubierta por niebla violeta sólida con contorno, colores apagados; la niebla se mueve despacio.
2. AMBIENTE: colores normales con animaciones suaves de ambiente en bucle (faroles, agua, humo de chimenea con contorno).
3. DESBLOQUEO: la niebla se abre del centro hacia fuera en 4 pasos hasta mostrar la región completa.
4. LIBERADA: como AMBIENTE, con una luz turquesa y dorada más intensa y chispas sólidas que suben.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 31. Región: Cumbres del Cuerpo

| Dato | Valor |
|---|---|
| Archivo para guardar | `region-cuerpo.webp` |
| Adjuntar | `design/sprites-src/lugar-2-aldea.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | bloqueada, ambiente, desbloqueo (una vez), liberada |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/environments/regions/region-cuerpo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Región: Cumbres del Cuerpo.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño. Esta región es un poco más grande y rica en detalles que un lugar normal, pero cabe en la misma celda.

DESCRIPCIÓN: Picos nevados con una forja encendida en la ladera, un puente colgante y una cascada.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. BLOQUEADA: cubierta por niebla violeta sólida con contorno, colores apagados; la niebla se mueve despacio.
2. AMBIENTE: colores normales con animaciones suaves de ambiente en bucle (faroles, agua, humo de chimenea con contorno).
3. DESBLOQUEO: la niebla se abre del centro hacia fuera en 4 pasos hasta mostrar la región completa.
4. LIBERADA: como AMBIENTE, con una luz turquesa y dorada más intensa y chispas sólidas que suben.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 32. Región: Ciudad de los Vínculos

| Dato | Valor |
|---|---|
| Archivo para guardar | `region-vinculos.webp` |
| Adjuntar | `design/sprites-src/lugar-2-aldea.webp` y `design/sprites-src/lugar-6-torre.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | bloqueada, ambiente, desbloqueo (una vez), liberada |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/environments/regions/region-vinculos.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Región: Ciudad de los Vínculos.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño. Esta región es un poco más grande y rica en detalles que un lugar normal, pero cabe en la misma celda.

DESCRIPCIÓN: Ciudad pequeña de tejados violeta alrededor de una plaza con fuente, unida por puentes y guirnaldas de faroles rosas.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. BLOQUEADA: cubierta por niebla violeta sólida con contorno, colores apagados; la niebla se mueve despacio.
2. AMBIENTE: colores normales con animaciones suaves de ambiente en bucle (faroles, agua, humo de chimenea con contorno).
3. DESBLOQUEO: la niebla se abre del centro hacia fuera en 4 pasos hasta mostrar la región completa.
4. LIBERADA: como AMBIENTE, con una luz turquesa y dorada más intensa y chispas sólidas que suben.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 5. Rey Demonio final y Fortaleza (2)

### 33. El Rey Demonio, forma final (de pie)

| Dato | Valor |
|---|---|
| Archivo para guardar | `rey-final.webp` |
| Adjuntar | `design/sprites-src/rey-demonio.webp` (obligatorio) y `design/sprites-src/kalost-6.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle, ataque, golpe, derrota |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/characters/rey-demonio/anim/rey-final.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: El Rey Demonio, forma final (de pie).

REFERENCIA ADJUNTA OBLIGATORIA: el Rey Demonio sentado en su trono. Es EXACTAMENTE el mismo personaje (misma corona dorada, mismos cuernos, misma cara en sombra con ojos magenta, misma capa violeta con detalles dorados y la gema del pecho), ahora DE PIE y sin trono, con un cetro coronado por el ojo dorado.

DESCRIPCIÓN: El Rey Demonio de pie, alto e imponente, en su forma final. Detrás de él flotan en círculo doce pequeñas llamas violeta apagadas (las de sus generales vencidos), dentro de la celda.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con magenta y violeta #6E4BD8 con oro #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: respira, la capa ondea, los ojos laten.
2. ATAQUE: levanta el cetro y lanza una niebla violeta sólida en espiral que se queda dentro de la celda.
3. GOLPE: recibe luz turquesa #7CF0C8, se tapa la cara con el brazo y vuelve.
4. DERROTA: se desarma en niebla violeta que se aclara a luz turquesa; queda solo la corona dorada cayendo y, en el fotograma 4, la corona en el suelo con unas chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; trono; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 34. La Fortaleza del Velo

| Dato | Valor |
|---|---|
| Archivo para guardar | `fortaleza.webp` |
| Adjuntar | `design/sprites-src/lugar-6-torre.webp` y `design/sprites-src/rey-demonio.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | sellada, abierta, presencia, liberada |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.85) en `public/assets/environments/regions/fortaleza.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: La Fortaleza del Velo.

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Fortaleza oscura de piedra violeta sobre un risco, con torres puntiagudas, el estandarte del ojo dorado y un velo de niebla violeta sólida alrededor.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con violeta #6E4BD8 y magenta como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. SELLADA: rodeada de un velo violeta denso que se mueve despacio; ventanas apagadas.
2. ABIERTA: el velo se ha retirado a la base; las ventanas brillan en magenta.
3. PRESENCIA: dos grandes ojos magenta laten sobre la puerta y el estandarte ondea.
4. LIBERADA: el velo desaparece, la luz turquesa y dorada baña la fortaleza, el estandarte cae y salen chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 6. Ecos de las mazmorras (12)

### 35. Ecos de El Susurrador: Murmullos

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-susurrador.webp` |
| Adjuntar | la hoja terminada `jefe-susurrador.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/susurrador/eco-susurrador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Susurrador: Murmullos.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Polilla pequeña hecha de niebla sólida lila con contorno, alas con un ojito magenta dibujado en cada una. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8 y lila #D8B4FF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 36. Ecos de El Hipnotizador: Destellos

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-hipnotizador.webp` |
| Adjuntar | la hoja terminada `jefe-hipnotizador.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/hipnotizador/eco-hipnotizador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Hipnotizador: Destellos.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Orbe flotante del tamaño de un puño, con una espiral ámbar que gira en su interior y una pequeña cola de chispas. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 37. Ecos de El Devorador de Recompensas: Golosos

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-devorador.webp` |
| Adjuntar | la hoja terminada `jefe-devorador.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/devorador/eco-devorador.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Devorador de Recompensas: Golosos.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Diablillo de caramelo redondo y brillante, con cuernitos de azúcar, envoltorio retorcido como cola y sonrisa glotona. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 38. Ecos de El Eterno: Eslabones

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-eterno.webp` |
| Adjuntar | la hoja terminada `jefe-eterno.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/eterno/eco-eterno.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Eterno: Eslabones.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Eslabón de cadena vivo con dos ojitos magenta, que se mueve enroscándose como un gusano. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 39. Ecos de El Señor del Mañana: Postergadores

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-manana.webp` |
| Adjuntar | la hoja terminada `jefe-manana.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/manana/eco-manana.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Señor del Mañana: Postergadores.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Caracol lento y somnoliento cuya concha es un pequeño calendario enrollado (sin números). Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 40. Ecos de El Perfeccionista: Borradores

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-perfeccionista.webp` |
| Adjuntar | la hoja terminada `jefe-perfeccionista.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/perfeccionista/eco-perfeccionista.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Perfeccionista: Borradores.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Golem pequeño hecho de una hoja de papel arrugada, con un lápiz por brazo y cara de disgusto. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con blanco #F1EEFF y ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 41. Ecos de El Espectro de la Desesperanza: Gotas grises

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-espectro.webp` |
| Adjuntar | la hoja terminada `jefe-espectro.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/espectro/eco-espectro.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Espectro de la Desesperanza: Gotas grises.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Gota de lluvia gris azulada con cara triste, que deja un pequeño charco al rebotar. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con gris azulado como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 42. Ecos de La Hidra del Exceso: Cabecitas

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-hidra.webp` |
| Adjuntar | la hoja terminada `jefe-hidra.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/hidra/eco-hidra.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de La Hidra del Exceso: Cabecitas.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Cría de hidra de dos cabezas diminutas, cada una con un pergamino pequeño en la boca. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con lila #D8B4FF como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 43. Ecos de El Carcelero: Grilletes vivientes

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-carcelero.webp` |
| Adjuntar | la hoja terminada `jefe-carcelero.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/carcelero/eco-carcelero.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Carcelero: Grilletes vivientes.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Grillete de hierro con un candado como cara, que salta sobre su cadena corta. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con hierro y brasa #FFB45C como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 44. Ecos de El Titán de la Inercia: Piedras somnolientas

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-titan.webp` |
| Adjuntar | la hoja terminada `jefe-titan.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/titan/eco-titan.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Titán de la Inercia: Piedras somnolientas.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Piedra redonda con musgo, párpados pesados y una burbuja de sueño (sin letras). Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con piedra y musgo verde como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 45. Ecos de El Cuervo de la Comparación: Ojos ajenos

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-cuervo.webp` |
| Adjuntar | la hoja terminada `jefe-cuervo.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/cuervo/eco-cuervo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Cuervo de la Comparación: Ojos ajenos.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Cuervito negro con una esquirla de espejo en el pecho que destella. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 46. Ecos de El Espejo: Reflejos

| Dato | Valor |
|---|---|
| Archivo para guardar | `eco-espejo.webp` |
| Adjuntar | la hoja terminada `jefe-espejo.webp` y `design/sprites-src/pequeno-monstruo.webp` (para la escala de criatura pequeña) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 120 px de alto |
| Animaciones | idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez) |
| Dirección | De frente, ligeramente en 3/4 hacia la izquierda |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/bosses/espejo/eco-espejo.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Ecos de El Espejo: Reflejos.

REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.

DESCRIPCIÓN: Fragmento de espejo flotante con forma de rombo y un ojo magenta dibujado en el reflejo. Es un "eco" menor de la mentira de su general.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con plata y rosa #FF6FD2 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.
2. ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.
3. GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.
4. DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 55 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; sangre o violencia gráfica; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 7. Guardianes, objetos y efectos (3)

### 47. Guardianes de las regiones (NPC)

| Dato | Valor |
|---|---|
| Archivo para guardar | `guardianes.webp` |
| Adjuntar | `design/sprites-src/lumen.webp` y `design/sprites-src/kalost-1.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | una fila por personaje: 2 fotogramas de reposo + 2 hablando, en bucle |
| Dirección | En 3/4 mirando hacia la derecha (hacia el usuario y Kalost) |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/characters/guardianes/guardianes.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Guardianes de las regiones (NPC).

REFERENCIAS ADJUNTAS: Lumen y Kalost. Los guardianes son humanos amables del mismo mundo, con las mismas proporciones, contorno y estilo que Kalost.

DESCRIPCIÓN: Cuatro personajes distintos, uno por fila, cada uno de cuerpo entero. Son guías amables, nunca amenazantes.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. ORIN, EL CARTÓGRAFO (Reino del Foco): anciano delgado con barba gris corta, anteojos redondos, túnica azul noche con bordes ámbar #FFD166, un mapa enrollado bajo el brazo. Fotogramas 1–2 reposo, 3–4 habla con la mano abierta.
2. SAEL, LA ERMITAÑA DEL LAGO (Bosque de la Calma): mujer de mediana edad, cabello largo plateado con hojas, capa turquesa #7CF0C8, bastón de madera con una luciérnaga en la punta. 1–2 reposo, 3–4 habla.
3. BRANN, EL HERRERO (Cumbres del Cuerpo): hombre fuerte de barba pelirroja, delantal de cuero, brazos con hollín, martillo al hombro, detalles brasa #FFB45C. 1–2 reposo, 3–4 habla.
4. MIRA, LA POSADERA (Ciudad de los Vínculos): mujer joven y sonriente, delantal rosa #FF6FD2, pañuelo en la cabeza, sostiene un farol. 1–2 reposo, 3–4 habla.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo personaje con el mismo diseño; todos los personajes con la misma altura, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; más de un personaje por celda; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 48. Objetos interactivos y coleccionables

| Dato | Valor |
|---|---|
| Archivo para guardar | `objetos-rpg.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/campamento.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | una fila por objeto, cada una se reproduce una vez |
| Dirección | De frente, ligeramente desde arriba |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/objects/rpg/objetos-rpg.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Objetos interactivos y coleccionables.

REFERENCIAS ADJUNTAS: copia su estilo, su contorno y su paleta.

DESCRIPCIÓN: Cuatro objetos distintos, uno por fila, centrados en su celda.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con oro #FFD166 y turquesa #7CF0C8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. CÓDICE DE LAS VERDADES: libro grueso de tapas violeta con esquinas doradas y el dibujo de una llama turquesa. 1 cerrado, 2 se abre, 3 abierto con páginas en blanco, 4 abierto con una luz turquesa que sale de las páginas.
2. PORTAL DE MAZMORRA: arco de piedra con una puerta sellada por el ojo dorado del Rey. 1 cerrado, 2 grietas de luz, 3 la puerta se abre, 4 abierto con luz dorada dentro.
3. COFRE DE RECOMPENSA: cofre pequeño de madera con herrajes dorados (no es un monstruo, no tiene cara). 1 cerrado, 2 la tapa se levanta, 3 abierto con luz, 4 abierto con 3 monedas y chispas.
4. SELLO DEL REY: medallón violeta con el ojo dorado. 1 entero, 2 agrietado, 3 se parte en dos, 4 los trozos se deshacen en chispas turquesa.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo objeto con la misma forma, el mismo tamaño y la misma posición: centrado y apoyado en la misma línea. El objeto ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 49. Efectos visuales de combate y recompensa

| Dato | Valor |
|---|---|
| Archivo para guardar | `fx-rpg.webp` |
| Adjuntar | `design/sprites-src/kalost-6.webp` (para el estilo de los destellos) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | una fila por efecto, cada una se reproduce una vez |
| Dirección | Centrado; el corte de luz va de abajo a la izquierda hacia arriba a la derecha |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/fx/fx-rpg.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Efectos visuales de combate y recompensa.

REFERENCIA ADJUNTA: copia el estilo de los brillos y del contorno.

DESCRIPCIÓN: Cuatro efectos aislados, sin personajes, cada uno centrado en su celda. Formas sólidas de pixel art con contorno; nada de bruma difusa.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con turquesa #7CF0C8, oro #FFD166 y violeta #6E4BD8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. LUZ DE LA VERDAD: corte diagonal de luz turquesa y blanca. 1 chispa, 2 el corte cruza, 3 el corte se ensancha y suelta chispas, 4 solo quedan 3 chispas.
2. DISIPAR LA MENTIRA: nube violeta sólida con contorno. 1 nube compacta, 2 se agrieta, 3 se rompe en jirones, 4 jirones pequeños casi desaparecidos.
3. IMPACTO: estrella de impacto amarilla y blanca. 1 punto, 2 estrella grande, 3 estrella con anillo, 4 anillo que se desvanece.
4. RECOMPENSA: estallido dorado. 1 brillo pequeño, 2 explosión de rayos dorados, 3 lluvia de estrellitas y monedas pequeñas, 4 pocas estrellitas.

CONSISTENCIA: cada efecto está centrado en su celda, nace en el centro y ocupa como máximo el 80 % de la celda en su fotograma más grande; nada toca ni cruza el borde.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes u objetos; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

## 8. Gremio de Aventureros (12)

### 50. Exterior del Gremio de Aventureros (Claro del Despertar)

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-exterior.webp` |
| Adjuntar | `design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-2-aldea.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | ambiente, aviso, por cobrar, rango nuevo (bucles) |
| Dirección | Vista isométrica, la misma de los lugares de Magnar |
| Exportación | WebP original → recorte y WebP final (calidad 0.88) en `public/assets/environments/magnar/anim/gremio.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Exterior del Gremio de Aventureros (Claro del Despertar).

REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.

DESCRIPCIÓN: Edificio de gremio de aventureros de dos plantas en un claro del bosque: muros de piedra y entramado de madera, tejado violeta oscuro, una torre pequeña con una campana, la puerta doble abierta con luz cálida dentro, un estandarte con el emblema del gremio (una brújula dorada sobre una espada) y un tablón de anuncios junto a la puerta.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y violeta #6E4BD8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. AMBIENTE: ventanas cálidas, humo de chimenea con contorno, el estandarte ondea.
2. AVISO (hay un contrato nuevo): la campana de la torre se balancea y destella, y aparece un pergamino nuevo en el tablón.
3. POR COBRAR (hay una recompensa): un brillo dorado sale por la puerta y suben chispas sólidas.
4. RANGO NUEVO: fuegos artificiales pequeños y sólidos sobre el tejado, en turquesa y dorado.

CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; texto en el cartel; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 51. Interior del Gremio de Aventureros (vestíbulo)

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-interior.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` |
| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |
| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |
| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |
| Exportación | WebP original → WebP final 0.88 en `public/img/gremio-interior.webp` (el primer fotograma también se guarda como imagen fija) |

```text
Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Interior del Gremio de Aventureros (vestíbulo).

REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.

ESCENA: El gran salón de un gremio de aventureros de fantasía, de noche: vigas de madera, una chimenea encendida a la derecha, mesas largas con jarras, estandartes violeta con el emblema del gremio (una brújula dorada sobre una espada), escalera al fondo, ventanales con la luna. Al fondo, pequeños y sin protagonismo, dos o tres aventureros sentados.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px en personajes y objetos principales. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y madera cálida como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.

QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): fuego de la chimenea, llamas de las velas, un estandarte que ondea, humo de una jarra caliente con contorno

ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.

FONDO: la escena llena todo el fotograma (aquí no hay transparencia).

PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.
```

### 52. Recepción y mostrador del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-recepcion.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` |
| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |
| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |
| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |
| Exportación | WebP original → WebP final 0.88 en `public/img/gremio-recepcion.webp` (el primer fotograma también se guarda como imagen fija) |

```text
Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Recepción y mostrador del gremio.

REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.

ESCENA: Mostrador de madera pulida con una campanilla de latón, libros de registro, un tintero con pluma y una lámpara de aceite. Detrás, estanterías con pergaminos y un tablón pequeño con el emblema del gremio. El sitio del recepcionista queda vacío (el personaje se pone encima por separado).

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px en personajes y objetos principales. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.

QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): llama de la lámpara, brillo de la campanilla, una pluma que se mueve con la corriente

ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.

FONDO: la escena llena todo el fotograma (aquí no hay transparencia).

PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.
```

### 53. Tablero de misiones del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-tablero.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` |
| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |
| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |
| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |
| Exportación | WebP original → WebP final 0.88 en `public/img/gremio-tablero.webp` (el primer fotograma también se guarda como imagen fija) |

```text
Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Tablero de misiones del gremio.

REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.

ESCENA: Un gran tablón de corcho y madera clavado en una pared de piedra, lleno de pergaminos y carteles de contrato sujetos con clavos y lacre rojo (sin texto legible, solo garabatos). Algunos carteles llevan el sello de un ojo dorado (amenazas del Rey Demonio). Antorchas a los lados.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px en personajes y objetos principales. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y rojo de lacre como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.

QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): llamas de las antorchas, un cartel que se agita un poco, el sello de un contrato que brilla

ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.

FONDO: la escena llena todo el fotograma (aquí no hay transparencia).

PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.
```

### 54. Sala de recompensas del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-sala.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` |
| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |
| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |
| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |
| Exportación | WebP original → WebP final 0.88 en `public/img/gremio-sala.webp` (el primer fotograma también se guarda como imagen fija) |

```text
Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Sala de recompensas del gremio.

REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.

ESCENA: Sala de trofeos con vitrinas de cristal y paredes con escudos heráldicos colgados en fila, un pedestal central con un cofre abierto que brilla, alfombra violeta y ventanales con luz de luna.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px en personajes y objetos principales. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con oro #FFD166 y turquesa #7CF0C8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.

QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): destellos que recorren los escudos, el brillo del cofre que late, polvo dorado flotando (partículas sólidas)

ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.

FONDO: la escena llena todo el fotograma (aquí no hay transparencia).

PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.
```

### 55. Archivo de expediciones del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-archivo.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` |
| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |
| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |
| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |
| Exportación | WebP original → WebP final 0.88 en `public/img/gremio-archivo.webp` (el primer fotograma también se guarda como imagen fija) |

```text
Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Archivo de expediciones del gremio.

REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.

ESCENA: Biblioteca alta y circular con estanterías hasta el techo, escaleras de madera, mapas enrollados, un atril con un libro enorme abierto (el Códice) que emite luz turquesa, y velas.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px en personajes y objetos principales. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con lila #D8B4FF y ámbar #FFD166 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.

QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): luz del Códice que late, llamas de las velas, una página que pasa sola

ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.

FONDO: la escena llena todo el fotograma (aquí no hay transparencia).

PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.
```

### 56. Emblemas de rango E, D, C y B

| Dato | Valor |
|---|---|
| Archivo para guardar | `rangos-1.webp` |
| Adjuntar | `design/sprites-src/escudo-6-leyendas.webp` y `design/sprites-src/escudo-5-atributos.webp` |
| Celda final tras recorte | ≈ 185 × 212 px, alineado por la base, como los blasones |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/rangos/rangos-1.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Emblemas de rango E, D, C y B.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. Copia su estilo, su contorno, su acabado metálico y la misma forma de animar los 4 estados. Estos emblemas NO son escudos: son medallones redondos de rango de gremio, con una cinta debajo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo medallón redondo de frente, centrado en cada celda, que ocupe el 72 % de la celda, siempre con el mismo tamaño, posición y forma, con una cinta corta debajo (sin texto). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo medallón, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un medallón por fila; el emblema del gremio, una brújula dorada sobre una espada, aparece pequeño en la cinta de todos):
1. Rango E, Aspirante: medallón de bronce gastado con una semilla brotando en el centro y una pequeña letra E en relieve arriba.
2. Rango D, Aventurero: medallón de bronce con una bota de viaje en el centro y una pequeña letra D en relieve arriba.
3. Rango C, Explorador: medallón de plata con una brújula en el centro y una pequeña letra C en relieve arriba.
4. Rango B, Veterano: medallón de plata con remaches con dos espadas cruzadas en el centro y una pequeña letra B en relieve arriba.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; letras grandes de rango; la letra del rango solo puede aparecer como un relieve pequeño y simple en la parte de arriba del medallón; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 57. Emblemas de rango A y S, sello del gremio e insignia de contrato

| Dato | Valor |
|---|---|
| Archivo para guardar | `rangos-2.webp` |
| Adjuntar | `design/sprites-src/escudo-6-leyendas.webp` y `design/sprites-src/escudo-5-atributos.webp` |
| Celda final tras recorte | ≈ 185 × 212 px, alineado por la base, como los blasones |
| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |
| Exportación | WebP original → WebP final 0.9 en `public/assets/objects/rangos/rangos-2.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Emblemas de rango A y S, sello del gremio e insignia de contrato.

REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. Copia su estilo, su contorno, su acabado metálico y la misma forma de animar los 4 estados. Estos emblemas NO son escudos: son medallones redondos de rango de gremio, con una cinta debajo.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo medallón redondo de frente, centrado en cada celda, que ocupe el 72 % de la celda, siempre con el mismo tamaño, posición y forma, con una cinta corta debajo (sin texto). Nada toca ni cruza el borde de su celda.

COLUMNAS (los 4 estados del mismo medallón, en este orden):
1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.
2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.
3. Ganado: a todo color, metal pulido, emblema nítido.
4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.

FILAS (un medallón por fila; el emblema del gremio, una brújula dorada sobre una espada, aparece pequeño en la cinta de todos):
1. Rango A, Élite: medallón de oro con un grifo de perfil en el centro y una pequeña letra A en relieve arriba.
2. Rango S, Leyenda: medallón de oro ornamentado con gemas turquesa con una corona sobre una estrella de ocho puntas en el centro y una pequeña letra S en relieve arriba.
3. Sello del Gremio de Aventureros: medallón de plata y violeta con la brújula dorada sobre una espada (el emblema del gremio), grande en el centro.
4. Insignia de contrato cumplido: medallón de bronce con un pergamino enrollado y un sello de lacre rojo con una marca de visto bueno.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; letras grandes de rango; la letra del rango solo puede aparecer como un relieve pequeño y simple en la parte de arriba del medallón; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 58. Personal del gremio (NPC principales)

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-personal.webp` |
| Adjuntar | `design/sprites-src/lumen.webp` y `design/sprites-src/kalost-1.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | una fila por personaje: 2 fotogramas de reposo + 2 hablando, en bucle |
| Dirección | En 3/4 mirando hacia la derecha (hacia el usuario) |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/characters/gremio/personal.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Personal del gremio (NPC principales).

REFERENCIAS ADJUNTAS: Lumen y Kalost. El personal del gremio son personas del mismo mundo, con las mismas proporciones, contorno y estilo que Kalost. Son amables y acogedores.

DESCRIPCIÓN: Cuatro personajes distintos de cuerpo entero, uno por fila.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. ALDARA, MAESTRA DEL GREMIO: mujer madura y fuerte, pelo corto canoso, parche en un ojo, capa azul noche #2F2A68 con el emblema del gremio (brújula dorada sobre una espada), espada envainada. 1–2 reposo con los brazos cruzados, 3–4 habla con un gesto de la mano.
2. PIP, RECEPCIONISTA: joven medio elfo alegre de orejas puntiagudas, pecas, chaleco ámbar #FFB45C, camisa blanca y una pluma tras la oreja. 1–2 reposo sonriendo, 3–4 saluda con la mano.
3. GARRICK, ENCARGADO DEL TABLERO: enano robusto, barba castaña trenzada, delantal de cuero con clavos y un martillo pequeño en la mano. 1–2 reposo, 3–4 señala hacia la izquierda con el martillo.
4. VELL, ARCHIVISTA: anciano alto y delgado, gafas redondas, túnica gris violácea #D8B4FF apagada, un libro enorme abrazado. 1–2 reposo, 3–4 abre el libro y habla.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo personaje con el mismo diseño; los adultos con la altura de Kalost y el enano más bajo, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; más de un personaje por celda; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 59. Aventureros secundarios del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-aventureros.webp` |
| Adjuntar | `design/sprites-src/kalost-1.webp` y la hoja terminada `gremio-personal.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | una fila por personaje: 2 fotogramas de reposo + 2 de saludo, en bucle |
| Dirección | En 3/4 mirando hacia la derecha |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/characters/gremio/aventureros.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Aventureros secundarios del gremio.

REFERENCIAS ADJUNTAS: Kalost y el personal del gremio. Mismo estilo y proporciones.

DESCRIPCIÓN: Cuatro aventureros de distintos rangos, de cuerpo entero, uno por fila.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. RINA, ARQUERA (rango C): joven con capucha verde, arco a la espalda, carcaj, botas de cuero. Saluda levantando dos dedos.
2. BORS, EL NOVATO (rango E): chico grandote con una armadura de hierro que le queda grande y un escudo de madera. Saluda con entusiasmo y se le ladea el casco.
3. TEO, MAGO APRENDIZ (rango D): niño mago con un sombrero puntiagudo enorme, túnica azul y una varita con una chispa. Saluda y salta una chispa de la varita.
4. NADIA, PALADINA (rango A): mujer alta con armadura plateada, capa blanca y espada larga apoyada en el suelo. Saluda con una inclinación de cabeza.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; más de un personaje por celda; armas en posición de ataque; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 60. Objetos interactivos del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-objetos.webp` |
| Adjuntar | `design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/campamento.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | una fila por objeto, cada una se reproduce una vez |
| Dirección | De frente, ligeramente desde arriba |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/objects/gremio/objetos.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Objetos interactivos del gremio.

REFERENCIAS ADJUNTAS: copia su estilo, su contorno y su paleta.

DESCRIPCIÓN: Cuatro objetos distintos, uno por fila, centrados en su celda.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y rojo lacre como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. CAMPANILLA DE RECEPCIÓN: campanilla de latón sobre una base de madera. 1 quieta, 2 golpeada con destello, 3 vibra con dos ondas sólidas, 4 vuelve a quieta.
2. CARTEL DE CONTRATO: pergamino con garabatos y un sello de ojo dorado. 1 enrollado, 2 se despliega, 3 se clava con un clavo, 4 el sello del ojo brilla en magenta.
3. SELLO DE CUMPLIDO: sello de madera con mango. 1 en el aire, 2 baja, 3 estampa un sello de lacre rojo con una marca de visto bueno en un pergamino, 4 el pergamino sellado brilla en dorado.
4. BOLSA DE RECOMPENSA: bolsa de cuero atada con cordón. 1 cerrada, 2 se desata, 3 se abre con luz dorada, 4 salen monedas y una estrellita.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo objeto con la misma forma, el mismo tamaño y la misma posición: centrado y apoyado en la misma línea. El objeto ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```

### 61. Decoración animada del gremio

| Dato | Valor |
|---|---|
| Archivo para guardar | `gremio-decoracion.webp` |
| Adjuntar | `design/sprites-src/campamento.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |
| Celda final tras recorte | ≈ 160 px de alto |
| Animaciones | una fila por objeto, cada una en bucle |
| Dirección | De frente, ligeramente desde arriba |
| Exportación | WebP original → recorte y WebP final (calidad 0.92) en `public/assets/objects/gremio/decoracion.webp` |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Decoración animada del gremio.

REFERENCIA ADJUNTA: copia su estilo de fuego, contorno y paleta.

DESCRIPCIÓN: Cuatro elementos decorativos distintos, uno por fila, centrados en su celda.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con ámbar #FFD166 y violeta #6E4BD8 como color de acento. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. CHIMENEA PEQUEÑA de piedra con fuego encendido: las llamas se mueven en bucle.
2. ESTANDARTE DEL GREMIO: tela violeta con la brújula dorada sobre una espada, colgado de una barra: ondea en bucle.
3. FAROL DE PARED de hierro con vela: la llama parpadea y el halo de luz (sólido, con borde) late en bucle.
4. VITRINA DE TROFEOS de madera con cristal y un escudo pequeño dentro: un destello recorre el cristal en bucle.

CONSISTENCIA: en las 16 celdas aparece en cada fila el mismo elemento con la misma forma, el mismo tamaño y la misma posición: centrado y apoyado en la misma línea. El elemento ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje; personajes; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.
```
