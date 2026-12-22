/* Puzzles, place searches and quiet side jobs (Dec 21, 2026).
   Z asked for things to do that are not fights. Every story chapter now has one puzzle just before its first fight,
   and every other chapter has a search of the place just after that fight. The hub has a "Quiet work" board with
   three calm jobs a day (fishing and puzzles). All pictures are game-icons.net icons (CC BY 3.0, ASC.PZI, pz-icons.js).
   Hooks: engine/09 run() calls hk('pzPre') before a story battle; engine/10 sceneBattle calls hk('pzPost') after a win.
   Bots: ASC.pz.solve() finishes the open puzzle with its own moves, ASC.pz.skip() skips it. <html data-pz="kind">
   is set while one is open. ?pz=off or localStorage measured.pzoff=1 turns story puzzles off. */
(function(){
'use strict';
const A=window.ASC=window.ASC||{};const HK=A.hk=A.hk||{};const I=A.PZI||{};
let E=null;const eng=()=>E||(E=A.eng);
const PC={};const ip=n=>PC[n]||(PC[n]=new Path2D(I[n]||'M0 0'));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-clamp(t,0,1),3);const eb=t=>{t=clamp(t,0,1);const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
function rng(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const ri=(r,n)=>Math.floor(r()*n);const pick=(r,a)=>a[ri(r,a.length)];
function shuf(r,a){for(let i=a.length-1;i>0;i--){const j=ri(r,i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const now=()=>performance.now()/1000;
const off=()=>{try{return /[?&]pz=off/.test(location.search)||localStorage.getItem('measured.pzoff')==='1'}catch(e){return false}};

/* ---------- drawing helpers (icons are game-icons.net paths in a 512 box) ---------- */
function icon(g,n,x,y,sz,fill,o){o=o||{};g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.sx)g.scale(o.sx,1);const k=sz/512;g.scale(k,k);g.translate(-256,-256);
  if(o.alpha!=null)g.globalAlpha*=o.alpha;if(o.glow){g.shadowColor=o.glow;g.shadowBlur=(o.gb||18)/k}g.fillStyle=fill;g.fill(ip(n));
  if(o.line){g.shadowBlur=0;g.lineWidth=o.lw/k||6/k;g.strokeStyle=o.line;g.stroke(ip(n))}g.restore()}
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* tiles: dark ink inside the gold frame from the screen skin (js/ui-gilt.js, JellyCat CC0); lit tiles glow warm */
function tileBg(g,x,y,w,h,hl){const U=A.ui,b=Math.max(3,Math.min(w,h)*.09);rr(g,x+1,y+1,w-2,h-2,Math.min(w,h)*.12);const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,hl?'rgba(255,214,120,.30)':'rgba(40,48,64,.9)');gr.addColorStop(1,hl?'rgba(255,190,80,.14)':'rgba(10,13,19,.92)');g.fillStyle=gr;g.fill();
  if(U&&U.frame){g.save();g.globalAlpha=hl?1:.55;const ok=U.frame(g,x+1,y+1,w-2,h-2,b);g.restore();if(ok)return}
  g.strokeStyle=hl?'rgba(255,214,120,.8)':'rgba(210,190,150,.2)';g.lineWidth=hl?2:1;g.stroke()}
function txt(g,s,x,y,sz,col,o){o=o||{};g.save();g.font=(o.w||700)+' '+sz+'px "Barlow Condensed",system-ui,sans-serif';g.textAlign=o.al||'center';g.textBaseline='middle';if(o.sh){g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=4}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function hintRing(g,x,y,r,t){const p=.5+.5*Math.sin(t*7);g.save();g.strokeStyle=`rgba(143,233,255,${.45+.5*p})`;g.lineWidth=3;g.setLineDash([6,5]);g.lineDashOffset=-t*30;g.beginPath();g.arc(x,y,r*(1+.08*p),0,6.283);g.stroke();g.restore()}
function sparkBurst(g,x,y,age,col,n){if(age>.7)return;const k=eo(age/.7);g.save();g.globalAlpha=1-k;g.fillStyle=col;for(let i=0;i<(n||10);i++){const a=i/(n||10)*6.283+age;const d=6+k*40;g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,2.6*(1-k)+.6,0,6.283);g.fill()}g.restore()}

/* ---------- where a chapter is: the background picks the kind of puzzle ---------- */
const SETS={
  water:{bg:'sewer kbculvert docks basin harbourdusk floodcamp shoresharbour saltmerelow swamp deep pressin pressout whitesails',k:['drain','mirror','lamps']},
  dark:{bg:'mine shaft seam void hollow rootway flowerheart flowerstem iceline kbunder kacellar lampzero unlitcamp hush',k:['mirror','lamps','memory']},
  street:{bg:'city hub rooftop ironrow calder court kell forest arena pit',k:['lamps','lock','memory']},
  vault:{bg:'office archive p2archive charter countingroom tithe tithepost wall siegewall kagate ironship blackship',k:['lock','scale','memory']},
  weigh:{bg:'weighhouse scaletower hall examhall kaclass kbproving kaboard kayard kapens kbstair room clinic market',k:['scale','memory','lock']}};
const BG2S={};for(const s in SETS)for(const b of SETS[s].bg.split(' '))BG2S[b]=s;
const setOf=bg=>BG2S[bg]||'street';
/* the first chapters teach each kind once, then mix */
const OPEN=['lamps','memory','scale','lock','lamps','drain','scale','memory','lock','mirror','drain','lamps','memory','scale'];
const UNLOCK={lamps:0,memory:1,scale:2,lock:3,drain:5,mirror:9};
function kindFor(i,bg){if(i<OPEN.length)return OPEN[i];const s=SETS[setOf(bg)].k.filter(k=>UNLOCK[k]<=i);const p1=kindFor.last[i-1],p2=kindFor.last[i-2];
  let k=s.find(k=>k!==p1&&k!==p2)||s.find(k=>k!==p1)||s[0];const r=rng(i*7919+13)();if(r<.22){const all=Object.keys(UNLOCK).filter(x=>x!==p1&&x!==p2);k=all[Math.floor(r/.22*all.length)]||k}return k}
kindFor.last={};
function kindAt(i,bg){for(let j=Math.max(0,i-2);j<i;j++)if(!kindFor.last[j]){const c=eng().CHAP[j];kindFor.last[j]=kindFor(j,firstBg(c))}const k=kindFor(i,bg);kindFor.last[i]=k;return k}
function firstBg(c){let bg='room';for(const s of (c&&c.steps)||[]){if(s&&!Array.isArray(s)&&s.bg)bg=s.bg;if(s&&s.battle)break}return bg}
/* difficulty from 0 to 1: grows with the chapter and with Ren's power */
function lvlFor(i){const e=eng(),n=Math.max(2,e.CHAP.length),P=e.P;return clamp(.72*Math.pow(i/(n-1),.85)+.28*clamp(((P&&P.tier)||0)/8,0,1),0,1)}

/* ---------- words (simple English) ---------- */
const TX={
  lamps:{t:'Light the way',d:{water:'The tunnel lamps are dead.',dark:'It is too dark to go on.',street:'The street lamps are out.',vault:'The lamps in here are dark.',weigh:'The room lamps are out.'},
    h:'Tap a lamp. Your mote flips it and the lamps next to it. Light them all.'},
  memory:{t:'Mark the stones',d:{water:'Old marks are cut into the wet stone.',dark:'Marks glow in the dark rock.',street:'A door is sealed with marked stones.',vault:'The seal has marked stones on it.',weigh:'Marked stones sit on the table.'},
    h:'Watch the stones light up. Then tap them in the same order.'},
  scale:{t:'Weigh it true',d:{water:'A sluice scale holds the gate shut.',dark:'An old scale holds the way shut.',street:'A weigh post blocks the gate.',vault:'The door opens on a true weight.',weigh:'The scale must be level.'},
    h:'Tap weights to put them on the right pan. Make the scale level.',h2:'Tap a weight again to move it to the left pan, then back to the tray.'},
  lock:{t:'Pick the lock',d:{water:'The grate has a wheel lock.',dark:'A rusty wheel lock bars the way.',street:'The gate has a wheel lock.',vault:'The door has a wheel lock.',weigh:'The cabinet has a wheel lock.'},
    h:'Tap a wheel to turn it. Set every wheel to 1.',h2:'Wheels joined by a gear turn together.'},
  drain:{t:'Clear the drain',d:{water:'The water is too high to pass.',dark:'Water floods the way ahead.',street:'The street is flooded.',vault:'Water fills the lower room.',weigh:'The floor is under water.'},
    h:'Tap pipes to turn them. Make the water run from the valve to the drain.'},
  mirror:{t:'Bounce the mote',d:{water:'A crystal opens the sluice.',dark:'A dead crystal holds the door.',street:'A crystal lamp works the gate.',vault:'A crystal works the lock.',weigh:'A crystal works the door.'},
    h:'Tap mirrors to turn them. Bounce your mote into the crystal.'},
  search:{t:'Search the place',d:{water:'Things wash up down here.',dark:'Something glints in the dark.',street:'People drop things here.',vault:'Someone left things behind.',weigh:'There may be something left here.'},
    h:'Tap to look around with your light. Tap a glint to pick it up.'},
  fish:{t:'Fishing',d:{water:'',dark:'',street:'',vault:'',weigh:''},h:'Hold to lift the net. Keep the fish inside it until the bar is full.'},
  gather:{t:'Gathering',d:{water:'',dark:'',street:'',vault:'',weigh:''},h:'Tap when the light is in the green. The bright middle gets more. Five strikes.'}};

/* ---------- the kinds ---------- */
const K={};
/* LAMPS: lights out. The scramble taps are kept, so the rest of that set is always a real answer (and the hint). */
K.lamps={make(r,l){const n=l<.12?3:l<.45?4:5;let st;do{st={n,on:new Array(n*n).fill(1),sol:new Set(),fx:[]};const k=clamp(2+Math.round(l*7)+ri(r,2),2,n*n-2);const cs=shuf(r,[...Array(n*n).keys()]).slice(0,k);for(const c of cs){this.flip(st,c);st.sol.add(c)}}while(st.on.every(v=>v));st.start=st.on.slice();st.s0=new Set(st.sol);return st},
  flip(st,c){const n=st.n,x=c%n,y=(c/n)|0;for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<n&&Y<n)st.on[Y*n+X]^=1}},
  geo(st,S){const n=st.n,sz=Math.min(S.w,S.h*.86)/n,ox=(S.w-sz*n)/2,oy=(S.h*.86-sz*n)/2;return{n,sz,ox,oy}},
  tap(st,S,x,y){const q=this.geo(st,S),cx=Math.floor((x-q.ox)/q.sz),cy=Math.floor((y-q.oy)/q.sz);if(cx<0||cy<0||cx>=q.n||cy>=q.n)return false;const c=cy*q.n+cx;this.flip(st,c);if(st.sol.has(c))st.sol.delete(c);else st.sol.add(c);st.fx.push({c,t:now()});A.eng.au.sfx('mote');return true},
  done:st=>st.on.every(v=>v),hint:st=>[...st.sol][0],reset(st){st.on=st.start.slice();st.sol=new Set(st.s0)},auto:st=>[...st.sol].map(c=>({cell:c})),
  tapCell(st,S,c){const q=this.geo(st,S);return this.tap(st,S,q.ox+(c%q.n+.5)*q.sz,q.oy+(((c/q.n)|0)+.5)*q.sz)},
  draw(st,g,S,t){const q=this.geo(st,S);const rx=S.w/2,ry=S.h*.97;
    for(let c=0;c<q.n*q.n;c++){const x=q.ox+(c%q.n)*q.sz,y=q.oy+((c/q.n)|0)*q.sz,on=st.on[c];tileBg(g,x,y,q.sz,q.sz,false);
      const fl=on?1+.04*Math.sin(t*9+c*1.7):1;if(on){const gr=g.createRadialGradient(x+q.sz/2,y+q.sz/2,0,x+q.sz/2,y+q.sz/2,q.sz*.55);gr.addColorStop(0,'rgba(255,200,110,.45)');gr.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=gr;g.fillRect(x,y,q.sz,q.sz)}
      icon(g,'lamp',x+q.sz/2,y+q.sz/2,q.sz*.7*fl,on?'#ffd37a':'#4a5160',on?{glow:'#ffb347',gb:22}:{line:'rgba(0,0,0,.5)',lw:2});
      if(S.hl===c)hintRing(g,x+q.sz/2,y+q.sz/2,q.sz*.46,t)}
    for(const f of st.fx){const a=t-f.t;const x=q.ox+(f.c%q.n+.5)*q.sz,y=q.oy+(((f.c/q.n)|0)+.5)*q.sz;
      if(a<.16){const k=eo(a/.16);icon(g,'mote',lerp(rx,x,k),lerp(ry,y,k),q.sz*.32,'#bff3ff',{glow:'#8fe9ff'})}else{const b=a-.16;if(b<.5){g.save();g.globalAlpha=1-b/.5;g.strokeStyle='#bff3ff';g.lineWidth=3;g.beginPath();g.arc(x,y,q.sz*(.2+b*1.6),0,6.283);g.stroke();g.restore()}sparkBurst(g,x,y,b,'#ffe39a',8)}}
    st.fx=st.fx.filter(f=>t-f.t<1);icon(g,'mote',rx,ry-4,Math.min(30,S.h*.07),'#bff3ff',{glow:'#8fe9ff',alpha:.85+.15*Math.sin(t*5)})}};

/* MEMORY: the stones light up in order, you tap them back. A mistake just plays it again. */
const RUNES=[['rune','#8fe9ff'],['star','#ffd37a'],['eye','#ff9a7a'],['gem','#7fe8a0'],['compass','#c9a7ff'],['cog','#f0b0d0']];
K.memory={make(r,l){const m=l<.3?4:l<.65?5:6,L=3+Math.round(l*4);const seq=[];while(seq.length<L){const v=ri(r,m);if(v!==seq[seq.length-1])seq.push(v)}return{m,seq,pos:0,ph:'show',t0:now()+.6,lit:-1,lt:0,bad:0,sp:Math.max(.38,.62-l*.24)}},
  geo(st,S){const cx=S.w/2,cy=S.h*.47,R=Math.min(S.w,S.h)*.33,sz=Math.min(S.w,S.h)*.2;return{cx,cy,R,sz,p:i=>{const a=-Math.PI/2+i/st.m*6.283;return[cx+Math.cos(a)*R,cy+Math.sin(a)*R]}}},
  step(st,t){if(st.ph!=='show')return;const k=(t-st.t0)/st.sp;if(k<0){st.lit=-1;return}const i=Math.floor(k);if(i>=st.seq.length){st.ph='in';st.lit=-1;st.pos=0;return}const f=k-i;const v=f<.72?st.seq[i]:-1;if(v!==st.lit&&v>=0)A.eng.au.sfx('select');st.lit=v},
  tap(st,S,x,y){if(st.ph!=='in')return false;const q=this.geo(st,S);let best=-1,bd=1e9;for(let i=0;i<st.m;i++){const [px,py]=q.p(i),d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=i}}if(bd>q.sz*.8)return false;return this.press(st,best)},
  press(st,i){st.lit=i;st.lt=now();if(st.seq[st.pos]===i){st.pos++;A.eng.au.sfx('page');if(st.pos>=st.seq.length)st.ph='ok';return true}
    st.bad=now();A.eng.au.sfx('deny');st.ph='show';st.t0=now()+1;st.pos=0;return true},
  done:st=>st.ph==='ok',hint:st=>st.ph==='in'?st.seq[st.pos]:null,reset(st){st.ph='show';st.t0=now()+.4;st.pos=0},
  auto(st){return st.seq.map((v,i)=>({fn:()=>{if(i===0){st.ph='in';st.pos=0}this.press(st,v)}}))},
  draw(st,g,S,t){this.step(st,t);const q=this.geo(st,S);const shake=t-st.bad<.4?Math.sin(t*60)*6*(1-(t-st.bad)/.4):0;
    g.save();g.translate(shake,0);g.strokeStyle='rgba(210,190,150,.18)';g.lineWidth=2;g.beginPath();g.arc(q.cx,q.cy,q.R,0,6.283);g.stroke();
    for(let i=0;i<st.m;i++){const [x,y]=q.p(i);const [n,col]=RUNES[i];const lit=(st.lit===i&&(st.ph==='show'||t-st.lt<.3));const k=lit?1.12:1;
      rr(g,x-q.sz*.5,y-q.sz*.5,q.sz,q.sz,q.sz*.22);g.fillStyle=lit?'rgba(255,255,255,.16)':'rgba(255,255,255,.05)';g.fill();g.strokeStyle=lit?col:'rgba(210,190,150,.25)';g.lineWidth=lit?3:1.5;g.stroke();
      icon(g,n,x,y,q.sz*.72*k,lit?col:'#596070',lit?{glow:col,gb:26}:{});if(S.hl===i)hintRing(g,x,y,q.sz*.62,t)}
    const L=st.seq.length;for(let i=0;i<L;i++){const x=q.cx+(i-(L-1)/2)*16,y=q.cy;g.fillStyle=i<st.pos||st.ph==='ok'?'#ffd37a':'rgba(255,255,255,.18)';g.beginPath();g.arc(x,y,5,0,6.283);g.fill()}
    txt(g,st.ph==='show'?'Watch':st.ph==='in'?'Your turn':'',q.cx,q.cy+22,15,'#ece6da');g.restore()}};

/* SCALE: an item of weight W sits on the left pan. Put weights on the right pan (later, on either pan) to level it. */
K.scale={make(r,l){const k=4+Math.round(l*3),hi=4+Math.round(l*16),two=l>.45;let st;
    for(let tries=0;tries<200;tries++){const w=[];for(let i=0;i<k;i++)w.push(1+ri(r,hi));const sol=w.map(()=>0);const idx=shuf(r,[...Array(k).keys()]);const nR=2+ri(r,Math.max(1,k-3));for(let j=0;j<nR;j++)sol[idx[j]]=1;if(two&&k-nR>=2&&r()<.8)sol[idx[nR]]=2;
      const W=w.reduce((s,v,i)=>s+(sol[i]===1?v:sol[i]===2?-v:0),0);if(W<2)continue;st={w,sol,W,pos:w.map(()=>0),two,ang:0,tap:[]};break}
    return st},
  sums(st){let L=st.W,R=0;st.w.forEach((v,i)=>{if(st.pos[i]===1)R+=v;if(st.pos[i]===2)L+=v});return[L,R]},
  geo(st,S){const sz=Math.min(S.w*.86,S.h*.62),cx=S.w/2,top=S.h*.04;const ty=S.h*.86,ts=Math.min(S.w/(st.w.length+.6),S.h*.17);return{sz,cx,top,ty,ts,px:cx,py:top+sz*146/512,k:sz/512}},
  slot(st,q,i){if(st.pos[i]===0){const n=st.w.length;return[q.cx+(i-(n-1)/2)*q.ts,q.ty,q.ts*.8]}
    const side=st.pos[i]===1?1:-1;const same=st.w.map((_,j)=>j).filter(j=>st.pos[j]===st.pos[i]);const m=same.indexOf(i),cnt=same.length+(side<0?1:0),mi=m+(side<0?1:0);
    const lx=(side>0?410:102)-256,ly=318-146;const ca=Math.cos(st.ang),sa=Math.sin(st.ang);const bx=q.px+(lx*ca-ly*sa)*q.k,by=q.py+(lx*sa+ly*ca)*q.k;const s=q.ts*.52;
    return[bx+(mi-(cnt-1)/2)*s*.78,by-s*.32-(mi%2)*s*.16,s]},
  tap(st,S,x,y){const q=this.geo(st,S);for(let i=st.w.length-1;i>=0;i--){const [sx,sy,s]=this.slot(st,q,i);if(Math.abs(x-sx)<s*.55&&Math.abs(y-sy)<s*.55){this.move(st,i);return true}}return false},
  move(st,i){st.pos[i]=(st.pos[i]+1)%(st.two?3:2);st.tap.push({i,t:now()});A.eng.au.sfx('kthud')},
  done(st){const [L,R]=this.sums(st);return L===R&&Math.abs(st.ang)<.02},
  hint(st){const i=st.pos.findIndex((p,i)=>p!==st.sol[i]);return i<0?null:i},reset(st){st.pos=st.w.map(()=>0)},
  auto(st){const a=[];st.w.forEach((_,i)=>{let p=st.pos[i];while(p!==st.sol[i]){a.push({fn:()=>this.move(st,i)});p=(p+1)%(st.two?3:2)}});return a},
  draw(st,g,S,t,dt){const q=this.geo(st,S);const [L,R]=this.sums(st);const want=clamp((R-L)/Math.max(6,st.W),-1,1)*.2;st.ang=lerp(st.ang,want,1-Math.exp(-dt*6));if(Math.abs(st.ang-want)<.002)st.ang=want;
    st.tap=st.tap.filter(e=>t-e.t<.5);const lev=L===R;const col=lev?'#ffd37a':'#c9c1b0';
    // the stand stays still, the beam and pans tilt around the pivot (clip the icon into two parts)
    const X=v=>q.cx+(v-256)*q.k,Y=v=>q.top+v*q.k;const stand=()=>{g.rect(X(0),Y(360),q.k*512,q.k*152);g.rect(X(206),Y(216),q.k*100,q.k*144)};
    g.save();g.beginPath();stand();g.clip();icon(g,'scales',q.cx,q.top+q.sz/2,q.sz,col,lev?{glow:'#ffb347'}:{});g.restore();
    g.save();g.beginPath();g.rect(0,0,S.w,S.h);stand();g.clip('evenodd');g.translate(q.px,q.py);g.rotate(st.ang);g.translate(-q.px,-q.py);icon(g,'scales',q.cx,q.top+q.sz/2,q.sz,col,lev?{glow:'#ffb347'}:{});g.restore();
    // the thing being weighed
    const lx=102-256,ly=318-146,ca=Math.cos(st.ang),sa=Math.sin(st.ang);const bx=q.px+(lx*ca-ly*sa)*q.k,by=q.py+(lx*sa+ly*ca)*q.k;const s=q.ts*.62;const left=st.pos.filter(p=>p===2).length;
    const ox=bx-(left?s*.42:0);icon(g,'lchest',ox,by-s*.42,s,'#b98a4a',{line:'rgba(0,0,0,.55)',lw:2});txt(g,String(st.W),ox,by-s*.38,s*.42,'#fff',{sh:1});
    txt(g,L+'  :  '+R,q.cx,q.py-q.k*20-8,Math.max(14,q.sz*.06),lev?'#ffd37a':'#ece6da',{sh:1});
    for(let i=0;i<st.w.length;i++){const [x,y,s]=this.slot(st,q,i);const tp=st.tap.filter(e=>e.i===i).pop();const k=tp?1+.25*Math.max(0,1-(t-tp.t)/.25):1;
      if(st.pos[i]===0)tileBg(g,x-s*.6,y-s*.6,s*1.2,s*1.2,false);icon(g,'weight',x,y,s*k,st.pos[i]?'#d9dde6':'#9aa2b0',{line:'rgba(0,0,0,.6)',lw:2});const bx2=x+s*.36,by2=y-s*.36,br=Math.max(9,s*.26);g.beginPath();g.arc(bx2,by2,br,0,6.283);g.fillStyle='#2a2420';g.fill();g.strokeStyle='#ffd37a';g.lineWidth=1.5;g.stroke();txt(g,String(st.w[i]),bx2,by2+1,br*1.15,'#ffd37a');if(S.hl===i)hintRing(g,x,y,s*.75,t)}
    txt(g,'TRAY',q.cx,q.ty-q.ts*.62,11,'rgba(236,230,218,.45)')}};

/* LOCK: wheels must all show 1. Later, some wheels turn a neighbour too. Taps add up, so undoing the scramble always works. */
K.lock={make(r,l){const m=l<.2?3:l<.55?4:l<.8?5:6,p=l<.3?4:l<.6?6:8;const ln=[];for(let j=0;j<m;j++){const a=[];if(l>.22&&j<m-1&&r()<.35+l*.4)a.push(j+1);if(l>.6&&j>0&&r()<.3)a.push(j-1);ln.push(a)}
    if(l>.22&&ln.every(a=>!a.length)){const j=ri(r,m-1);ln[j].push(j+1)}
    let st;for(;;){st={m,p,ln,v:new Array(m).fill(0),need:new Array(m).fill(0),fx:[],open:0};for(let j=0;j<m;j++){const s=ri(r,p);for(let k=0;k<s;k++)this.turn(st,j,true);st.need[j]=(p-s)%p}if(st.v.filter(x=>x).length>=Math.min(2,m))break}
    st.v0=st.v.slice();st.n0=st.need.slice();return st},
  turn(st,j,quiet){for(const w of [j,...st.ln[j]]){st.v[w]=(st.v[w]+1)%st.p;if(!quiet)st.fx.push({w,t:now()})}if(!quiet){st.need[j]=(st.need[j]-1+st.p)%st.p;A.eng.au.sfx('select')}},
  geo(st,S){const top=S.h*.25,h=S.h*.62,cw=Math.min(S.w/(st.m+.4),h*.62);return{top,h,cw,x:j=>S.w/2+(j-(st.m-1)/2)*cw}},
  tap(st,S,x,y){const q=this.geo(st,S);if(y<q.top-10||y>q.top+q.h+10)return false;const j=Math.round((x-S.w/2)/q.cw+(st.m-1)/2);if(j<0||j>=st.m)return false;this.turn(st,j);return true},
  done:st=>st.v.every(v=>v===0),hint:st=>{const j=st.need.findIndex(v=>v>0);return j<0?null:j},reset(st){st.v=st.v0.slice();st.need=st.n0.slice()},
  auto(st){const a=[];st.need.forEach((n,j)=>{for(let k=0;k<n;k++)a.push({fn:()=>this.turn(st,j)})});return a},
  draw(st,g,S,t){const q=this.geo(st,S);const ok=this.done(st);if(ok&&!st.open)st.open=t;st.fx=st.fx.filter(f=>t-f.t<.5);
    const ls=Math.min(S.h*.2,S.w*.24),jump=st.open?eb((t-st.open)/.5)*-10:0;icon(g,st.open?'unlock':'lock',S.w/2,S.h*.11+jump,ls,ok?'#ffd37a':'#b9b2a4',ok?{glow:'#ffb347'}:{line:'rgba(0,0,0,.5)',lw:2});
    for(let j=0;j<st.m;j++){const x=q.x(j),w=q.cw*.78;const tw=st.fx.filter(f=>f.w===j).pop();const roll=tw?1-eo((t-tw.t)/.22):0;
      g.save();rr(g,x-w/2,q.top,w,q.h,w*.3);const gr=g.createLinearGradient(x-w/2,0,x+w/2,0);gr.addColorStop(0,'#1b1d22');gr.addColorStop(.5,'#3a3d46');gr.addColorStop(1,'#1b1d22');g.fillStyle=gr;g.fill();g.strokeStyle=st.v[j]===0?'rgba(255,211,122,.7)':'rgba(210,190,150,.25)';g.lineWidth=2;g.stroke();g.clip();
      const cy=q.top+q.h/2,step=q.h*.3;for(let d=-2;d<=2;d++){const val=(st.v[j]-d+st.p*4)%st.p;const y=cy+(d-roll)*step;const a=1-Math.min(1,Math.abs(d-roll)/2.2);txt(g,String(val+1),x,y,q.h*.2,val===0?`rgba(255,211,122,${a})`:`rgba(236,230,218,${a})`,{sh:1})}
      g.restore();g.strokeStyle='rgba(255,211,122,.55)';g.lineWidth=2;g.strokeRect(x-w/2-3,cy-step*.42,w+6,step*.84);
      if(S.hl===j)hintRing(g,x,cy,w*.7,t)}
    for(let j=0;j<st.m;j++)for(const w of st.ln[j]){const x=(q.x(j)+q.x(w))/2,y=q.top+q.h+q.cw*.22+(w<j?q.cw*.28:0);const sp=st.fx.some(f=>f.w===w&&t-f.t<.3);icon(g,'cog',x,y,q.cw*.3,sp?'#ffd37a':'#7d8494',{rot:t*(sp?6:.6)*(w<j?-1:1)});txt(g,w>j?'→':'←',x,y,q.cw*.18,'#1a1c22')}}};

/* DRAIN: turn the pipe tiles so water runs from the valve (left) to the drain (right). */
const N=1,EA=2,SO=4,WE=8,DV=[[0,-1,N,SO],[1,0,EA,WE],[0,1,SO,N],[-1,0,WE,EA]];
const rot=m=>((m<<1)|(m>>3))&15;
K.drain={make(r,l){const n=l<.15?3:l<.4?4:l<.75?5:6;let st;
    for(;;){const r0=ri(r,n),r1=ri(r,n);const path=[];const seen=new Set();
      const dfs=(x,y)=>{path.push([x,y]);seen.add(y*n+x);if(x===n-1&&y===r1&&path.length>=n+Math.round(l*n))return true;for(const [dx,dy] of shuf(r,[[1,0],[0,1],[0,-1],[-1,0]])){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=n||Y>=n||seen.has(Y*n+X))continue;if(dfs(X,Y))return true}path.pop();return false};
      if(!dfs(0,r0))continue;const sol=new Array(n*n).fill(0),on=new Set();
      path.forEach(([x,y],i)=>{let m=0;const pv=i?path[i-1]:[x-1,y],nx=i<path.length-1?path[i+1]:[x+1,y];for(const [px,py] of [pv,nx]){const d=DV.find(d=>d[0]===px-x&&d[1]===py-y);m|=d[2]}sol[y*n+x]=m;on.add(y*n+x)});
      const decoy=l<.5?[5,10,3,6,12,9]:[5,3,6,7,11,13,14,9];for(let c=0;c<n*n;c++)if(!on.has(c))sol[c]=pick(r,decoy);
      const cur=sol.map(m=>{let v=m;for(let k=ri(r,4);k>0;k--)v=rot(v);return v});st={n,r0,r1,sol,cur,path:[...on],spin:{},flow:new Set()};st.c0=cur.slice();this.flowOf(st);if(!this.done(st))break}
    return st},
  flowOf(st){const n=st.n,f=new Set();const q=[];const s=st.r0*n;if(st.cur[s]&WE){f.add(s);q.push(s)}while(q.length){const c=q.shift(),x=c%n,y=(c/n)|0;for(const [dx,dy,b,o] of DV){if(!(st.cur[c]&b))continue;const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=n||Y>=n)continue;const d=Y*n+X;if(f.has(d)||!(st.cur[d]&o))continue;f.add(d);q.push(d)}}st.flow=f;return f},
  geo(st,S){const n=st.n,sz=Math.min(S.w/(n+1.3),S.h*.92/n),ox=(S.w-sz*n)/2,oy=(S.h-sz*n)/2;return{n,sz,ox,oy}},
  spin(st,c){st.cur[c]=rot(st.cur[c]);st.spin[c]=now();this.flowOf(st);A.eng.au.sfx('kthud')},
  tap(st,S,x,y){const q=this.geo(st,S),cx=Math.floor((x-q.ox)/q.sz),cy=Math.floor((y-q.oy)/q.sz);if(cx<0||cy<0||cx>=q.n||cy>=q.n)return false;this.spin(st,cy*q.n+cx);return true},
  done(st){const e=st.r1*st.n+st.n-1;return st.flow.has(e)&&!!(st.cur[e]&EA)},
  good:(st,c)=>st.cur[c]===st.sol[c],
  hint(st){const c=st.path.find(c=>!this.good(st,c));return c==null?null:c},reset(st){st.cur=st.c0.slice();this.flowOf(st)},
  auto(st){const a=[];for(const c of st.path){let v=st.cur[c],k=0;while(v!==st.sol[c]&&k<4){a.push({fn:()=>this.spin(st,c)});v=rot(v);k++}}return a},
  draw(st,g,S,t){const q=this.geo(st,S);
    for(let c=0;c<q.n*q.n;c++){const x=q.ox+(c%q.n)*q.sz,y=q.oy+((c/q.n)|0)*q.sz,cx=x+q.sz/2,cy=y+q.sz/2;tileBg(g,x,y,q.sz,q.sz,false);
      const sp=st.spin[c]?eo((t-st.spin[c])/.16):1;const ang=(sp-1)*Math.PI/2;g.save();g.translate(cx,cy);g.rotate(ang);
      const wet=st.flow.has(c);for(const pass of [0,1,2]){g.lineCap='round';g.lineWidth=q.sz*(pass===0?.34:pass===1?.24:.08);g.strokeStyle=pass===0?'#14161a':pass===1?(wet?'#2f8fb0':'#4a4540'):(wet?'rgba(200,245,255,.85)':'rgba(255,255,255,.08)');
        if(pass===2&&wet){g.setLineDash([q.sz*.12,q.sz*.16]);g.lineDashOffset=-t*q.sz*.9}else g.setLineDash([]);
        g.beginPath();for(const [dx,dy,b] of DV)if(st.cur[c]&b){g.moveTo(0,0);g.lineTo(dx*q.sz/2,dy*q.sz/2)}g.stroke()}
      g.setLineDash([]);g.fillStyle=wet?'#2f8fb0':'#4a4540';g.beginPath();g.arc(0,0,q.sz*.12,0,6.283);g.fill();g.restore();if(S.hl===c)hintRing(g,cx,cy,q.sz*.48,t)}
    const vy=q.oy+(st.r0+.5)*q.sz,dy=q.oy+(st.r1+.5)*q.sz;icon(g,'valve',q.ox-q.sz*.42,vy,q.sz*.7,'#b9b2a4',{rot:-Math.PI/2});
    const ok=this.done(st);icon(g,ok?'wave':'drop',q.ox+q.n*q.sz+q.sz*.38,dy,q.sz*.6,ok?'#8fe9ff':'#5a7b88',ok?{glow:'#8fe9ff'}:{})}};

