import sys, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw
from collections import deque

def lab(a):
    # cheap perceptual-ish space: opponent colours, a: float RGB 0-255
    r,g,b=a[...,0],a[...,1],a[...,2]
    L=0.299*r+0.587*g+0.114*b
    return np.stack([L, (r-g)*0.9, (r+g-2*b)*0.5],-1)

def kmeans(x,k=10,it=12,seed=1):
    rng=np.random.default_rng(seed); c=x[rng.choice(len(x),k,replace=False)]
    for _ in range(it):
        d=((x[:,None,:]-c[None])**2).sum(2); l=d.argmin(1)
        for j in range(k):
            if (l==j).any(): c[j]=x[l==j].mean(0)
    return c

def cut(src, bg_boxes, tol, protect=(), forbid=(), blur=1.6, grow=0, seed_pt=None):
    im=Image.open(src).convert('RGB'); a=np.asarray(im,np.float32); H,W,_=a.shape
    sm=np.asarray(im.filter(ImageFilter.GaussianBlur(2.5)),np.float32)
    f=lab(sm)
    samp=[]
    for (x0,y0,x1,y1) in bg_boxes: samp.append(f[y0:y1:2,x0:x1:2].reshape(-1,3))
    samp=np.concatenate(samp); c=kmeans(samp,12)
    d=np.full((H,W),1e9,np.float32)
    for cc in c: d=np.minimum(d,np.sqrt(((f-cc)**2).sum(2)))
    near=d<tol
    pm=Image.new('L',(W,H),0); dr=ImageDraw.Draw(pm)
    for poly in protect: dr.polygon([tuple(p) for p in poly],fill=255)
    prot=np.asarray(pm)>0
    fm=Image.new('L',(W,H),0); dr=ImageDraw.Draw(fm)
    for poly in forbid: dr.polygon([tuple(p) for p in poly],fill=255)
    forb=np.asarray(fm)>0
    near&=~prot
    bg=np.zeros((H,W),bool); q=deque()
    for x in range(W):
        for y in (0,):
            if near[y,x]: bg[y,x]=True; q.append((y,x))
    for y in range(H):
        for x in (0,W-1):
            if near[y,x] and not bg[y,x]: bg[y,x]=True; q.append((y,x))
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy,xx=y+dy,x+dx
            if 0<=yy<H and 0<=xx<W and not bg[yy,xx] and near[yy,xx]:
                bg[yy,xx]=True; q.append((yy,xx))
    bg|=forb
    fg=~bg
    # keep only the component connected to seed, fill holes
    al=Image.fromarray((fg*255).astype(np.uint8))
    al=al.filter(ImageFilter.MedianFilter(7))
    if grow<0: al=al.filter(ImageFilter.MinFilter(2*(-grow)+1))
    if grow>0: al=al.filter(ImageFilter.MaxFilter(2*grow+1))
    al=al.filter(ImageFilter.GaussianBlur(blur))
    out=im.convert('RGBA'); out.putalpha(al); return out, d

if __name__=='__main__':
    cfg=json.load(open(sys.argv[1])); name=sys.argv[2]; c=cfg[name]
    out,d=cut(f'/tmp/np/{name}_src.png',c['bg'],c['tol'],c.get('protect',[]),c.get('forbid',[]),c.get('blur',1.6),c.get('grow',0))
    out.save(f'/tmp/np/out/{name}_cut.png')
    Image.fromarray(np.clip(d*4,0,255).astype(np.uint8)).save(f'/tmp/np/out/{name}_d.png')
    # preview on grey
    bgc=Image.new('RGBA',out.size,(70,70,74,255)); bgc.alpha_composite(out); bgc.convert('RGB').save(f'/tmp/np/out/{name}_prev.jpg',quality=85)
