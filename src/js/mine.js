/* mine.js: a real mine to walk, dig and fight in (Dec 22, 2026). No story in here.
   Ren walks in, digs through any wall with a real pickaxe swing, follows ore that glints in the dark, breaks into hidden
   caverns, and goes one level deeper or climbs out with his haul. Mines are data: mine-places.js (ASC.minePl).
   Art: mine-art.js (written by tools/mine-art/pack.py; all downloaded, see tools/mine-art/README.md).
   It runs on the same walking-area engine hooks as outings.js (B.out, q.out, HK.out*); B.out.mine marks a mine.
   Extra engine hooks: engine/15 drawRen reads p.mine {a,f,pre,post} (which swing frame, and the pickaxe drawn behind or
   in front of him); engine/13 calls hk('outFoe',e,dt) after a foe has chosen where to go, so it walks round walls.
   Grid: cells of C battle units. L.t: 0 open, 1 rock, 2 a thing standing there (L.ob), 3 solid border. L.pool: 1 water or lava.
   L.seen: 0 until Ren has a way into that cavern; an unseen cavern is drawn as plain rock.
   Save (P.mine, a plain object, checked in saveClean below): {<mine>:{best, camps:[levels], boss:n, day:'yyyymmdd', trips}}
   Picks are the Workshop's own (P.ws.pick 0..6), so a pick made at a camp's anvil counts everywhere.
   The world map to come: ASC.mine.start(id,{lvl,back}) opens a mine from anywhere; back(won) is called when the trip ends.
   Bots: ASC.mine = {start, trip, S, dig, hitCell, go, down, home, reveal, ores, dbg}. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
const E=()=>ASC.eng,D=()=>ASC.dbg,OA=()=>ASC.outApi,PL=()=>ASC.minePl,MT=()=>ASC.mats,$=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,rnd=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;
const C=58,GW=30,GH=34,H=34,CK=6,MG=14,RES=1.5; // cell, grid, wall height, cells in a cached piece, its margin, its sharpness
const PICKN=['Worn pick','Copper pick','Iron pick','Brass pick','Mythril pick','Adamantium pick','Deepglass pick'];
function rng(s){s=(s|0)||1;return function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=()=>E()&&E().P;
function dayKey(){const d=new Date();return ''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
function st(id){const p=P();if(!p)return null;if(!p.mine||typeof p.mine!=='object'||Array.isArray(p.mine))p.mine={};let s=p.mine[id];if(!s||typeof s!=='object')s=p.mine[id]={};
  if(!Array.isArray(s.camps))s.camps=[1];s.best|=0;s.boss|=0;s.trips|=0;return s}
(ASC.saveClean=ASC.saveClean||[]).push(p=>{if(p.mine==null)return;if(typeof p.mine!=='object'||Array.isArray(p.mine)){p.mine={};return}
  for(const k in p.mine){const s=p.mine[k];if(!s||typeof s!=='object'){delete p.mine[k];continue}s.camps=(Array.isArray(s.camps)?s.camps:[1]).map(x=>x|0).filter((x,i,a)=>x>0&&x<100&&a.indexOf(x)===i);if(s.camps.indexOf(1)<0)s.camps.unshift(1);s.best=clamp(s.best|0,0,99);s.boss=Math.max(0,s.boss|0);s.trips=Math.max(0,s.trips|0)}});
function pickT(){const p=P();return clamp((p&&p.ws&&p.ws.pick)|0,0,6)}

/* ---------- art ---------- */
const IM={},TX={};let PA=null;
function img(k,src){let i=IM[k];if(!i){i=IM[k]=new Image();i.decoding='async';i.src=src}return i.complete&&i.naturalWidth?i:null}
function art(){const A=ASC.mineArt;if(!A)return null;img('at',A.at);img('pk',A.pk);img('ck',A.ck);for(const k in A.g)img('g'+k,A.g[k]);return A}
function ready(){const A=art();return !!(A&&img('at',A.at)&&img('pk',A.pk)&&Object.keys(A.g).every(k=>img('g'+k,A.g[k])))}
function spr(g,n,x,y,s,al,rot){const A=ASC.mineArt,p=A.S[n],im=img('at',A.at);if(!p||!im)return;const k=(s||1)/p[6];
  if(al!=null&&al<1||rot){g.save();if(al!=null)g.globalAlpha*=al;g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(im,p[0],p[1],p[2],p[3],-(rot?p[2]/2:p[4])*k,-(rot?p[3]/2:p[5])*k,p[2]*k,p[3]*k);g.restore()}
  else g.drawImage(im,p[0],p[1],p[2],p[3],x-p[4]*k,y-p[5]*k,p[2]*k,p[3]*k)}
function sprH(n,s){const p=ASC.mineArt.S[n];return p?p[5]/p[6]*(s||1):0}
function tile(k){let c=TX[k];if(c)return c;const im=img('g'+k,ASC.mineArt.g[k]);if(!im)return null;c=TX[k]=document.createElement('canvas');c.width=c.height=236;c.getContext('2d').drawImage(im,0,0,236,236);return c}
const OIC={};function oreIc(id){if(OIC[id])return OIC[id];const A=ASC.mineArt,p=A.S[id+'_0'],im=img('at',A.at);if(!p||!im)return '';const c=document.createElement('canvas');c.width=c.height=48;const k=Math.min(46/p[2],46/p[3]);c.getContext('2d').drawImage(im,p[0],p[1],p[2],p[3],24-p[2]*k/2,24-p[3]*k/2,p[2]*k,p[3]*k);return OIC[id]=c.toDataURL()}

let inited=0;
function init(){if(inited)return true;const e=E(),L=PL(),A=art();if(!e||!L||!A)return false;inited=1;Object.assign(e.EN,L.FOES);ASC.ENB=ASC.ENB||{};ASC.BOSSB=ASC.BOSSB||{};
  for(const k in L.FOES)ASC.ENB[k]=A.b[k];for(const k in L.LORDB)ASC.BOSSB[L.LORDB[k].id]=A.b[L.LORDB[k].id];return true}

