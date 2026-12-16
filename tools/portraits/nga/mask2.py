import json, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,'/tmp/np'); from cut import lab, kmeans
P=json.load(open('/tmp/np/poly.json')); C=json.load(open('/tmp/np/cfg.json'))
def run(n):
    c=C[n]; hy=c.get('hair_y',10**6); ein=c.get('ein',12); eout=c.get('eout',20); t0=c.get('t0',6); t1=c.get('t1',22)
    im=Image.open(f'/tmp/np/{n}_src.png').convert('RGB'); W,H=im.size
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([tuple(p) for p in P[n]],fill=255)
    core=m.filter(ImageFilter.MinFilter(2*ein+1)).filter(ImageFilter.GaussianBlur(ein*0.6))
    outer=m.filter(ImageFilter.MaxFilter(2*eout+1)).filter(ImageFilter.GaussianBlur(4))
    base=np.asarray(m.filter(ImageFilter.GaussianBlur(c.get('feather',2.5))),np.float32)/255
    core=np.asarray(core,np.float32)/255; outer=np.asarray(outer,np.float32)/255
    f=lab(np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)),np.float32))
    samp=np.concatenate([f[y0:y1:2,x0:x1:2].reshape(-1,3) for x0,y0,x1,y1 in c['bg']])
    cc=kmeans(samp,14); d=np.full((H,W),1e9,np.float32)
    for k in cc: d=np.minimum(d,np.sqrt(((f-k)**2).sum(2)))
    col=np.clip((d-t0)/(t1-t0),0,1)
    col=np.asarray(Image.fromarray((col*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(0.9)),np.float32)/255
    hairA=np.maximum(core, outer*col)
    yy=np.arange(H)[:,None]*np.ones((1,W))
    w=np.clip((hy-yy)/30+0.5,0,1)  # 1 above hair_y, 0 below
    a=w*hairA+(1-w)*base
    out=im.convert('RGBA'); out.putalpha(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)))
    out.save(f'/tmp/np/out/{n}_cut.png')
    bg=Image.new('RGBA',out.size,(70,70,74,255)); bg.alpha_composite(out); bg.convert('RGB').save(f'/tmp/np/out/{n}_prev.jpg',quality=88)
for n in sys.argv[1:]: run(n)
