# Expansión RPG de Kalost: mazmorras, generales y spritesheets

Propuesta aprobada el 1 de diciembre de 2026. Las fases 2, 3, 4 y 6 están implementadas (ver 07-implementado.md); falta el arte (fase 5) y la prueba en teléfonos (fase 7).

| Documento | Contenido |
|---|---|
| [01-auditoria.md](01-auditoria.md) | A. Estado real del código, sistemas, dependencias, convenciones gráficas medidas, riesgos y archivos afectados |
| [02-diseno-rpg.md](02-diseno-rpg.md) | B. Los 12 generales, mazmorras, regiones, progresión con el Rey Demonio, recompensas, Códice y sistemas complementarios |
| [03-arquitectura.md](03-arquitectura.md) | C. Archivos nuevos, identificadores, estado en `localStorage`, máquina de estados, pruebas reales y migración |
| [04-prompts-spritesheets.md](04-prompts-spritesheets.md) | D. 61 prompts completos (49 de la expansión y 12 del gremio), uno por hoja, con especificación técnica |
| [05-plan.md](05-plan.md) | E. Fases, archivos, pruebas y las decisiones que necesito de ti |
| [06-gremio.md](06-gremio.md) | 12. El Gremio de Aventureros: qué sistemas absorbe, salas, rangos, tablero, contratos, NPC, arquitectura y arte |
| [07-implementado.md](07-implementado.md) | Lo que ya está hecho y probado, los cambios respecto al diseño y lo pendiente |

`scripts/build-prompts.js` regenera el documento de prompts a partir de sus datos (`node scripts/build-prompts.js docs/expansion/04-prompts-spritesheets.md`).
