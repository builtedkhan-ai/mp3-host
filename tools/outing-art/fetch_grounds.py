# Downloads each outing ground texture (colour + AO maps, 1K) from the zuujis-cc0 GitHub mirror into $GROUND_SRC.
import json,os,re,subprocess,sys,urllib.request
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from grounds import GROUNDS
D=os.environ.get('GROUND_SRC','/tmp/outing-ground'); os.makedirs(D,exist_ok=True)
CAT='https://raw.githubusercontent.com/zuujis-cc0/cc0-catalog/HEAD/topics/'
def catalogue():
    p=os.path.join(D,'catalogue.json')
    if os.path.exists(p): return json.load(open(p))
    allt={}
    for t in ['wood','brick','stone','paving','tiles','ground','metal','fabric','other-surfaces','walls']:
        for n in ['']+['-%d'%i for i in range(2,6)]:
            try: s=urllib.request.urlopen(CAT+t+n+'.md',timeout=40).read().decode()
            except Exception: break
            for m in re.finditer(r'<a href="([^"]+)"><img src="[^"]+"[^>]*alt="([^"]*)"',s): allt[m.group(2)]=m.group(1)
    json.dump(allt,open(p,'w')); return allt
def get(u,p):
    if not os.path.exists(p): subprocess.run(['curl','-sfL','-m','180','-o',p,u],check=True)
cat=catalogue()
for key,name in GROUNDS.items():
    link=cat[name]; m=re.match(r'https://github.com/zuujis-cc0/([^/]+)/tree/main/(.+)',link); repo,aid=m.groups()
    raw='https://raw.githubusercontent.com/zuujis-cc0/%s/main/'%repo
    mp=os.path.join(D,'man_'+repo+'.tsv'); get(raw+'MANIFEST.tsv',mp)
    files=[l.split('\t')[0] for l in open(mp) if l.startswith(aid+'/')]
    one=[f for f in files if re.search(r'/(1k|1K-JPG)/',f)] or files
    col=[f for f in one if re.search(r'(_Color\.|_diff(use)?_|_col_|_albedo)',f,re.I) and f.endswith(('.jpg','.png'))]
    ao=[f for f in one if re.search(r'(AmbientOcclusion|_ao_)',f) and f.endswith(('.jpg','.png'))]
    if not col: print('NO COLOUR',key,aid,one[:6]); continue
    get(raw+col[0],os.path.join(D,key+'_c'+os.path.splitext(col[0])[1]))
    if ao: get(raw+ao[0],os.path.join(D,key+'_ao'+os.path.splitext(ao[0])[1]))
    print(key,aid,repo)