/* ---------- one level ---------- */
const ix=(x,y)=>y*GW+x,inG=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH;
function theme(M,l){return M.themes[clamp(Math.floor((l-1)/(M.levels/M.themes.length)),0,M.themes.length-1)]}
const isCamp=(M,l)=>(l-1)%M.camp===0;
function gen(mid,l,seed){const M=PL().MINES[mid],th=theme(M,l),r=rng(seed+l*7919),n=GW*GH;
  const L={mid,l,M,th,t:new Uint8Array(n).fill(1),hp:new Float32Array(n),mx:new Float32Array(n),ore:new Array(n).fill(null),ob:new Array(n).fill(null),pool:new Uint8Array(n),seen:new Uint8Array(n),d:new Uint8Array(n),room:new Int8Array(n).fill(-1),
    rooms:[],flat:[],deco:[],packs:[],strips:{},floors:{},jx:new Float32Array((GW+1)*(GH+1)*2),lights:[]};
  for(let i=0;i<L.jx.length;i++)L.jx[i]=(r()-.5)*17;
  const boss=l===M.levels,R=L.rooms;
  const addRoom=(cx,cy,rx,ry,k)=>{const id=R.length;R.push({x:cx,y:cy,rx,ry,k,id});const w=r()*6;for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){if(x<2||y<2||x>GW-3||y>GH-3)continue;const a=Math.atan2(y-cy,x-cx),q=hyp((x-cx)/rx,(y-cy)/ry);if(q<1+.14*Math.sin(a*3+w)+.08*Math.sin(a*5+w*2)){const i=ix(x,y);L.t[i]=0;L.room[i]=id}}return R[id]};
  // rooms: the way in at the bottom, the way down far from it, the rest where they fit
  const ent=addRoom(5+Math.floor(r()*20),GH-5,isCamp(M,l)?3.4:2.4,2.3,'in');let far=null;
  if(boss)far=addRoom(15,12,8.2,6.6,'boss');
  for(let k=0;k<420&&R.length<(boss?8:12);k++){const rx=1.7+r()*2.3,ry=1.5+r()*1.7,x=4+Math.floor(r()*(GW-8)),y=4+Math.floor(r()*(GH-8));if(R.some(o=>Math.abs(o.x-x)<o.rx+rx+1.6&&Math.abs(o.y-y)<o.ry+ry+1.6))continue;addRoom(x,y,rx,ry,'cave')}
  if(!far){far=R.slice(1).sort((a,b)=>hyp(b.x-ent.x,(b.y-ent.y)*1.2)-hyp(a.x-ent.x,(a.y-ent.y)*1.2))[r()<.6?0:1];far.k='shaft'}
  // tunnels: grow a tree from the way in; some links stop short and leave rock to dig
  const inT=[ent],left=R.slice(1);const carve=(x,y,w)=>{for(let b=0;b<w;b++)for(let a=0;a<w;a++){const X=clamp(x+a,2,GW-3),Y=clamp(y+b,2,GH-3);if(L.t[ix(X,Y)]===1)L.t[ix(X,Y)]=0}};
  const rest=[];while(left.length){let bd=1e9,A=null,Bq=null;for(const a of inT)for(const b of left){const d=hyp(a.x-b.x,a.y-b.y);if(d<bd){bd=d;A=a;Bq=b}}left.splice(left.indexOf(Bq),1);inT.push(Bq);
    const seal=Bq.k==='boss'?0:Bq.k==='shaft'?(l>1&&r()<.55?1:0):r()<.5?1:0;const path=[];let x=A.x,y=A.y,g=0;while((x!==Bq.x||y!==Bq.y)&&g++<120){const hx=Math.sign(Bq.x-x),hy=Math.sign(Bq.y-y);if(hx&&(!hy||r()<Math.abs(Bq.x-x)/(Math.abs(Bq.x-x)+Math.abs(Bq.y-y))))x+=hx;else y+=hy;path.push([x,y])}
    const rock=path.filter(q=>L.t[ix(q[0],q[1])]===1),cut=seal?Math.min(rock.length,2+Math.floor(r()*2)):0;Bq.sealed=!!cut;rock.slice(0,rock.length-cut).forEach((q,i)=>carve(q[0],q[1],r()<.42||Bq.k==='boss'?2:1));if(!cut)rest.push(rock)}
  for(let x=0;x<GW;x++)for(let y=0;y<GH;y++)if(x<1||y<1||x>GW-2||y>GH-2)L.t[ix(x,y)]=3;
  // what is in the caves
  const cells=q=>{const o=[];for(let y=2;y<GH-2;y++)for(let x=2;x<GW-2;x++)if(L.room[ix(x,y)]===q.id&&L.t[ix(x,y)]===0)o.push([x,y]);return o};
  const free=(q,mid2)=>{const c=cells(q).filter(([x,y])=>!L.ob[ix(x,y)]&&!L.pool[ix(x,y)]&&!(x===q.x&&y===q.y)&&hyp(x-ent.x,y-ent.y)>(q===ent?1.2:0));return c.length?c[(r()*c.length)|0]:null};
  const put=(x,y,k,hp,o)=>{const i=ix(x,y);L.t[i]=2;L.ob[i]=Object.assign({k,i,x,y,v:(r()*3)|0,s:.92+r()*.16},o||{});L.hp[i]=L.mx[i]=hp;return L.ob[i]};
  const wOre=()=>{const w=M.ores[l-1];let s=0;for(const a of w)s+=a[1];let q=r()*s;for(const a of w){q-=a[1];if(q<=0)return a[0]}return w[0][0]};
  const best=()=>{const w=M.ores[l-1].map(a=>a[0]).filter(id=>PL().ORE[id].tier<=Math.max(pickT(),1));return w.sort((a,b)=>PL().ORE[b].hp-PL().ORE[a].hp)[0]||'o_copper'};
  L.ent={x:(ent.x+.5)*C,y:(ent.y+1.2)*C};
  if(!boss)L.shaft={x:(far.x+.5)*C,y:(far.y+.5)*C,cx:far.x,cy:far.y,open:0},put(far.x,far.y,'cover',2.4);
  else L.den={x:(far.x+.5)*C,y:(far.y+.5)*C};
  const spec=R.filter(q=>q.k==='cave').sort((a,b)=>(b.sealed?1:0)-(a.sealed?1:0)||r()-.5),kinds=['vault','lode','cart','nest','keg','geode','lode','cave','cave','cave'];
  spec.forEach((q,i)=>{q.w=kinds[i]||'cave';let c;
    if(q.w==='vault'){if((c=free(q)))L.chests=(L.chests||[]).concat({x:(c[0]+.5)*C,y:(c[1]+.6)*C,open:0});for(let k=0;k<2;k++)if((c=free(q)))put(c[0],c[1],'jar',.5)}
    if(q.w==='lode'){if((c=free(q)))put(c[0],c[1],'lode',PL().ORE[best()].hp*3.2,{ore:best(),big:1})}
    if(q.w==='cart'){const y=q.y,x0=q.x;L.flat.push({n:'railh',x:(x0-.5)*C,y:(y+.62)*C},{n:'railh',x:(x0+.9)*C,y:(y+.62)*C});if(L.t[ix(x0,y)]===0)put(x0,y,'cart',4,{ore:wOre()});if((c=free(q)))put(c[0],c[1],'barrel',1)}
    if(q.w==='keg'){for(let k=0;k<2;k++)if((c=free(q)))put(c[0],c[1],'keg',.4)}
    if(q.w==='geode'){for(let k=0;k<3;k++)if((c=free(q)))put(c[0],c[1],'lode',PL().ORE[best()].hp*1.8,{ore:best()})}});
  for(const q of R){const a=cells(q).length;if(q.k==='boss'){for(let k=0;k<5;k++){const c=free(q);if(c&&hyp(c[0]-q.x,c[1]-q.y)>4)put(c[0],c[1],'boulder',th.hp*1.4)}continue}
    if(th.pool&&q!==ent&&q!==far&&r()<.5){const c=free(q);if(c)for(const [x,y] of cells(q))if(hyp(x-c[0],(y-c[1])*1.2)<1.3+r()*.8&&!L.ob[ix(x,y)]&&!(x===q.x&&y===q.y))L.pool[ix(x,y)]=1}
    const m=Math.round(a/9);for(let k=0;k<m;k++){const c=free(q);if(!c)continue;const z=r();if(q===ent&&z<.75)continue;put(c[0],c[1],z<.5?'boulder':z<.68?'stalag':z<.84?'jar':'barrel',z<.5?th.hp*1.3:z<.68?1:.6)}
    for(let k=0;k<a/7;k++){const c=cells(q)[(r()*a)|0];if(c&&!L.pool[ix(c[0],c[1])])L.flat.push({n:'rubble_'+th.k+((r()*2)|0),x:(c[0]+r())*C,y:(c[1]+r())*C,s:.5+r()*.4,al:.8})}
    // foes sleep in the caves, never where Ren comes in
    if(q!==ent&&(l>1||q.w==='nest')){const pr=q.w==='nest'?1:q===far?.7:q.w==='vault'?.8:.42;if(r()<pr){let s=0;for(const f of th.foes)s+=f[3];let z=r()*s,f=th.foes[0];for(const g of th.foes){z-=g[3];if(z<=0){f=g;break}}const n2=f[1]+((r()*(f[2]-f[1]+1))|0)+(q.w==='nest'?2:0);L.packs.push({room:q.id,type:f[0],n:n2,on:0,x:(q.x+.5)*C,y:(q.y+.5)*C,ens:[]})}}}
  if(l===1&&!L.packs.length){const q=R.find(o=>o.k==='cave'&&!o.sealed)||far;L.packs.push({room:q.id,type:th.foes[0][0],n:1,on:0,x:(q.x+.5)*C,y:(q.y+.5)*C,ens:[]})}
  // rock strength, then veins: some touch a tunnel so they show, the rest glint further in
  for(let i=0;i<n;i++)if(L.t[i]===1)L.hp[i]=L.mx[i]=th.hp*(.85+r()*.3);
  const near=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inG(x+a,y+b)&&L.t[ix(x+a,y+b)]===0);
  const seedV=(shown)=>{for(let k=0;k<80;k++){const x=2+((r()*(GW-4))|0),y=2+((r()*(GH-4))|0);if(L.t[ix(x,y)]===1&&!L.ore[ix(x,y)]&&near(x,y)===shown)return [x,y]}return null};
  const vein=(s,id,m)=>{let [x,y]=s;for(let k=0;k<m;k++){const i=ix(x,y);if(L.t[i]===1&&!L.ore[i]){L.ore[i]=id;L.hp[i]=L.mx[i]=PL().ORE[id].hp}const q=[[1,0],[-1,0],[0,1],[0,-1]][(r()*4)|0];if(inG(x+q[0],y+q[1])&&x+q[0]>1&&y+q[1]>1&&x+q[0]<GW-2&&y+q[1]<GH-2){x+=q[0];y+=q[1]}}};
  for(let k=0;k<13;k++){const s=seedV(true);if(s)vein(s,wOre(),4+((r()*4)|0))}for(let k=0;k<9;k++){const s=seedV(false);if(s)vein(s,wOre(),4+((r()*5)|0))}
  if(l===1){const s=[[ent.x,Math.floor(ent.y-ent.ry-1)]].concat([[ent.x+1,Math.floor(ent.y-ent.ry-1)]]).find(q=>L.t[ix(q[0],q[1])]===1);if(s)vein(s,'o_copper',5)}// ore in sight of the door
  // the camp, the ladder up
  // it leans on the first rock face left of the door, out of the way of anyone walking in
  {let lx=ent.x-1,ly=ent.y,bn=99;for(const c of [-1,1,-2,2,-3,3]){const x=ent.x+c;if(x<2||x>GW-3||L.t[ix(x,ent.y)]===1)continue;let y=ent.y;while(y>3&&L.t[ix(x,y-1)]!==1)y--;if(ent.y-y<bn){bn=ent.y-y;lx=x;ly=y}}for(const y of [ly,ly+1]){const i=ix(lx,y);if(L.t[i]===2){L.t[i]=0;L.ob[i]=null}}if(L.t[ix(lx,ly-1)]===1)L.t[ix(lx,ly-1)]=3;L.up={x:(lx+.5)*C,y:(ly+.45)*C};L.ladder={x:L.up.x,y:ly*C+10}}
  if(isCamp(M,l)){L.camp=1;const y=ent.y+.35;L.fire={x:(ent.x-1.7)*C,y:(y+.3)*C};L.anvil={x:(ent.x+2.3)*C,y:(y+.2)*C};L.deco.push({n:'fire',x:L.fire.x,y:L.fire.y},{n:'anvil',x:L.anvil.x,y:L.anvil.y},{n:'bedroll',x:(ent.x-2.4)*C,y:(y+1.3)*C,s:.9},{n:'bucket',x:(ent.x+1.5)*C,y:(y+1.5)*C});
    for(let a=-3;a<=3;a++)for(let b=0;b<=1;b++){const i=ix(clamp(ent.x+a,2,GW-3),clamp(ent.y+b,2,GH-3));if(L.t[i]===1||L.t[i]===2){L.t[i]=0;L.ob[i]=null;L.ore[i]=null}}}
  if(boss)for(const [a,b] of [[-5.6,-3],[5.6,-3],[-5.2,3.2],[5.2,3.2]]){const x=(far.x+.5+a)*C,y=(far.y+.5+b)*C;L.deco.push({n:'post',x,y,big:1,lamp:1});L.lights.push([x,y-60,230,.95,'#ffb45a'])}
  for(const q of R){if(q.k==='boss')continue;if(q===ent||r()<.25){L.deco.push({n:q===ent?'frame':'frame2',x:(q.x+.5)*C,y:(q.y+(q===ent?-1:-.3))*C,big:1});if(q===ent)L.lights.push([L.ent.x-70,L.up.y-70,150,.8,'#ffcf8a'],[L.ent.x+70,L.up.y-70,150,.8,'#ffcf8a'])}}
  flood(L,ent.x,ent.y);dist(L);return L}
const solid=(L,x,y)=>!inG(x,y)||L.t[ix(x,y)]!==0;
const wall=(L,x,y)=>{if(!inG(x,y))return true;const i=ix(x,y);return L.t[i]===1||L.t[i]===3||!L.seen[i]};
/* a cavern shows once there is a way into it */
function flood(L,x,y){const q=[[x,y]],rooms=new Set();let n=0;L.seen[ix(x,y)]=1;while(q.length){const [a,b]=q.pop();const rm=L.room[ix(a,b)];if(rm>=0)rooms.add(rm);n++;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=a+u,Y=b+v;if(!inG(X,Y))continue;const i=ix(X,Y);if(L.seen[i]||L.t[i]===1||L.t[i]===3)continue;L.seen[i]=1;q.push([X,Y])}}return {n,rooms}}
/* how deep in the rock a cell is (0 open .. 4): deep rock goes black, and hides what is in it */
function dist(L){const d=L.d;d.fill(4);let fr=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(!wall(L,x,y)){d[ix(x,y)]=0;fr.push(x,y)}
  for(let k=1;k<4;k++){const nx=[];for(let i=0;i<fr.length;i+=2)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=fr[i]+a,Y=fr[i+1]+b;if(inG(X,Y)&&d[ix(X,Y)]>k){d[ix(X,Y)]=k;nx.push(X,Y)}}fr=nx}
  if(!L.dk){L.dk=document.createElement('canvas');L.dk.width=GW;L.dk.height=GH}const c=L.dk.getContext('2d'),m=c.createImageData(GW,GH),al=[0,30,120,205,243];for(let i=0;i<d.length;i++)m.data[i*4+3]=al[d[i]];for(let i=0;i<d.length;i++){m.data[i*4]=5;m.data[i*4+1]=6;m.data[i*4+2]=9}c.putImageData(m,0,0)}
function dirty(L,x,y,R){for(const k in L.strips){const s=L.strips[k];if(Math.abs(s.r-y)<=R&&(s.cx+1)*CK+R>x&&s.cx*CK-R-1<x)s.ok=0}for(const k in L.floors){const s=L.floors[k];if((s.cx+1)*CK+1>=x&&s.cx*CK-1<=x&&(s.cy+1)*CK+1>=y&&s.cy*CK-1<=y)s.ok=0}}

/* ---------- drawing the rock: cached pieces, one row high, so Ren and foes can stand behind them ---------- */
function vtx(L,x,y){const i=(y*(GW+1)+x)*2;return [x*C+(x>0&&x<GW?L.jx[i]:0),y*C+(y>0&&y<GH?L.jx[i+1]*.8:0)]}
function midv(L,x,y,h){const j=L.jx[((y*(GW+1)+x)*2+(h?7:11))%L.jx.length]*.55;return h?[(x+.5)*C,y*C+j]:[x*C+j,(y+.5)*C]}
function topPath(c,L,x,y){const a=vtx(L,x,y),b=vtx(L,x+1,y),d=vtx(L,x+1,y+1),e=vtx(L,x,y+1),m1=midv(L,x,y,1),m2=midv(L,x+1,y,0),m3=midv(L,x,y+1,1),m4=midv(L,x,y,0);
  c.moveTo(a[0],a[1]-H);for(const p of [m1,b,m2,d,m3,e,m4])c.lineTo(p[0],p[1]-H);c.closePath()}