/* MIRROR: Ren's mote flies in from the left. Turn the mirrors so it bounces into the crystal. */
const DIRS={1:[0,-1],2:[1,0],4:[0,1],8:[-1,0]};
function refl(m,d){if(m==='/')return{2:1,1:2,8:4,4:8}[d];return{2:4,4:2,8:1,1:8}[d]}
K.mirror={make(r,l){const n=l<.3?4:l<.65?5:6,turns=1+Math.round(l*3);let st;
    for(let tries=0;tries<500;tries++){const r0=ri(r,n);let x=0,y=r0,d=2;const seen=new Set([y*n+x]);const mir={};let tc=0,len=1;let ok=false;
      for(let s=0;s<n*n;s++){const canTurn=!(x===0&&y===r0);if(canTurn&&tc<turns&&r()<.45){const nd=pick(r,d===2||d===8?[1,4]:[2,8]);const [dx,dy]=DIRS[nd];const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<n&&Y<n&&!seen.has(Y*n+X)){mir[y*n+x]=refl('/',d)===nd?'/':'\\';d=nd;tc++}}
        const [dx,dy]=DIRS[d];const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=n||Y>=n||seen.has(Y*n+X))break;x=X;y=Y;seen.add(y*n+x);len++;if(tc>=turns&&len>=n&&r()<.35){ok=true;break}}
      if(!ok||mir[y*n+x])continue;const tgt=y*n+x;const sol=Object.assign({},mir);const all=Object.keys(mir).map(Number);
      const free=shuf(r,[...Array(n*n).keys()].filter(c=>!seen.has(c)));for(const c of free.slice(0,Math.round(l*4)))sol[c]=pick(r,['/','\\']),all.push(c);
      const cur={};for(const c of all)cur[c]=r()<.5?'/':'\\';st={n,r0,tgt,sol,cur,path:Object.keys(mir).map(Number),spin:{}};st.c0=Object.assign({},cur);this.trace(st);if(!st.hit)break}
    return st},
  trace(st){const n=st.n;let x=-1,y=st.r0,d=2;const pts=[[x,y]];st.hit=false;for(let s=0;s<n*n*4;s++){const [dx,dy]=DIRS[d];x+=dx;y+=dy;if(x<0||y<0||x>=n||y>=n){pts.push([x,y]);break}const c=y*n+x;pts.push([x,y]);if(c===st.tgt){st.hit=true;break}if(st.cur[c])d=refl(st.cur[c],d)}st.pts=pts},
  geo(st,S){const n=st.n,sz=Math.min(S.w/(n+1.2),S.h*.92/n),ox=(S.w-sz*n)/2+sz*.2,oy=(S.h-sz*n)/2;return{n,sz,ox,oy}},
  flip(st,c){st.cur[c]=st.cur[c]==='/'?'\\':'/';st.spin[c]=now();this.trace(st);A.eng.au.sfx('blink')},
  tap(st,S,x,y){const q=this.geo(st,S),cx=Math.floor((x-q.ox)/q.sz),cy=Math.floor((y-q.oy)/q.sz);if(cx<0||cy<0||cx>=q.n||cy>=q.n)return false;const c=cy*q.n+cx;if(!st.cur[c])return false;this.flip(st,c);return true},
  done:st=>st.hit,hint(st){const c=st.path.find(c=>st.cur[c]!==st.sol[c]);return c==null?null:c},reset(st){st.cur=Object.assign({},st.c0);this.trace(st)},
  auto(st){return st.path.filter(c=>st.cur[c]!==st.sol[c]).map(c=>({fn:()=>this.flip(st,c)}))},
  draw(st,g,S,t){const q=this.geo(st,S),P=(x,y)=>[q.ox+(x+.5)*q.sz,q.oy+(y+.5)*q.sz];
    for(let c=0;c<q.n*q.n;c++){const x=q.ox+(c%q.n)*q.sz,y=q.oy+((c/q.n)|0)*q.sz;tileBg(g,x,y,q.sz,q.sz,false)}
    const [tx,ty]=P(st.tgt%q.n,(st.tgt/q.n)|0);icon(g,'orb',tx,ty,q.sz*.66,st.hit?'#bff3ff':'#55606e',st.hit?{glow:'#8fe9ff',gb:30}:{line:'rgba(0,0,0,.5)',lw:2});
    // the mote's beam
    g.save();g.lineCap='round';g.lineJoin='round';const pts=st.pts.map(([x,y])=>P(x,y));pts[0][0]=q.ox-q.sz*.45;
    for(const [w,c] of [[q.sz*.22,'rgba(143,233,255,.18)'],[q.sz*.09,'rgba(143,233,255,.7)'],[q.sz*.035,'#ffffff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}
    let tot=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
    for(let k=0;k<6;k++){let s=((t*q.sz*3+k*tot/6)%tot);for(let i=1;i<pts.length;i++){if(s<=seg[i-1]){const f=s/seg[i-1];g.fillStyle='#fff';g.beginPath();g.arc(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f),q.sz*.045,0,6.283);g.fill();break}s-=seg[i-1]}}g.restore();
    for(const c in st.cur){const x=+c%q.n,y=(+c/q.n)|0;const [cx,cy]=P(x,y);const sp=st.spin[c]?eo((t-st.spin[c])/.18):1;const a=(st.cur[c]==='/'?1:-1)*Math.PI/4;const prev=-a;const ang=lerp(prev,a,sp);
      icon(g,'mirror',cx,cy,q.sz*.95,'#dfe8f4',{rot:ang,line:'rgba(0,0,0,.7)',lw:2,sx:.6,glow:'rgba(143,233,255,.5)',gb:8});if(S.hl===+c)hintRing(g,cx,cy,q.sz*.48,t)}
    icon(g,'mote',q.ox-q.sz*.45,q.oy+(st.r0+.5)*q.sz,q.sz*.5,'#bff3ff',{glow:'#8fe9ff',alpha:.85+.15*Math.sin(t*6)})}};

/* SEARCH: the scene is dark; tap to move your light and tap glints to pick things up. One may be a side way to a hidden stash. */
const FINDS=[['coins','#ffd37a','coin'],['pearl','#bfe9ff','pearl'],['dust','#c9a7ff','dust'],['potion','#ff8a8a','potion'],['chest','#d9a86a','cache'],['door','#9fd7a0','door']];
K.search={make(r,l){const n=3+Math.round(l*2);const kinds=['coins','pearl','dust'];if(r()<.6)kinds.push('potion');if(r()<.35+l*.3)kinds.push('chest');kinds.push('door');shuf(r,kinds);const ks=kinds.slice(0,n);if(!ks.includes('door')&&r()<.5)ks[ri(r,n)]='door';
    const pts=[];while(pts.length<ks.length+1){const x=.1+r()*.8,y=.12+r()*.72;if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y)>.2))pts.push([x,y])}
    const gl=ks.map((k,i)=>({k,x:pts[i][0],y:pts[i][1],got:0,hid:0}));if(ks.includes('door'))gl.push({k:pick(r,['chest','coins','pearl']),x:pts[ks.length][0],y:pts[ks.length][1],got:0,hid:1});
    return{gl,lx:.5,ly:.5,tx:.5,ty:.5,fx:[]}},
  rad:S=>Math.min(S.w,S.h)*.26,
  tap(st,S,x,y){st.tx=x/S.w;st.ty=y/S.h;const R=Math.min(S.w,S.h)*.1;for(const o of st.gl){if(o.got||o.hid)continue;if(Math.hypot(o.x*S.w-x,o.y*S.h-y)<R){this.take(st,o);return true}}return true},
  take(st,o){o.got=now();A.eng.au.sfx(o.k==='door'?'open':o.k==='chest'?'chest':'coin');if(o.k==='door')for(const h of st.gl)if(h.hid)h.hid=0;st.fx.push(o)},
  done:st=>st.gl.every(o=>o.got),found:st=>st.gl.filter(o=>o.got).length,hint(st){const i=st.gl.findIndex(o=>!o.got&&!o.hid);return i<0?null:i},reset(){},
  auto(st){return st.gl.map(o=>({fn:()=>{if(!o.got){o.hid=0;this.take(st,o)}}}))},
  draw(st,g,S,t,dt){st.lx=lerp(st.lx,st.tx,1-Math.exp(-dt*9));st.ly=lerp(st.ly,st.ty,1-Math.exp(-dt*9));const lx=st.lx*S.w,ly=st.ly*S.h,R=this.rad(S);
    g.save();g.fillStyle='rgba(4,5,8,.8)';g.fillRect(0,0,S.w,S.h);g.globalCompositeOperation='destination-out';const gr=g.createRadialGradient(lx,ly,R*.2,lx,ly,R);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(lx,ly,R,0,6.283);g.fill();g.restore();
    const sz=Math.min(S.w,S.h)*.1;
    st.gl.forEach((o,i)=>{if(o.hid)return;const x=o.x*S.w,y=o.y*S.h;if(!o.got){const near=clamp(1-(Math.hypot(x-lx,y-ly)-R*.5)/R,0,1);const tw=.55+.45*Math.sin(t*4+i*2.1);icon(g,'sparkle',x,y,sz*(.55+.15*tw),'#fff4c8',{glow:'#ffd37a',alpha:.18+near*.82*tw});if(S.hl===i)hintRing(g,x,y,sz*.7,t)}
      else{const a=t-o.got;const f=FINDS.find(f=>f[0]===o.k);if(a<1.1){const k=eb(a/.4),up=eo(a/1.1);icon(g,o.k==='chest'?'chest':o.k,x,y-up*sz*.8,sz*k,f[1],{glow:f[1],alpha:1-clamp((a-.7)/.4,0,1)});sparkBurst(g,x,y,a,f[1],12)}}});
    icon(g,'glass',lx+R*.55,ly+R*.55,sz*.5,'rgba(236,230,218,.5)')}};

