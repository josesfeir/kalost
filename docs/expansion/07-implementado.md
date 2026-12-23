# Estado de la implementación (1 de diciembre de 2026)

## Hecho y probado

| Fase | Qué | Dónde |
|---|---|---|
| 2 | 12 generales y el Rey como contratos, con estados (avistado, reconocido, desafío, cumplido, vencido), un solo desafío activo, pausa sin pérdidas y pruebas medidas con lo que ya se registra | `public/rpg-data.js`, `public/rpg.js`, vistas `mazmorra` y `cuestionar` |
| 3 | Códice de las Verdades (13 páginas) y 16 blasones nuevos (8 generales, 4 regiones, 4 epílogo); «El Rey Demonio caído» pasa a «El Rey retrocede» | vista `codice`, `BLS` |
| 4 | Gremio de Aventureros en el Claro (recepción, tablero, registro, archivo y trofeos), 4 regiones, rangos E–S, encargos semanales y especiales | vistas `gremio` y `region`; tarjeta en Magnar |
| 6 | El regreso (+20 XP tras 3 días o más fuera), entrenamiento en mazmorras vencidas e interludios del Rey con 6, 9 y 12 generales | `rpg.js` y vista `rey` |

**Pruebas:**
- **Node:** `node scripts/test-rpg.js` pasa las 20 pruebas: migración, idempotencia, cada tipo de prueba, renovación diaria, un solo desafío, entrenamiento, rangos que no bajan, semanales y especiales, regreso y recorte del registro.
- **Navegador a tamaño móvil:**
  - usuario nuevo con el tutorial;
  - usuario con las 4 mentiras vencidas: sube a rango C en una sola ceremonia; los generales de las regiones siguen sellados hasta llegar al Reino del Foco (km 120), y entonces solo se avista el Señor del Mañana;
  - contrato completo del Cuervo: reconocer, aceptar, cumplirlo desde Hoy (marcar y desmarcar no infla el contador), cobrar en el gremio, y luego subida de nivel, blasón y Códice;
  - las vistas Hoy, Enfoque, Magnar, Diario, Escudos, Rey, Gremio, Códice, Blasones y Yggdrasil se renderizan.

- **La Coronación (9 de diciembre):** al llegar al nivel 50 la ventana de subida de nivel se convierte en la Coronación: cuatro escenas en la catedral, la bendición del Papa y la evolución a Rey de Magnar con el espadón nuevo. La **Catedral de Magnar** aparece en Magnar bajo el Gremio: con niebla hasta el nivel 50 (dice cuántos niveles faltan) y después abierta, con un toque para revivir la ceremonia. Guarda `S.coronado` y `S.catedralSeen` (claves nuevas, opcionales). Probado en el navegador: del nivel 49 al 50, la tarjeta abierta y cerrada, y revivir la coronación.

- **TDAH y Reto privado (16 de diciembre):**
  - **Pequeño Monstruo:** antes de la cuenta atrás pregunta con un toque qué busca el cerebro (aburrimiento, estrés o ansiedad, soledad, cansancio o automatismo por señal) y propone 3 salidas físicas de menos de un minuto. La frase cambia sola cada 30 s con recordatorios sin culpa: el vacío es el monstruo pasando hambre, no una necesidad. Si hay aliado guardado, sale el botón para escribirle.
  - **Mentiras nuevas** (`rpg-data.js`, sin nombrar el reto): el Hipnotizador («te relajas y te concentras mejor»), el Devorador («ese vacío es hambre de verdad») y el Eterno («dejarlo es un sacrificio, mejor modéralo»).
  - **Desliz:** mensaje que corta el ciclo de vergüenza y registro en 2 toques: la señal (hora, aparato o lugar) y la emoción. Alimenta «Cuándo despierta». Los km, la XP y los días libres no cambian.
  - **Diario:** 3 barreras nuevas (nada de móvil en la cama, escala de grises por la noche, pantallas en zonas comunes), **Aliado de Escudo** con mensaje listo de un toque (`S.ally`, solo en el navegador; usa el menú de compartir del teléfono, o SMS si no lo hay) y la tarjeta plegable «Cómo se recupera tu cerebro», que marca la fase según los días libres.
  - Probado en el navegador: selector y micro-acciones, aliado guardado, desliz con señal y emoción, y la tarjeta del cerebro.