function strip(L,r,cx){const k=r+':'+cx;let s=L.strips[k];if(s&&s.ok)return s.has?s.cv:null;const th=L.th;const tk=tile('rock_'+th.k);if(!tk)return null;
  if(!s)s=L.strips[k]={r,cx,cv:null};s.ok=1;s.has=0;const x0=cx*CK-1,x1=(cx+1)*CK;const W=[];for(let x=x0;x<=x1;x++)if(inG(x,r)&&wall(L,x,r))W.push(x);if(!W.length)return null;s.has=1;
  if(!s.cv){s.cv=document.createElement('canvas');s.cv.width=(CK*C+2*MG)*RES;s.cv.height=(C+H+2*MG)*RES}
  const c=s.cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,s.cv.width,s.cv.height);c.setTransform(RES,0,0,RES,(MG-cx*CK*C)*RES,(MG+H-r*C)*RES);
  const pt=c.createPattern(tk,'repeat');
  // fronts
  const F=W.filter(x=>!wall(L,x,r+1)&&r+1<GH);if(F.length){c.beginPath();for(const x of F){const e=vtx(L,x,r+1),d=vtx(L,x+1,r+1),m=midv(L,x,r+1,1);c.moveTo(e[0],e[1]-H-1);c.lineTo(m[0],m[1]-H-1);c.lineTo(d[0],d[1]-H-1);c.lineTo(d[0],d[1]);c.lineTo(m[0],m[1]+1);c.lineTo(e[0],e[1]);c.closePath()}
    c.save();c.translate(17,41);c.scale(1,.8);c.fillStyle=pt;c.save();c.setTransform(c.getTransform());c.restore();c.scale(1,1.25);c.translate(-17,-41);c.fill();c.strokeStyle=pt;c.lineWidth=1;c.stroke();c.restore();
    const y0=(r+1)*C-H-8,gr=c.createLinearGradient(0,y0,0,(r+1)*C+6);gr.addColorStop(0,'rgba(0,0,0,.22)');gr.addColorStop(.55,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,.78)');c.fillStyle=gr;c.fill();
    for(const x of F){const i=ix(x,r);if(L.ore[i]&&L.seen[ix(x,r+1)])spr(c,L.ore[i]+'_'+((x+r)%3),(x+.5)*C,(r+1)*C-H*.3,.84)}}
  // tops
  c.beginPath();for(const x of W)topPath(c,L,x,r);c.fillStyle=pt;c.fill();c.strokeStyle=pt;c.lineWidth=1.2;c.stroke();
  // deep rock fades to black
  c.save();c.globalCompositeOperation='source-atop';c.imageSmoothingEnabled=true;c.drawImage(L.dk,0,-H,GW*C,GH*C);c.restore();
  // ore sits in a dark socket so it stands out from the rock
  for(const x of W){const i=ix(x,r);if(!L.ore[i]||L.d[i]>2||L.t[i]!==1)continue;const X=(x+.5)*C,Y=(r+.5)*C-H,q=c.createRadialGradient(X,Y,4,X,Y,30);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(X-30,Y-30,60,60);const n=L.ore[i]+'_'+((x*2+r)%3),cr=PL().CRYSTAL[L.ore[i]];spr(c,n,X,Y+sprH(n,1)*(cr?.45:.55),cr?1.05:1.16,L.d[i]===2?.6:1)}
  // edges catch the lamp
  c.lineJoin='round';for(const x of W){const a=vtx(L,x,r),b=vtx(L,x+1,r),d=vtx(L,x+1,r+1),e=vtx(L,x,r+1);const ln=(p,m,q,al,w)=>{c.strokeStyle='rgba(255,238,208,'+al+')';c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]-H);c.lineTo(m[0],m[1]-H);c.lineTo(q[0],q[1]-H);c.stroke()};
    if(!wall(L,x,r+1))ln(e,midv(L,x,r+1,1),d,.34,1.8);if(!wall(L,x-1,r))ln(a,midv(L,x,r,0),e,.16,1.4);if(!wall(L,x+1,r))ln(b,midv(L,x+1,r,0),d,.16,1.4);if(!wall(L,x,r-1))ln(a,midv(L,x,r,1),b,.1,1.2)}
  return s.cv}
function floor(L,cx,cy){const k=cx+':'+cy;let s=L.floors[k];if(s&&s.ok)return s.cv;const tk=tile('floor_'+L.th.k),bed=tile(L.th.pool==='lava'?'lava':'bed');if(!tk||!bed)return null;
  if(!s){s=L.floors[k]={cx,cy,cv:document.createElement('canvas')};s.cv.width=s.cv.height=CK*C}s.ok=1;const c=s.cv.getContext('2d');c.setTransform(1,0,0,1,-cx*CK*C,-cy*CK*C);const S=CK*C;
  c.fillStyle=c.createPattern(tk,'repeat');c.fillRect(cx*S,cy*S,S,S);c.fillStyle='rgba(12,10,12,.12)';c.fillRect(cx*S,cy*S,S,S);
  const X0=cx*CK-1,Y0=cy*CK-1,X1=X0+CK+2,Y1=Y0+CK+2,lava=L.th.pool==='lava';
  const pl=[];for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++)if(inG(x,y)&&L.pool[ix(x,y)])pl.push([x,y]);
  if(pl.length){const blob=g=>{c.beginPath();for(const [x,y] of pl){c.moveTo((x+.5)*C+C*g,(y+.5)*C);c.arc((x+.5)*C,(y+.5)*C,C*g,0,TAU)}};
    blob(.86);c.fillStyle='rgba(0,0,0,.4)';c.fill();c.save();blob(.76);c.clip();c.fillStyle=c.createPattern(bed,'repeat');c.fillRect(cx*S-C,cy*S-C,S+2*C,S+2*C);c.fillStyle=lava?'rgba(255,90,10,.16)':'rgba(16,62,84,.66)';c.fillRect(cx*S-C,cy*S-C,S+2*C,S+2*C);c.restore()}
  // the rock's shadow on the floor
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){if(!inG(x,y)||wall(L,x,y))continue;const sh=(x0,y0,x1,y1,a)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x*C,y*C,C,C)};
    if(wall(L,x,y-1))sh(0,y*C-4,0,y*C+30,.62);if(wall(L,x-1,y))sh(x*C-6,0,x*C+20,0,.5);if(wall(L,x+1,y))sh((x+1)*C+6,0,(x+1)*C-20,0,.5)}
  return s.cv}

/* ---------- a trip ---------- */
let TR=null,CARRY='';
const camp=l=>PL().MINES[TR.mid]&&isCamp(TR.M,l);
function start(mid,o){o=o||{};if(!init())return;const e=E(),M=PL().MINES[mid],S=st(mid);if(!M||!S)return;
  const lvl=clamp(o.lvl|0||1,1,M.levels);S.trips++;
  const T={mine:1,mid,M,seed:o.seed!=null?o.seed|0:ASC.mine.seed||(Date.now()%1e9)|0,l:0,t:0,bag:{},risk:{},oil:100,L:null,sw:null,pow:0,face:-1.5708,pk:[],ch:[],fall:[],wind:[],act:null,tgt:null,obj:'',o,from:lvl,kills:0,dug:0,found:[],ended:0,fade:0,picks:0,push:0,hl:0,made:[]};
  const LB=M.boss&&bossStats(M.boss);if(LB){e.BOSS[LB.id]=LB;T.LB=LB}
  const q={id:'mine_'+mid,name:M.n,area:'mine',tier:tierAt(lvl),out:{w:GW*C,h:GH*C},waves:[],canLose:1,dark:.88,tip:''};
  TR=T;e.startBattle(q,won=>done(won));const B=e.B;if(!B)return;B.out=T;B.zm=1.12;load(T,lvl,1);hudOn(true);try{e.save()}catch(_){}}
/* foes and boss follow the last story fight Ren has reached, like the outings */
function ref(){return ASC.out&&ASC.out.ref?ASC.out.ref():{tier:1,boss:null,btier:1}}
function tierAt(l){return Math.max(1,ref().tier-BR(2,0)+Math.floor((l-1)/3))}
/* Brutal numbers for the boss, set with tools/balance-sim (mode `mine`): the bot should win about 20% */
const BR=(a,b)=>{const s=E().SET;return s&&s.ch===2?b:a};
/* the story bosses it copies are weak for their chapter in a few stretches: [from chapter, health, damage] */
const BM=[[0,1.2,1],[9,2.3,1.15],[13,2.6,1.15],[14,1.2,.95],[20,1.5,1],[26,1.9,1],[36,1.55,1],[50,1.25,1]];
const bm=k=>{const c=(P()&&P().ch)|0;let v=BM[0];for(const b of BM)if(c>=b[0])v=b;return v[1+k]};
function bossStats(k){const R=ref(),b=R.boss,L=PL().LORDB[k];return Object.assign({},L,{pats:L.pat.slice(),hp:Math.round((b?b.hp:520)*BR(1,bm(0))),dmg:+((b?b.dmg:13)*BR(.9,1.05*bm(1))).toFixed(1),bid:L.id,_t:R.btier})}
function load(T,l,first){const e=E(),B=e.B,S=st(T.mid);T.l=l;T.L=gen(T.mid,l,T.seed);const L=T.L,p=B.p;B.en=[];B.live=[];B.eb=[];B.tele=[];B.haz=[];B.dead=[];B.boss=null;T.pk=[];T.ch=[];T.fall=[];T.sw=null;p.mine=null;T.wind=[];T.windT=5;
  B.q.dark=L.th.dark;B.q.tier=tierAt(l);p.x=L.ent.x;p.y=L.ent.y;p.vx=p.vy=0;p.lastMove=-1.5708;T.face=-1.5708;B.cam.x=p.x;B.cam.y=p.y-30;T.ok=[p.x,p.y];T.boss=null;T.bossDone=S.day===dayKey();
  const nw=l>S.best;if(nw)S.best=l;let line=l===1?'Hold Dig to swing. Every wall can be broken.':nw?'New: the deepest you have been.':'';
  if(L.camp){if(!first||l>1){const had=S.camps.indexOf(l)>=0;if(!had)S.camps.push(l);const n=Object.keys(T.risk).length;T.risk={};T.oil=100;p.hp=Math.min(p.max,p.hp+p.max*.4);if(l>1)line=(had?'A camp. ':'New camp! You can start here now. ')+(n?'The lift takes your haul up.':'')}}
  else T.oil=Math.min(100,T.oil+18);
  if(T.LB&&l===T.M.levels){if(T.bossDone){line='It is quiet down here today.';lootDen(T)}else line='Something very big is breathing.'}
  e.banner(L.th.n,'Level '+l+(line?' · '+line:''),3.2);T.fade=1;try{e.save()}catch(_){}}
function done(won){const T=TR,o=(T&&T.o)||LASTO||{};E().toHub();if(o.back)return setTimeout(()=>{try{o.back(won)}catch(_){}},60);setTimeout(()=>{try{ASC.out&&ASC.out.open('mine:'+LASTM)}catch(_){}},60)}
let LASTO=null,LASTM='deepcut';
function commit(won,how){const T=TR;if(!T||T.ended)return '';T.ended=1;LASTO=T.o;LASTM=T.mid;const M=MT(),lost={};
  if(!won)for(const id in T.risk){const k=Math.ceil(T.risk[id]/2);if(k>0){lost[id]=k;T.bag[id]-=k;if(T.bag[id]<=0)delete T.bag[id]}}
  const got=[];for(const id in T.bag){const nw=M.add(id,T.bag[id]);got.push([id,T.bag[id],nw===2])}
  const B=E().B;if(B&&B.p)B.p.mine=null;hudOn(false);TR=null;try{E().save()}catch(_){}
  const es=E().esc,nm=id=>es(M.name(id)),ic=id=>`<img class="mic" src="${oreIc(id)}" alt="">`;let h=CARRY;CARRY='';
  h+=`<div class="mtres otres"><b>Deepest</b> <span>level ${T.l} of ${T.M.levels}</span> · <span>${T.dug} blocks dug</span></div>`;
  if(got.length)h+=`<div class="mtres otres mhaul"><b>Your haul</b> ${got.map(([id,n])=>`<span>${ic(id)}${nm(id)} ×${n}</span>`).join(' ')}${got.some(x=>x[2])?`<small>New in your Field guide: ${got.filter(x=>x[2]).map(x=>nm(x[0])).join(', ')}</small>`:''}</div>`;
  const ls=Object.keys(lost);if(ls.length)h+=`<div class="mtres otres lost"><b>${how==='left'?'Left behind':'Dropped in the dark'}</b> ${ls.map(id=>`<span>${nm(id)} ×${lost[id]}</span>`).join(' · ')}</div>`;
  if(T.found.length)h+=`<div class="mtres otres"><b>Found</b> ${T.found.map(s=>`<span>${es(s)}</span>`).join(' · ')}</div>`;return h}
(function(){const old=HK.end;HK.end=function(a,b,c){let r1='';if(typeof old==='function'){try{r1=old(a,b,c)||''}catch(err){console.warn('hk end',err)}}let r2='';try{const B=E()&&E().B;if(TR&&B&&B.out===TR)r2=commit(a,'down')}catch(err){console.warn('mine end',err)}return (r1||'')+(r2||'')}})();
(function(){const old=HK.hub;HK.hub=function(){if(old)try{old()}catch(err){console.warn(err)}try{if(TR&&!TR.ended){commit(false,'left');E().toast('You came home early and left some of your haul behind.')}init()}catch(err){console.warn('mine hub',err)}}})();

