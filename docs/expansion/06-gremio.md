# 12. El Gremio de Aventureros

## 1. Primero: qué ya existe y qué absorbe el gremio

El gremio **no añade una sexta pestaña ni copia pantallas**. Es el edificio de Magnar donde se *ordenan* sistemas que hoy están dispersos o que la expansión iba a crear de todas formas.

| Función del gremio | Sistema que ya existe o estaba previsto | Qué hace el gremio con él | Qué NO hace |
|---|---|---|---|
| Recepción | Avisos de novedades (`renderNews`), eventos narrativos (fase 6), panel «un general aparece» | Es el único lugar donde se cuentan las noticias del mundo | No mueve el aviso de novedades de la app, que sigue en Hoy |
| Tablero | Misiones de Hoy, `dayBonus`, los 12 contratos (estados de los generales) | Muestra los contratos y los objetivos semanales y especiales, calculados con lo que ya registras | **No se registra nada en el tablero.** Las misiones se siguen marcando en Hoy y las expediciones en Enfoque |
| Registro | Panel de Kalost en Hoy, atributos, nivel, XP, km, Yggdrasil | La ficha completa con el **rango** | Hoy solo gana una insignia de rango pequeña; Yggdrasil sigue siendo su propia vista |
| Archivo | Fechas de `S.rpg.b`, Códice (fase 3) | Historial de mazmorras y resúmenes semanales; **el Códice vive aquí** | El Diario no aparece nunca (reto privado) |
| Sala de recompensas | Vista `blasones` (24 hoy, 40 con la expansión) | **La vista `blasones` se traslada aquí** y Hoy conserva su acceso directo | Las reliquias siguen fuera (duplicarían los blasones) |
| NPC | Lumen y los guardianes de región | El personal del gremio narra; Lumen sigue siendo el compañero | Sin diálogos largos ni elecciones |

## 2. Dónde está el gremio en Magnar (sin un segundo mapa)

- **El gremio se levanta en el Claro del Despertar (km 0)**, el punto de partida que ya existe. Así está disponible desde el primer día y tiene sentido narrativo: todo aventurero se registra antes de salir.
- **Vista Magnar:**
  - arriba, una tarjeta grande **Gremio de Aventureros** con el exterior animado y «2 contratos nuevos» o «1 recompensa por cobrar»;
  - debajo, la ruta de siempre (Acto I).
- **El gremio es el centro desde el que se llega a las cuatro regiones:** el panel «Regiones de Magnar» que proponía en la vista Magnar **pasa al tablero**, con los contratos agrupados por región. Solo hay una forma de entrar a una mazmorra, desde su contrato.
- **Navegación:**
  - vistas `gremio` (padre `magnar`) y `region`, `mazmorra`, `codice`, `blasones` (padre `gremio`);
  - la pestaña Magnar muestra un punto dorado cuando hay algo que cobrar;
  - no hay pestaña nueva.

## 3. Las salas del gremio (una vista con 5 secciones)

La vista `gremio` tiene un banner animado y 5 botones grandes; cada sala es una sección de la misma vista (`#gremio/tablero`, etc.):

1. **Recepción.** Pip, el recepcionista, saluda según la situación:
   - general recién avistado;
   - «¡Volviste!» tras 3 días o más sin abrir la app (evento El regreso);
   - recompensa por cobrar;
   - rango nuevo.

   Muestra una sola noticia a la vez, y nunca reproches.
2. **Tablero de misiones.** Lo atiende Garrick, con 4 columnas (sección 5).
3. **Registro de aventureros.** La ficha de Kalost con:
   - rango con su emblema, nivel, XP, km y atributos;
   - generales vencidos y blasones;
   - los requisitos del rango siguiente con su avance.
4. **Archivo.** Vell, el archivista, lleva:
   - el historial de mazmorras (fechas de avistado, aceptado y vencido; repeticiones);
   - el resumen de cada semana («Esta semana: 9 misiones, 3 expediciones, 2 días con Cuerpo…»), solo en positivo;
   - el **Códice de las Verdades**.
5. **Sala de recompensas.** Los blasones por grupos, como la vista actual, y los 6 emblemas de rango.

## 4. Rangos de aventurero

El rango **resume el progreso total y nunca baja**. Cada rango pide varias cosas a la vez, para que no se suba solo por XP: hay que avanzar en lo cotidiano y en la aventura. Ningún requisito depende de rachas ni de días seguidos.

