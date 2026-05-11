#!/usr/bin/env python3
"""Organize recovered Sirocco Skin images dropped into assets/generated_pictures/incoming_originals.
Run from repo root: python scripts/organize_sirocco_assets.py
"""
from pathlib import Path
import shutil
root = Path(__file__).resolve().parents[1]
incoming = root / 'assets' / 'generated_pictures' / 'incoming_originals'
rules = [
    (['banner'], root/'assets/banners'),
    (['icon'], root/'assets/icons'),
    (['mockup','bottle'], root/'assets/bottle_mockups'),
    (['transparent','clear'], root/'assets/transparent_labels'),
    (['listing','etsy'], root/'assets/listing_images'),
    (['card','insert'], root/'assets/cards_inserts'),
    (['front_label','label_0','label_1','argan_oil'], root/'labels/front_labels'),
    (['back_label'], root/'labels/back_labels'),
]
for path in incoming.iterdir():
    if not path.is_file() or path.name.startswith('.'):
        continue
    lower = path.name.lower()
    target = None
    for keys, folder in rules:
        if any(k in lower for k in keys):
            target = folder
            break
    if target is None:
        target = root/'assets/generated_pictures'
    target.mkdir(parents=True, exist_ok=True)
    dest = target / path.name
    if dest.exists():
        dest = target / f"{path.stem}_copy{path.suffix}"
    shutil.move(str(path), str(dest))
    print(f"Moved {path.name} -> {dest.relative_to(root)}")