/* ---------- walls: Ren, foes and shots ---------- */
function collide(L,o,R,bot){let hit=0;const gx=Math.floor(o.x/C),gy=Math.floor(o.y/C),n=Math.ceil(R/C);
  for(let k=0;k<2;k++)for(let y=gy-n;y<=gy+n;y++)for(let x=gx-n;x<=gx+n;x++){if(!solid(L,x,y))continue;const i=inG(x,y)?ix(x,y):-1,ob=i>=0?L.ob[i]:null,m=ob?9:0;const x0=x*C+m,x1=(x+1)*C-m,y0=y*C+m-(bot||0),y1=(y+1)*C-m;const qx=clamp(o.x,x0,x1),qy=clamp(o.y,y0,y1),dx=o.x-qx,dy=o.y-qy,d=hyp(dx,dy);
    if(d>=R)continue;hit=1;if(d<.01)continue;o.x=qx+dx/d*R;o.y=qy+dy/d*R}
  return hit}
function unstick(L,o,ok){const x=Math.floor(o.x/C),y=Math.floor(o.y/C);if(!solid(L,x,y)&&(o!==E().B.p||L.seen[ix(x,y)]))return false;
  let b=null,bd=1e9;for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){if(solid(L,x+u,y+v))continue;const d=hyp((x+u+.5)*C-o.x,(y+v+.5)*C-o.y);if(d<bd){bd=d;b=[x+u,y+v]}}
  if(b){o.x=(b[0]+.5)*C;o.y=(b[1]+.5)*C}else if(ok){o.x=ok[0];o.y=ok[1]}return true}
function los(L,x0,y0,x1,y1){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d/18);for(let i=1;i<n;i++){const x=Math.floor((x0+(x1-x0)*i/n)/C),y=Math.floor((y0+(y1-y0)*i/n)/C);if(solid(L,x,y))return false}return true}
/* foes find the way round: steps to Ren from every open cell, refreshed when he changes cell or a wall falls */
function flow(T){const L=T.L,p=E().B.p,cx=clamp(Math.floor(p.x/C),0,GW-1),cy=clamp(Math.floor(p.y/C),0,GH-1),key=cx+','+cy+','+T.dug;if(T.fk===key)return T.fl;T.fk=key;const f=T.fl||(T.fl=new Int16Array(GW*GH));f.fill(-1);f[ix(cx,cy)]=0;let q=[cx,cy];
  for(let i=0;i<q.length;i+=2){const d=f[ix(q[i],q[i+1])];if(d>40)break;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=q[i]+a,Y=q[i+1]+b;if(!inG(X,Y)||f[ix(X,Y)]>=0||L.t[ix(X,Y)]!==0)continue;f[ix(X,Y)]=d+1;q.push(X,Y)}}return f}
HK.outFoe=function(e,dt){const B=E().B,T=B&&B.out;if(!T||!T.mine||!T.L||e.boss)return;const p=B.p,L=T.L,sp=hyp(e.vx,e.vy);if(sp<12||los(L,e.x,e.y,p.x,p.y))return;
  const f=flow(T),x=Math.floor(e.x/C),y=Math.floor(e.y/C);if(!inG(x,y))return;let b=f[ix(x,y)],t=null;if(b<0)b=999;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(!inG(X,Y))continue;const d=f[ix(X,Y)];if(d>=0&&d<b){b=d;t=[X,Y]}}
  if(!t){e.vx*=.8;e.vy*=.8;return}const dx=(t[0]+.5)*C-e.x,dy=(t[1]+.5)*C-e.y,d=hyp(dx,dy)||1,s=Math.min(sp,e.spd*1.1);e.vx=dx/d*s;e.vy=dy/d*s};

/* ---------- the swing ---------- */
const swLen=T=>PL().SWT[pickT()]*(T.pow?.84:1);
const HITF=.46; // the pick bites at this part of the swing
function frameAt(f){return f<.13?0:f<.27?1:f<.36?2:f<.43?3:f<.72?4:f<.86?5:3}
/* the block in front of him (a: direction or null). any: with no block that way, take the nearest one, ore first */
function aimCell(T,a,any){const L=T.L,p=E().B.p,gx=Math.floor(p.x/C),gy=Math.floor(p.y/C);let best=null,bs=1e9;
  for(let y=gy-1;y<=gy+1;y++)for(let x=gx-1;x<=gx+1;x++){if(!inG(x,y)||(x===gx&&y===gy))continue;const i=ix(x,y);if(L.t[i]===0||L.t[i]===3)continue;const qx=clamp(p.x,x*C,(x+1)*C),qy=clamp(p.y,y*C,(y+1)*C),d=hyp(qx-p.x,qy-p.y);if(d>42)continue;
    if(x!==gx&&y!==gy&&solid(L,x,gy)&&solid(L,gx,y))continue;// not through a corner
    const ca=Math.atan2((y+.5)*C-p.y,(x+.5)*C-p.x);let df=a==null?0:Math.abs(Math.atan2(Math.sin(ca-a),Math.cos(ca-a)));if(a!=null&&df>.95&&!any)continue;const s=d+df*46-(any&&(L.ore[i]||L.ob[i])?34:0);if(s<bs){bs=s;best={i,x,y,a:ca}}}
  return best}
function swing(T,c){const p=E().B.p;T.sw={t:0,L:swLen(T),c,a:c?c.a:T.face,hit:0,cue:0};if(c)T.face=c.a;p.mine={a:T.sw.a,f:0,pre:g=>drawPick(g,T,0),post:g=>drawPick(g,T,1)};E().au.sfx(['swW1','swW2','swW3'][T.picks++%3])}
/* the button: a press during the glint after a bite makes the next swing a true one (faster, harder, up to three in a row) */
function press(){const T=TR,B=E()&&E().B;if(!T||!B||B.out!==T||B.ended||B.paused)return;if(T.act&&T.act.k!=='dig'){doAct(T,T.act);return}T.held=1;const s=T.sw;
  if(s&&s.hit&&!s.cue){const f=s.t/s.L;if(f<.98){s.cue=1;T.pow=Math.min(3,T.pow+1);T.next=1;E().addNum(B.p.x,B.p.y-96,T.pow===3?'True swing ×3':'True swing','#ffd37a',T.pow===3);E().au.sfx('combo')}}else if(!s)T.pow=0}
function release(){if(TR)TR.held=0}
function drawPick(g,T,post){const s=T.sw,p=E().B.p,A=ASC.mineArt,R=ASC.REN;if(!s||!R)return;const d=((4+Math.round(s.a/(Math.PI/4)))%8+8)%8,back=d>=1&&d<=3;if(back===!!post)return;const f=p.mine.f,h=R.hd.swing[f][d],q=A.P[pickT()][f][d],im=img('pk',A.pk);if(!im||!q)return;const k=.95,r=A.pr;
  // the last frame's pickaxe hangs in the air for a moment: a real motion smear
  const f2=s.t/s.L;if(f>=2&&f<=4&&f2<.6){const a=[0,0,.3,.42,.42*(1-(f2-.43)/.17)][f];for(let b=1;b<=2;b++){const h2=R.hd.swing[f-b][d],z=A.P[pickT()][f-b][d];if(z&&a>.02){g.save();g.globalAlpha*=a/b;g.drawImage(im,z[0],z[1],z[2],z[3],p.x+h2[0]*k+z[4]/r*k,p.y+h2[1]*k+z[5]/r*k,z[2]/r*k,z[3]/r*k);g.restore()}}}
  const x=p.x+h[0]*k,y=p.y+h[1]*k;g.drawImage(im,q[0],q[1],q[2],q[3],x+q[4]/r*k,y+q[5]/r*k,q[2]/r*k,q[3]/r*k)}
function swingTick(T,B,dt){const s=T.sw,p=B.p;if(!s){p.mine=null;return}s.t+=dt;p.vx*=.2;p.vy*=.2;const f=s.t/s.L;p.mine.f=frameAt(f);
  if(!s.hit&&f>=HITF){s.hit=1;bite(T,B,s)}
  if(f>=1){T.sw=null;p.mine=null;const go=T.next||T.held;if(!T.next)T.pow=0;T.next=0;if(go){const c=aimCell(T,B.mvIn>.3?Math.atan2(B.mvY,B.mvX):T.face,1);if(c)swing(T,c)}}}
function bite(T,B,s){if(s.c)T.digT=T.t;const e=E(),p=B.p,L=T.L,ux=Math.cos(s.a),uy=Math.sin(s.a);
  // the pick is a weapon too
  for(const f of B.live){if(f.hp<=0)continue;const dx=f.x-p.x,dy=f.y-p.y,d=hyp(dx,dy);if(d<62+f.r&&Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-s.a),Math.cos(Math.atan2(dy,dx)-s.a)))<.9)e.hitEnemy(f,e.atk()*1.6,s.a,170)}
  const c=s.c;if(!c||L.t[c.i]===0||L.t[c.i]===3)return;const x=(c.x+.5)*C-ux*C*.42,y=(c.y+.5)*C-uy*C*.42-14;B.kx=ux*5;B.ky=uy*5;
  hitCell(T,c.i,PL().POW[pickT()]*(1+.55*T.pow),{x,y,ux,uy})}
