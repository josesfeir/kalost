#!/usr/bin/env python3
"""Valida el manifest de assets de Kalost. Uso: python scripts/validate_assets.py [raiz_proyecto]"""
from pathlib import Path
import json, sys
from PIL import Image

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
manifest_path = root / "public/assets/asset-manifest.json"
if not manifest_path.exists():
    print(f"[INFO] Aún no existe {manifest_path}; no hay assets registrados para validar.")
    sys.exit(0)

data = json.loads(manifest_path.read_text(encoding="utf-8"))
assets = data.get("assets", [])
seen = set()
errors, warnings = [], []
for item in assets:
    aid = item.get("id")
    if not aid or aid in seen:
        errors.append(f"id ausente o duplicado: {aid!r}")
    seen.add(aid)
    rel = item.get("path", "")
    path = root / "public" / rel.lstrip("/")
    if not path.exists():
        errors.append(f"{aid}: no existe {path}")
        continue
    try:
        with Image.open(path) as im:
            im.verify()
        with Image.open(path) as im:
            w, h = im.size
            if item.get("width") != w or item.get("height") != h:
                errors.append(f"{aid}: manifest {item.get('width')}x{item.get('height')} != archivo {w}x{h}")
            if im.format != "PNG":
                errors.append(f"{aid}: formato {im.format}, se esperaba PNG")
            if item.get("transparentBackground") and im.mode != "RGBA":
                errors.append(f"{aid}: modo {im.mode}, se esperaba RGBA")
            fw, fh, count = item.get("frameWidth"), item.get("frameHeight"), item.get("frameCount")
            if item.get("type") == "spritesheet":
                if not all(isinstance(v, int) and v > 0 for v in (fw, fh, count)):
                    errors.append(f"{aid}: spritesheet sin frameWidth/frameHeight/frameCount válidos")
                elif w % fw or h % fh:
                    errors.append(f"{aid}: dimensiones no divisibles por el frame")
                elif (w // fw) * (h // fh) < count:
                    errors.append(f"{aid}: frameCount supera las celdas disponibles")
            if item.get("transparentBackground") and im.mode == "RGBA":
                alpha = im.getchannel("A")
                if alpha.getextrema() == (255, 255):
                    warnings.append(f"{aid}: RGBA sin píxeles transparentes; verificar si el fondo debe ser transparente")
    except Exception as exc:
        errors.append(f"{aid}: no se pudo abrir ({exc})")
    if not item.get("sourceReferences"):
        warnings.append(f"{aid}: sin sourceReferences")
    if item.get("extractionMethod") == "manual_reconstruction" and not item.get("notes"):
        warnings.append(f"{aid}: reconstrucción manual sin notas")

for msg in warnings:
    print("[WARN]", msg)
for msg in errors:
    print("[ERROR]", msg)
print(f"Validación: {len(assets)} assets, {len(errors)} errores, {len(warnings)} advertencias.")
sys.exit(1 if errors else 0)
