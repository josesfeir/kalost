# La Coronación y el espadón del Rey: prompts para ChatGPT

Magnar es un reino medieval y cristiano. Al llegar al nivel 50, Kalost no se corona solo: el Papa lo corona en la catedral, y desde ese día la catedral aparece en el mapa.

## Qué se va a generar

| # | Archivo | Qué es | Formato |
|---|---|---|---|
| 1 | `kalost-6.webp` | El Rey de Magnar rediseñado, con un espadón gigante | 4 × 4 (idle, walk, attack, levelup), igual que la hoja actual |
| 2 | `papa.webp` | El Papa de Magnar | 4 × 4 (idle, habla, bendice, corona) |
| 3 | `banner-coronacion.webp` | La escena de la coronación en la catedral | 2 × 2, igual que los banners de Hoy |
| 4 | `lugar-catedral.webp` | La catedral en el mapa de Magnar | 4 × 4 (ambient, locked, unlock, here), igual que los lugares |

## Cómo usarlos

- **Una hoja por chat.** Haz primero la 1 (el Rey), porque las demás la usan como referencia.
- **No adjuntes las imágenes del Digimon.** Son un diseño con derechos de autor: ChatGPT puede negarse a generarlas o copiar al personaje. El prompt ya describe un espadón propio con las ideas que te gustan: una hoja ancha y más alta que el rey, que se apoya en el hombro y se blande con un brazo.
- **El Papa es un personaje inventado.** No debe parecerse a ningún Papa real.
- **Cuando tengas cada hoja, guárdala con su nombre y mándamela.** Yo la recorto, quito el fondo, la paso a WebP y la conecto a la app.
- **Si una hoja sale mal,** pide en el mismo chat: *«Repite la hoja con 4 × 4 celdas exactas, la misma figura del mismo tamaño en la misma posición en todas, márgenes amplios y fondo transparente real.»*

## Cómo entra en el juego (cuando lleguen las hojas)

1. **Al alcanzar el nivel 50,** en lugar de la subida de nivel normal se abre la escena de la Coronación: el banner animado de la catedral y el Papa, que dice una línea de bendición. Después aparece el nuevo Rey con su espadón.
2. **La catedral aparece en Magnar,** junto al Claro del Despertar: bajo la niebla antes del nivel 50, encendida y con campanas el día de la coronación, y en calma después.
3. **El blasón «Rey de Magnar»** cuenta la coronación en su texto.

---

## 1. El Rey de Magnar con el espadón (rediseño de `kalost-6`)

| Dato | Valor |
|---|---|
| Archivo para guardar | `kalost-6.webp` (reemplaza la hoja actual; la anterior queda en git) |
| Adjuntar | `design/sprites-src/kalost-6.webp` (la hoja actual del Rey) y `design/sprites-src/kalost-5.webp` |
| Hoja | 1:1, 4 × 4 = 16 fotogramas |
| Celda final tras recorte | ≈ 220 px de alto, como las otras 5 etapas |
| Animaciones | idle, walk, attack, levelup (las mismas filas que ahora) |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: Kalost, Rey de Magnar, con su nuevo espadón real.

REFERENCIAS ADJUNTAS: la primera es la hoja actual de este mismo personaje. Conserva EXACTAMENTE su cara, su pelo castaño largo y ondulado, su barba, su corona dorada con gema turquesa, su armadura plateada con detalles dorados y la cruz dorada en el pecho, su capa roja con el dragón dorado y su escudo morado con la K dorada. Lo ÚNICO que cambia es la espada. La segunda imagen es la etapa anterior; úsala solo para la escala y el estilo.