/* one blow on a block */
function hitCell(T,i,pow,o){const L=T.L,e=E(),B=e.B,x=i%GW,y=(i/GW)|0,ob=L.ob[i];if(L.t[i]!==1&&L.t[i]!==2)return false;o=o||{x:(x+.5)*C,y:(y+.5)*C-14,ux:0,uy:0};const id=ob?ob.ore:L.ore[i],od=id&&PL().ORE[id];
  if(od&&od.tier>pickT()&&!o.blast){B.hitstop=Math.max(B.hitstop,.05);B.shake=Math.max(B.shake,.12);e.au.sfx('anvil');for(let k=0;k<7;k++)spark(T,o.x,o.y,'#ffe0a0');if(!T.nagT||T.t-T.nagT>2.5){T.nagT=T.t;e.addNum(o.x,o.y-34,'Needs '+(od.tier===2||od.tier===5?'an ':'a ')+PICKN[od.tier],'#ff9a7a',1)}T.pow=0;return false}
  L.hp[i]-=pow;L.hl=L.hl||{};L.hl[i]=.16;B.hitstop=Math.max(B.hitstop,.035+T.pow*.012);B.shake=Math.max(B.shake,.13+T.pow*.07);e.buzz&&e.buzz(12);e.au.sfx('mPick'+(1+((Math.random()*4)|0)));
  const wood=ob&&/cart|jar|barrel|keg|cover/.test(ob.k),n=3+T.pow*2;if(!wood)for(let k=0;k<n;k++)chip(T,o.x,o.y,o);B.fx.push({k:'c',x:o.x,y:o.y,vx:rnd(-60,60)-o.ux*70,vy:rnd(-120,-40),r:rnd(0,6),vr:0,s:12,col:L.th.tint,l:.35,m:.35,fy:o.y+16});if(T.pow)e.ring(o.x,o.y,'#ffd37a',30+T.pow*14);
  if(id)chunk(T,id,x,y,1);
  // a hollow sound: there is a cave behind this rock
  if(!ob&&!o.blast&&!L.tok){for(const [u,v] of [[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+u,Y=y+v;if(inG(X,Y)&&L.t[ix(X,Y)]!==1&&L.t[ix(X,Y)]!==3&&!L.seen[ix(X,Y)]){L.tok=1;setTimeout(()=>{if(TR===T)L.tok=0},4000);e.addNum(o.x,o.y-40,'It sounds hollow...','#e9dfc8',1);break}}}
  if(L.hp[i]<=0)breakCell(T,i,o);return true}
function breakCell(T,i,o){const L=T.L,e=E(),B=e.B,x=i%GW,y=(i/GW)|0,ob=L.ob[i],id=ob?ob.ore:L.ore[i],X=(x+.5)*C,Y=(y+.6)*C,wood=ob&&/cart|jar|barrel|keg|cover/.test(ob.k);
  L.t[i]=0;L.ob[i]=null;L.ore[i]=null;T.dug++;if(L.hl)delete L.hl[i];
  if(id)chunk(T,id,x,y,ob?(ob.big?7:ob.k==='cart'?6:4):1+(Math.random()<.55?1:0));
  if(!wood)for(let k=0;k<9;k++)chip(T,X+rnd(-18,18),Y-rnd(0,30),{ux:0,uy:0},1);for(let k=0;k<5;k++)B.fx.push({k:'c',x:X+rnd(-16,16),y:Y-16,vx:rnd(-90,90),vy:rnd(-140,-30),r:rnd(0,6),vr:rnd(-2,2),s:rnd(12,20),col:wood?'#a8845a':L.th.tint,l:rnd(.35,.6),m:.6,fy:Y+rnd(0,16)});
  e.au.sfx(id||ob?'mBreak':Math.random()<.5?'mBreak':'mBreak2');B.shake=Math.max(B.shake,id?.26:.18);if(id)e.ring(X,Y-16,MT().col(id),54);
  if(ob)obBreak(T,ob,X,Y);
  // does this open a new cave?
  let opened=0;if(!L.seen[i])L.seen[i]=1;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=x+u,b=y+v;if(!inG(a,b))continue;const j=ix(a,b);if(!L.seen[j]&&L.t[j]!==1&&L.t[j]!==3){const f=flood(L,a,b);if(f.n>3)opened=f}}
  dist(L);if(opened){for(const k in L.strips)L.strips[k].ok=0;for(const k in L.floors)L.floors[k].ok=0;T.opened=(T.opened||0)+1;e.au.sfx('mFall');B.shake=Math.max(B.shake,.4);let nm='You broke through';for(const r of opened.rooms){const q=L.rooms[r];if(q&&q.w==='geode')nm='A crystal hollow!';else if(q&&q.w==='vault')nm='A hidden store!';else if(q&&q.w==='nest')nm='A nest!';else if(q&&q.k==='shaft')nm='The way down!'}e.banner(nm,'',1.6)}else dirty(L,x,y,4);
  // the mine answers back
  if(!ob&&!(o&&o.blast)){const lv=T.l;if(Math.random()<L.th.falls)rockfall(T,B);else if(lv>1&&T.dug-(T.amb||0)>18&&Math.random()<.05&&B.live.length<2){T.amb=T.dug;const f=OA().spawn(L.th.foes[0][0],tierAt(lv),X,Y,.45,false);if(f){e.addNum(X,Y-50,'Something was in there!','#ff9a7a',1);e.au.sfx('summon')}}}}
function obBreak(T,ob,X,Y){const e=E(),B=e.B,p=P(),L=T.L;
  if(ob.k==='cover'){L.shaft.open=1;e.banner('The way down is open','',1.8)}
  else if(ob.k==='jar'||ob.k==='barrel'){const z=Math.random();if(z<.5)oilUp(T,14,X,Y);else if(z<.85){const g=4+Math.round(T.l*2.5*(1+Math.random()));p.gold+=g;e.addNum(X,Y-40,'+'+g+' coin','#ffd37a');e.au.sfx('coin')}else{B.p.hp=Math.min(B.p.max,B.p.hp+B.p.max*.12);e.addNum(X,Y-40,'Bandages','#9fe0a0');e.au.sfx('heal')}}
  else if(ob.k==='keg'){T.boom=(T.boom||[]);T.boom.push({x:X,y:Y,t:1.15});e.au.sfx('summon');e.addNum(X,Y-46,'Run!','#ff7a4a',1)}}
function oilUp(T,n,x,y){T.oil=Math.min(100,T.oil+n);E().addNum(x,y-40,'+'+n+'% lamp oil','#ffcf7a');E().au.sfx('orb')}
function blast(T,B,b){const L=T.L,e=E(),R=2.6;e.au.sfx('explode');B.shake=1;B.hitstop=.07;e.fxT&&e.fxT(b.x,b.y-20,'light_01','#ffb060',60,520,.4,1);e.ring(b.x,b.y,'#ffb060',R*C);for(let k=0;k<3;k++)e.puff(b.x+rnd(-40,40),b.y-rnd(0,40),'#ffb060',10);
  const gx=Math.floor(b.x/C),gy=Math.floor(b.y/C);for(let y=gy-3;y<=gy+3;y++)for(let x=gx-3;x<=gx+3;x++){if(!inG(x,y))continue;const i=ix(x,y);if((L.t[i]===1||L.t[i]===2)&&hyp(x+.5-b.x/C,y+.5-b.y/C)<R){L.hp[i]=0;const id=L.ob[i]?L.ob[i].ore:L.ore[i];if(id)chunk(T,id,x,y,1);breakCell(T,i,{blast:1,ux:0,uy:0})}}
  for(const f of B.live)if(hyp(f.x-b.x,f.y-b.y)<R*C+f.r)e.hitEnemy(f,e.atk()*(f.boss?5:9),Math.atan2(f.y-b.y,f.x-b.x),300);if(hyp(B.p.x-b.x,B.p.y-b.y)<R*C*.8)D().hurt(B.p.max*.2)}
/* loose rock: always shown on the ground first */
function rockfall(T,B,n,boss){const p=B.p,L=T.L;if(!boss)E().addNum(p.x,p.y-100,'Loose rock above!','#ff9a7a',1);E().au.sfx('mFall');B.shake=Math.max(B.shake,.3);for(let k=0;k<(n||3);k++){const x=p.x+(k?rnd(-120,120):0),y=p.y+(k?rnd(-100,100):0);if(solid(L,Math.floor(x/C),Math.floor(y/C)))continue;const m=1.15+k*.28;T.fall.push({x,y,t:0,m});B.tele.push({k:'circle',x,y,r:46,t:0,max:m,dmg:B.p.max*.14,col:'#ffb060'})}}

/* bits: chips of rock, ore chunks that fly to Ren */
function chip(T,x,y,o,big){if(T.ch.length>90)T.ch.shift();T.ch.push({n:(big||Math.random()<.4?'chip_':'chip2_')+T.L.th.k,x,y:y+16,z:16+rnd(0,14),vx:-o.ux*rnd(40,150)+rnd(-90,90),vy:-o.uy*rnd(40,120)+rnd(-60,60),vz:rnd(90,230),r:rnd(0,6),vr:rnd(-12,12),l:rnd(.6,1.1),s:rnd(.7,1.25)})}
function spark(T,x,y,col){E().B.fx.push({k:'p',x,y,vx:rnd(-240,240),vy:rnd(-240,120),s:rnd(3,6),col,l:.25,m:.25})}
function chunk(T,id,x,y,n){for(let k=0;k<n;k++)T.pk.push({id,x:(x+.5)*C+rnd(-10,10),y:(y+.6)*C+rnd(-6,8),z:18,vx:rnd(-85,85),vy:rnd(-55,95),vz:rnd(130,250),t:0,r:rnd(-.5,.5)})}
function bagAdd(T,id,n){T.bag[id]=(T.bag[id]|0)+n;T.risk[id]=(T.risk[id]|0)+n;T.last=id;T.bagT=.3;hudBag(T)}
function bitsTick(T,B,dt){const p=B.p,L=T.L;
  for(const c of T.ch){c.l-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.vz-=760*dt;c.r+=c.vr*dt;if(c.z<0){c.z=0;c.vz*=-.36;c.vx*=.5;c.vy*=.5;c.vr*=.4}}T.ch=T.ch.filter(c=>c.l>0);
  for(const k of T.pk){k.t+=dt;const d=hyp(p.x-k.x,p.y-20-k.y);if(k.t>.42&&(d<190||k.hm)){k.hm=1;const s=Math.min(900,(k.t-.3)*900);k.x+=(p.x-k.x)/(d||1)*s*dt;k.y+=(p.y-20-k.y)/(d||1)*s*dt;k.z*=.9;if(d<26){k.x=null;bagAdd(T,k.id,1);T.run=T.t-(T.runT||0)<.9?(T.run||0)+1:1;T.runT=T.t;const M=MT();if(!T.num||T.t-T.num.t0>.8||T.num.id!==k.id){T.num={id:k.id,n:0,t0:T.t}}T.num.n++;T.num.t0=T.t;const q=B.num.find(z=>z.mn===k.id);if(q){q.t='+'+T.num.n+' '+M.name(k.id);q.l=.9;q.y=p.y-84}else{E().addNum(p.x,p.y-84,'+'+T.num.n+' '+M.name(k.id),M.col(k.id));const z=B.num[B.num.length-1];if(z)z.mn=k.id}E().au.sfx(T.run>5?'orb':'coin')}}
    else if(!k.hm){k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;k.vz-=760*dt;if(k.z<0){k.z=0;k.vz*=-.4;k.vx*=.55;k.vy*=.55}if(solid(L,Math.floor(k.x/C),Math.floor(k.y/C))){k.x-=k.vx*dt;k.y-=k.vy*dt;k.vx*=-.4;k.vy*=-.4}}}
  T.pk=T.pk.filter(k=>k.x!=null)}

/* ---------- each frame ---------- */
function tick(dt){const B=E().B,T=B&&B.out;if(!T||!T.mine||T!==TR||B.ended||!T.L)return;const p=B.p,L=T.L;T.dt=dt;T.t+=dt;T.fade=Math.max(0,T.fade-dt*1.8);
  const px=p.x,py=p.y;const hit=collide(L,p,14,5);if(unstick(L,p,T.ok))collide(L,p,14,5);if(!solid(L,Math.floor(p.x/C),Math.floor(p.y/C)))T.ok=[p.x,p.y];
  if(!L.seen[ix(clamp(Math.floor(p.x/C),0,GW-1),clamp(Math.floor(p.y/C),0,GH-1))]){flood(L,Math.floor(p.x/C),Math.floor(p.y/C));dist(L);for(const k in L.strips)L.strips[k].ok=0;for(const k in L.floors)L.floors[k].ok=0}// blinked into a closed cave
  for(const e of B.live){if(e.boss){smash(T,B,e);continue}collide(L,e,Math.min(20,e.r*.8),0);unstick(L,e,null)}
  for(const b of B.eb)if(b.l>0){const x=Math.floor(b.x/C),y=Math.floor((b.y+18)/C);if(inG(x,y)&&L.t[ix(x,y)]!==0){b.l=0;E().puff(b.x,b.y,'#c8b89a',3)}}
  if(B.mvIn>.25)T.face=Math.atan2(B.mvY,B.mvX);
  // pools
  const ci=ix(clamp(Math.floor(p.x/C),0,GW-1),clamp(Math.floor(p.y/C),0,GH-1));if(L.pool[ci]){if(L.th.pool==='lava'){T.burn=(T.burn||0)+dt;p.slowT=Math.max(p.slowT||0,.1);if(T.burn>.4){T.burn=0;D().hurt(p.max*.05);E().puff(p.x,p.y-10,'#ff8a3a',5)}}else p.slowT=Math.max(p.slowT||0,.12)}
  // lamp oil
  T.oil=Math.max(0,T.oil-(L.camp&&hyp(p.x-L.fire.x,p.y-L.fire.y)<230?0:T.M.oil)*dt);if(T.oil<20&&!T.low){T.low=1;E().banner('','Your lamp is low. Find oil, or climb out.',2.4)}if(T.oil>30)T.low=0;
  if(T.oil<=0){T.dkT=(T.dkT||0)-dt;p.hp-=p.max*.014*dt;if(T.dkT<=0){T.dkT=7;E().banner('','The lamp is out. The dark is hurting you.',1.8)}if(p.hp<=0){p.hp=0;B.reason='The lamp went out';D().lose();return}}
  // caves wake up
  for(const k of L.packs){if(k.on)continue;if(!L.seen[ix(Math.floor(k.x/C),Math.floor(k.y/C))])continue;const d=hyp(p.x-k.x,p.y-k.y);if(d<330&&(d<150||los(L,p.x,p.y,k.x,k.y))){k.on=1;const cs=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(L.room[ix(x,y)]===k.room&&L.t[ix(x,y)]===0&&hyp((x+.5)*C-p.x,(y+.5)*C-p.y)>110)cs.push([x,y]);for(let i=0,m=k.n+BR(0,2);i<m;i++){const c=cs.length?cs[(Math.random()*cs.length)|0]:null;const f=OA().spawn(k.type,tierAt(T.l),c?(c[0]+.5)*C:k.x,c?(c[1]+.5)*C:k.y,.25+i*.12,false);if(f){const lt=BR(0,clamp((ref().tier-24)/20,0,1));f.dmg*=1+lt*1.3;f.hp*=1+lt*1.6;f.max=f.hp;k.ens.push(f)}}E().au.sfx('summon')}}
  bossTick(T,B);swingTick(T,B,dt);bitsTick(T,B,dt);
  for(const f of T.fall){f.t+=dt;if(f.t>=f.m&&!f.done){f.done=1;B.shake=Math.max(B.shake,.3);E().au.sfx('mBreak2');for(let k=0;k<7;k++)chip(T,f.x+rnd(-20,20),f.y-10,{ux:0,uy:0},1)}}T.fall=T.fall.filter(f=>!f.done);
  if(T.boom){for(const b of T.boom){b.t-=dt;if(Math.random()<.6)spark(T,b.x+rnd(-4,4),b.y-34,'#ffd070');if(b.t<=0)blast(T,B,b)}T.boom=T.boom.filter(b=>b.t>0)}
  if(L.hl)for(const i in L.hl){L.hl[i]-=dt;if(L.hl[i]<=0)delete L.hl[i]}
  // air moves toward the way down
  if(L.shaft&&!L.shaft.open&&(T.windT-=dt)<=0){T.windT=3.4;const f=toShaft(T);if(f!=null)for(let k=0;k<4;k++)T.wind.push({x:p.x+rnd(-50,50),y:p.y-20+rnd(-40,40),a:f+rnd(-.12,.12),t:-k*.14})}for(const w of T.wind)w.t+=dt;T.wind=T.wind.filter(w=>w.t<1.5);
  // what can be done here
  T.act=nearAct(T,p);T.tgt=T.sw?T.sw.c:aimCell(T,B.mvIn>.25?Math.atan2(B.mvY,B.mvX):T.face,1);if(!T.act&&T.tgt)T.act={k:'dig'};
  // leaning on a wall digs it (one thumb is enough), unless something is after him
  const mv=hyp(p.x-(T.px||p.x),p.y-(T.py||p.y));T.px=p.x;T.py=p.y;if(!T.sw&&B.mvIn>.55&&hit&&mv<150*dt&&!B.live.some(e=>hyp(e.x-p.x,e.y-p.y)<280&&los(L,p.x,p.y,e.x,e.y))){T.push+=dt;if(T.push>.16){const c=aimCell(T,Math.atan2(B.mvY,B.mvX),0);if(c)swing(T,c)}}else if(B.mvIn<.3||mv>200*dt)T.push=0;
  if(T.held&&!T.sw&&(!T.act||T.act.k==='dig')){const c=T.tgt;if(c)swing(T,c);else if(B.live.some(e=>hyp(e.x-p.x,e.y-p.y)<110))swing(T,null)}
  T.obj='Level '+T.l+' · '+L.th.n;hudTick(T,dt)}
(function(){const old=HK.tick;HK.tick=function(a,b,c){if(old)try{old(a,b,c)}catch(err){console.warn('hk tick',err)}try{tick(a)}catch(err){console.warn('mine tick',err)}}})();
function toShaft(T){const L=T.L,p=E().B.p;return Math.atan2(L.shaft.y-p.y,L.shaft.x-p.x)}

/* ---------- the one at the bottom ---------- */
function bossTick(T,B){const L=T.L,p=B.p;if(!L.den||T.bossDone)return;
  if(!T.boss){if(hyp(p.x-L.den.x,p.y-L.den.y)<330&&!B.boss){const q=B.q,t0=q.tier;q.tier=T.LB._t||t0;OA().spawnBoss(T.LB.id);q.tier=t0;const b=B.boss;if(b){b.x=L.den.x;b.y=L.den.y-30;T.boss=b;if(B.intro)B.intro.drops='Guards the deepest ore in the mine'}}return}
  // it shakes the roof loose while it fights
  if(T.boss.hp>0&&!B.intro&&(T.roof=(T.roof==null?5:T.roof)-T.dt)<=0){T.roof=BR(7,5);rockfall(T,B,BR(3,4),1)}
  if(T.boss.hp<=0){T.bossDone=1;const S=st(T.mid);S.boss++;S.day=dayKey();T.found.push(T.LB.name+' is dead');for(const id of ['o_adam','o_deep','o_diamond'])for(let k=0;k<(id==='o_adam'?6:2);k++)T.pk.push({id,x:T.boss.x+rnd(-30,30),y:T.boss.y+rnd(-20,20),z:30,vx:rnd(-160,160),vy:rnd(-120,120),vz:rnd(200,360),t:-1,r:0});lootDen(T);try{E().save()}catch(_){}
    setTimeout(()=>{const B2=E().B;if(B2&&B2.out===T&&!B2.ended)E().banner(T.LB.name+' is dead','Its hoard is yours, and the lift still works.',2.8)},2600)}}
function lootDen(T){const L=T.L;if(L.looted)return;L.looted=1;L.lift={x:L.den.x+70,y:L.den.y+10};L.deco.push({n:'winch',x:L.lift.x,y:L.lift.y});L.chests=(L.chests||[]).concat({x:L.den.x-40,y:L.den.y,open:T.boss?0:1,big:1})}
function smash(T,B,e){const L=T.L,R=e.r*.85,x0=Math.floor((e.x-R)/C),x1=Math.floor((e.x+R)/C),y0=Math.floor((e.y-R*.6)/C),y1=Math.floor((e.y+R*.5)/C);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!inG(x,y))continue;const i=ix(x,y);if((L.t[i]===1||L.t[i]===2)&&(e.pat==='lunge'||L.ob[i])){L.hp[i]=0;breakCell(T,i,{blast:1,ux:0,uy:0})}}collide(L,e,Math.min(30,R*.7),0)}