- **Mejoras del informe de auditoría (16 de diciembre):** se hicieron 5 de las 6 aceptadas; la copia de seguridad quedó fuera a pedido.
  - **Escudos:** pedir que un escudo se quite exige antes 2 minutos de cuerpo (brazos arriba 90 s y respiración). El botón se habilita al terminar; «Lo dejo activo» cancela. Activar sigue siendo inmediato. Es fricción en la app: la API no cambia.
  - **PIN:** tras cada tanda de 5 fallos, el bloqueo crece: 15 min, 1 h y 4 h. Acertar lo reinicia. Prueba: `node scripts/test-pin.js`.
  - **Pequeño Monstruo:** ejercicio «Brazos arriba · 90 s» con frases que cambian; al terminar cuenta como una acción y baja la fuerza. Sin frases de pelea.
  - **Desliz y Diario:** «No eres algo roto que hay que reparar: estás sanando» y «Eres libre desde el día 1». El aliado tiene 3 mensajes listos para elegir.
  - **Cuestionar:** el general «te habla con tu voz», con la nota «Suena como tú, pero es la voz del monstruo».

- **Bestiario (20 de diciembre):** contenido fuera de la campaña de los 13, en `EXTRA` de `rpg-data.js`. Usa el mismo flujo que los generales (aviso en Hoy, contrato, desafío, cobro en el gremio) y no cuenta para generales vencidos, regiones, rangos ni el Códice.
  - **El Dullahan, jefe sorpresa:** aparece una sola vez, de improviso (un día cualquiera de cada tres) después de vencer a 8 generales y mientras el Rey siga en pie. Trae mentira y se reconoce en Cuestionar. Prueba: 3 descansos completos en el campamento. Es opcional para llegar al Rey; al vencerlo desaparece (no se une a nadie).
  - **El Lord Vampiro, segundo al mando (22 de diciembre):** aparece al vencer a los 12 generales, sin importar los km. Es obligatorio: el Rey no se avista hasta cobrar su contrato (`lordBlocks` en `rpg.js`). A quien ya había avistado al Rey no lo bloquea: le sale como opcional. Trae mentira. Prueba: 3 misiones o expediciones después de las 18:00 (contador `late`, el mismo del Espectro). Da 150 XP y 3 km; al vencerlo desaparece y no cuenta como general.
  - **Nueve bestias tras la Coronación:** Grifo (7 misiones de Foco), Coloso (Calma), Wyvern (Cuerpo), Oso Colosal (Vínculos), Sleipnir (5 expediciones de enfoque), Kitsune (3 días con 3 misiones o menos, todas cumplidas; añadido el 22 de diciembre), Kirin (5 descansos completos), Mantícora (5 expediciones de 25 minutos o más) y Fenrir (la gran prueba mixta). Despiertan de una en una: la siguiente, al cobrar la anterior. No traen mentira: van directas a la prueba. Al vencerlas se unen al Bestiario (Magnar) y una de ellas, a elegir, acompaña en Hoy con su frase. Solo compañía: ningún bonus.
  - El Oso iba a vencerse con días de escudos activos, pero la app no guarda ese historial (está en el servidor y depende del PIN); se vence con misiones de Vínculos.
  - **Antes de despertar** cada bestia se ve en Magnar como silueta «???»; antes de la Coronación, con el aviso «Despiertan cuando seas Rey de Magnar, en el nivel 50».
  - **Añadir una bestia:** (1) hoja 4×4 (idle, ataque, golpe, aliado) en `assets/characters/bestias/`; (2) entrada `jefe-<id>` en `sprites.json` y en `SPRITES` de `index.html`; (3) entrada con `ally: true` en `EXTRA` de `rpg-data.js`, con `n` único: el orden de la lista es el orden en que despiertan; (4) subir `?v=` y la caché de `sw.js`. `node scripts/test-rpg.js` avisa si falta algo; la lista exacta de bestias de esa prueba se actualiza a mano.
  - Estado: `S.rpg.b[id]` como los generales y `S.rpg.pet` (opcional) para el aliado elegido. Sin migración: los campos nuevos se crean al usarse.
  - Pruebas: 3 nuevas en `scripts/test-rpg.js` (aparición del Dullahan, que no aparece tras el Rey y las bestias de una en una).

