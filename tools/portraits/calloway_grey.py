from tk import *
a=load('before/calloway.webp')
rgb,mx,sat,L=hsv(a)
# hair: bright, low saturation, in hair zone, outside face
zone=poly([(150,60),(420,60),(440,200),(400,250),(330,170),(240,170),(180,250),(150,200)],3)
face=ell((200,118,380,420),8)
w=blurw(np.clip((L-0.33)/0.15,0,1)*np.clip((0.35-sat)/0.15,0,1)*zone*(1-face),1.2)
a=recolor(a,w,(0.95,0.95,0.98),gain=0.5,lift=0.0)
# remove fur collar: keep only below a sloped shoulder line
keep=poly([(0,576),(0,470),(70,430),(150,380),(205,335),(260,330),(300,330),(375,335),(430,380),(505,430),(576,470),(576,576)],3)
head=ell((175,40,405,430),4)
a[...,3]*=np.maximum(keep,head)
save(a,'callowayA.png')
onbg(a).save('callowayV4.png')
