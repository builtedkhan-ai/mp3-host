import sys;sys.path.insert(0,'/home/user/work')
from tk import *
P='/home/user/mp3-host/src/assets/img/portraits/'
def ramp(y0,y1):
    y=np.arange(576,dtype=np.float32);r=np.clip((y-y0)/(y1-y0),0,1);return np.repeat(r[:,None],576,1)
def job(name,sel,y0,y1,tint,gain,lift=0,flip=True,excl=None,out=None):
    a=load(P+name+'.webp');rgb,mx,sat,L=hsv(a);r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
    w=sel(r,g,b,sat,L)*ramp(y0,y1)
    if excl is not None: w*=1-excl
    w=blurw(w,1.2)
    a=recolor(a,w,tint,gain,lift)
    if flip: a=a[:,::-1].copy()
    save(a,out or f't2/{name}.webp');save(a,f't2/{name}.png')
sm=lambda x,e0,e1: np.clip((x-e0)/(e1-e0),0,1)
# Hale: silver plate -> bronze; skip beard/skin (beard dark, keep L>0.18)
job('a3_hale',lambda r,g,b,s,L:(1-sm(s,0.18,0.3))*sm(L,0.15,0.28),360,420,(1.0,0.74,0.45),1.05,0.0,excl=ell((150,240,420,440),10))
# Slake: green cloak -> deep oxblood
job('a1_slake',lambda r,g,b,s,L:sm(g-r,-0.01,0.03)*sm(g-b,0.0,0.04),330,400,(0.95,0.42,0.36),1.15)
# Warden: blue-grey gear -> dark brown leather
job('a2_warden',lambda r,g,b,s,L:sm(b-r,0.0,0.05),360,420,(0.92,0.62,0.42),0.95,excl=ell((200,100,400,420),8))
# Ottie: teal top -> plum
job('a3_ottie',lambda r,g,b,s,L:sm(b-r,-0.01,0.04),390,440,(0.85,0.55,0.95),1.15)
# a2_clerk: teal coat -> slate navy
job('a2_clerk',lambda r,g,b,s,L:sm(g-r,0.0,0.05)+sm(b-r,0.0,0.05)*0,380,430,(0.55,0.62,1.0),0.95)