/* FISH (quiet work only): hold to lift the net, keep the fish inside it. */
K.fish={make(r,l){const big=r()<.25+l*.25,H2=A.home,sp=H2?H2.pickFish(null,big):null;if(sp)H2.fishArt(sp.id);
    return{y:.6,v:0,fy:.5,ft:.5,fv:0,next:0,p:.3,big,hold:0,catch:0,sp,kg:sp?sp.kg:(1+r()*4+l*3).toFixed(1),agil:.7+l*.9,r}},
  geo:S=>{const h=S.h*.86,w=Math.min(S.w*.22,70);return{x:S.w/2-w*.6,top:S.h*.07,h,w}},
  press(st,v){st.hold=v},tap(){return false},
  step(st,dt,t){if(st.catch)return;const zone=st.big?.2:.26;st.v+=(st.hold?-2.6:2.2)*dt;st.v=clamp(st.v,-1.4,1.6);st.y+=st.v*dt;if(st.y<zone/2){st.y=zone/2;st.v=0}if(st.y>1-zone/2){st.y=1-zone/2;st.v*=-.3}
    if(t>st.next){st.ft=.1+st.r()*.8;st.next=t+(.5+st.r()*1.2)/st.agil}st.fv+=(st.ft-st.fy)*dt*6*st.agil;st.fv*=Math.pow(.15,dt);st.fy=clamp(st.fy+st.fv*dt,.05,.95);
    const inn=Math.abs(st.fy-st.y)<zone/2;st.p=clamp(st.p+(inn?.28:-.2)*dt,0,1);if(st.p>=1){st.catch=t;A.eng.au.sfx('victory')}if(st.p<=0){st.p=.3;st.lost=t;A.eng.au.sfx('deny')}},
  done:st=>!!st.catch,hint:()=>null,reset(st){st.p=.3},auto(st){return[{fn:()=>{st.p=1;st.catch=now()}}]},
  draw(st,g,S,t,dt){this.step(st,dt,t);const q=this.geo(S);const zone=st.big?.2:.26;
    rr(g,q.x,q.top,q.w,q.h,q.w*.3);const gr=g.createLinearGradient(0,q.top,0,q.top+q.h);gr.addColorStop(0,'#173546');gr.addColorStop(1,'#08141c');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(210,190,150,.35)';g.lineWidth=2;g.stroke();
    icon(g,'wave',q.x+q.w/2,q.top+q.w*.3,q.w*.7,'rgba(143,233,255,.25)');
    const zy=q.top+st.y*q.h;rr(g,q.x+3,zy-zone*q.h/2,q.w-6,zone*q.h,8);const inn=Math.abs(st.fy-st.y)<zone/2;g.fillStyle=inn?'rgba(127,232,160,.35)':'rgba(255,255,255,.14)';g.fill();g.strokeStyle=inn?'#7fe8a0':'rgba(255,255,255,.4)';g.stroke();
    const fy=q.top+st.fy*q.h;icon(g,st.big?'bigfish':'fish',q.x+q.w/2+Math.sin(t*5)*3,fy,q.w*.82,st.big?'#ffb37a':'#8fe9ff',{rot:Math.sin(t*3)*.2,glow:st.catch?'#ffd37a':null});
    const bx=q.x+q.w+18,bw=12;rr(g,bx,q.top,bw,q.h,6);g.fillStyle='rgba(255,255,255,.08)';g.fill();rr(g,bx,q.top+q.h*(1-st.p),bw,q.h*st.p,6);g.fillStyle=st.p>.6?'#7fe8a0':st.p>.3?'#ffd37a':'#e5605a';g.fill();
    icon(g,'rod',q.x-q.w*.55,q.top+q.w*.4,q.w*.9,'#b9a07a',{rot:-.3});
    if(st.lost&&t-st.lost<1)txt(g,'It slipped. Keep going.',S.w/2,S.h*.96,14,'#e5605a',{sh:1});
    if(st.catch){const a=t-st.catch,art=st.sp&&A.home.fishArt(st.sp.id),sz=Math.min(S.w,S.h)*.45*eb(a/.5);
      if(art&&art.ready){const w=sz*art.c.width/64;g.save();g.shadowColor=st.sp.glim?'#8fe9ff':'#ffd37a';g.shadowBlur=st.sp.glim?32:18;g.imageSmoothingQuality='high';g.drawImage(art.c,S.w/2-w/2,S.h*.45-sz/2,w,sz);g.restore()}
      else icon(g,st.big?'bigfish':'fish',S.w/2,S.h*.45,sz,st.big?'#ffb37a':'#8fe9ff',{glow:'#ffd37a'});
      txt(g,(st.sp?(st.sp.glim?'Glimmer ':'')+st.sp.n+' · ':'')+st.kg+' kg',S.w/2,S.h*.72,22,st.sp&&st.sp.glim?'#8fe9ff':'#ffd37a',{sh:1})}}};