LA NUEVA ESPADA (diseño original, no copies armas de ningún juego, anime ni franquicia): un espadón gigantesco de dos filos, más alto que el propio rey (la hoja mide 1,2 veces su altura). Hoja muy ancha, recta y gruesa como una losa de acero plateado, con dos acanaladuras paralelas a lo largo, la punta en forma de cuña y los filos de un acero más claro. Guarda dorada grande y maciza en forma de cruz, con una gema turquesa #7CF0C8 en el centro. Empuñadura larga envuelta en cuero rojo oscuro, con anillos dorados, y un pomo dorado redondo. El rey la sostiene con UNA sola mano, la derecha; en la izquierda sigue llevando su escudo de la K. Se ve pesada pero él la maneja con calma y nobleza, como un rey caballero.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de la hoja adjunta. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible. El rey mira en la misma dirección que en la hoja adjunta, igual en las 16 celdas.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: de pie y firme, con el espadón apoyado sobre el hombro derecho y la hoja inclinada hacia atrás; respira despacio, la capa ondea un poco y la gema de la guarda brilla suave. El fotograma 4 enlaza con el 1.
2. WALK: camina con paso solemne llevando el espadón sobre el hombro; piernas y capa se mueven en un ciclo de 4 pasos que enlaza.
3. ATTACK: 1) levanta el espadón por encima de la cabeza con una mano; 2) lo baja en un gran tajo vertical; 3) la hoja golpea el suelo delante de él con un arco de luz dorada y turquesa; 4) vuelve a apoyarlo en el hombro.
4. LEVELUP: 1) clava el espadón de punta en el suelo delante de él y apoya la mano en el pomo; 2) una luz dorada sube desde la cruz de la guarda; 3) un círculo de luz dorada lo rodea y la corona brilla; 4) el brillo se calma y queda de pie junto a la espada clavada.

CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje CON el espadón ocupa como máximo el 80 % del alto y del ancho de la celda y deja margen libre en los cuatro lados: el espadón entero, la capa y los efectos de luz quedan siempre dentro de la celda, aunque para eso el rey se dibuje algo más pequeño que en la hoja adjunta.

FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.

PROHIBIDO: texto, letras (salvo la K del escudo), números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos o paisaje; sangre o heridas; copiar el diseño de armas o personajes de otros juegos, anime o franquicias; cambiar la cara, la armadura, la capa o el escudo respecto a la hoja adjunta; espada cortada por el borde de la celda.
```

## 2. El Papa de Magnar

| Dato | Valor |
|---|---|
| Archivo para guardar | `papa.webp` |
| Adjuntar | `design/sprites-src/kalost-6.webp` (el Rey nuevo, ya terminado) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas |
| Celda final tras recorte | ≈ 220 px de alto |
| Animaciones | idle, habla, bendice, corona |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino medieval de Magnar). Recurso: el Papa de Magnar, que corona al rey.

REFERENCIA ADJUNTA: el Rey de Magnar. Úsala solo para copiar el estilo, la escala y el contorno; el Papa debe verse del mismo juego y de la misma altura que el rey, o un poco más bajo.

DESCRIPCIÓN: un personaje inventado, que NO se parezca a ningún Papa real ni a ninguna persona real. Anciano bondadoso y sereno, con barba blanca corta y ojos amables. Viste una sotana blanca larga, una capa pluvial dorada con bordados de cruces, una estola roja con cruces coptas doradas (de brazos iguales que terminan en tres puntas) y una mitra blanca y dorada alta con una cruz copta al frente. En la mano izquierda lleva un báculo dorado coronado por una cruz copta. Sus vestiduras tienen detalles turquesa #7CF0C8 a juego con la gema de la corona del rey.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de la imagen adjunta. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. Paleta de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, más blanco marfil para las vestiduras. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves ni aspecto de pintura.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. Sin líneas, marcos, números ni texto: la cuadrícula es invisible. Cuerpo en 3/4 mirando hacia la izquierda (hacia donde estará el rey) en las 16 celdas.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. IDLE: de pie, sereno, con el báculo; respira despacio y la capa se mueve apenas. El fotograma 4 enlaza con el 1.
2. HABLA: gesticula suavemente con la mano derecha abierta, la cabeza se inclina un poco; boca que se abre y se cierra.
3. BENDICE: levanta la mano derecha y traza en el aire la señal de la cruz; en los fotogramas 3 y 4 queda una pequeña cruz de luz dorada flotando delante de él, dentro de la celda.
4. CORONA: sostiene con las dos manos, por encima de la altura de su cabeza y hacia delante, una corona real dorada con gema turquesa (la misma corona del rey); fotograma 1 la levanta, 2 la alza más, 3 la corona brilla con luz dorada, 4 la baja con cuidado hacia delante, como posándola sobre alguien.

CONSISTENCIA: el mismo personaje con el mismo diseño, tamaño y escala en las 16 celdas. Los pies siempre sobre la misma línea horizontal y el personaje centrado. Ocupa como máximo el 78 % del alto y del ancho de la celda; la mitra, el báculo, la corona y la luz quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes, un fondo liso verde puro #00FF00 sin degradados ni sombras ni tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; parecerse a una persona real; tablero de cuadros dibujado; halo o bruma que se salga de la silueta; fondos o paisaje; cambiar el diseño entre fotogramas; elementos que crucen el borde de su celda; cualquier tono burlón o caricaturesco: el Papa es una figura digna y respetada.
```

