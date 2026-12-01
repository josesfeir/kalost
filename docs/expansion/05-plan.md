# E. Plan de implementación

Cada fase:
- termina en un commit propio, probado en el navegador a tamaño móvil;
- deja la app usable aunque las siguientes no lleguen nunca;
- se puede revertir sin perder datos, porque `S.lies` sigue siendo la fuente de verdad del Acto I y `S.rpg` solo se añade.

## Fase 1. Auditoría y arquitectura ✅ (estos documentos)

## Fase 2. Sistema configurable de jefes y mazmorras (sin arte nuevo)

- **Archivos nuevos:**
  - `public/rpg-data.js`: los 12 generales, el Rey, las 4 regiones y los textos de `02-diseno-rpg.md`;
  - `public/rpg.js`: migración, contadores, máquina de estados y desbloqueos;
  - `scripts/test-rpg.js`.
- **Cambios en `index.html`:**
  - cargar los dos scripts;
  - llamar a `migrate(S)` al arrancar y a `tick(S)` en `reward()`;
  - contadores en `finishTimer` (s15, s25, late, rests), en la misión (qdays, cuerpo, vin, fresh, late, calmday) y en el formulario de añadir (`q.c`);
  - vista `mazmorra` con sus 4 pantallas;
  - `renderCuestionar` generalizado;
  - una línea de «Desafío activo» en Hoy.
- **Acto I con el flujo nuevo:** el Rey muestra «Generales vencidos N / 12».
- **Arte provisional:** los sprites `rey` y `lugar-*`, y la silueta del ojo para los generales sin hoja.
- **Pruebas (Node):**
  - migración con 0, 2 y 4 mentiras vencidas;
  - idempotencia;
  - cada tipo de prueba;
  - `sameDay` al cambiar de día;
  - un solo desafío activo;
  - que desmarcar y volver a marcar no infle contadores;
  - que volver al código anterior conserve las mentiras.
- **Pruebas (navegador):**
  - usuario nuevo, usuario con 4 mentiras y usuario a mitad;
  - las 5 vistas principales siguen funcionando;
  - el tutorial;
  - deshacer una misión;
  - sin errores en consola.

## Fase 3. Códice y blasones

- Vista `codice` con 13 páginas.
- `BLS` crece de 24 a 40 blasones:
  - 8 de generales;
  - 4 de regiones;
  - 4 de epílogo;
  - las verdades del Acto I pasan a depender del estado «vencido», que es el mismo valor que `S.lies`.
- `leyendas-rey` se renombra «El Rey retrocede».
- **Pruebas:** que nadie pierda blasones ganados, la cola con subida de nivel y la ventana de detalle.
- **Arte:** las 4 hojas de blasones (prompts 13–16).

## Fase 4. Gremio de Aventureros, regiones y rangos

- Vista `gremio` (recepción, tablero, registro, archivo y sala de recompensas), su tarjeta en Magnar y el punto dorado de «por cobrar» (06-gremio.md).
- Rangos E–S con ceremonia y migración; semanales y especiales calculadas con el registro diario.
- La vista `blasones` y el Códice pasan a colgar del gremio.
- Vista `region` (diorama, guardián y 3 mazmorras), a la que se entra desde el tablero.
- Apertura del Acto II al caer los 4 generales del Acto I.
- Texto nuevo del Rey e interludios con 6, 9 y 12 vencidos.
- Acto III: vista `fortaleza` y la Gran Expedición.
- **Arte:** 4 regiones, Fortaleza y Rey final (prompts 29–34) y gremio (prompts 50–61: exterior, 5 banners de sala, emblemas de rango, personal y objetos). Mientras tanto, se usan los dioramas y banners existentes.

## Fase 5. Recursos gráficos y animaciones

| Subfase | Prompts | Qué entra |
|---|---|---|
| **5a** | 1–12 (generales) y 13–16 (blasones) | Imprescindible |
| **5b** | 17–28 (mazmorras), 29–32 (regiones), 33–34 (Rey final y Fortaleza) | Ambientación |
| **5c** | 35–46 (ecos), 47 (guardianes), 48 (objetos), 49 (efectos) | Opcional |

- **Proceso por hoja:**
  1. me la mandas;
  2. recorto y exporto WebP;
  3. la añado a `sprites.json` y `SPRITES`;
  4. la pruebo y subo la versión de `sw.js`.
- **Herramienta de recorte:** se pasa al repositorio (`scripts/sprite-tool/`), ampliada para el fondo verde `#00FF00`, de modo que cualquiera pueda repetir el proceso.
- **Documentación:** se actualiza `docs/ASSET_INVENTORY.md` hoja por hoja.

## Fase 6. Sistemas complementarios (solo lo que aporta)

- Eventos:
  - **un general aparece:** panel en Hoy que se puede cerrar, nunca un push;
  - **el regreso:** con 3 días o más sin abrir la app, +20 XP y un saludo de Lumen;
  - **interludios del Rey.**
- Repetir mazmorras como entrenamiento: blasón «Peregrino».
- Guardianes como narradores.
- **No se implementan:** profesiones ni reliquias (motivo en `02-diseno-rpg.md`, sección 8).

## Fase 7. Pruebas, migración y optimización

- Pruebas completas en el teléfono: iPhone (PWA instalada) y Android.
- **Peso:** las hojas solo se descargan al abrir su vista, porque son fondos CSS. Escenarios a calidad 0.85, con el objetivo de menos de 250 KB por hoja.
- **Limpieza:** actualizar `CLAUDE.md` (nombre de Kalost y las reglas nuevas) y marcar como históricos `docs/PROJECT_AUDIT.md` y `TASK_FOR_CLAUDE_CODE.md`.
- Novedades y push de anuncio **una sola vez** por fase publicada.

## Dependencias entre fases

```
Fase 2 ─► Fase 3 ─► Fase 4 ─► Fase 6
   └────── Fase 5a/5b/5c (arte) se puede generar en paralelo desde ya y se integra cuando llega
Fase 7 cierra cada fase y el conjunto
```

## Decisiones que necesito de ti antes de la fase 2

1. **Acto I para usuarios nuevos:** responder la verdad deja de vencer la mentira y queda pendiente la prueba real. Quien ya las tenía vencidas no pierde nada. ¿De acuerdo?
2. **Un solo desafío activo a la vez** (recomendado) o varios en paralelo.
3. **Nombres:** los que propongo para generales, mazmorras, guardianes y blasones, o los cambias.
4. **Profesiones y reliquias fuera:** ¿de acuerdo?
5. **Umbrales:** 60 XP y +2 km por general; Espejo con 7 días distintos y Eterno con 3.
6. **Gremio:** que esté en el Claro del Despertar y sea la única entrada a regiones y mazmorras; que el usuario **cobre** los contratos en el gremio (en vez de recibir la recompensa al instante); y los requisitos de los rangos E–S.
