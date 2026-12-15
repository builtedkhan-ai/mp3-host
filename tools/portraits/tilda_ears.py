import numpy as np
from PIL import Image, ImageDraw, ImageFilter
src=Image.open('fg/mods/fantasycore/images/portraits/female04.png').convert('RGBA')
a=np.array(src).astype(np.float32)
def poly(pts,blur=1.5):
    m=Image.new('L',src.size,0);ImageDraw.Draw(m).polygon(pts,fill=255);return np.array(m.filter(ImageFilter.GaussianBlur(blur)),np.float32)/255
ear=poly([(67,103),(82,110),(102,128),(120,146),(129,158),(130,190),(121,192),(110,178),(95,160),(80,136),(69,112)],1.2)
ys=np.arange(320)[:,None].repeat(320,1)
xs=np.arange(320)[None,:].repeat(320,0)
rng=np.random.default_rng(3);edge=109+ (ys-110)*0.06 + np.repeat(rng.normal(0,1.2,(320,1)),320,1)
sig=lambda z:1/(1+np.exp(-z))
outside=ear*sig((edge-xs)/1.3)
inner=ear*(1-sig((edge-xs)/1.3))*sig((160-ys)/3.5)
# alpha: remove ear over background
a[...,3]=a[...,3]*(1-outside)
# hair patch: copy from 70px lower (hair strands beside neck)
sh=np.roll(a,-70,axis=0)
for c in range(3): a[...,c]=a[...,c]*(1-inner)+sh[...,c]*inner
a[...,3]=np.maximum(a[...,3]*(1-inner),sh[...,3]*inner) if False else a[...,3]
# right ear tip: remove outside hair
r=poly([(278,111),(266,115),(255,123),(251,134),(255,141),(264,135),(273,123)],1.0)
a[...,3]=a[...,3]*(1-r*sig((xs-263)/1.2))
ri=r*(1-sig((xs-263)/1.2)); sh2=np.roll(a,-28,axis=0)
for c in range(3): a[...,c]=a[...,c]*(1-ri)+sh2[...,c]*ri
out=Image.fromarray(a.clip(0,255).astype(np.uint8));out.save('f04_noears.png')
bg=Image.new('RGBA',src.size,(100,100,100,255));bg.alpha_composite(out);bg.resize((640,640)).save('f04v5.png')
