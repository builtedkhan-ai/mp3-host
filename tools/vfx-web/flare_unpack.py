import sys,re,os
from PIL import Image
def load(anim):
    frames={}; img=None; secs={}; cur=None
    for ln in open(anim):
        ln=ln.strip()
        if ln.startswith('image='): img=ln.split('=',1)[1]
        m=re.match(r'\[(\w+)\]',ln)
        if m: cur=m.group(1); secs[cur]={'frames':{},'meta':{}}
        elif ln.startswith('frame=') and cur:
            v=[int(x) for x in ln[6:].split(',')]
            secs[cur]['frames'][(v[0],v[1])]=v[2:]
        elif '=' in ln and cur: k,vv=ln.split('=',1); secs[cur]['meta'][k]=vv
    return img,secs
def strip(root,anim,sec=None,d=0,out=None,pad=4):
    img,secs=load(anim); at=Image.open(os.path.join(root,img)).convert('RGBA')
    s=secs[sec] if sec else list(secs.values())[0]
    fr=sorted(k for k in s['frames'] if k[1]==d)
    if not fr: d=sorted(set(k[1] for k in s['frames']))[0]; fr=sorted(k for k in s['frames'] if k[1]==d)
    rs=[s['frames'][k] for k in fr]
    # common anchor: offset ox,oy = position of anchor inside frame
    L=max(r[4] for r in rs); T=max(r[5] for r in rs)
    R=max(r[2]-r[4] for r in rs); Bm=max(r[3]-r[5] for r in rs)
    W=L+R+pad*2; H=T+Bm+pad*2
    sheet=Image.new('RGBA',(W*len(rs),H))
    for i,r in enumerate(rs):
        x,y,w,h,ox,oy=r
        if w<=0 or h<=0: continue
        sheet.paste(at.crop((x,y,x+w,y+h)),(i*W+pad+L-ox,pad+T-oy))
    if out: sheet.save(out)
    return sheet,W,H,len(rs),L+pad,T+pad,s['meta']
if __name__=='__main__':
    root=sys.argv[1]
    for a in sys.argv[2:]:
        name=os.path.basename(a)[:-4]
        try:
            sh,W,H,n,ax,ay,meta=strip(root,a,out='/tmp/work/fl_'+name+'.png')
            print(name,W,H,n,ax,ay,meta.get('duration'),meta.get('type'))
        except Exception as e: print(name,'ERR',e)
