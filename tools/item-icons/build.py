import sys, os, colorsys, json
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageChops
from cut import cut
import map as M
D=os.environ.get('ITEM_SRC','/tmp/item-icons-src')
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
SH={'F':(Image.open(D+'/flare.png').convert('RGBA'),8),'G':(Image.open(D+'/g6.png').convert('RGBA'),16),
    'E':(Image.open(D+'/emp.png').convert('RGBA'),8),'C':(Image.open(D+'/empc.png').convert('RGBA'),8)}
TOL={'F':40,'G':14,'E':30,'C':30}
OVR={'G:33':dict(tol=9),'G:152':dict(tol=9),'G:41':dict(tol=12),'G:154':dict(tol=8),'G:155':dict(tol=8),'G:156':dict(tol=8)}
MATS={ # luminance gradient maps: (dark, mid, light)
 'gold':((40,22,4),(196,140,40),(255,236,160)),'brass':((36,24,10),(170,120,60),(250,220,150)),
 'iron':((18,20,26),(110,118,130),(225,232,240)),'dark':((8,6,12),(62,56,72),(170,160,190)),
 'bone':((40,34,26),(170,160,140),(245,240,226)),'teal':((4,22,26),(40,140,150),(190,250,245)),
 'blood':((26,4,6),(150,30,36),(255,170,160)),'jade':((4,26,12),(50,150,90),(200,255,210)),
 'pearl':((40,46,70),(170,190,230),(255,255,255)),'violet':((18,6,30),(110,60,170),(230,200,255)),
}
o_w={}
def tile(spec):
    src,_,rest=spec.partition(':')
    idx=rest.split('|')[0] if rest else ''
    if src=='W':
        w=Image.open(D+'/wes/'+idx+'_icon.png').convert('RGBA'); w=w.crop((5,5,55,55)).resize((64,64),Image.LANCZOS)
        return cut(w,tol=o_w.get(idx,24),lummax=90)
    if src=='S':
        im=Image.open(D+'/staffs/s'+idx+'.png').convert('RGBA'); return im
    if src=='H': return Image.open(D+'/heart.gif').convert('RGBA')
    if src=='Y': return cut(Image.open(D+'/wy/'+idx+'.png').convert('RGBA'),tol=20)
    im,cols=SH[src]; i=int(idx); c,r=i%cols,i//cols
    t=im.crop((c*64,r*64,c*64+64,r*64+64))
    o=OVR.get(src+':'+idx,{})
    if src in 'FEC': return cut(t,black=3)
    return cut(t,tol=o.get('tol',TOL[src]))
def gradmap(im,m):
    a=im.getchannel('A'); g=ImageOps.grayscale(im.convert('RGB'))
    lo,mi,hi=m; lut=[]
    for ch in range(3):
        for v in range(256):
            t=v/255
            if t<.5: x=lo[ch]+(mi[ch]-lo[ch])*(t/.5)
            else: x=mi[ch]+(hi[ch]-mi[ch])*((t-.5)/.5)
            lut.append(int(x))
    rgb=Image.merge('RGB',(g,g,g)).point(lut)
    out=rgb.convert('RGBA'); out.putalpha(a); return out
def hue(im,deg):
    a=im.getchannel('A'); h,s,v=im.convert('RGB').convert('HSV').split()
    h=h.point(lambda x:(x+int(deg/360*255))%256)
    out=Image.merge('HSV',(h,s,v)).convert('RGB').convert('RGBA'); out.putalpha(a); return out
def fit(im,size=60):
    bb=im.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()
    if bb: im=im.crop(bb)
    w,h=im.size; s=min(size/w,size/h)
    im=im.resize((max(1,round(w*s)),max(1,round(h*s))),Image.LANCZOS)
    out=Image.new('RGBA',(64,64),(0,0,0,0)); out.alpha_composite(im,((64-im.width)//2,(64-im.height)//2)); return out
def make(spec):
    parts=spec.split('|'); im=tile(parts[0]); rot=0; flip=False
    for p in parts[1:]:
        k,_,v=p.partition(':')
        if k=='mat': im=gradmap(im,MATS[v])
        elif k=='hue': im=hue(im,float(v))
        elif k=='flip': flip=True
        elif k=='rot': rot=float(v)
    if rot: im=im.rotate(rot,resample=Image.BICUBIC,expand=True)
    if flip: im=ImageOps.mirror(im)
    sz=60 if parts[0][0] in 'S' else 58
    return fit(im,sz)
def all_items():
    out=[]
    for sl,arr in M.BASES.items():
        for i,s in enumerate(arr): out.append(('b_%s_%d'%(sl,i),s))
    for sl,arr in M.LB.items():
        for i,s in enumerate(arr): out.append(('l_%s_%d'%(sl,i),s))
    for k,s in M.UQ.items(): out.append((k,s))
    for k,s in M.MAT.items(): out.append(('m_'+k,s))
    for k,s in M.BOX.items(): out.append(('x_'+k,s))
    return out
if __name__=='__main__':
    items=all_items(); specs=[s.replace('|glow','') for _,s in items]
    dup={s for s in specs if specs.count(s)>1}
    if dup: print('DUP',dup)
    N=len(items); cols=16; rows=(N+cols-1)//cols; cell=64
    atlas=Image.new('RGBA',(cols*cell,rows*cell),(0,0,0,0)); idx={}
    for n,(k,s) in enumerate(items):
        im=make(s.replace('|glow','')); atlas.alpha_composite(im,((n%cols)*cell,(n//cols)*cell)); idx[k]=n
    atlas.save(os.path.join(ROOT,'src/assets/img/items/atlas.webp'),'WEBP',quality=88,method=6)
    if len(sys.argv)>1: atlas.save(sys.argv[1])
    open(os.path.join(ROOT,'src/js/gear-icons/02-icon-map.js'),'w').write('var AT="@asset:img/items/atlas.webp",COLS=%d,CELL=%d,ROWS=%d,IM=%s;\n'%(cols,cell,rows,json.dumps(idx,separators=(',',':'))))
    print(N,'icons',atlas.size)