/* GATHER (quiet work): the light swings along the bar; tap while it is in the green. Five strikes, no failing. home.js picks the spot. */
K.gather={make(r,l){const spot=A.home.gatherSpot(ri(r,1e6));return{spot,i:0,n:5,pos:0,dir:1,sp:.62+l*.45,zc:.3+r()*.4,zw:.26,hits:0,perf:0,fx:[],sh:-9,r}},
  tap(st){if(st.i>=st.n)return false;const d=Math.abs(st.pos-st.zc),k=d<=st.zw*.17?2:d<=st.zw/2?1:0;const t=now();
    if(k){st.hits++;if(k===2)st.perf++;st.sh=t;A.eng.au.sfx(k===2?'unlock':'ui')}else A.eng.au.sfx('deny');st.fx.push({t,k,x:st.pos});st.i++;
    st.zc=.18+st.r()*.64;st.sp*=1.07;return true},
  done:st=>st.i>=st.n,hint:()=>null,reset(st){st.i=0;st.hits=0;st.perf=0;st.fx=[]},
  auto(st){return Array.from({length:st.n-st.i},()=>({fn:()=>{st.pos=st.zc;K.gather.tap(st)}}))},
  draw(st,g,S,t,dt){if(st.i<st.n){st.pos+=st.dir*st.sp*(dt||0);if(st.pos>1){st.pos=1;st.dir=-1}if(st.pos<0){st.pos=0;st.dir=1}}
    const cx=S.w/2,bw=Math.min(S.w*.86,420),bx=cx-bw/2,by=S.h*.82,bh=22,sz=Math.min(S.w*.55,S.h*.46);const sh=t-st.sh<.3?Math.sin(t*70)*5*(1-(t-st.sh)/.3):0;
    try{st.spot.draw(g,cx+sh,S.h*.4,sz,t)}catch(_){}
    txt(g,st.spot.name,cx,S.h*.69,19,st.spot.col,{sh:1});
    for(let i=0;i<st.n;i++){const f=st.fx[i],px=cx+(i-(st.n-1)/2)*24;g.beginPath();g.arc(px,S.h*.06,8,0,7);g.fillStyle=f?f.k===2?'#ffd37a':f.k?'#7fe8a0':'#e5605a':'rgba(255,255,255,.1)';g.fill();g.strokeStyle='rgba(210,190,150,.45)';g.lineWidth=1.5;g.stroke()}
    rr(g,bx,by,bw,bh,11);g.fillStyle='rgba(8,10,14,.9)';g.fill();g.strokeStyle='rgba(201,164,94,.6)';g.lineWidth=2;g.stroke();
    if(st.i<st.n){const zx=bx+(st.zc-st.zw/2)*bw;rr(g,zx,by+3,st.zw*bw,bh-6,7);g.fillStyle='rgba(127,232,160,.4)';g.fill();rr(g,bx+(st.zc-st.zw*.17)*bw,by+3,st.zw*.34*bw,bh-6,5);g.fillStyle='rgba(255,226,140,.7)';g.fill()}
    const mx=bx+st.pos*bw;g.save();g.shadowColor='#fff1c0';g.shadowBlur=14;g.fillStyle='#fff6da';rr(g,mx-3,by-6,6,bh+12,3);g.fill();g.restore();
    for(const f of st.fx){const a=t-f.t;if(a<.8){g.save();g.globalAlpha=1-a/.8;txt(g,f.k===2?'Perfect!':f.k?'Good':'Missed',bx+f.x*bw,by-18-a*30,18,f.k===2?'#ffd37a':f.k?'#7fe8a0':'#e5605a',{sh:1});g.restore()}}}};

