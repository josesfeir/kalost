# CLAUDE.md — Kalost

## Proyecto
Kalost es una PWA RPG de hábitos ambientada en Magnar. La versión auditada usa Node.js 20+, servidor HTTP propio y frontend HTML/CSS/JavaScript nativo. No es un proyecto Unity/Godot.

## Reglas no negociables
- Preservar la arquitectura actual. No migrar de motor ni introducir frameworks sin autorización.
- No romper las vistas `Hoy`, `Enfoque`, `Magnar`, `Diario` y `Escudos`.
- No modificar la lógica de NextDNS, el PIN, los periodos de espera ni el almacenamiento local salvo petición explícita.
- No cambiar claves ni estructura de `localStorage` sin migración compatible.
- No eliminar ni reemplazar `public/img/rey-demonio.webp` ni iconos existentes.
- No importar láminas de referencia completas como sprites.
- Mantener pixel art nítido: evitar suavizado y usar escalado entero.
- No inventar partes ocultas, poses o frames. Documentar cualquier reconstrucción.
- Mantener los nombres y la identidad visual oficiales de Héroe, Lumen, Brasa Errante, Rey Demonio y Magnar.

## Flujo de trabajo
1. Inspeccionar el estado actual del repositorio antes de editar.
2. Leer `docs/PROJECT_AUDIT.md` y `docs/ASSET_EXTRACTION_SPEC.md`.
3. Seguir `TASK_FOR_CLAUDE_CODE.md` en fases.
4. Hacer cambios pequeños y verificables.
5. Ejecutar validaciones y describir exactamente qué cambió.
6. No declarar terminado lo que no se haya probado.

## Referencias oficiales
Las imágenes de `references/` son material de referencia visual. Consulta `docs/REFERENCE_INDEX.csv` para sus dimensiones y categorías.

## Entregables esperados
- Biblioteca `public/assets/` separada por categoría.
- `public/assets/asset-manifest.json`.
- Previews/sheet de contacto.
- Documentación de dimensiones, frames, fps, fuentes y reconstrucciones.
- Informe de pruebas y cambios.
