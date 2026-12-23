# Menyimpan ketiga ukuran akhir dari dua render 2x (story dan feed).
from PIL import Image

story = Image.open("out/cek/story.png").convert("RGB")
feed = Image.open("out/cek/feed.png").convert("RGB")
assert story.size == (2160, 3840) and feed.size == (2160, 2700)
for im, size, name in (
    (story, (1080, 1920), "9x16-1080x1920"),
    (story, (2160, 3840), "9x16-2160x3840"),
    (feed, (1080, 1350), "4x5-1080x1350"),
):
    if im.size != size:
        im = im.resize(size, Image.LANCZOS)
    path = f"out/iklan-bill-splitter-{name}.png"
    im.save(path, optimize=True)
    print(path, Image.open(path).size)