/* ---------- the overlay ---------- */
let S=null;
function dom(){let o=document.getElementById('pq');if(o)return o;o=document.createElement('div');o.id='pq';o.className='hide';o.setAttribute('role','dialog');o.setAttribute('aria-label','Puzzle');
  o.innerHTML='<div class="pqc"><div class="pqh"><canvas class="pqi" width="96" height="96"></canvas><div class="pqt"><b id="pqT"></b><small id="pqS"></small></div><span id="pqN" class="lab"></span></div>'+
    '<div class="pqb"><canvas id="pqc"></canvas></div><div class="pqm" id="pqM"></div>'+
    '<div class="pqf"><button class="btn" id="pqH">Hint</button><button class="btn" id="pqR">Reset</button><button class="btn" id="pqK">Skip</button></div></div>'+
    '<div class="pqw hide" id="pqW"><div class="pqwc"><canvas width="160" height="160" id="pqWi"></canvas><b id="pqWT"></b><div id="pqWR"></div><button class="btn p" id="pqWG">Continue</button></div></div>';
  document.body.appendChild(o);const cv=o.querySelector('#pqc');
  const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!S||S.over||S.auto)return;const k=K[S.kind];if(S.kind==='fish'){k.press(S.st,1);return}const [x,y]=pos(e);if(k.tap(S.st,S,x,y)){S.moves++;S.hl=null;check()}});
  const up=e=>{if(S&&S.kind==='fish')K.fish.press(S.st,0)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',up);
  o.addEventListener('pointerdown',e=>{if(S&&S.kind==='fish'&&!S.over&&!e.target.closest('button')){K.fish.press(S.st,1)}});o.addEventListener('pointerup',up);
  o.querySelector('#pqH').addEventListener('click',e=>{e.stopPropagation();hint()});
  o.querySelector('#pqR').addEventListener('click',e=>{e.stopPropagation();if(!S||S.over)return;K[S.kind].reset(S.st);S.hl=null;A.eng.au.sfx('ui')});
  o.querySelector('#pqK').addEventListener('click',e=>{e.stopPropagation();if(!S||S.over)return;const b=e.currentTarget;if(S.kind==='search'){finish(true);return}if(b.dataset.arm){skip();return}b.dataset.arm=1;b.textContent='Tap again to skip';A.eng.au.sfx('ui');setTimeout(()=>{delete b.dataset.arm;b.textContent=S&&S.kind==='search'?'Move on':'Skip'},2200)});
  o.querySelector('#pqWG').addEventListener('click',e=>{e.stopPropagation();close()});
  o.addEventListener('click',e=>e.stopPropagation());
  window.addEventListener('resize',()=>{if(S)size()});
  return o}
