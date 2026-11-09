# Auditoría técnica inicial de Kalost

Fuente inspeccionada: `kalost-main.zip` adjunto en esta conversación.

## Arquitectura detectada
- Aplicación web progresiva (PWA), no proyecto Unity/Godot.
- Node.js 20+ y servidor HTTP propio en `server.js`.
- Frontend concentrado en `public/index.html` (HTML, CSS y JavaScript nativo).
- Sin dependencias de frontend declaradas en `package.json`.
- `public/index.html`: aproximadamente 79.7 KB en el ZIP inspeccionado.
- Renderizado DOM/SVG; se detectó 1 elemento canvas en el HTML y 6 etiquetas SVG.
- Estado de usuario persistido en `localStorage`.
- Backend NextDNS para la sección Escudos.
- Dockerfile basado en `node:20-alpine`.

## Funciones y vistas identificadas
Funciones principales del frontend:
`renderHeader`, `renderHoy`, `renderEnfoque`, `renderMapa`, `renderDiario`,
`renderImpulso`, `renderGran`, `renderDesliz`, `renderEscudos`, `sprite`,
`paintScene`, `show`, `go`, `save`, `reward`.

IDs de vistas:
`view-hoy`, `view-enfoque`, `view-mapa`, `view-diario`, `view-escudos`.

## Assets existentes observados
- `public/img/rey-demonio.webp`
- `public/icons/icon.svg`
- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `public/icons/icon-maskable-512.png`
- `public/icons/apple-touch-icon.png`

## Restricciones de integración
1. No migrar a otro motor.
2. No introducir frameworks ni dependencias salvo aprobación expresa.
3. No reescribir `server.js` ni la lógica NextDNS.
4. No modificar el esquema de persistencia ni claves de `localStorage`.
5. Mantener las cinco vistas y sus IDs actuales.
6. Mantener el comportamiento responsive y la PWA instalable.
7. Antes de editar, comparar el ZIP real con el repositorio de trabajo y detectar cambios posteriores.
8. Trabajar en una rama o copia y entregar un resumen de archivos modificados.

Esta auditoría es una fotografía del ZIP proporcionado; Claude Code debe volver a inspeccionar el checkout actual antes de cambiar código.
