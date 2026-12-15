"""원본 사진(src-photos)을 화면용 크기로 자른다. 실행: python tools/crop_photos.py"""
from PIL import Image
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, "src-photos"), os.path.join(ROOT, "site", "img")

# (원본, 결과, 자를 영역 x0,y0,x1,y1 [원본 픽셀], 결과 크기)
JOBS = [
    ("jensen_hero.jpg", "jensen.jpg",      (0, 50, 1920, 2450),      (800, 1000)),
    ("jensen_face.jpg", "jensen-face.jpg", (192, 125, 864, 797),     (240, 240)),
    ("musk_hero.jpg",   "musk.jpg",        (38, 0, 1344, 1632),      (800, 1000)),
    ("musk_face.jpg",   "musk-face.jpg",   (100, 110, 615, 625),     (240, 240)),
    ("cook_hero.jpg",   "cook.jpg",        (0, 40, 1671, 2129),      (800, 1000)),
    ("cook_hero.jpg",   "cook-face.jpg",   (370, 130, 1370, 1130),   (240, 240)),
    ("altman_hero.jpg", "altman.jpg",      (326, 40, 1516, 1528),    (800, 1000)),
    ("altman_hero.jpg", "altman-face.jpg", (739, 120, 1123, 504),    (240, 240)),
]
for src, out, box, size in JOBS:
    im = Image.open(os.path.join(SRC, src)).convert("RGB").crop(box).resize(size, Image.LANCZOS)
    im.save(os.path.join(OUT, out), quality=84, optimize=True, progressive=True)
    print(out, os.path.getsize(os.path.join(OUT, out)) // 1024, "KB")