| Rango | Nombre | Requisitos (todos) |
|---|---|---|
| E | Aspirante | Registrarse en el gremio (automático) |
| D | Aventurero | Nivel 5 · 1 general vencido · 20 puntos de atributos en total |
| C | Explorador | Nivel 10 · 3 generales · 10 expediciones de enfoque |
| B | Veterano | Nivel 20 · 6 generales · 1 región liberada · 25 puntos en 2 atributos |
| A | Élite | Nivel 35 · 10 generales · 3 regiones liberadas · 30 blasones |
| S | Leyenda | Nivel 50 · el Rey Demonio vencido (Gran Expedición) |

- **Al subir de rango:** ceremonia en recepción con la Maestra Aldara, el emblema nuevo y +100 XP.
- **Migración:** a quien ya cumple varios rangos se le dan todos al abrir el gremio por primera vez, en una sola ceremonia, como con los blasones.
- **Fuera del gremio:** en Hoy, la línea de Kalost dice «Kalost · Explorador · Rango C».

## 5. El tablero: cuatro tipos de misión, sin registrar nada dos veces

La regla es que **todo se calcula con lo que ya registras en Hoy, Enfoque e Impulso**. El tablero nunca pide marcar algo.

### Cotidianas (las de Hoy)

- Una tarjeta con «3 de 4 misiones de hoy» y el botón *Ir a Hoy*. **No dan XP extra**: ya la dieron en Hoy.
- El tablero solo añade el reconocimiento del Juramento del Guardián si está activo.

### Semanales (3 por semana, de lunes a domingo)

- Se eligen de forma fija según el número de la semana (todos los usuarios ven la misma rotación), de esta lista:

  | Objetivo | Meta |
  |---|---|
  | Misiones en días distintos | 3 |
  | Expediciones de enfoque | 2 |
  | Minutos de enfoque | 60 |
  | Misiones de Cuerpo | 2 |
  | Misiones de Vínculos | 2 |
  | Misiones de Calma | 2 |
  | Descanso completo en el campamento | 1 |
  | Expedición después de las 18:00 | 1 |
- **Recompensa:** 25 XP cada una y 50 XP más si se completan las 3.
- **Sin castigo:** si la semana termina sin completarlas, simplemente rotan. No hay «fallaste», no se acumulan y no hay notificaciones.
- **Fuera de las semanales:** «Pequeño Monstruo dormido» (no debe parecer que hace falta tener impulsos) y todo lo del Diario.

### Especiales (una por atributo, por tramos)

- *Encargo de Foco*, *de Calma*, *de Cuerpo* y *de Vínculos*. Cada uno tiene tramos I a V con metas acumuladas y sin plazo (por ejemplo, Cuerpo I = 5 misiones de Cuerpo; II = 15; III = 30…).
- **Recompensa:** al terminar un tramo, 40 XP, y el siguiente se abre solo.
- **Diferencia con los blasones de atributos** (25 puntos): estos son metas largas y repetibles, mientras que el blasón es un hito único.

### Contratos de mazmorra (los 12 generales y el Rey)

Cada general es un contrato. Sigue tus 7 pasos sobre la máquina de estados que ya está diseñada:

| Paso | Estado | Qué ve el usuario |
|---|---|---|
| 1. El gremio detecta una amenaza | `oculto` → `visto` | Pip lo anuncia en recepción; el contrato aparece en el tablero con «¡Nuevo!» |
| 2. Informe del jefe | `visto` | La ficha del contrato: retrato, mentira, historia, región y prueba |
| 3. Se habilita la expedición | `visto` + requisitos | Botón *Partir a la mazmorra* (condiciones de aparición de la arquitectura) |
| 4. Pruebas | `reconocido` → `desafio` | En la mazmorra: reconocimiento y, después, se acepta el desafío |
| 5. Derrota con acciones reales | `desafio` → **`cumplido`** | Ocurre fuera, en Hoy o Enfoque. Aviso: «Contrato cumplido. Vuelve al gremio a cobrar». |
| 6. Regreso al gremio | `cumplido` | Punto dorado en la pestaña Magnar y en la tarjeta del gremio |
| 7. Recompensa y Códice | `cumplido` → `vencido` | En recepción: la derrota del jefe, la ventana del blasón, la página del Códice y la XP |

**Cambio respecto a la arquitectura anterior:** se añade el estado **`cumplido`** (prueba terminada, recompensa sin cobrar). Para los generales 1–4, `S.lies[i]` se pone a `true` al **cobrar**, que es cuando el usuario ve la derrota.

## 6. Personal del gremio y aventureros

