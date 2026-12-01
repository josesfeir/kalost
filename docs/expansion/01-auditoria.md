# A. Auditoría técnica (estado real al 1 de diciembre de 2026, commit 3538366)

Todo lo que sigue está verificado contra el código, no contra la documentación.

## 1. Estructura real

| Archivo | Qué hace |
|---|---|
| `server.js` (304 líneas) | Servidor HTTP propio sin dependencias. Sirve `public/` con caché de 7 días para recursos estáticos. API: `/api/config`, `/api/shields` (GET/POST), `/api/shields/pending` (DELETE), `/api/push/*`. |
| `push.js` (298 líneas) | Recordatorios y avisos de novedades por Web Push (claves VAPID en `/app/data`). |
| `public/index.html` (~1.530 líneas, ~130 KB) | Toda la app: HTML, CSS y un único script en una IIFE. Sin módulos ni frameworks. |
| `public/sw.js` | Service worker: red primero y caché como respaldo. Versión `kalost-v13`. |
| `public/novedades.json` | Aviso de novedades; un cambio de `version` dispara un push. |
| `public/assets/` | Hojas de sprites WebP y `characters/sprites.json` (medidas y nombres de filas). |
| `design/sprites-src/` | Originales PNG de ChatGPT (1254×1254). |

**La documentación está desactualizada:**
- `docs/PROJECT_AUDIT.md` nombra funciones que ya no existen (`renderMapa`, `renderGran`, `paintScene`) e IDs `view-*` que no están en el código.
- `TASK_FOR_CLAUDE_CODE.md` describe un proceso de extracción desde `references/` que ya no se usa.
- `CLAUDE.md` llama «Héroe» al protagonista; hoy se llama Kalost.

## 2. Sistemas existentes y cómo funcionan

### Estado y persistencia
- **Clave única:** `localStorage['kalost.v1']`, objeto `S`.
- **Migración actual:** `fresh()` define los valores por defecto. Al cargar se rellenan las claves que falten (bucle sobre `fresh()`) y se normalizan `attrs`, `quests`, `slips`, `lies` y `notif`. No hay número de versión de esquema: las claves nuevas se añaden de forma aditiva (`stopsSeen`, `seenNews`, `blasones`, `dayBonus`).
- **Otras claves:** `kalost.pin` (PIN de Escudos).
- **Sincronización:** `save()` escribe y llama a `queuePush()`, que sincroniza los horarios de recordatorio con el servidor. El progreso no sale del navegador.

### Experiencia y niveles
- `level() = floor(xp/100) + 1`.
- `reward(xp, km, attr, msg)` es **el único punto** por el que entra el progreso:
  - suma XP, km y +1 al atributo;
  - aplica `corazon` (+10 %);
  - muestra el aviso, abre `showLevelUp` y llama a `checkBl()` (blasones).
- **Deshacer una misión** resta lo que dio (`q.got`, `q.gotKm`) y el atributo, pero los blasones no se retiran.

### Atributos
`S.attrs = {foco, calma, cuerpo, vinculos}`, que suben +1 por:
- **Misión:** el atributo elegido.
- **Expedición:** Foco, y +1 extra con la habilidad Mente clara.
- **Mentira derrotada:** Calma.
- **Monstruo dormido:** Calma.

Colores en el código: Foco `#f3c450`, Calma `#b98cff`, Cuerpo `#6fd36a`, Vínculos `#ff6fd2`.

### Misiones
- `S.quests = [{id, name, attr, xp, done, got?, gotKm?}]`.
- `rollDay()` las desmarca al cambiar el día. No hay historial por día.
- `dayBonus()` da +20 XP una vez al día si todas están hechas (habilidad Juramento del Guardián).

### Enfoque
- Temporizador de 15, 25 o 45 min.
- Al terminar: `S.sessions` +1, `S.focusMin` += duración, XP según `focusXp()` y km según `focusKm()`.
- **El descanso de 5 min no se registra en ningún contador.**

### Magnar
- **Ruta:** `STOPS` tiene 6 paradas por km: Claro 0, Aldea 10, Bosque 25, Puente 45, Lago 65, Torre 80.
- **Sprites:** cada parada tiene su sprite (`lugar-*`, filas `ambient/locked/unlock/here`, y `freed` en la Torre).
- **Desbloqueo:** `S.stopsSeen` anima los refugios desbloqueados.

