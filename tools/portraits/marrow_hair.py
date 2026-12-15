import numpy as np, colorsys
from PIL import Image, ImageDraw, ImageFilter
src=Image.open('fg/mods/fantasycore/images/portraits/female14.png').convert('RGBA')
a=np.array(src).astype(np.float32)
rgb=a[...,:3]/255
mx=rgb.max(2);mn=rgb.min(2);sat=(mx-mn)/(mx+1e-6)
r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
orange=(r>g)&(g>b)
zone=Image.new('L',src.size,0);d=ImageDraw.Draw(zone)
d.polygon([(95,30),(130,8),(200,8),(240,30),(232,75),(232,150),(210,150),(206,70),(160,58),(120,72),(118,105),(100,100)],fill=255)
zone=np.array(zone,np.float32)/255
face=Image.new('L',src.size,0);ImageDraw.Draw(face).ellipse((112,47,200,180),fill=255)
face=np.array(face.filter(ImageFilter.GaussianBlur(4)),np.float32)/255
w=np.clip((sat-0.30)/0.15,0,1)*np.clip((0.93-mx)/0.08,0,1)*orange*zone*(1-face)
w=np.array(Image.fromarray((w*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)),np.float32)/255
L=(0.3*r+0.59*g+0.11*b)
grey=np.clip(L*1.15+0.22,0,1)
newc=np.stack([grey*0.97,grey*0.98,grey*1.02],2)
out=rgb*(1-w[...,None])+newc*w[...,None]
a[...,:3]=out*255
o=Image.fromarray(a.clip(0,255).astype(np.uint8));o.save('f14_grey.png')
bg=Image.new('RGBA',src.size,(100,100,100,255));bg.alpha_composite(o);bg.resize((640,640)).save('f14v2.png')