- **La Forja de Brann (22 de diciembre):** vista `forja`, con tarjeta en Magnar. Completar un entrenamiento en una mazmorra vencida da 1 de mithril (máximo 1 al día; los entrenamientos anteriores a esta versión no cuentan). Con él se forjan tres piezas (`FORGE` en `rpg-data.js`): collar 3, alforjas 5, corona 10. Son adorno, sin bonus, y se ven junto a la bestia que acompaña en Hoy. No hay tienda, azar ni caducidad.
  - Estado nuevo y compatible: `S.rpg.mith` (número), `S.rpg.mithDay` (último día ganado) y `S.rpg.forge` (`{pieza: fecha}`); `ensure` los crea si faltan.

## Cambios respecto al diseño

- **Rango D:** pide 20 puntos de atributos en total en lugar de «misiones en 5 días distintos». El registro diario empieza hoy, y quien ya llevaba semanas se habría quedado en E sin motivo.
- **Blasones:** son 40 en total, no 44 (24 + 8 + 4 + 4).
- **Caché de los scripts:** `rpg-data.js` y `rpg.js` se cargan con `?v=8` porque el servidor cachea los `.js` 7 días. **Hay que subir ese número cada vez que cambien.**
- **El Camino y la Torre (4 de diciembre):** la Torre es la última parada, porque ahí está el Rey Demonio. Ya no hay huida a la Fortaleza del Velo; su mazmorra se llama «La cima de la Torre» y usa la hoja `fortaleza`.
  - **La ruta tiene 10 paradas hasta el km 340:** Claro 0, Aldea 10, Bosque 25, Puente 45, Lago 65, Reino del Foco 120, Bosque de la Calma 165, Cumbres del Cuerpo 215, Ciudad de los Vínculos 270 y la Torre 340.
  - **Cada parada pide sus km y generales vencidos:** 1, 2 y 3 en el Camino; 4, 6, 8 y 10 en las regiones; y los 12 en la Torre.
  - **Los km nunca se pierden:** si el paso está cerrado, el mapa se queda en la siguiente parada y los km siguen sumando.
  - **El Acto I va en orden:** cada general aparece al vencer al anterior. El Rey aparece con los 12 vencidos y al llegar al km 340.
  - **Cada región se avista al llegar a ella:** sus generales aparecen al alcanzar su parada (km y generales vencidos, guardados en `REGIONS` de `rpg-data.js`), y el segundo al vencer al primero. Antes aparecían los 4 primeros de golpe al terminar el Acto I; quien los vio así los vuelve a tener ocultos al abrir la app (solo estaban «vistos», no se pierde nada).
  - **Solo se ve al siguiente:** en Magnar, el gremio, la pantalla del Rey y el Códice, de los generales sin avistar solo se muestra el siguiente de la campaña, con su pista. El resto no aparece hasta que le toque. Cada región del gremio se abre al llegar a ella, no al terminar el Camino.

## Pendiente

- **Arte (fase 5):** ya tienen su hoja los 12 generales, los 16 blasones, las 12 mazmorras, las 4 regiones, la Fortaleza, el Rey final, los 12 ecos, los guardianes, los objetos, los efectos y todo el arte del gremio: exterior, 5 salas, emblemas de rango E–S, sello, personal, aventureros, objetos y decoración (2 de diciembre). Ya están las hojas de los 61 prompts.
- **Fase 7:** probarlo en un teléfono real (iPhone y Android).
- **`CLAUDE.md`:** actualizar el nombre del protagonista y las reglas nuevas cuando lo autorices.