### Rey Demonio y las 4 mentiras
- **Datos:** `LIES[0..3]` = `{say, truth, trap}` y `S.lies` = 4 booleanos.
- **Desbloqueo:** la mentira *i* se libera al llegar a la parada con `lie: i` (Aldea, Bosque, Puente, Lago).
- **Combate:** `renderCuestionar` muestra «la verdad» y «la trampa». Al confirmar la verdad, `S.lies[i] = true`, +50 XP (+25 con Voz de la verdad), +1 Calma, y el sprite del Rey pasa a `weak` o `defeated`. **Hoy basta con responder bien.**
- **Dependientes de `S.lies` / `liesFallen()`:**
  - fila del Rey (`idle`, `weak` con 2 o más, `defeated` con 4);
  - fila `freed` de la Torre;
  - texto de la tarjeta del Rey en Hoy («N mentiras en pie»);
  - 4 blasones de «Las verdades»;
  - blasón «El Rey Demonio caído» (`leyendas-rey`, con las 4).

### Blasones
- 24, en `BLS`: 6 grupos × 4.
- **Persistencia:** `S.blasones = {id: fecha}`. Nunca se retiran.
- **Cuándo se comprueban:** `checkBl()` se ejecuta en cada `reward()` y al abrir la app.
- **Cómo se muestran:** cola `BLQ`; la ventana `#lvup` se reutiliza para subidas de nivel, blasones y detalles.

### Yggdrasil y habilidades
- 9 habilidades (`SKILLS`) por nivel (2 a 50) y 6 evoluciones (`EVOS`, niveles 1 a 50).
- Efectos con `has(id)`.
- Vista `arbol`; el árbol completo, con la cruz, aparece con 7 habilidades (nivel 20).

### Pequeño Monstruo (Impulso) y Diario
- **Impulso:** 20 min de espera con respiración y movimientos. «Se durmió» suma `S.slept` y da 30 XP (+10 con Respiración de Lumen); «Comió algo» lleva a Desliz.
- **Diario («Reto privado»):** registra deslices con causas (`S.slips`) y días libres que nunca vuelven a cero.
- **Discreción:** nada de esto debe aparecer en notificaciones ni nombrar el reto.

### Escudos (NextDNS)
- Vistas y lógica separadas (`renderEscudos`, `loadEscudos`, `setShield`…) con PIN y periodo de espera, gestionados por el servidor.
- **Esta expansión no las toca.**

### Personajes y gráficos
`SPRITES` en `index.html`, copia de `public/assets/characters/sprites.json`:

| Hoja | Celda final | Filas (4 fotogramas cada una) |
|---|---|---|
| kalost-1…6 | 215–220 × 220 | idle, walk, attack, levelup |
| lumen | 249 × 220 | idle, talk, happy, point |
| brasa (Pequeño Monstruo) | 266 × 220 | hungry, agitated, calming, sleep |
| rey | 223 × 220 | idle, talk, weak, defeated |
| yggdrasil | 212 × 220 | grow, sway, fruits, runes |
| lugar-* (6) | ~150 × 131–160 | ambient, locked, unlock, here/freed |
| campamento | 254 × 220 | fire, night, fade, relight |
| blason-* (6) | 185 × 212 | un blasón por fila; columnas = bloqueado, rompiéndose, ganado, brillando |

**Convenciones de animación:**
- `spr(id, fila, alto, {fps, frame})` y `playOnce`.
- El intervalo es de 12 Hz y cada sprite usa entre 3 y 6 fps.
- Si se pide reducir el movimiento, el sprite queda quieto en el primer fotograma.

## 3. Convenciones gráficas medidas

- **Origen:** ChatGPT en formato cuadrado, 1254×1254, siempre **4 columnas × 4 filas** (celda bruta de ~313 px). Fila = animación y columna = fotograma, de izquierda a derecha.
- **Recorte:** herramienta propia en el navegador que:
  - quita el fondo y la bruma blanca;
  - recorta todas las celdas a una caja común (o alinea por la punta en los blasones);
  - reduce a ~220 px de alto en personajes y ~160 en lugares;
  - exporta WebP calidad 0.92 (230–440 KB por hoja).
- **Estilo:**
  - pixel art «HD» de 1–2 px de contorno oscuro (casi negro violáceo);
  - luz cálida dorada desde arriba a la izquierda y sombras violeta;
  - personajes en 3/4 de frente;
  - lugares como **dioramas isométricos flotantes** sobre una losa de piedra;
  - Kalost mira hacia la derecha y el Rey de frente, sentado en su trono.
