# Tarea para Claude Code — preparar la biblioteca gráfica de Kalost

Lee primero `CLAUDE.md`, `docs/PROJECT_AUDIT.md`, `docs/ASSET_EXTRACTION_SPEC.md` y `docs/REFERENCE_INDEX.csv`.

## Orden obligatorio

### Fase 0 — inspección, sin editar
1. Inspecciona el repositorio abierto y compara su estructura con `docs/PROJECT_AUDIT.md`.
2. Confirma motor, puntos de entrada, CSS, renderizado, sistema actual de sprites, service worker y reglas de caché.
3. Identifica todas las funciones que generan UI y los selectores/IDs que no deben romperse.
4. Presenta un plan de extracción e integración y enumera los riesgos.
5. No edites archivos ni generes assets hasta completar esta fase y mostrar el plan.

### Fase 1 — inventario de fuentes
1. Revisa todas las imágenes `references/REF-*.webp`.
2. Construye un inventario por recurso con recorte candidato, referencia de origen, confianza y notas.
3. Separa recursos que son sprites aislables de los que son ilustraciones compuestas o fondos.
4. Marca las zonas donde el texto, los marcos o los elementos se solapan.
5. No asumas que las láminas duplicadas representan diseños diferentes; compara y elige la fuente más limpia.

### Fase 2 — extracción
1. Extrae primero recursos de alta confianza mediante recorte.
2. Para reconstrucciones, conserva exactamente la identidad visual y registra el método.
3. No inventes píxeles ocultos ni animaciones intermedias.
4. Genera PNG RGBA, con alfa real y bordes limpios.
5. Para spritesheets, usa celdas uniformes solo cuando la secuencia lo permita.
6. Genera previews individuales y una hoja de contacto.

### Fase 3 — integración controlada
1. No migres el proyecto a Unity, Godot, Phaser ni otro motor.
2. No reescribas el backend ni la integración NextDNS.
3. Integra únicamente una carga/renderización compatible con el DOM/SVG/Canvas ya presente, después de documentar el enfoque.
4. Mantén IDs de vistas, estado local, persistencia, tutorial, temporizador, diario, mapa y Escudos.
5. Añade `image-rendering: pixelated` donde corresponda, sin afectar iconos vectoriales ni fotografías.
6. Actualiza la caché del service worker solo si es imprescindible y documenta el cambio.

### Fase 4 — validación y entrega
1. Ejecuta el validador del manifest.
2. Comprueba consola, rutas de assets y responsive.
3. Comprueba que las cinco vistas siguen funcionando.
4. Entrega lista de archivos creados/modificados, decisiones, limitaciones y tareas pendientes.
5. No afirmes que una animación está completa si solo hay una pose.

## Primer entregable
Antes de tocar el proyecto, responde con:
- motor y arquitectura confirmados;
- lista de pantallas/funciones sensibles;
- inventario inicial de recursos;
- estrategia de extracción;
- plan de pruebas;
- cualquier limitación de calidad de las referencias.

**No modificar funcionalidades existentes. No sobrescribir recursos existentes sin copia y aprobación.**
