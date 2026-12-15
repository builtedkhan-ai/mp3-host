import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
P='fg/mods/fantasycore/images/portraits/';OUT='/home/user/mp3-host/src/assets/img/portraits/'
JOBS={'a9_sabe':(P+'female13.png',None),'marrow':('f14_grey.png',(25,0,305,280)),'a8_lio':(P+'male04.png',None),
'pia':(P+'female11.png',None),'ama':(P+'female12.png',None),'a1_tilda':('f04_noears.png',None),
'a4_ashe':(P+'female15.png',None),'a1_coat':(P+'female10.png',None)}
def grade(im):
    rgb=im.convert('RGB');al=im.split()[3]
    rgb=ImageEnhance.Color(rgb).enhance(0.9)
    a=np.asarray(rgb,np.float32)*0.93+7
    rgb=Image.fromarray(a.clip(0,255).astype(np.uint8))
    out=rgb.convert('RGBA');out.putalpha(al);return out
for gid,(src,box) in JOBS.items():
    im=Image.open(src).convert('RGBA')
    if box: im=im.crop(box)
    im=im.resize((576,576),Image.LANCZOS)
    im=im.filter(ImageFilter.UnsharpMask(radius=1.2,percent=40,threshold=2))
    grade(im).save(OUT+gid+'.webp','WEBP',quality=90,method=6)
    print('wrote',gid)
