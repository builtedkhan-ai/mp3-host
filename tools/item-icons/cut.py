from PIL import Image, ImageFilter, ImageChops
from collections import deque
import math
def lum(p): return .3*p[0]+.59*p[1]+.11*p[2]
def cut(t, tol=22, lummax=120, hole=16, minhole=8, protect=None, black=None):
    t=t.convert('RGBA'); w,h=t.size; px=t.load()
    if black is not None: return cutblack(t,black)
    bg=[[False]*w for _ in range(h)]
    q=deque()
    for x in range(w):
        for y in (0,h-1): q.append((x,y))
    for y in range(h):
        for x in (0,w-1): q.append((x,y))
    for (x,y) in list(q): bg[y][x]=True
    while q:
        x,y=q.popleft(); p=px[x,y]
        for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 0<=nx<w and 0<=ny<h and not bg[ny][nx]:
                n=px[nx,ny]
                if protect and protect(nx,ny): continue
                if n[3]<10 or (abs(n[0]-p[0])+abs(n[1]-p[1])+abs(n[2]-p[2])<tol and lum(n)<lummax):
                    bg[ny][nx]=True; q.append((nx,ny))
    # radial bg profile
    cx,cy=w/2,h/2; bins={}
    for y in range(h):
        for x in range(w):
            if bg[y][x] and px[x,y][3]>10:
                r=int(math.hypot(x+.5-cx,y+.5-cy)); bins.setdefault(r,[]).append(px[x,y][:3])
    prof={r:tuple(sum(c[i] for c in v)/len(v) for i in range(3)) for r,v in bins.items()}
    def bgc(r):
        for d in range(0,40):
            if r-d in prof: return prof[r-d]
            if r+d in prof: return prof[r+d]
        return (0,0,0)
    cand=[[False]*w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if not bg[y][x]:
                c=bgc(int(math.hypot(x+.5-cx,y+.5-cy))); p=px[x,y]
                if abs(p[0]-c[0])+abs(p[1]-c[1])+abs(p[2]-c[2])<hole and lum(p)<lummax: cand[y][x]=True
    seen=[[False]*w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if cand[y][x] and not seen[y][x]:
                comp=[];q=deque([(x,y)]);seen[y][x]=True
                while q:
                    a,b=q.popleft();comp.append((a,b))
                    for na,nb in ((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                        if 0<=na<w and 0<=nb<h and cand[nb][na] and not seen[nb][na]: seen[nb][na]=True;q.append((na,nb))
                if len(comp)>=minhole:
                    for a,b in comp: bg[b][a]=True
    m=Image.new('L',(w,h),0); mp=m.load()
    for y in range(h):
        for x in range(w): mp[x,y]=0 if bg[y][x] else 255
    m=m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.6))
    out=t.copy(); out.putalpha(ImageChops.multiply(m,t.getchannel('A')))
    return out

def cutblack(t,thr):
    w,h=t.size; px=t.load()
    isb=lambda p: p[3]<10 or max(p[:3])<=thr
    bg=[[False]*w for _ in range(h)]; q=deque()
    for x in range(w):
        for y in (0,h-1):
            if isb(px[x,y]): bg[y][x]=True; q.append((x,y))
    for y in range(h):
        for x in (0,w-1):
            if isb(px[x,y]) and not bg[y][x]: bg[y][x]=True; q.append((x,y))
    while q:
        x,y=q.popleft()
        for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 0<=nx<w and 0<=ny<h and not bg[ny][nx] and isb(px[nx,ny]): bg[ny][nx]=True; q.append((nx,ny))
    seen=[[False]*w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            if not bg[y][x] and isb(px[x,y]) and not seen[y][x]:
                comp=[];q=deque([(x,y)]);seen[y][x]=True
                while q:
                    a,b=q.popleft();comp.append((a,b))
                    for na,nb in ((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                        if 0<=na<w and 0<=nb<h and not bg[nb][na] and isb(px[na,nb]) and not seen[nb][na]: seen[nb][na]=True;q.append((na,nb))
                if len(comp)>=5:
                    for a,b in comp: bg[b][a]=True
    m=Image.new('L',(w,h),0); mp=m.load()
    for y in range(h):
        for x in range(w):
            if not bg[y][x]:
                p=px[x,y]; v=max(p[:3]); mp[x,y]=255 if v>thr+14 else int(255*(v-thr)/14)
    out=t.copy(); out.putalpha(ImageChops.multiply(m,t.getchannel('A'))); return out