## 3. La escena de la Coronación

| Dato | Valor |
|---|---|
| Archivo para guardar | `banner-coronacion.webp` |
| Adjuntar | `design/sprites-src/banner-hoy.webp` (formato y estilo), `design/sprites-src/kalost-6.webp` (el Rey nuevo) y `papa.webp` |
| Hoja | 3:2 apaisada, 2 × 2 = 4 escenas, como los banners de Hoy |
| Uso | Se funden una tras otra al llegar al nivel 50 |

```text
Crea UNA imagen apaisada 3:2 en pixel art para mi juego RPG "Kalost" (reino medieval de Magnar), dividida en 2 columnas × 2 filas = 4 escenas del mismo tamaño. Es una secuencia: la coronación del rey por el Papa dentro de la catedral de Magnar.

REFERENCIAS ADJUNTAS: la primera marca el formato y el estilo (banner 2 × 2 de escenas con encuadre panorámico). La segunda es el rey Kalost y la tercera es el Papa: dibújalos con EXACTAMENTE ese diseño, incluido el espadón gigante del rey.

ESCENARIO (el mismo en las 4 escenas, mismo encuadre y misma cámara): interior de una basílica de arquitectura CLÁSICA, paleocristiana y bizantina, con toques de iglesia oriental COPTA. NO es gótica: nada de arcos ojivales, agujas, rosetones ni vitrales góticos. Es de noche y se ve desde la nave central.
- Arquitectura: columnas de mármol claro con capiteles corintios dorados, arcos de medio punto y, sobre el altar, un ábside semicircular coronado por una cúpula. Bajo la cúpula, una fila de ventanas pequeñas y redondeadas deja caer haces de luz de luna.
- Ábside: un gran mosaico dorado de estilo bizantino, con figuras de santos estilizadas de ojos grandes y halos dorados, sin rasgos de personas reales.
- Toques coptos: delante del altar, un iconostasio (pantalla del santuario) de madera oscura tallada con celosías geométricas, incrustaciones de marfil y una fila de iconos. También cruces coptas doradas, de brazos iguales que terminan en tres puntas cada uno, y lámparas de aceite colgadas de cadenas largas. Hay frisos de motivos geométricos entrelazados en las paredes.
- Altar: de piedra, cubierto con un paño rojo y dorado y con una cruz copta dorada encima. A los lados, candelabros dorados con velas encendidas.
- Estandartes rojos con el dragón dorado de Magnar cuelgan entre las columnas.
- A los lados de la nave, siluetas pequeñas de caballeros y aldeanos arrodillados.

LAS 4 ESCENAS (arriba izquierda, arriba derecha, abajo izquierda, abajo derecha):
1. Kalost, SIN corona, arrodillado sobre una rodilla ante el altar, con la cabeza inclinada y el espadón clavado de punta en el suelo a su lado. El Papa está de pie frente a él, al pie del altar, sosteniendo la corona.
2. El Papa alza la corona con las dos manos por encima de la cabeza de Kalost; los haces de luz de la cúpula caen sobre los dos.
3. El Papa posa la corona sobre la cabeza de Kalost; un destello dorado y turquesa sale de la gema de la corona y llena la nave.
4. Kalost, YA coronado, se pone de pie y alza el espadón hacia la cúpula; el Papa lo bendice con la mano derecha; los caballeros y aldeanos se levantan y la catedral se llena de luz cálida.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las referencias. Contornos oscuros violáceos. Paleta de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF, con el brillo dorado de los mosaicos y las lámparas y la luz fría de la luna que entra por la cúpula. Sin degradados suaves, sin aspecto de pintura ni de render 3D.

CONSISTENCIA: las 4 escenas tienen el mismo encuadre, la misma catedral en la misma posición y los personajes del mismo tamaño en el mismo sitio; solo cambian sus poses y la luz, para que al fundir una escena con la siguiente parezca una animación. Deja una franja libre de unos 8 % arriba y abajo de cada escena, sin elementos importantes, porque se recorta.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; líneas, marcos o separadores visibles entre las escenas; parecerse a personas reales; sangre o violencia; cualquier tono burlón: es un momento solemne y luminoso.
```

