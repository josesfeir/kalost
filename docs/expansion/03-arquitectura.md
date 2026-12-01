# C. Arquitectura técnica

## 1. Archivos nuevos (sin frameworks, sin compilación)

| Archivo | Contenido | Por qué separado |
|---|---|---|
| `public/rpg-data.js` | Configuración: regiones, generales, mazmorras, textos, pruebas y recompensas. Define `window.KALOST_RPG_DATA`. | Añadir o cambiar un jefe es editar datos, no código. |
| `public/rpg.js` | Lógica pura: migración, contadores, máquina de estados y desbloqueos. Funciones que reciben `S` y no tocan el DOM. Exporta `window.KalostRPG`, y con `module.exports` también funciona en Node. | Se prueba sin navegador y se puede revertir quitando un `<script>`. |
| `scripts/test-rpg.js` | Pruebas con Node (`node scripts/test-rpg.js`), sin dependencias. | Hoy no hay ninguna prueba automática. |

`index.html` carga los dos scripts antes del principal y conserva el renderizado (`spr`, `ic` y `esc` viven en su IIFE). `sw.js` los añade al SHELL.

## 2. Identificadores (estables, nunca se reutilizan)

```
regiones:  foco | calma | cuerpo | vinculos
generales: susurrador | hipnotizador | devorador | eterno          (Acto I, S.lies[0..3])
           manana | perfeccionista | espectro | hidra | carcelero | titan | cuervo | espejo
final:     rey
sprites:   jefe-<id>, eco-<id>, mazmorra-<id>, region-<id>, rey-final, fortaleza, guardianes, objetos-rpg, fx-rpg
blasones:  generales-<id> (nuevos), regiones-<id>, epilogo-<magnar|codice|regreso|peregrino>
           (los del Acto I siguen siendo verdades-rato/foco/descanso/suma)
```

## 3. Datos de configuración (ejemplo de un general)

```js
{ id:'manana', n:5, region:'foco', act:2, order:1,            // order: 1.º o 2.º de su región
  name:'El Señor del Mañana', dungeon:'El Palacio del Reloj Parado', ecos:'Postergadores',
  say:'«Mañana empiezo, hoy no es el día.»',
  truth:'El único momento para empezar es ahora, aunque sea con un paso pequeño.',
  trap:'Mejor mañana, con más energía.',
  story:'Gobierna un palacio donde todos los relojes se pararon la víspera de algo importante.',
  trial:{ c:'sessions', n:1, sameDay:true, text:'Completa 1 expedición el mismo día que aceptas el desafío.' },
  reward:{ xp:60, km:2, attr:'foco', blason:'generales-manana' } }
```

## 4. Estado nuevo en `S` (aditivo, compatible)

```js
S.rpg = {
  v: 1,                       // versión del esquema RPG
  active: null,               // id del único desafío activo, o null
  b: {                        // un registro por general tocado
    manana: { st:'desafio', at:{ visto:'2026-12-02', reconocido:'2026-12-02', desafio:'2026-12-02' },
              snap:{ v:14, day:'2026-12-02' },   // valor del contador al aceptar
              rep:0 }          // repeticiones como entrenamiento (blasón Peregrino)
  },
  cnt: { rests:0, late:0, vin:0, cuerpo:0, s15:0, s25:0, fresh:0, calmday:0 },
  log: {},                    // registro diario (ver 06-gremio.md §7); sustituye a la lista qdays
  lastOpen: '2026-12-01',     // para el evento «El regreso»
  seen: {}                    // eventos ya mostrados (descubrimientos, interludios)
}
```

**Campos nuevos en otros objetos:**
- `q.c`: fecha de creación de la misión, para el Perfeccionista.
- `q.cnt`: día en que ya contó, para que desmarcar y volver a marcar no infle los contadores.

**Contadores que ya existen y se reutilizan:** `S.sessions`, `S.slept` y los atributos.

## 5. Estados de un general

```
oculto ──(condición de aparición)──► visto ──(elige la verdad)──► reconocido
   ──(acepta el desafío; guarda snap)──► desafio ──(contador − snap ≥ n)──► cumplido ──(cobrar en el gremio)──► vencido
desafio ──(«dejarlo para otro momento»)──► reconocido    (sin pérdidas; snap se descarta)
vencido ──(entrenar)──► vencido + rep++                  (sin XP)
```

**Reglas:**
- Solo puede haber un `desafio` a la vez (`S.rpg.active`).
- Con `sameDay`, si el día cambia sin cumplir el reto, `snap` se renueva en silencio.
- Nunca se vuelve de `vencido` a un estado anterior. Los deslices no afectan a nada.

