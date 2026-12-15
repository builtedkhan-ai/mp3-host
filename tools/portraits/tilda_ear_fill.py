import sys;sys.path.insert(0,'/home/user/work')
from tk import *
P='/home/user/mp3-host/src/assets/img/portraits/a1_tilda.webp'
a=load(P); m=np.zeros_like(a)
xs=np.arange(576)
for y in range(576):
    c=674 if y<330 else (674-(y-330)*24/90 if y<420 else 650)
    src=np.clip(np.round(c-xs).astype(int),0,575); m[y]=a[y,src]
pts=[(150,235),(212,238),(224,262),(229,290),(229,320),(232,350),(236,385),(238,420),(232,445),(200,470),(160,470),(140,420),(145,330)]
w=poly(pts,3)
for c in range(4): a[...,c]=a[...,c]*(1-w)+m[...,c]*w
save(a,'t2/a1_tilda.webp');save(a,'t2/a1_tilda.png')