## 4. La catedral en el mapa de Magnar

| Dato | Valor |
|---|---|
| Archivo para guardar | `lugar-catedral.webp` |
| Adjuntar | `design/sprites-src/lugar-2-aldea.webp` (un lugar ya terminado, para la escala y el estilo) |
| Hoja | 1:1, 4 × 4 = 16 fotogramas |
| Celda final tras recorte | ≈ 160 px, como los otros lugares |
| Animaciones | ambient, locked, unlock, here (el mismo orden de filas que los lugares) |

```text
Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino medieval de Magnar). Recurso: la Catedral de Magnar, un lugar del mapa del reino.

REFERENCIA ADJUNTA: la hoja de otro lugar del mismo mapa. Copia su estilo, su escala, su perspectiva isométrica y su base de terreno, para que la catedral parezca del mismo mapa.

DESCRIPCIÓN: una catedral de arquitectura CLÁSICA, paleocristiana y bizantina, con toques de iglesia oriental COPTA. NO es gótica: sin agujas, sin arcos ojivales y sin rosetón. Se ve en perspectiva isométrica sobre una pequeña isla de terreno con césped, un camino de piedra y dos faroles.
- Planta y fachada: una basílica de piedra clara color arena con planta de cruz griega. En la entrada hay un pórtico de columnas con frontón triangular y arcos de medio punto.
- Cúpulas: una gran cúpula central de media naranja, dorada o de cobre verdoso, sobre un tambor con ventanas pequeñas y redondeadas, y dos cúpulas menores a los lados.
- Campanario: uno solo, cuadrado, de estilo copto, junto a la fachada.
- Cruces: cruces coptas doradas, de brazos iguales que terminan en tres puntas, en lo alto de cada cúpula y del campanario.
- Decoración: frisos de motivos geométricos entrelazados y un mosaico dorado sobre la puerta.
- Un estandarte rojo con el dragón dorado de Magnar junto a la entrada.

ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de la referencia. Contorno oscuro violáceo de unos 2 px. Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF. Sin degradados suaves ni aspecto de pintura.

FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. Sin líneas, marcos, números ni texto.

FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):
1. AMBIENT: de noche y en calma; las lámparas tras las ventanas del tambor de la cúpula parpadean con luz cálida y el estandarte se mueve con el viento. Enlaza en bucle.
2. LOCKED: la catedral apagada, cubierta por una niebla violeta oscura que ondula despacio; las ventanas están oscuras. Enlaza en bucle.
3. UNLOCK (día de la coronación): 1) la niebla se abre; 2) la cúpula y el mosaico de la puerta se encienden con luz dorada; 3) la campana del campanario se balancea y salen pequeñas notas de luz dorada; 4) la catedral queda encendida y brillante.
4. HERE (el rey está aquí): igual que AMBIENT pero más luminosa, con chispas doradas que suben suavemente desde las cruces de las cúpulas. Enlaza en bucle.

CONSISTENCIA: la misma catedral, del mismo tamaño y en la misma posición en las 16 celdas; solo cambian la luz, la niebla, las campanas y el estandarte. Ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla y las chispas también quedan dentro de la celda.

FONDO: transparente real (PNG con canal alfa). Si no puedes, un fondo liso verde puro #00FF00 sin degradados ni sombras ni tablero de cuadros.

PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo o bruma que se salga de la celda; paisaje de fondo; cambiar la forma de la catedral entre fotogramas; elementos que crucen el borde de su celda.
```