**Condiciones de aparición (`oculto` → `visto`):**
- **Acto I:** `S.km ≥ km de su parada`, igual que `lieUnlocked(i)`.
- **Acto II, 1.º de cada región:** los 4 del Acto I vencidos.
- **Acto II, 2.º de cada región:** el 1.º de su región vencido.
- **Rey (Acto III):** los 12 vencidos.

**Cómo se mide cada prueba:**

| Prueba | Contador | Dónde se incrementa |
|---|---|---|
| Monstruo dormido | `S.slept` | `case 'slept'` (ya existe) |
| Expedición ≥ 25 min | `cnt.s25` | `finishTimer` si `T.len ≥ 25` |
| Expedición de 15 min | `cnt.s15` | `finishTimer` si `T.len === 15` |
| Expedición hoy | `S.sessions` con `sameDay` | ya existe |
| Descanso completo | `cnt.rests` | rama de descanso de `finishTimer` (no al pulsar «Saltar») |
| Días distintos con misión | días de `log` con q ≥ 1 | al cumplir una misión |
| Misión de Cuerpo o de Vínculos | `cnt.cuerpo`, `cnt.vin` | al cumplir una misión (una vez por misión y día) |
| Misión nueva cumplida el mismo día | `cnt.fresh` | si `q.c === hoy` |
| Después de las 18:00 | `cnt.late` | misión o expedición con hora local ≥ 18 |
| Día ligero completo | `cnt.calmday` | al quedar todas cumplidas con 1–3 misiones (una vez al día) |
| Gran Expedición | 4 atributos + 1 expedición desde `snap` | snap de `attrs` y `sessions` |

**Punto de enganche único:** `KalostRPG.tick(S)` se llama al final de `reward()`, el mismo sitio donde ya está `checkBl()`. Si un desafío llega a su meta, pasa a `cumplido` y se añade a `S.rpg.claim`. La recompensa (XP con `reward()`, blasón y Códice) se entrega al **cobrarla en el gremio** (ver 06-gremio.md), protegido contra recursión con una bandera.

## 6. Persistencia y migración

- **Clave:** sigue siendo `kalost.v1`. Solo se añade `S.rpg`; no se borra ni se renombra nada.
- **Al cargar**, `KalostRPG.migrate(S)`:
  1. Si `S.rpg` no existe, lo crea con `v:1`.
  2. Para cada general del Acto I (*i* = 0..3):
     - con `S.lies[i] === true` → `vencido` (fecha `'migrado'`);
     - si no, con su parada alcanzada → `visto`.
  3. Pone `lastOpen` a la fecha de hoy.
  4. Es idempotente: ejecutarla dos veces da el mismo resultado.
- **Fuente de verdad del Acto I:** **`S.lies` sigue siendo la fuente de verdad para los generales 1–4.** Al vencer a uno, se escriben a la vez `S.lies[i] = true` y `S.rpg.b[id].st = 'vencido'`. Así:
  - todo lo que hoy lee `S.lies` sigue funcionando sin tocarse: sprite del Rey, Torre, blasones y tarjeta de Hoy;
  - **volver atrás es seguro:** si se revierte el código, la versión anterior ignora `S.rpg` y el usuario conserva sus mentiras vencidas.
- **Cambio de comportamiento para usuarios nuevos:** en el Acto I, responder la verdad ya no derrota a la mentira; pasa a `reconocido` y queda la prueba. A quien ya las tenía vencidas no le afecta.
- **Textos que cambian de sentido:**
  - «Mentiras desmontadas N / 4» → «Generales vencidos N / 12»;
  - «Ya no le queda ninguna mentira» → «Perdió a sus 4 primeros generales y huyó de la Torre»;
  - el blasón `leyendas-rey` se renombra «El Rey retrocede», con el mismo id y la misma condición.

## 7. Vistas nuevas en `index.html` (router `R` y `PARENT`)

| Vista | Padre | Contenido |
|---|---|---|
| `region` | magnar | Diorama de la región, guardián y sus 3 mazmorras. |
| `mazmorra` | magnar | Las 4 pantallas (entrada, reconocimiento, desafío, victoria) según el estado. |
| `codice` | magnar | Las 13 páginas. |
| `fortaleza` | rey | Acto III. |

`renderCuestionar` se generaliza para cualquier general; `cuestionar` sigue siendo el id de vista. En Hoy, si hay un desafío activo, aparece **una sola línea** (por ejemplo, «Desafío: El Señor del Mañana · 0 / 1»), sin panel grande.