function size(){const cv=document.getElementById('pqc');const box=cv.parentElement.getBoundingClientRect();const d=Math.min(2,window.devicePixelRatio||1);S.w=Math.max(120,box.width);S.h=Math.max(120,box.height);cv.width=Math.round(S.w*d);cv.height=Math.round(S.h*d);cv.style.width=S.w+'px';cv.style.height=S.h+'px';S.dpr=d}
function headIcon(n,col){const c=document.querySelector('#pq .pqi');const g=c.getContext('2d');g.clearRect(0,0,96,96);icon(g,n,48,48,86,col,{glow:col,gb:10})}
const HEAD={lamps:['lamp','#ffd37a'],memory:['rune','#8fe9ff'],scale:['scales','#ffd37a'],lock:['lock','#d9dde6'],drain:['valve','#8fe9ff'],mirror:['mote','#bff3ff'],search:['glass','#ece6da'],fish:['rod','#d9a86a'],gather:['sparkle','#9adf7a']};
function open(kind,o){o=o||{};const e=A.eng;dom();const lv=o.lvl!=null?o.lvl:.2;const r=rng(o.seed||Date.now());
  S={kind,o,st:K[kind].make(r,lv),lvl:lv,moves:0,hints:0,t0:now(),last:now(),hl:null,over:0,auto:null,w:300,h:300};
  const tx=TX[kind];document.getElementById('pqT').textContent=o.title||tx.t;document.getElementById('pqS').textContent=(o.sub!=null?o.sub:tx.d[o.set||'street'])||'';
  msg(tx.h+(tx.h2&&((kind==='scale'&&S.st.two)||(kind==='lock'&&S.st.ln.some(a=>a.length)))?' '+tx.h2:''));
  document.getElementById('pqN').textContent=o.tag||'';const kb=document.getElementById('pqK');kb.textContent=kind==='search'?'Move on':'Skip';delete kb.dataset.arm;
  document.getElementById('pqR').classList.toggle('hide',kind==='search'||kind==='fish'||kind==='memory'||kind==='gather');document.getElementById('pqH').classList.toggle('hide',kind==='fish'||kind==='gather');
  headIcon(...HEAD[kind]);const el=document.getElementById('pq');el.className='k-'+kind;document.getElementById('pqW').classList.add('hide');document.documentElement.dataset.pz=kind;
  requestAnimationFrame(()=>{if(!S)return;size();loop()});e.au.sfx('page');return S}
