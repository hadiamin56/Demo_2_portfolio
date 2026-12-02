"""Cut the person out of a photo for the homepage hero.
    pip install "rembg[cpu]" onnxruntime pillow
    python3 tools/make-cutout.py my-photo.jpg      ->  img/ishfaq-cutout.webp
"""
import sys
from rembg import remove, new_session
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
im.thumbnail((1600, 2400))
out = remove(im, session=new_session('u2net'), alpha_matting=True,
             alpha_matting_foreground_threshold=235, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
out = out.crop(out.getbbox()); out.thumbnail((900, 1400))
out.save('img/ishfaq-cutout.webp', quality=88, method=6)
print('saved img/ishfaq-cutout.webp', out.size)