| Personaje | Papel | Aspecto | Cuándo aparece |
|---|---|---|---|
| **Aldara, Maestra del Gremio** | Mentora; fue aventurera de rango S | Mujer madura, fuerte, pelo corto canoso, parche en un ojo, capa azul noche con el emblema del gremio | Ascensos de rango y el Acto III |
| **Pip, recepcionista** | Noticias y bienvenidas | Joven medio elfo alegre, pecas, chaleco ámbar y una pluma tras la oreja | Siempre en recepción |
| **Garrick, encargado del tablero** | Contratos y semanales | Enano robusto con barba trenzada, delantal de cuero lleno de clavos y martillo de clavar avisos | Tablero |
| **Vell, archivista** | Archivo y Códice | Anciano alto y delgado, gafas redondas, túnica gris violácea y un libro enorme | Archivo |
| **Rina, arquera (rango C)** | Secundaria | Arquera joven con capucha verde | Comentarios ocasionales en recepción |
| **Bors, el novato (rango E)** | Secundario | Chico grandote con una armadura que le queda grande | Igual; celebra cuando lo superas |
| **Teo, mago aprendiz (rango D)** | Secundario | Niño mago con un sombrero enorme | Igual |
| **Nadia, paladina (rango A)** | Secundaria | Paladina alta con armadura plateada | Igual; aparece cuando llegas a B |

**Implementación por etapas:**
- primero, Pip y Garrick, que son imprescindibles;
- después, Vell y Aldara;
- los aventureros secundarios son decoración del banner y frases cortas (fase 6).

## 7. Arquitectura (cambios sobre `03-arquitectura.md`)

```js
S.rpg.rank   = 'C'                      // rango más alto alcanzado (nunca baja)
S.rpg.claim  = ['manana']               // contratos cumplidos pendientes de cobrar
S.rpg.log    = { '2026-12-01': { q:3, qa:{foco:1,cuerpo:2}, s:1, m:25, r:0, late:0 } }  // un día por entrada, máx. 120 días
S.rpg.week   = { id:'2026-W49', paid:['dias3','exp2'] }   // semanales ya cobradas esta semana
S.rpg.spec   = { foco:2, calma:1, cuerpo:3, vinculos:0 }  // tramo actual de cada especial
S.rpg.news   = { seen:{...} }           // noticias de recepción ya mostradas
```

- **`log` sustituye a `qdays` y a varios contadores sueltos.** De un solo registro diario salen las semanales, los días distintos, los rangos, el resumen del Archivo y las pruebas de los generales. Se escribe en los mismos tres enganches (misión, `finishTimer` y descanso), una vez por misión y día.
- **Persistencia de las pruebas:** las pruebas «días distintos» usan `Object.keys(log)`, y lo que tiene más de 120 días se resume en contadores totales al recortar, así que nada se pierde.
- **Archivos:**
  - `rpg-data.js` incluye `RANKS`, `WEEKLY` y `SPECIALS`;
  - `rpg.js` incluye `rankOf(S)`, `weekly(S, fecha)`, `specials(S)` y `claim(S, id)`.
- **Pruebas nuevas:**
  - el rango no baja;
  - la rotación semanal es estable;
  - una semana sin actividad no genera nada negativo;
  - no se puede cobrar dos veces;
  - el recorte del log conserva los totales.

## 8. Arte del gremio

Son 12 hojas nuevas, en la sección 8 de `04-prompts-spritesheets.md` (prompts 50–61):

| Recurso | Formato | Por qué ese formato |
|---|---|---|
| Exterior del gremio | Diorama 4 × 4 como los lugares de Magnar (≈160 px) | Va en la ruta y en la tarjeta de Magnar |
| Interior, Recepción, Tablero, Sala de recompensas y Archivo | **Banner animado 3:2 con 2 × 2 fotogramas**, igual que el de Hoy (cada fotograma ≈ 764 × 393 tras el recorte; se ve a 852 de ancho) | Son las cabeceras de cada sala, con el mismo fundido que ya usa Hoy |
| Emblemas de rango (2 hojas) | Como los blasones: 4 estados por fila | Así reutilizan la ventana de premio |
| Personal del gremio (1 hoja) y aventureros (1 hoja) | 4 × 4: una fila por personaje, reposo y habla | Igual que los guardianes |
| Objetos interactivos (1 hoja) | 4 × 4, una fila por objeto | Campana, contrato, sello de «cumplido» y bolsa de recompensa |
| Decoración (1 hoja) | 4 × 4 en bucle | Chimenea, estandarte, farol y vitrina, para animar las salas |
