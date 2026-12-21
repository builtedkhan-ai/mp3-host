import json,sys
from PIL import Image,ImageDraw
a=Image.open('atlas.png');J=json.load(open('atlas.json'));names={k:k for k in J['idx']}
try:
  for k,n,s in json.load(open('/tmp/dl/items.json')): names[k]=n
except: pass
keys=list(J['idx'].keys())
groups=[('focus',lambda k:'focus' in k),('gloves',lambda k:'gloves' in k),('coat',lambda k:'_coat' in k),('hood',lambda k:'hood' in k),('boots',lambda k:'boots' in k),('ring',lambda k:'_ring' in k),('amulet',lambda k:'amulet' in k)]
slot={k:s for k,n,s in json.load(open('/tmp/dl/items.json'))}
def sl(k):
  if k in slot: return slot[k]
  p=k.split('_'); return p[1] if p[0] in 'bl' else 'misc'
order=['focus','gloves','coat','hood','boots','ring','amulet','misc']
cell=96
for part,ss in enumerate([order[:4],order[4:]]):
  rows=[]
  for s in ss: rows.append((s,[k for k in keys if sl(k)==s]))
  W=12;H=sum((len(v)+W-1)//W for _,v in rows)
  im=Image.new('RGB',(W*cell,H*(cell+14)),(14,12,10));d=ImageDraw.Draw(im);y=0
  for s,v in rows:
    for i,k in enumerate(v):
      x=(i%W)*cell;yy=y+(i//W)*(cell+14)
      bg=Image.new('RGBA',(cell-6,cell-6),(0,0,0,0));bd=ImageDraw.Draw(bg)
      for r in range(45,0,-1): c=int(20+40*(1-r/45));bd.ellipse((45-r,40-r,45+r,40+r),fill=(c,c-6,c-14,255))
      n=J['idx'][k];t=a.crop(((n%16)*64,(n//16)*64,(n%16)*64+64,(n//16)*64+64)).resize((76,76),Image.LANCZOS)
      bg.alpha_composite(t,(7,5));im.paste(bg.convert('RGB'),(x+3,yy+3))
      d.text((x+3,yy+cell-4),names.get(k,k)[:15],fill=(230,220,120))
    y+=((len(v)+W-1)//W)*(cell+14)
  im.save('review%d.png'%part)
