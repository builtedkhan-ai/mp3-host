import sys,numpy as np,cv2
from PIL import Image,ImageFilter,ImageEnhance
src,out,hue=sys.argv[1],sys.argv[2],sys.argv[3] if len(sys.argv)>3 else ''
im=Image.open(src).convert('RGB').resize((768,768),Image.LANCZOS)
a=np.array(im)[:,:,::-1].copy();H,W=a.shape[:2]
mask=np.full((H,W),cv2.GC_PR_BGD,np.uint8)
# probable foreground: central ellipse + bottom band; sure background: thin top/side border
cv2.ellipse(mask,(W//2,int(H*.42)),(int(W*.44),int(H*.44)),0,0,360,cv2.GC_PR_FGD,-1)
mask[int(H*.66):,int(W*.04):int(W*.96)]=cv2.GC_PR_FGD;mask[int(H*.8):,int(W*.18):int(W*.82)]=cv2.GC_FGD
cv2.ellipse(mask,(W//2,int(H*.45)),(int(W*.17),int(H*.2)),0,0,360,cv2.GC_FGD,-1)
mask[:6,:]=cv2.GC_BGD;mask[:int(H*.5),:6]=cv2.GC_BGD;mask[:int(H*.5),-6:]=cv2.GC_BGD
for yy in range(int(H*.3)):
  r=int(W*.16*(1-yy/(H*.3)));mask[yy,:r]=cv2.GC_BGD;mask[yy,W-r:]=cv2.GC_BGD
import os
if os.environ.get('RBG'):
  fx,fy=map(float,os.environ['RBG'].split(','));mask[:int(H*fy),int(W*fx):]=cv2.GC_BGD
b=np.zeros((1,65),np.float64);f=np.zeros((1,65),np.float64)
cv2.grabCut(a,mask,None,b,f,8,cv2.GC_INIT_WITH_MASK)
m=np.where((mask==1)|(mask==3),255,0).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(m);
if n>1: k=1+np.argmax(st[1:,cv2.CC_STAT_AREA]);m=np.where(lab==k,255,0).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
xs=np.arange(W)[None,:]/W;ys=np.arange(H)[:,None]/H
side=np.clip(np.minimum((xs-.14)/.1,(.86-xs)/.1),0,1);vert=np.clip((ys-.74)/.14,0,1)
band=(side*vert*255).astype(np.float32)
m=np.maximum(m.astype(np.float32),band).astype(np.uint8)
al=Image.fromarray(m).filter(ImageFilter.GaussianBlur(2.2))
rgb=Image.fromarray(a[:,:,::-1])
if hue=='copper':
    x=np.asarray(rgb,np.float32);L=x.mean(2,keepdims=True);sat=x.max(2,keepdims=True)-x.min(2,keepdims=True)
    w=np.clip((sat-25)/40,0,1)*np.clip((L-40)/60,0,1);yy=np.arange(H)[:,None,None];w=w*np.clip((H*.62-yy)/60,0,1)
    cop=np.concatenate([L*1.35,L*0.78,L*0.45],2);x=x*(1-.55*w)+cop*.55*w;rgb=Image.fromarray(x.clip(0,255).astype(np.uint8))
rgb=ImageEnhance.Color(rgb).enhance(0.92);rgb=ImageEnhance.Contrast(rgb).enhance(1.05)
rgb=rgb.filter(ImageFilter.UnsharpMask(radius=1.6,percent=45,threshold=2))
fig=rgb.convert('RGBA');fig.putalpha(al)
# place: figure 500px wide, bottom-aligned, centred, on 576 canvas
fig=fig.resize((500,500),Image.LANCZOS);c=Image.new('RGBA',(576,576),(0,0,0,0));c.alpha_composite(fig,(38,76))
c.save(out,'WEBP',quality=88)