- **Paleta real del CSS:**
  - fondos `#15112b`, `#1c1638`, `#231c46`;
  - líneas `#4a3c86` y `#6a56b8`;
  - oro `#f3c450`, turquesa `#5fe3c2` y `#7cf0c8`, lila `#b98cff`, rosa `#ff6fd2`, verde `#6fd36a`, texto `#f3eeff`.

  Tu paleta (`#14122B`, `#221E4A`, `#2F2A68`, `#6E4BD8`, `#7CF0C8`, `#FFD166`, `#FFB45C`, `#D8B4FF`, `#F1EEFF`) es compatible y es la que uso en los prompts.
- **Desviación documentada:** las hojas se reducen con suavizado, no con escalado entero. Una imagen de ChatGPT no tiene una rejilla de píxeles real, así que el «pixel perfect» de `CLAUDE.md` no es alcanzable con este origen.

## 4. Problemas reales vistos en hojas anteriores (condicionan los prompts)

1. **Transparencia falsa:**
   - `rey-demonio.png` llegó con un tablero de cuadros gris dibujado.
   - `lugar-3-bosque.png` llegó con halos azules, blancos y amarillos alrededor de las figuras.
   - El recorte lo arregló con relleno por inundación, pero a veces quedan restos.
   - **Remedio:** pedir fondo transparente real y, si la herramienta no puede, un fondo liso de un solo color (`#00FF00`).
2. **Deriva de la rejilla:** los escudos aparecían desplazados hasta 17 px entre columnas. El recorte los realinea; no hay que pedir medidas en píxeles que ChatGPT no cumple.
3. **Bruma y brillos semitransparentes** que se comen los bordes. Hay que pedir brillos sólidos.

## 5. Dependencias entre sistemas

```
reward() ──► XP/level ──► showLevelUp ──► habilidades (has) ──► Yggdrasil
   │            └──────► checkBl ◄── S.km, S.lies, S.sessions, S.focusMin, S.slept, S.attrs
   ├──► S.km ──► STOPS (Magnar) ──► lieUnlocked(i) ──► Cuestionar ──► S.lies
   └──► S.attrs
S.lies ──► sprite del Rey, Torre «freed», tarjeta del Rey en Hoy, blasones verdades/leyendas-rey
save() ──► localStorage + queuePush (solo horarios de recordatorio)
```

## 6. Riesgos

| Riesgo | Mitigación |
|---|---|
| `index.html` monolítico (130 KB) que seguiría creciendo | La lógica nueva va en `public/rpg.js` y los datos en `public/rpg-data.js`, que además se pueden probar con Node. |
| No hay pruebas automáticas | Añadir `scripts/test-rpg.js` (Node, sin dependencias) para la migración y la máquina de estados. |
| Usuarios que ya «derrotaron» al Rey (4 mentiras) | Su progreso se conserva: pasan a «4 de 12 generales vencidos». El texto actual «Ya no le queda ninguna mentira» cambia de sentido y hay que reescribirlo. |
| Hacer trampa desmarcando y marcando misiones para subir contadores | Un contador por misión y día (`q.cnt === S.day`). |
| Discreción: las mentiras 1–4 aluden de forma velada al reto privado | Los jefes no salen en notificaciones; los textos nuevos son generales y el Diario no se nombra. |
| Volumen de arte: unas 49 hojas, unos 12 MB más | Se cargan solo al abrir cada vista (fondo CSS); se priorizan por fases y la calidad de los escenarios baja a 0.85. |
| Más fricción en la app de hábitos | Mazmorras opcionales: un solo desafío activo, sin plazos, sin castigo y sin avisos push. |
| Caché del service worker y caché de 7 días de los estáticos | Subir `CACHE` en cada fase y renombrar cualquier imagen que se reemplace. |

## 7. Archivos afectados

- **Se modifican:**
  - `public/index.html` (vistas nuevas, enganches en `reward`, `finishTimer`, misión y descanso, Magnar y Rey);
  - `public/sw.js` (versión);
  - `public/assets/characters/sprites.json`;
  - `public/novedades.json`;
  - `docs/ASSET_INVENTORY.md`;
  - `CLAUDE.md` (nombre del protagonista y reglas nuevas, con tu permiso).
- **Se crean:**
  - `public/rpg-data.js`;
  - `public/rpg.js`;
  - `scripts/test-rpg.js`;
  - `public/assets/bosses/…`, `public/assets/environments/regions/…`, `public/assets/objects/…`, `public/assets/fx/…`.
- **No se tocan:** `server.js`, `push.js`, la lógica de NextDNS, el PIN, los periodos de espera y la clave `kalost.v1` (solo se le añaden campos).