function msg(t){const m=document.getElementById('pqM');if(m)m.textContent=t}
function loop(){if(!S)return;const cv=document.getElementById('pqc');const g=cv.getContext('2d');const t=now(),dt=Math.min(.05,t-S.last);S.last=t;
  g.setTransform(S.dpr,0,0,S.dpr,0,0);g.clearRect(0,0,S.w,S.h);try{K[S.kind].draw(S.st,g,S,t,dt)}catch(err){console.warn('pq draw',err)}
  if(S.kind==='search')document.getElementById('pqN').textContent=K.search.found(S.st)+' / '+S.st.gl.filter(o=>!o.hid||o.got).length+' found';
  if(S.auto&&t>=S.auto.next){const a=S.auto.list.shift();if(a){if(a.fn)a.fn();else if(a.cell!=null)K[S.kind].tapCell(S.st,S,a.cell);S.moves++;S.auto.next=t+(S.auto.fast?.04:.16)}else S.auto=null;check()}
  if((S.kind==='fish'||S.kind==='memory'||S.kind==='scale'||S.kind==='gather')&&!S.over)check();
  S.raf=requestAnimationFrame(loop)}
function check(){if(!S||S.over)return;if(K[S.kind].done(S.st)){S.over=now();S.auto=null;A.eng.au.sfx(S.kind==='search'?'loot':'unlock');setTimeout(()=>finish(false),S.kind==='search'?900:S.kind==='fish'?1500:750)}}
function hint(){if(!S||S.over)return;const h=K[S.kind].hint(S.st);S.hints++;A.eng.au.sfx('ui');if(h==null){msg(TX[S.kind].h);return}S.hl=h;
  const extra={lamps:'Try the lamp in the ring.',memory:'The ring shows the next stone.',scale:'Move the weight in the ring.',lock:'Turn the wheel in the ring.',drain:'Turn the pipe in the ring.',mirror:'Turn the mirror in the ring.',search:'Look near the ring.'}[S.kind];msg(extra+(S.kind!=='search'?' A hint costs the clean bonus.':''))}
function skip(){if(!S||S.over)return;S.over=now();S.skipped=1;finish(true)}
/* rewards */
function payFor(kind,ci,clean){const i=ci==null?0:ci;const coin=Math.round(12+i*8.5),pearl=1+Math.floor(i/40)+(clean?1:0);return{coin:Math.round(coin*(clean?1.25:1)),pearl}}
function give(rw){const P=A.eng.P;if(!P)return[];const out=[];P.cm=P.cm||{};P.box=P.box||{};
  if(rw.coin){P.gold+=rw.coin;out.push(['coins','#ffd37a','+'+rw.coin+' coin'])}
  if(rw.pearl){P.cm.pearl=(P.cm.pearl||0)+rw.pearl;out.push(['pearl','#bfe9ff','+'+rw.pearl+' Tide pearl'+(rw.pearl>1?'s':'')])}
  if(rw.dust){P.dust=(P.dust||0)+rw.dust;out.push(['dust','#c9a7ff','+'+rw.dust+' Seam dust'])}
  if(rw.pot){const m=A.eng.POT_MAX||5;if((P.pot||0)<m){P.pot=(P.pot||0)+1;out.push(['potion','#ff8a8a','+1 potion'])}else{P.gold+=30;out.push(['potion','#ff8a8a','Potions full: +30 coin'])}}
  if(rw.box){P.box.plain=(P.box.plain||0)+1;out.push(['chest','#d9a86a','+1 cache (open it in the Satchel)'])}
  A.eng.save();return out}
function finish(skipped){if(!S)return;const s=S;s.over=s.over||now();const o=s.o||{};let got=[];
  if(!skipped||s.kind==='search'){if(o.pay)got=o.pay(s)||[]}
  if(!got.length&&!o.quietDone){close();return}
  const w=document.getElementById('pqW');document.getElementById('pqWT').textContent=skipped&&s.kind!=='search'?'Skipped':s.kind==='search'?'Found':s.kind==='fish'?'Caught!':s.kind==='gather'?'Gathered':'Solved';
  document.getElementById('pqWR').innerHTML=got.length?got.map(([n,c,t2],i)=>`<div class="pqr" style="animation-delay:${.15+i*.12}s"><i style="--c:${c}" data-i="${n}"></i>${t2}</div>`).join(''):'<div class="pqr">Nothing new this time.</div>';
  w.querySelectorAll('i[data-i]').forEach(el=>{const c=document.createElement('canvas');c.width=c.height=48;icon(c.getContext('2d'),el.dataset.i,24,24,40,el.style.getPropertyValue('--c'),{glow:el.style.getPropertyValue('--c'),gb:8});el.appendChild(c)});
  const wi=document.getElementById('pqWi').getContext('2d');wi.clearRect(0,0,160,160);const hd=HEAD[s.kind];icon(wi,hd[0],80,80,120,'#ffd37a',{glow:'#ffb347',gb:24});
  w.classList.remove('hide');A.eng.au.sfx(got.length?'coin':'ui');if(A.eng.refreshHub&&A.eng.mode==='hub')A.eng.refreshHub()}