/* ---------- things to press ---------- */
const T0=()=>E().B.out.t;
function nearAct(T,p){const L=T.L;let b=null,bd=62;const ck=(o,k,m,x)=>{if(!o)return;const d=hyp(p.x-o.x,p.y-o.y)-(m||0);if(d<bd){bd=d;b=Object.assign({k,o},x)}};
  if(L.shaft&&L.shaft.open)ck(L.shaft,'down',8);if(!E().B.out.sw&&T0()-(E().B.out.digT||-9)>1.6){ck(L.up,'home',-12);ck(L.lift,'home',10);ck(L.anvil,'anvil',-4)}for(const c of L.chests||[])if(!c.open)ck(c,'chest',6);return b}
const ACT={dig:['Dig','Hold, or tap on the glint'],down:['Go down','One level deeper'],home:['Go home','Keep everything'],anvil:['Anvil','Make a better pick'],chest:['Open','']};
function doAct(T,a){const e=E(),B=e.B,L=T.L;if(B.ended)return;
  if(a.k==='down'){e.au.sfx('tele');goDown(T)}else if(a.k==='home')askHome(T);else if(a.k==='anvil')anvil(T);
  else if(a.k==='chest'){const c=a.o;c.open=1;e.au.sfx('chest');B.shake=.3;e.ring(c.x,c.y-16,'#ffd37a',110);const p=P(),g=Math.round((30+T.l*14)*(c.big?5:1)*(.8+Math.random()*.4));p.gold+=g;e.addNum(c.x,c.y-60,'+'+g+' coin','#ffd37a',1);T.found.push(g+' coin');const w=T.M.ores[T.l-1].map(x=>x[0]).sort((x,y)=>PL().ORE[y].hp-PL().ORE[x].hp),id=w[(Math.random()*Math.min(2,w.length))|0];for(let k=0;k<(c.big?10:5);k++)T.pk.push({id,x:c.x,y:c.y,z:20,vx:rnd(-90,90),vy:rnd(-30,110),vz:rnd(180,300),t:0,r:0});oilUp(T,20,c.x,c.y+24)}}
function goDown(T){const B=E().B;B.p.inv=1.2;load(T,Math.min(T.M.levels,T.l+1));hudTick(T,1)}
function home(){const T=TR,B=E().B;if(!T||!B||B.out!==T||B.ended)return;if(B.boss&&B.boss.hp>0){E().toast('Not while it is on you!');return}T.risk={};D().win()}
function askHome(T){const e=E(),B=e.B;if(B.boss&&B.boss.hp>0){e.toast('Not while it is on you!');return}B.paused=true;hudPause(1);release();if(!ov){ov=document.createElement('div');ov.id='mnAnv';document.body.appendChild(ov)}
  const ids=Object.keys(T.bag);ov.innerHTML=`<div class="olp gframe"><h3>Climb out?</h3>${ids.length?`<div class="mhaul">${ids.map(id=>`<span><img class="mic" src="${oreIc(id)}" alt="">${e.esc(MT().name(id))} ×${T.bag[id]}</span>`).join(' ')}</div>`:''}<p class="ihint">${ids.length?'You keep everything you carry.':'Your bag is still empty.'}</p><button class="btn p" id="mnGoH">Go home</button><button class="btn" id="mnStay">Keep digging</button></div>`;ov.className='';
  $('mnGoH').onclick=()=>{shut();home()};$('mnStay').onclick=()=>{e.au.sfx('ui');shut()}}
/* the anvil: one ore, one pick. Uses what is in the bag first, then what is at home */
function have(T,id){return (T.bag[id]|0)+MT().count(id)}
function spend(T,id,n){const a=Math.min(n,T.bag[id]|0);if(a){T.bag[id]-=a;if(!T.bag[id])delete T.bag[id];if(T.risk[id]){T.risk[id]=Math.max(0,T.risk[id]-a);if(!T.risk[id])delete T.risk[id]}}if(n-a>0)MT().take(id,n-a)}
let ov=null;
function anvil(T){const e=E(),B=e.B,t=pickT(),U=PL().PICKUP[t+1],M=MT();B.paused=true;hudPause(1);release();if(!ov){ov=document.createElement('div');ov.id='mnAnv';document.body.appendChild(ov)}
  const row=(id,n)=>`<div class="orow"><span><img class="mic" src="${oreIc(id)}" alt="">${e.esc(M.name(id))}</span><b class="${have(T,id)>=n?'':'red'}">${Math.min(999,have(T,id))} / ${n}</b></div>`;
  const ok=U&&have(T,U.ore)>=U.n&&have(T,'o_coal')>=U.coal,opens=U?Object.keys(PL().ORE).filter(id=>PL().ORE[id].tier===t+1&&T.M.ores.some(w=>w.some(x=>x[0]===id))):[];
  ov.innerHTML=`<div class="olp gframe"><h3>The anvil</h3><div class="mpk"><span><i style="${pickCss(t)}"></i>${PICKN[t]}</span>${U?`<em>›</em><span class="nw"><i style="${pickCss(t+1)}"></i>${PICKN[t+1]}</span>`:''}</div>
   ${U?row(U.ore,U.n)+row('o_coal',U.coal)+`<p class="ihint">Hits ${Math.round((PL().POW[t+1]/PL().POW[t]-1)*100)}% harder${opens.length?' and can break '+opens.map(id=>e.esc(M.name(id).toLowerCase())).join(', '):''}.</p>`:'<p class="ihint">There is no better pick than this one.</p>'}
   ${U?`<button class="btn p" id="mnAnvGo" ${ok?'':'disabled'}>Make the ${PICKN[t+1]}</button>`:''}<button class="btn" id="mnAnvX">${ok?'Not now':'Close'}</button></div>`;ov.className='';
  $('mnAnvX').onclick=()=>{e.au.sfx('ui');shut()};if($('mnAnvGo'))$('mnAnvGo').onclick=()=>{const p=P();if(!(have(T,U.ore)>=U.n&&have(T,'o_coal')>=U.coal))return;spend(T,U.ore,U.n);spend(T,'o_coal',U.coal);if(!p.ws||typeof p.ws!=='object')p.ws={};p.ws.pick=t+1;T.found.push(PICKN[t+1]);shut();e.au.sfx('anvil');B.shake=.5;for(let k=0;k<26;k++)spark(T,T.L.anvil.x,T.L.anvil.y-40,'#ffd070');e.ring(T.L.anvil.x,T.L.anvil.y-30,'#ffd37a',120);e.banner(PICKN[t+1],'Better rock breaks now.',2.6);hudBag(T);try{e.save()}catch(_){}}}
function shut(){if(ov)ov.className='hide';const B=E().B;if(B&&B.out){B.paused=false;hudPause(0)}}
const PKC={};function pickCss(t){if(!PKC[t]){const A=ASC.mineArt,q=A.P[t][2][4],im=img('pk',A.pk);if(!im)return '';const c=document.createElement('canvas');c.width=q[2];c.height=q[3];c.getContext('2d').drawImage(im,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);PKC[t]=c.toDataURL()}return "background-image:url('"+PKC[t]+"')"}

