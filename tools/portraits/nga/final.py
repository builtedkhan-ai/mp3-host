import numpy as np, sys
from PIL import Image, ImageFilter, ImageEnhance
from collections import deque
CROP={'coyle':(75,11,785,721),'kestrel':(35,27,675,667),'thorne':(0,0,728,728),'haddow':(10,5,790,785),'langley':(50,22,810,782)}
def clean(im):
    a=np.asarray(im.split()[3]).copy(); H,W=a.shape
    on=a>20; seen=np.zeros_like(on)
    # seed: strongly opaque pixels (alpha>250) largest region via BFS from a center seed
    ys,xs=np.where(a>250); i=len(ys)//2; q=deque([(ys[i],xs[i])]); seen[ys[i],xs[i]]=True
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy,xx=y+dy,x+dx
            if 0<=yy<H and 0<=xx<W and on[yy,xx] and not seen[yy,xx]: seen[yy,xx]=True; q.append((yy,xx))
    keep=Image.fromarray((seen*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    a=np.minimum(a,np.asarray(keep)); out=im.copy(); out.putalpha(Image.fromarray(a)); return out
def grade(n,im):
    rgb=im.convert('RGB'); al=im.split()[3]
    if n=='haddow':  # calm the worn ochre patches low on the coat
        a=np.asarray(rgb,np.float32); H=a.shape[0]
        L=a.mean(2,keepdims=True); sat=a.max(2,keepdims=True)-a.min(2,keepdims=True)
        y=np.arange(H)[:,None,None]; w=np.clip((y-560)/120,0,1)*np.clip((sat-35)/40,0,1)*np.clip((L-60)/40,0,1)
        dark=np.array([52,36,26],np.float32)
        a=a*(1-0.85*w)+dark*0.85*w; rgb=Image.fromarray(a.clip(0,255).astype(np.uint8))
    rgb=ImageEnhance.Color(rgb).enhance(0.9); rgb=ImageEnhance.Contrast(rgb).enhance(1.06)
    a=np.asarray(rgb,np.float32)*0.95+6; rgb=Image.fromarray(a.clip(0,255).astype(np.uint8))
    out=rgb.convert('RGBA'); out.putalpha(al); return out
for n in sys.argv[1:]:
    im=clean(Image.open(f'/tmp/np/out/{n}_cut.png').convert('RGBA'))
    im=grade(n,im)
    x0,y0,x1,y1=CROP[n]; c=Image.new('RGBA',(x1-x0,y1-y0),(0,0,0,0)); c.alpha_composite(im,(-x0,-y0))
    c=c.resize((576,576),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.0,percent=35,threshold=2))
    c.save(f'/tmp/np/out/ka_{n}.png')
