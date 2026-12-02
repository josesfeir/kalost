# Estado de la implementación (1 de diciembre de 2026)

## Hecho y probado

| Fase | Qué | Dónde |
|---|---|---|
| 2 | 12 generales y el Rey como contratos, con estados (avistado, reconocido, desafío, cumplido, vencido), un solo desafío activo, pausa sin pérdidas y pruebas medidas con lo que ya se registra | `public/rpg-data.js`, `public/rpg.js`, vistas `mazmorra` y `cuestionar` |
| 3 | Códice de las Verdades (13 páginas) y 16 blasones nuevos (8 generales, 4 regiones, 4 epílogo); «El Rey Demonio caído» pasa a «El Rey retrocede» | vista `codice`, `BLS` |
| 4 | Gremio de Aventureros en el Claro (recepción, tablero, registro, archivo y trofeos), 4 regiones, rangos E–S, encargos semanales y especiales | vistas `gremio` y `region`; tarjeta en Magnar |
| 6 | El regreso (+20 XP tras 3 días o más fuera), entrenamiento en mazmorras vencidas e interludios del Rey con 6, 9 y 12 generales | `rpg.js` y vista `rey` |

**Pruebas:**
- **Node:** `node scripts/test-rpg.js` pasa las 17 pruebas: migración, idempotencia, cada tipo de prueba, renovación diaria, un solo desafío, entrenamiento, rangos que no bajan, semanales y especiales, regreso y recorte del registro.
- **Navegador a tamaño móvil:**
  - usuario nuevo con el tutorial;
  - usuario con las 4 mentiras vencidas: sube a rango C en una sola ceremonia y ve los generales de las regiones avistados;
  - contrato completo del Cuervo: reconocer, aceptar, cumplirlo desde Hoy (marcar y desmarcar no infla el contador), cobrar en el gremio, y luego subida de nivel, blasón y Códice;
  - las vistas Hoy, Enfoque, Magnar, Diario, Escudos, Rey, Gremio, Códice, Blasones y Yggdrasil se renderizan.

## Cambios respecto al diseño

- **Rango D:** pide 20 puntos de atributos en total en lugar de «misiones en 5 días distintos». El registro diario empieza hoy, y quien ya llevaba semanas se habría quedado en E sin motivo.
- **Blasones:** son 40 en total, no 44 (24 + 8 + 4 + 4).
- **Caché de los scripts:** `rpg-data.js` y `rpg.js` se cargan con `?v=1` porque el servidor cachea los `.js` 7 días. **Hay que subir ese número cada vez que cambien.**

## Pendiente

- **Arte (fase 5):** ya tienen su hoja los 12 generales, los 16 blasones, las 12 mazmorras, las 4 regiones, la Fortaleza, el Rey final, los 12 ecos, los guardianes, los objetos, los efectos, el exterior del gremio, sus 5 salas y los emblemas de rango E–B (2 de diciembre). Para el resto, la app usa sustitutos:
  - una letra en un medallón para los rangos A y S (prompt 57);
  - una inicial en un círculo para el personal del gremio (prompt 58).

  Los prompts 59–61 (aventureros, objetos y decoración del gremio) son opcionales.

  Al añadir cada hoja en `SPRITES`, se usa sola: los nombres de las filas ya están en el código.
- **Fase 7:** probarlo en un teléfono real (iPhone y Android).
- **`CLAUDE.md`:** actualizar el nombre del protagonista y las reglas nuevas cuando lo autorices.