/* ---------- drawing (engine/14 hooks; outings.js keeps its own for the walking places) ---------- */
const chain=(n,fn)=>{const old=HK[n];HK[n]=function(){const B=E()&&E().B;if(B&&B.out&&B.out.mine){if(B.out.L)return fn.apply(null,arguments);return}if(old)return old.apply(null,arguments)}};
function view(k,m){const B=E().B,O=OA(),vw=O.W/k/2,vh=O.H/k/2;return [B.cam.x-vw-m,B.cam.y-vh-m,B.cam.x+vw+m,B.cam.y+vh+m]}
chain('outGround',(g,k)=>{const T=E().B.out,L=T.L,v=view(k,20);T.v=v;g.fillStyle='#06070a';g.fillRect(v[0]-60,v[1]-60,v[2]-v[0]+120,v[3]-v[1]+120);const S=CK*C;
  for(let cy=Math.max(0,Math.floor(v[1]/S));cy*S<Math.min(v[3],GH*C);cy++)for(let cx=Math.max(0,Math.floor(v[0]/S));cx*S<Math.min(v[2],GW*C);cx++){const c=floor(L,cx,cy);if(c)g.drawImage(c,cx*S,cy*S,S+.6,S+.6)}
  const vis=o=>{const i=ix(clamp(Math.floor(o.x/C),0,GW-1),clamp(Math.floor((o.y-2)/C),0,GH-1));return L.seen[i]&&o.x>v[0]-60&&o.x<v[2]+60&&o.y>v[1]-60&&o.y<v[3]+90};
  for(const f of L.flat)if(vis(f))spr(g,f.n,f.x,f.y,f.s||1,f.al);
  if(L.shaft&&L.shaft.open)spr(g,'shaft',L.shaft.x,L.shaft.y+4,1);
  const t=E().T;if(L.th.pool)for(let y=Math.max(0,Math.floor(v[1]/C));y<Math.min(GH,v[3]/C);y++)for(let x=Math.max(0,Math.floor(v[0]/C));x<Math.min(GW,v[2]/C);x++){const i=ix(x,y);if(!L.pool[i]||!L.seen[i])continue;const la=L.th.pool==='lava';ASC.wfx.t(g,'light_01',la?'#ff7a20':'#8fd0e0',(x+.5)*C+Math.sin(t*.8+x*2)*12,(y+.5)*C+Math.cos(t*.6+y)*5,la?110:70,la?80:26,0,la?.32+.1*Math.sin(t*2+x):.16)}});
chain('outEnts',(ents,inView,g)=>{const B=E().B,T=B.out,L=T.L,v=T.v||view(1,20),p=B.p;
  const r0=Math.max(0,Math.floor(v[1]/C)),r1=Math.min(GH-1,Math.floor((v[3]+H)/C)),c0=Math.max(0,Math.floor(v[0]/(CK*C))),c1=Math.min(Math.ceil(GW/CK)-1,Math.floor(v[2]/(CK*C)));
  for(let r=r0;r<=r1;r++)ents.push({x:0,y:(r+1)*C-1,p2d:()=>{for(let c=c0;c<=c1;c++){const s=strip(L,r,c);if(s)g.drawImage(s,c*CK*C-MG,r*C-H-MG,CK*C+2*MG,C+H+2*MG)}marks(g,T,r)}});
  for(let y=r0;y<=r1;y++)for(let x=Math.max(0,Math.floor(v[0]/C));x<=Math.min(GW-1,Math.floor(v[2]/C));x++){const o=L.ob[ix(x,y)];if(o&&L.seen[o.i])ents.push(o.e||(o.e={x:(x+.5)*C,y:(y+.8)*C,p2d:()=>drawOb(g,T,o)}))}
  for(const d of L.deco){const i=ix(clamp(Math.floor(d.x/C),0,GW-1),clamp(Math.floor(d.y/C),0,GH-1));if(!L.seen[i])continue;ents.push(d.e||(d.e={x:d.x,y:d.y+(d.big?0:6),p2d:()=>{const al=d.big&&p.y<d.y&&p.y>d.y-130&&Math.abs(p.x-d.x)<80?.4:1;spr(g,d.n,d.x,d.y,d.s,al);if(d.n==='fire'){const t=E().T,W=ASC.wfx;W.s(g,'wIcFlame1',W.at('wIcFlame1',t,1),d.x,d.y-24,38,{h:52})}if(d.lamp){spr(g,'lamp',d.x-26,d.y-64,1);spr(g,'lamp',d.x+26,d.y-64,1)}if(d.n==='frame'){spr(g,'lamp',d.x-56,d.y-62,1);spr(g,'lamp',d.x+56,d.y-62,1)}}}))}
  for(const c of L.chests||[]){const i=ix(clamp(Math.floor(c.x/C),0,GW-1),clamp(Math.floor(c.y/C),0,GH-1));if(L.seen[i])ents.push({x:c.x,y:c.y,p2d:()=>spr(g,c.open?'chesto':'chest',c.x,c.y,c.big?1.4:1)})}
  // the ladder up stands against the wall behind the way in
  ents.push({x:L.ladder.x,y:L.ladder.y-4,p2d:()=>spr(g,'railv',L.ladder.x,L.ladder.y-26,.95)});
  for(const c of T.ch)ents.push({x:c.x,y:c.y,p2d:()=>spr(g,c.n,c.x,c.y-c.z,c.s,Math.min(1,c.l*3),c.r||.01)});
  for(const k of T.pk)ents.push({x:k.x,y:k.y+(k.hm?60:0),p2d:()=>{if(!k.hm){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(k.x,k.y+4,7,3,0,0,TAU);g.fill()}spr(g,k.id+'_n',k.x,k.y-k.z+6,1.15)}})});
/* cracks and the blow's flash, on the row's own layer */
function marks(g,T,r){const L=T.L,A=ASC.mineArt,ck=img('ck',A.ck);for(let x=0;x<GW;x++){const i=ix(x,r);if(L.t[i]!==1||!L.seen||L.hp[i]>=L.mx[i])continue;const f=1-L.hp[i]/L.mx[i],n=clamp(Math.floor(f*5),0,4),X=x*C,Y=r*C-H;if(ck){g.save();g.globalAlpha=.9;g.drawImage(ck,n*96,0,96,96,X+2,Y+2,C-4,C-4);if(!wall(L,x,r+1))g.drawImage(ck,n*96,0,96,96,X+2,Y+C-2,C-4,H);g.restore()}
    const h=L.hl&&L.hl[i];if(h)ASC.wfx.t(g,'light_01','#ffe8c0',X+C/2,Y+C/2+8,C*2.1,C*1.9,0,h*4.2)}
  const c=T.tgt;if(c&&c.y===r&&!T.sw&&T.act&&T.act.k==='dig'&&L.t[c.i]===1){const al=.4+.25*Math.sin(E().T*6);g.save();g.beginPath();topPath(g,L,c.x,c.y);g.strokeStyle='rgba(255,214,130,'+al+')';g.lineWidth=2.4;g.stroke();g.restore()}}
function drawOb(g,T,o){const L=T.L,X=(o.x+.5)*C,Y=(o.y+.8)*C,k=L.th.k,h=L.hl&&L.hl[o.i],sx=h?Math.sin(h*90)*3:0;g.fillStyle='rgba(0,0,0,.34)';g.beginPath();g.ellipse(X,Y-2,o.big?46:24,o.big?16:9,0,0,TAU);g.fill();
  const n=o.k==='boulder'?'boulder_'+k+o.v:o.k==='stalag'?'stalag_'+k+(o.v&1):o.k==='lode'?o.ore+(o.big?'_big':'_big'):o.k==='cart'?'cartfull':o.k==='cover'?'shaft0':o.k;const s=o.k==='lode'?(o.big?1.05:.62):o.k==='cart'?.86:o.k==='stalag'?.95:o.s;
  if(o.k==='cover')spr(g,n,X+sx,(o.y+.5)*C+4,1);else spr(g,n,X+sx,Y,s);
  if(L.hp[o.i]<L.mx[o.i]){const ck=img('ck',ASC.mineArt.ck),f=1-L.hp[o.i]/L.mx[o.i],hh=Math.min(50,sprH(n,s)+8);if(ck&&/boulder|lode/.test(o.k)){g.save();g.globalAlpha=.75;g.drawImage(ck,clamp(Math.floor(f*5),0,4)*96,0,96,96,X-24,Y-hh,48,hh);g.restore()}}if(h)ASC.wfx.t(g,'light_01','#ffe8c0',X,Y-20,90,80,0,h*4);
  const c=T.tgt;if(c&&c.i===o.i&&!T.sw)ASC.wfx.ring(g,X,Y-2,30,12,'#ffd682',.5+.2*Math.sin(E().T*6))}
chain('outLights',Ls=>{const B=E().B,T=B.out,L=T.L,t=E().T,p=B.p,o=T.oil/100;if(Ls[0]){Ls[0][2]*=(.62+.5*Math.min(1,o*1.6))*(1+(o<.2?.05*Math.sin(t*17):0));Ls[0][3]=o<=0?.75:1}
  const see=(x,y)=>L.seen[ix(clamp(Math.floor(x/C),0,GW-1),clamp(Math.floor(y/C),0,GH-1))];
  for(const l of L.lights)Ls.push([l[0],l[1],l[2]*(1+.04*Math.sin(t*9+l[0])),l[3],l[4]]);if(L.l===1)Ls.push([L.ladder.x,L.ladder.y-50,170,.9,'#fff0d0']);if(T.boss&&T.boss.hp>0)Ls.push([T.boss.x,T.boss.y-50,250,.95,'#ffc890']);if(L.fire)Ls.push([L.fire.x,L.fire.y-20,230*(1+.06*Math.sin(t*11)),1,'#ff9a4a']);
  if(L.shaft&&(L.shaft.open||see(L.shaft.x,L.shaft.y)))Ls.push([L.shaft.x,L.shaft.y,L.shaft.open?120:80,.5,'#cfe0ff']);for(const c of L.chests||[])if(!c.open&&see(c.x,c.y))Ls.push([c.x,c.y-12,80,.5,'#ffd37a']);
  // ore glints from the dark: close by, and through a little rock
  const gx=Math.floor(p.x/C),gy=Math.floor(p.y/C);let n=0;for(let y=Math.max(0,gy-8);y<=Math.min(GH-1,gy+8)&&n<46;y++)for(let x=Math.max(0,gx-7);x<=Math.min(GW-1,gx+7);x++){const i=ix(x,y),ob=L.ob[i];const id=ob?(L.seen[i]?ob.ore:null):L.ore[i];if(id&&(ob||L.d[i]<=2)){n++;Ls.push([(x+.5)*C,(y+.4)*C-(ob?14:H*.6),ob&&ob.big?80:PL().CRYSTAL[id]?56:40,PL().CRYSTAL[id]?.6:.34,MT().M[id]&&GL[id]||'#ffffff'])}
    if(L.pool[i]&&L.seen[i]&&L.th.pool==='lava'&&(x+y)%2===0)Ls.push([(x+.5)*C,(y+.5)*C,95,.7,'#ff7a2a'])}
  for(const b of T.boom||[])Ls.push([b.x,b.y-20,120+60*Math.sin(t*30),.9,'#ff9a4a'])});
