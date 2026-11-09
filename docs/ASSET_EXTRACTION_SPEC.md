# Especificación de extracción de assets — Kalost / Magnar

## Objetivo
Crear una biblioteca de recursos gráficos 2D independientes, transparentes y listos para el frontend web actual. Las 21 imágenes de `references/` son referencias oficiales, no spritesheets de producción.

## Identidad visual
- Pixel art de fantasía RPG, paleta dominante violeta/índigo, acentos magenta, oro y cian.
- Mantener silueta, vestuario, colores, accesorios y proporciones de cada personaje.
- Héroe: cabello oscuro violeta, capa roja, vestuario de aventurero.
- Lumen: espíritu guía azul/blanco con cuatro alas cristalinas y núcleo luminoso.
- Brasa Errante: pequeño espíritu de fuego naranja/amarillo.
- Rey Demonio: figura oscura con cuernos, corona dorada, ojos violetas y manto púrpura.
- Magnar: bosques, cascadas, ruinas, puentes, campamento y torre/castillo.

## Árbol de salida recomendado
```text
public/assets/
  characters/
    hero/{portraits,sprites,animations}/
    lumen/{sprites,animations}/
    brasa-errante/{sprites,animations}/
    demon-king/{portraits,expressions,animations}/
  environments/
    magnar/{biomes,landmarks}/
    tilesets/{terrain,structures,water,vegetation}/
    backgrounds/{parallax}/
  objects/{rewards,props,interactables}/
  icons/{navigation,stats,status,actions}/
  ui/{panels,buttons,bars,toggles,frames}/
  effects/{magic,fire,water,particles}/
```

## Reglas técnicas
- Formato maestro: PNG RGBA con transparencia alfa real.
- Pixel art sin interpolación bilineal, blur ni antialiasing añadido.
- Escalado entero (2x, 3x, 4x); CSS `image-rendering: pixelated`.
- No recortar sombras, brillos, puntas de alas, cabello, capa ni armas.
- No dejar píxeles de fondo opaco o halos de color del fondo original.
- Mantener padding transparente uniforme cuando se trate de frames de animación.
- No incluir textos, etiquetas, marcos de fichas, fondos de paneles ni UI de las láminas en los sprites de personajes/objetos.
- No ampliar por IA para simular detalle pixel art. Si hay reconstrucción manual, documentarla.
- No inventar partes ocultas. Si una parte no es visible, registrar `reconstruction: "not_created"` o describir exactamente la reconstrucción autorizada.
- No inventar frames intermedios. Extraer solo poses claramente presentes; cualquier in-between debe quedar fuera del alcance salvo autorización.
- No asumir que cada cuadrícula visual tiene celdas perfectamente uniformes: medir y verificar cada recorte.
- No usar las láminas completas como textura final de juego.

## Tamaños y animaciones
Los tamaños de 32x32 y 64x64 aparecen como referencias orientativas en las láminas, pero deben verificarse contra los píxeles fuente y el diseño real del frontend. No forzar todos los recursos a un tamaño único.
- Héroe: sprites de referencia 32x32/64x64 según lámina. Registrar por acción y dirección.
- Lumen: referencia 32x32.
- Brasa Errante: referencia 32x32.
- Retratos del Rey Demonio: referencia 96x96 o 128x128 según lámina.
- Terreno: referencia 32x32.
- Cada animación debe declarar `frameWidth`, `frameHeight`, `frameCount`, `fps`, `loop`, `direction`, `sourceReference` y `extractionNotes`.

## Convención de nombres
Usar minúsculas kebab-case y nombres en inglés técnico o español consistente, sin espacios ni tildes:
`hero-idle-down.png`, `hero-walk-down.png`, `lumen-fly.png`,
`brasa-happy.png`, `demon-king-portrait.png`, `magnar-grass-top.png`.

## Manifest
Crear `public/assets/asset-manifest.json`. Cada recurso debe declarar:
- `id`
- `path`
- `type` (`sprite`, `spritesheet`, `tileset`, `background`, `icon`, `ui`, `effect`)
- `width`, `height`
- `frameWidth`, `frameHeight`, `frameCount`, `fps`, `loop` cuando corresponda
- `sourceReferences` (REF-xx)
- `extractionMethod` (`crop`, `manual_reconstruction`, `existing_asset`)
- `confidence` (`high`, `medium`, `low`)
- `notes`
- `transparentBackground` (boolean)

## Validación
Crear un script que compruebe:
1. PNG legible y modo RGBA.
2. Dimensiones positivas y coherentes con el manifest.
3. Transparencia real para sprites aislados (no basta con modo RGBA si todos los píxeles tienen alpha 255).
4. Frames de spritesheets uniformes y dimensiones divisibles por el tamaño del frame.
5. Rutas existentes y sin duplicados de `id`.
6. Que no haya imágenes de referencia completas dentro de `public/assets/`.
7. Que cada animación tenga notas de origen y no se atribuyan frames no presentes a la referencia.

## Criterio de aceptación
La extracción se considera lista cuando los assets están separados, los bordes limpios, los metadatos completos, las hojas de vista previa generadas y el frontend puede cargarlos sin alterar la lógica de las vistas existentes.
