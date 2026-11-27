import os
import re
from PIL import Image

ASSET_DIR = os.path.join("asset")
OUT_DIR = os.path.join("asset", "optimized")

# Configure your target size/quality here
TARGET_MAX_W = 800
TARGET_MAX_H = 600
JPEG_QUALITY = 75


def safe_makedirs(p: str) -> None:
    os.makedirs(p, exist_ok=True)


def iter_images():
    for name in os.listdir(ASSET_DIR):
        if name.lower().endswith('.jpg'):
            yield name


def resize_one(in_path: str, out_path: str):
    # Open and read EXIF orientation if present
    with Image.open(in_path) as im:
        im = im.convert('RGB')
        w, h = im.size

        # Keep aspect ratio, constrain max dims
        scale = min(TARGET_MAX_W / w, TARGET_MAX_H / h, 1.0)
        new_w = int(w * scale)
        new_h = int(h * scale)

        if scale < 1.0:
            im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)

        # Save optimized JPEG
        im.save(out_path, format='JPEG', quality=JPEG_QUALITY, optimize=True, progressive=True)


def main():
    if not os.path.isdir(ASSET_DIR):
        raise SystemExit(f"Missing asset dir: {ASSET_DIR}")

    safe_makedirs(OUT_DIR)

    for name in iter_images():
        in_path = os.path.join(ASSET_DIR, name)
        out_path = os.path.join(OUT_DIR, name)
        print(f"Resizing: {in_path} -> {out_path}")
        resize_one(in_path, out_path)


if __name__ == "__main__":
    main()

