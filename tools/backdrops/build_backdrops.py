#!/usr/bin/env python3
"""Story backdrops: public-domain paintings and prints from The Metropolitan Museum of Art's Open Access collection.
   Nothing is drawn: each scene is one downloaded picture, trimmed of its frame or paper margin, scaled and colour-graded.
   python3 -I build_backdrops.py [--src /tmp/bgsrc]   (fetch.sh downloads the originals first)
   scenes.json: per scene the Met object id, crop [l,t,r,b] as fractions, fx/fy (focus kept on narrow screens),
   grade (b brightness, c contrast, s saturation, tint+ta, duo [ink, paper] for prints), fxs (texture atmosphere)."""
import json,os,sys
import numpy as np
from PIL import Image,ImageEnhance
Image.MAX_IMAGE_PIXELS=None
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(HERE))
SRC=sys.argv[sys.argv.index('--src')+1] if '--src' in sys.argv else '/tmp/bgsrc'
META=os.path.join(SRC,'meta')
OUT=os.path.join(ROOT,'src/assets/bg');os.makedirs(OUT,exist_ok=True)
S=json.load(open(os.path.join(HERE,'scenes.json')))
def hx(c):c=c.lstrip('#');return np.array([int(c[i:i+2],16) for i in (0,2,4)],float)
lib={};cred=[]
for n,e in S.items():
    im=Image.open(os.path.join(SRC,'%d.jpg'%e['id'])).convert('RGB');W,H=im.size;l,t,r,b=e['crop']
    im=im.crop((int(l*W),int(t*H),int(r*W),int(b*H)))
    w,h=im.size;k=min(1.0,1400/h,2600/w);im=im.resize((max(1,int(w*k)),max(1,int(h*k))),Image.LANCZOS)
    g=e['grade']
    if g.get('duo'):
        a=np.asarray(im.convert('L')).astype(float)/255.;lo,hi=hx(g['duo'][0]),hx(g['duo'][1])
        a=np.clip((a-.08)/.84,0,1)**1.1;im=Image.fromarray((lo+(hi-lo)*a[...,None]).clip(0,255).astype('uint8'))
    im=ImageEnhance.Color(im).enhance(g.get('s',.95));im=ImageEnhance.Contrast(im).enhance(g.get('c',1.06));im=ImageEnhance.Brightness(im).enhance(g.get('b',.85))
    if g.get('tint'):
        a=np.asarray(im).astype(float);tc=hx(g['tint']);ta=g.get('ta',.3)
        a=a*(1-ta)+(a*tc/255.*1.6)*ta;im=Image.fromarray(a.clip(0,255).astype('uint8'))
    im.save(os.path.join(OUT,n+'.webp'),'WEBP',quality=72,method=6)
    m=json.load(open(os.path.join(META,'%d.json'%e['id'])))
    lib[n]=[im.size[0],im.size[1],e['fx'],e['fy'],' '.join(e['fxs'])]
    cred.append((n,m.get('title',''),m.get('artistDisplayName','') or 'Unknown artist',m.get('objectDate',''),m.get('objectURL','')))
    print(n,im.size,os.path.getsize(os.path.join(OUT,n+'.webp'))//1024,'KB')
js=('/* Story backdrops: public-domain paintings and prints from The Met Open Access (CC0), trimmed, scaled and graded by\n'
    '   tools/backdrops/build_backdrops.py (sources and credits: tools/backdrops/README.md). Per scene: [w, h, focus x, focus y, atmosphere]. */\n'
    '(function(){var A=window.ASC=window.ASC||{};A.bgLib='+json.dumps(lib,separators=(',',':'))+';})();\n')
open(os.path.join(ROOT,'src/js/sprites/backdrop-lib.js'),'w').write(js)
md=['# Story backdrops','','Every story scene backdrop is a public-domain painting or print from The Metropolitan Museum of Art Open Access collection (CC0). `fetch.sh` downloads the originals, `build_backdrops.py` trims frames and paper margins, scales and colour-grades them into `src/assets/bg/`. Nothing is drawn.','','| Scene | Work | Artist | Date | Source |','|---|---|---|---|---|']
for c in cred:md.append('| %s | %s | %s | %s | %s |'%tuple(x.replace('|','/') for x in c))
open(os.path.join(HERE,'README.md'),'w').write('\n'.join(md)+'\n')