function close(){if(!S)return;const s=S;cancelAnimationFrame(s.raf);S=null;const el=document.getElementById('pq');el.className='hide';delete document.documentElement.dataset.pz;const cb=s.o&&s.o.done;if(cb)cb(s)}

/* ---------- story hooks ---------- */
function P_(){const P=A.eng.P;P.pz=P.pz||{d:{},s:{},n:0};P.pz.d=P.pz.d||{};P.pz.s=P.pz.s||{};return P.pz}
function firstBattle(SC){return SC.prog.findIndex(o=>o.op==='battle')}
HK.pzPre=(SC,cfg,go)=>{if(off()||!SC||SC.kind!=='story'||SC.chap==null)return false;const e=A.eng,c=e.CHAP[SC.chap];if(!c||!K.lamps)return false;
  if(SC.pc!==firstBattle(SC)||SC._pzA===SC.pc)return false;SC._pzA=SC.pc;const kind=kindAt(SC.chap,SC.bg),set=setOf(SC.bg),pz=P_(),first=!pz.d[c.id];if(!first&&SC.chap===e.P.ch)return false;
  SC.wait='puzzle';open(kind,{lvl:lvlFor(SC.chap),seed:SC.chap*1009+31,set,tag:'Chapter '+e.chLbl(c),
    pay:s=>{if(!first)return[];pz.d[c.id]=1;pz.n=(pz.n||0)+1;const clean=!s.hints;return give(payFor(kind,SC.chap,clean)).concat(clean?[['star','#ffd37a','Clean solve bonus']]:[])},
    done:()=>{if(e.SC!==SC)return;SC.wait=null;go()}});return true};
HK.pzPost=(SC,cfg,go)=>{if(off()||!SC||SC.kind!=='story'||SC.chap==null)return false;const e=A.eng,c=e.CHAP[SC.chap];if(!c)return false;
  if(SC.chap%2!==1||SC.pc!==firstBattle(SC)||SC._pzB===SC.pc)return false;SC._pzB=SC.pc;const set=setOf(SC.bg),pz=P_(),first=!pz.s[c.id];if(!first&&SC.chap===e.P.ch)return false;
  const keep=[SC.L,SC.R];SC.L=null;SC.R=null;SC.wait='puzzle';
  open('search',{lvl:lvlFor(SC.chap),seed:SC.chap*2027+7,set,tag:'',
    pay:s=>{if(!first)return[];pz.s[c.id]=1;const i=SC.chap,rw={coin:0,pearl:0,dust:0};for(const o of s.st.gl){if(!o.got)continue;
      if(o.k==='coins')rw.coin+=Math.round(8+i*5);if(o.k==='pearl')rw.pearl+=1+Math.floor(i/60);if(o.k==='dust')rw.dust+=Math.round(5+i*1.5);if(o.k==='potion')rw.pot=1;if(o.k==='chest')rw.box=1}return give(rw)},
    done:()=>{if(e.SC!==SC)return;SC.L=keep[0];SC.R=keep[1];SC.wait=null;go()}});return true};

/* ---------- quiet work: three calm jobs a day from the hub ---------- */
const QK=['lamps','memory','scale','lock','drain','mirror'];
function day(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function quiet(){const P=A.eng.P,pz=P_();const dk=day();if(!pz.q||pz.q.day!==dk){const r=rng(Date.now()%1e9);const ks=shuf(r,QK.filter(k=>UNLOCK[k]<=(P.ch||0)));pz.q={day:dk,list:[{k:'fish',seed:ri(r,1e9)},{k:ks[0]||'lamps',seed:ri(r,1e9)},{k:ks[1]||'memory',seed:ri(r,1e9)}],done:[]};A.eng.save()}
  /* the gathering job (revamp job 8), also added to a list made earlier today */
  if(A.home&&!pz.q.list.some(it=>it.k==='gather')){pz.q.list.push({k:'gather',seed:(Math.random()*1e9)|0});A.eng.save()}return pz.q}
const QN={fish:['Fishing on the canal','A cook on Canal Street wants fresh fish.'],lamps:['Lamp round','Light the street lamps on Lantern Row.'],memory:['Seal check','Check the old marks on the canal gates.'],scale:['Market weighing','Weigh goods true at the market.'],lock:['Lock mending','Fix a stuck wheel lock for a neighbour.'],drain:['Drain clearing','Clear a blocked drain on Canal Street.'],mirror:['Lens work','Line up the lenses in the lamp tower.'],gather:['Gathering run','Herbs, timber and stone from around the city.']};
/* icon for each quiet job (ASC.PZI names, job 3) */
const QI={fish:'rod',lamps:'lamp',memory:'rune',scale:'scales',lock:'lock',drain:'pipes',mirror:'mirror',gather:'sparkle'};
function qPay(k){const P=A.eng.P;const i=Math.min(P.ch||0,A.eng.CHAP.length-1);if(k==='gather')return{coin:Math.round(10+i*4),pearl:0,dust:0};return{coin:Math.round(20+i*10),pearl:k==='fish'?2+Math.floor(i/50):1+Math.floor(i/60),dust:k==='fish'?0:Math.round(4+i)}}
function openQuiet(){const e=A.eng,q=quiet();const left=q.list.length-q.done.length;
  const card=(it,i)=>{const [t,d]=QN[it.k],did=q.done.includes(i),pay=qPay(it.k);const U=A.ui||{},ch=(n,t)=>U.chip?U.chip(n,t):' · '+t;return `<div class="card gc ${did?'did':''}">${U.gi?U.gi(QI[it.k]||'star'):''}<div class="tx"><b>${t}</b><small>${d}</small><span class="rch" style="color:#ffd37a">${ch('coins',pay.coin+' coin')}${pay.pearl?ch('pearl',pay.pearl+' pearl'+(pay.pearl>1?'s':'')):''}${it.k==='gather'?ch('sparkle','materials, seeds'):''}${pay.dust?ch('dust',pay.dust+' dust'):''}</span></div><button class="btn ${did?'':'p'}" data-q="${i}" ${did?'disabled':''}>${did?'Done':'Go'}</button></div>`};
  e.sheet('Quiet work',`<p style="margin:0 0 8px;color:var(--dim)">Calm jobs with no fighting. New ones each day.${left?'':' All done for today.'}</p>`+q.list.map(card).join(''),b=>{
    b.querySelectorAll('[data-q]').forEach(x=>x.addEventListener('click',()=>{const i=+x.dataset.q,it=q.list[i];if(q.done.includes(i))return;e.au.sfx('ui');e.closeSheet();
      const lv=lvlFor(Math.min(e.P.ch||0,e.CHAP.length-1));open(it.k,{lvl:it.k==='fish'?lv:Math.max(.1,lv*.85),seed:it.seed,title:QN[it.k][0],sub:QN[it.k][1],tag:'Quiet work',
        pay:s=>{if(q.done.includes(i))return[];q.done.push(i);P_().qn=(P_().qn||0)+1;const out=give(qPay(it.k)),H2=A.home;
          if(H2&&it.k==='gather'&&s&&s.st)out.push(...H2.gatherPay(s.st.spot,s.st.hits,s.st.perf));
          if(H2&&it.k==='fish'&&s&&s.st&&s.st.sp){const c=s.st.sp,r=H2.recordFish(c);if(r){out.push(['fish',c.glim?'#8fe9ff':'#d9a86a',(c.glim?'Glimmer ':'')+c.n+' '+c.kg+' kg'+(r.isNew?' · new in your Fish book':r.best?' · your best yet':'')]);out.push(['star','#c9a7ff','+'+r.n+' '+A.mats.name(r.mat)])}}
          A.eng.save();return out},done:()=>{if(e.mode==='hub')e.refreshHub()}})}))})}
const prevHub=HK.hub;HK.hub=function(){if(prevHub)try{prevHub()}catch(err){console.warn(err)}try{const e=A.eng,P=e.P;if(!P)return;let b=document.getElementById('mQuiet');const menu=document.querySelector('#hub .menu');
  if(!b&&menu){b=document.createElement('button');b.className='btn';b.id='mQuiet';b.addEventListener('click',()=>{e.au.sfx('ui');openQuiet()});const j=document.getElementById('mJobs');if(j)j.after(b);else menu.appendChild(b)}
  if(b){const q=quiet(),left=q.list.length-q.done.length;b.innerHTML='Quiet work'+(left?' <span class="dot">'+left+'</span>':'')}}catch(err){console.warn('pq hub',err)}};

/* ---------- for bots and helpers ---------- */
A.pz={K,open,kindAt,setOf,lvlFor,openQuiet,active:()=>S?S.kind:null,state:()=>S,
  solve(fast){if(!S||S.over)return false;S.auto={list:K[S.kind].auto(S.st),next:0,fast:!!fast};return true},
  skip(){if(!S)return false;if(S.over){close();return true}if(S.kind==='search'){finish(true);return true}skip();return true},
  carry(){if(S&&S.over)close()}};
})();