const GL={o_copper:'#ff9a5a',o_tin:'#d0dcdc',o_coal:'#7a7a86',o_iron:'#e08a68',o_silver:'#e8f0ff',o_gold:'#ffc840',o_brass:'#e8c860',o_prism:'#6ae8cc',o_diamond:'#d8f0ff',o_cinder:'#ff6a20',o_mythril:'#7aa8ff',o_zephyr:'#c0f8dc',o_rime:'#a8d4ff',o_bloom:'#ff8abc',o_star:'#b09aff',o_storm:'#6a86ff',o_adam:'#5ad098',o_drown:'#3aa0c0',o_deep:'#c070ff',o_heart:'#ff4a60',o_unkept:'#8fe9ff'};
chain('outTop',g=>{const B=E().B,T=B.out,L=T.L,t=E().T,W=ASC.wfx,p=B.p,gx=Math.floor(p.x/C),gy=Math.floor(p.y/C);
  for(let y=Math.max(0,gy-8);y<=Math.min(GH-1,gy+8);y++)for(let x=Math.max(0,gx-7);x<=Math.min(GW-1,gx+7);x++){const i=ix(x,y),ob=L.ob[i],id=ob?(L.seen[i]?ob.ore:null):L.ore[i];if(!id||(!ob&&L.d[i]>2))continue;const ph=(t*.55+(x*7+y*13)%10/10)%1;if(ph<.28){const a=Math.sin(ph/.28*Math.PI);W.t(g,'star_06',GL[id]||'#fff',(x+.3+((x*3+y)%5)*.1)*C,(y+.3+((x+y*3)%4)*.1)*C-(ob?20:H*.8),20*a+6,20*a+6,ph*3,a)}}
  for(const w of T.wind)if(w.t>0){const f=w.t/1.5,d=f*150;W.t(g,'trace_06','#e8dcc0',w.x+Math.cos(w.a)*d,w.y+Math.sin(w.a)*d,8,64,w.a+1.5708,.4*Math.sin(f*Math.PI))}
  // the glint that asks for a true swing
  const s=T.sw;if(s&&s.hit&&!s.cue&&s.t/s.L<.98){const f=(s.t/s.L-HITF)/(1-HITF),x=p.x+Math.cos(s.a)*46,y=p.y-30+Math.sin(s.a)*34;W.t(g,'star_06','#ffe6a0',x,y,44*(1-f)+10,44*(1-f)+10,f*2,.95*(1-f*.6))}
  for(const f of T.fall){const q=f.t/f.m;if(q<0)continue;spr(g,'boulder_'+L.th.k+'0',f.x,f.y-520*(1-q*q)+4,.8,1,q*5)}
  for(const b of T.boom||[]){spr(g,'keg',b.x,b.y,1+(b.t<.4?.12*Math.sin(t*50):0));W.t(g,'star_06','#ffd070',b.x,b.y-38,26,26,t*9,1)}
  if(L.shaft&&L.shaft.open)W.t(g,'light_03','#bcd4ff',L.shaft.x,L.shaft.y-30,80,130,0,.2+.06*Math.sin(t*2));});
chain('outScreen',(g,W,Hh)=>{const T=E().B.out;if(T.fade>0){g.fillStyle='rgba(3,4,7,'+Math.min(1,T.fade*1.3)+')';g.fillRect(0,0,W,Hh)}
  if(T.oil<20){const a=(20-T.oil)/20*.55,gr=g.createRadialGradient(W/2,Hh/2,Math.min(W,Hh)*.22,W/2,Hh/2,Math.max(W,Hh)*.62);gr.addColorStop(0,'rgba(2,2,5,0)');gr.addColorStop(1,'rgba(2,2,5,'+a+')');g.fillStyle=gr;g.fillRect(0,0,W,Hh)}});

/* ---------- HUD ---------- */
let hud=null;
function hudEl(){if(hud)return hud;hud=document.createElement('div');hud.id='mnHud';hud.className='hide';
  hud.innerHTML='<div id="mnOil"><i id="mnLmp"></i><div class="obar"><i id="mnOilF"></i></div><b>Lamp</b></div><div id="mnBag"></div><canvas id="mnMap" width="120" height="136" aria-label="Map of this level"></canvas><button id="mnAct"><i id="mnActI"></i><span id="mnActT">Dig</span><small id="mnActS"></small></button><button id="mnHome" class="hide"><span>Go home</span><small>Keep everything</small></button>';
  document.body.appendChild(hud);const b=$('mnAct');b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();b.classList.add('dn');press()});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,e=>{e.preventDefault();b.classList.remove('dn');release()}));b.addEventListener('contextmenu',e=>e.preventDefault());
  $('mnHome').addEventListener('click',e=>{e.stopPropagation();if(TR)askHome(TR)});$('mnMap').addEventListener('click',e=>{e.stopPropagation();$('mnMap').classList.toggle('big')});
  addEventListener('keydown',e=>{if(!TR||e.repeat)return;if(/^[eEfF]$/.test(e.key))press()});addEventListener('keyup',e=>{if(TR&&/^[eEfF]$/.test(e.key))release()});return hud}
function hudOn(on){hudEl().classList.toggle('hide',!on);document.body.classList.toggle('outing',!!on);document.body.classList.toggle('mining',!!on);if(!on){document.documentElement.style.setProperty('--bossh','0px');document.body.classList.remove('mcalm');if(ov)ov.className='hide'}$('mnMap').classList.remove('big');if(on){lastA='';lastB='';$('mnActI').style.cssText=pickCss(pickT());hudBag(TR)}}
function hudPause(on){if(hud)hud.classList.toggle('paused',!!on)}
let lastA='',lastB='',ht=0;
function hudBag(T){if(!hud||!T)return;const ids=Object.keys(T.bag).sort((a,b)=>(b===T.last)-(a===T.last)||PL().ORE[b].hp-PL().ORE[a].hp),k=ids.map(i=>i+T.bag[i]).join();if(k===lastB)return;lastB=k;$('mnBag').innerHTML=ids.slice(0,6).map(id=>`<span class="${id===T.last?'on':''}"><img src="${oreIc(id)}" alt="${E().esc(MT().name(id))}">${T.bag[id]}</span>`).join('')+(ids.length>6?`<span>+${ids.length-6}</span>`:'')}
function hudTick(T,dt){const a=T.act,k=a?a.k:'none',L=T.L;if(k!==lastA){lastA=k;const b=$('mnAct');b.className=k==='none'?'off':k;const A=ACT[k]||['Dig','Stand by a wall'];$('mnActT').textContent=A[0];$('mnActS').textContent=A[1];$('mnActI').style.cssText=pickCss(pickT());$('mnHome').classList.toggle('hide',k!=='down')}
  // the boss's bar pushes the lamp and the bag down
  {const v=E().B.boss?1:0;if(v!==T.bh){T.bh=v;document.documentElement.style.setProperty('--bossh',v*(innerWidth>innerHeight?52:64)+'px')}}
  // nothing awake near him: the spell buttons step aside and Dig takes the thumb's place
  const B=E().B,p=B.p,calm=!B.boss&&!B.live.some(e=>hyp(e.x-p.x,e.y-p.y)<520)&&!B.en.some(e=>e.spawnT>0);T.calmT=calm?(T.calmT||0)+dt:0;const c=T.calmT>.9||(calm&&T.t<1);if(c!==T.calm){T.calm=c;T.noMotes=c;document.body.classList.toggle('mcalm',c)}
  if((ht++)%5)return;const f=$('mnOilF');f.style.width=T.oil.toFixed(1)+'%';$('mnOil').classList.toggle('low',T.oil<20);drawMap(T)}
function drawMap(T){const c=$('mnMap'),x=c.getContext('2d'),L=T.L,s=4,p=E().B.p;x.clearRect(0,0,c.width,c.height);x.fillStyle='rgba(8,10,14,.86)';x.fillRect(0,0,c.width,c.height);
  for(let y=0;y<GH;y++)for(let u=0;u<GW;u++){const i=ix(u,y);if(!wall(L,u,y)){x.fillStyle=L.pool[i]?(L.th.pool==='lava'?'#c8501a':'#3a7088'):'#8a7a5e';x.fillRect(u*s,y*s,s,s);const o=L.ob[i];if(o&&o.ore){x.fillStyle=GL[o.ore];x.fillRect(u*s,y*s,s,s)}}else if(L.ore[i]&&L.d[i]<=1){x.fillStyle=GL[L.ore[i]];x.fillRect(u*s+1,y*s+1,2,2)}}
  const dot=(o,col,r)=>{x.fillStyle=col;x.beginPath();x.arc(o.x/C*s,o.y/C*s,r,0,TAU);x.fill()};dot(L.up,'#ffcf7a',2.6);if(L.shaft&&L.seen[ix(L.shaft.cx,L.shaft.cy)])dot(L.shaft,'#cfe0ff',3.2);if(L.den&&!T.bossDone&&L.seen[ix(Math.floor(L.den.x/C),Math.floor(L.den.y/C))])dot(L.den,'#e5605a',3.4);dot(p,'#8fe9ff',2.8)}

/* ---------- the way in: the map of places, and the hill in the Greywood ---------- */
let from={};
function node(sel){let h='';for(const id in PL().MINES){const M=PL().MINES[id];h+=`<button class="onode${sel==='mine:'+id?' on':''}" data-op="mine:${id}" style="left:50%;top:86%"><i style="--oi:${MT().icon(MT().icOf('o_copper'))}"></i><span>${E().esc(M.n)}</span></button>`}return h}
function card(sel){const id=(sel||'').split(':')[1],M=PL().MINES[id];if(!M||!init())return '';const S=st(id),es=E().esc,t=pickT(),cs=S.camps.slice().sort((a,b)=>a-b);if(cs.indexOf(from[id])<0)from[id]=cs[cs.length-1];
  const ores=[];M.ores.forEach((w,i)=>w.forEach(a=>{if(!ores.some(o=>o[0]===a[0]))ores.push([a[0],i+1])}));
  return `<div class="oplace gframe"><h3><i class="mpi" style="${pickCss(t)}"></i>${es(M.n)}</h3><p class="wd-dim">${es(M.sub)}</p><div class="mores">${ores.map(([o,l])=>{const f=MT().found(o)||l<=S.best;return `<span class="${f?'':'no'}" title="${f?es(MT().name(o)):'Not found yet'}">${f?`<img src="${oreIc(o)}" alt="${es(MT().name(o))}">`:'?'}</span>`}).join('')}</div>
   <div class="orow"><span>Deepest</span><b>${S.best?'Level '+S.best+' of '+M.levels:'Not yet'}</b></div><div class="orow"><span>Your pick</span><b>${PICKN[t]}</b></div>
   ${cs.length>1?`<div class="osec">Start at</div><div class="mst">${cs.map(l=>`<button class="btn${from[id]===l?' p':''}" data-mfrom="${id}:${l}">${l===1?'The mouth':'Camp, level '+l}</button>`).join('')}</div>`:''}</div><div class="obtns one"><button class="btn p" data-mgo="${id}">Walk in</button></div>`}
function bind(el,again){el.querySelectorAll('[data-mfrom]').forEach(b=>b.addEventListener('click',()=>{const [i,l]=b.dataset.mfrom.split(':');from[i]=+l;E().au.sfx('ui');again()}));el.querySelectorAll('[data-mgo]').forEach(b=>b.addEventListener('click',()=>{E().au.sfx('ui');E().closeSheet();start(b.dataset.mgo,{lvl:from[b.dataset.mgo]||1})}))}
/* materials.js's detail card: where the mines have this ore */
function where(id){const o=[];for(const k in PL().MINES){const M=PL().MINES[k],l=M.ores.findIndex(w=>w.some(a=>a[0]===id));if(l>=0)o.push(M.n+', from level '+(l+1))}return o.join(' · ')}

/* the pit head, drawn in the Greywood (outings.js) */
function mouth(g,x,y){if(!art())return;for(const [n,a,b,s] of [['boulder_a0',-96,-34,1.1],['boulder_a2',92,-40,1.05]])spr(g,n,x+a,y+b,s);spr(g,'shaft',x,y,1.12);spr(g,'frame',x,y+6,1);spr(g,'lamp',x-56,y-56,1);spr(g,'lamp',x+56,y-56,1);spr(g,'cart',x+118,y+34,.8);spr(g,'boulder_a1',x-112,y+22,.9);const t=E().T;ASC.wfx.t(g,'light_01','#ffb34a',x-56,y-62,80,80,0,.4);ASC.wfx.t(g,'light_01','#ffb34a',x+56,y-62,80,80,0,.4+.05*Math.sin(t*9))}
ASC.mine={mouth,start,trip:()=>TR,S:id=>st(id||'deepcut'),init,ready,node,card,bind,where,carry(h){CARRY=h||''},home,down(){if(TR)goDown(TR)},press,release,gen,C,GW,GH,
  go(x,y){const B=E().B;if(!B)return;B.p.x=x;B.p.y=y;B.cam.x=x;B.cam.y=y-30},dig(){const T=TR;if(!T||T.sw)return false;const c=aimCell(T,null,1);if(c){swing(T,c);return true}return false},hitCell:(i,p)=>TR&&hitCell(TR,i,p||99),act(){if(TR&&TR.act&&TR.act.k!=='dig')doAct(TR,TR.act)},
  ores:()=>{const L=TR&&TR.L;if(!L)return [];const o=[];for(let i=0;i<GW*GH;i++)if(L.ore[i])o.push([L.ore[i],i%GW,(i/GW)|0,L.d[i]]);return o},dbg:{flow,los,collide,solid,wall,blast:(x,y)=>blast(TR,E().B,{x,y}),rockfall:()=>rockfall(TR,E().B),load:l=>load(TR,l),anvil:()=>anvil(TR),shut}};
})();
