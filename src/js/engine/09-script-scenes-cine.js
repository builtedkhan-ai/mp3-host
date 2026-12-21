/* ================= SCRIPT COMPILER ================= */
// nested story steps -> flat program with jumps, so progress can be checkpointed by index
const progCache=new WeakMap();
function compile(steps){
  if(!Array.isArray(steps))steps=[];
  if(progCache.has(steps))return progCache.get(steps);
  const out=[];
  const emit=list=>{for(const s of (Array.isArray(list)?list:[])){
    if(Array.isArray(s)){out.push({op:'line',who:s[0],text:s[1]||'',fx:s[2]});continue}
    if(!s||typeof s!=='object')continue;
    if(s.bg||'L' in s||'R' in s||'music' in s)out.push({op:'stage',bg:s.bg,L:s.L,R:s.R,hasL:'L' in s,hasR:'R' in s,music:s.music,hasM:'music' in s});
    if(s.title)out.push({op:'card',t:s.title});
    if(s.gift)out.push({op:'gift',k:s.gift});
    if(s.push)out.push({op:'push'});
    if(s.set)out.push({op:'set',v:s.set});
    if(s.add)out.push({op:'add',v:s.add});
    if(s.knows)out.push({op:'knows',id:s.knows});
    if(s.gain)out.push({op:'gain',v:s.gain});
    if(s.growth)out.push({op:'growth'});
    if(s.cine)out.push({op:'cine',k:s.cine});
    if(Array.isArray(s.panel))out.push({op:'panel',v:s.panel});
    if(s.battle)out.push({op:'battle',cfg:s.battle});
    if(s.pop)out.push({op:'pop'});
    if(s.ask)emit(askSteps(s.ask));
    if(Array.isArray(s.choice)){const ci=out.length;const c={op:'choice',opts:[]};out.push(c);const jumps=[];
      for(const o of s.choice){c.opts.push({t:o.t||o.text||'…',set:o.set,add:o.add,note:o.note,need:o.need,to:out.length});emit(o.steps);const j={op:'jmp',to:0};out.push(j);jumps.push(j)}
      for(const j of jumps)j.to=out.length}
    if(s.if!=null){const c={op:'if',cond:s.if,to:0};out.push(c);emit(s.then);const j={op:'jmp',to:0};out.push(j);c.to=out.length;emit(s.else);j.to=out.length}
  }};
  emit(steps);progCache.set(steps,out);return out;
}

/* ================= SCENES ================= */
let SC=null;
function playScript(steps,o){
  o=o||{};const prog=compile(steps);
  SC={prog,pc:(o.start||0)-1,kind:o.kind||'misc',chap:o.chap==null?null:o.chap,done:o.done,L:o.L!==undefined?o.L:null,R:o.R!==undefined?o.R:null,bg:o.bg||(SC&&SC.bg)||'hub',music:o.music||'story',who:null,full:'',shown:0,shake:0,flash:0,typing:false,skipping:false,wait:null};
  setMode('scene');au.music(SC.music);run();
}
function run(){
  if(!SC)return;
  const prog=SC.prog;
  while(true){
    SC.pc++;const s=prog[SC.pc];
    if(!s){const d=SC.done;SC.typing=false;SC.skipping=false;skipRecap();if(d)d();return}
    switch(s.op){
      case 'line':{if(SC.kind==='story'&&SC.chap===P.ch&&!SC.skipping){P.cp={ch:SC.chap,pc:SC.pc,bg:SC.bg,L:SC.L,R:SC.R,music:SC.music};save()}
        if(s.who==='log')addLog(s.text);
        if(SC.skipping){SC.recap=SC.recap||{};if(s.who==='log')SC.recap.log=s.text;else if(s.who==='nar'||s.who==='think')SC.recap.nar=s.text;continue}
        SC.who=s.who;SC.full=fillN(s.text);SC.shown=SET.fast?SC.full.length:0;SC.typing=!SET.fast;SC.wait='line';
        if(s.fx==='shake'){SC.shake=.45;au.sfx('slam')}if(s.fx==='flash'){SC.flash=1;au.sfx('tele')}
        if(s.who==='log')au.sfx('select');
        renderDlg();return}
      case 'stage':if(s.bg)SC.bg=s.bg;if(s.hasL)SC.L=s.L||null;if(s.hasR)SC.R=s.R||null;preloadPorts([SC.L,SC.R]);if(s.hasM&&s.music!==undefined){SC.music=s.music||'story';au.music(s.music)}continue;
      case 'set':Object.assign(P.flags,s.v||{});save();continue;
      case 'add':addFlags(s.v);save();continue;
      case 'push':SC.stack=SC.stack||[];SC.stack.push({bg:SC.bg,L:SC.L,R:SC.R,music:SC.music});continue;
      case 'pop':{const o=SC.stack&&SC.stack.pop();if(o){SC.bg=o.bg;SC.L=o.L;SC.R=o.R;if(o.music!==SC.music){SC.music=o.music;au.music(o.music)}}continue}
      case 'knows':if(s.id&&!P.knows.includes(s.id)){P.knows.push(s.id);save();if(!SC.skipping)toast((CAST[s.id]?fillN(CAST[s.id].name):s.id)+' knows.')}continue;
      case 'gain':{const key=(SC.kind==='story'?'c'+SC.chap:SC.kind)+':'+SC.pc;if(SC.kind==='story'&&!P.gained[key]){P.gained[key]=1;const v=s.v||{};P.gold+=v.gold|0;const ups=gainXP(v.xp|0);save();toast([v.gold?'+'+v.gold+' coin':'',XPL?'+'+XPL+' XP':'',ups.length?'Level '+P.lv:''].filter(Boolean).join(' · '))}continue}
      case 'cine':{if(SC.skipping)continue;const o=s.k==='measure_show'?cineShow():CINE[s.k];if(!o)continue;startCine(o,()=>{setMode('scene');au.music(SC.music);run()});return}
      case 'growth':{if(SC.kind==='story'&&SC.chap!=null&&!P.gd[SC.chap]&&P.tier<8){P.gd[SC.chap]=1;P.tier++;save();SC.skipping=false;startGrowth(P.tier,()=>{setMode('scene');au.music(SC.music);run()});return}continue}
      case 'panel':{if(SC.skipping||!ASC.cx||ASC.cx.off)continue;const sc=SC;SC.wait='panel';ASC.cx.panels(s.v,()=>{if(SC!==sc)return;SC.wait=null;run()});return}
      case 'jmp':SC.pc=s.to-1;continue;
      case 'if':if(!flag(s.cond))SC.pc=s.to-1;continue;
      case 'card':SC.skipping=false;skipRecap();SC.wait='card';$('cardT').textContent=fillN(s.t);show('card',true);au.sfx('ui');return;
      case 'gift':if(GIFT[s.k]){SC.skipping=false;skipRecap();p2Gift(s.k);return}continue;
      case 'choice':SC.skipping=false;skipRecap();SC.wait='choice';showChoice(s);return;
      case 'battle':{SC.skipping=false;skipRecap();const sc=SC,cfg=s.cfg;if(hk('pzPre',sc,cfg,()=>{if(SC===sc)sceneBattle(cfg)}))return;sceneBattle(cfg);return} // pzPre: puzzles.js may show a puzzle first
    }
  }
}
function addLog(t){t=String(t);if(!P.logs.includes(t)){P.logs.push(t);if(P.logs.length>400)P.logs.shift()}}
function showChoice(s){
  const c=$('choice');c.innerHTML='';
  s.opts.filter(o=>!o.need||flag(o.need)).forEach(o=>{const b=document.createElement('button');b.className='ch';b.textContent=fillN(o.t);b.addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='choice')return;au.sfx('unlock');show('choice',false);SC.wait=null;if(o.set){Object.assign(P.flags,o.set)}if(o.add)addFlags(o.add);if(o.set||o.add)save();if(o.note)setTimeout(()=>toast(fillN(o.note)),250);SC.pc=o.to-1;run()});c.appendChild(b)});
  c.dataset.n=c.children.length;show('choice',true);requestAnimationFrame(()=>{document.body.style.setProperty('--chH',c.offsetHeight+'px')});au.sfx('page');
}
$('card').addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='card')return;show('card',false);SC.wait=null;au.sfx('ui');run()});
function renderDlg(){
  const d=$('dlg');const w=SC.who;
  for(const k of ['nar','think','log','crowd'])d.classList.toggle(k,w===k);
  $('dWho').textContent=w==='think'?'':nameOf(w);
  const tx=SC.full.slice(0,Math.floor(SC.shown));if(_dc.dTxt!==tx||_dc.dTxtN!==SC){_dc.dTxt=tx;_dc.dTxtN=SC;$('dTxt').textContent=tx}
}
function tapScene(){
  if(mode!=='scene'||!SC||SC.wait!=='line')return;
  if(SC.typing&&SC.shown<SC.full.length){SC.shown=SC.full.length;SC.typing=false;renderDlg();return}
  SC.wait=null;au.sfx('ui');run();
}
$('dlg').addEventListener('click',tapScene);
$('skip').addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='line')return;au.sfx('ui');SC.skipping=true;SC.typing=false;SC.wait=null;run()});
function updateScene(dt){
  if(SC.typing){const before=Math.floor(SC.shown);SC.shown=Math.min(SC.full.length,SC.shown+dt*55);const now=Math.floor(SC.shown);if(now!==before){renderDlg();if(now%4===0)au.sfx('text')}if(SC.shown>=SC.full.length)SC.typing=false}
  SC.shake=Math.max(0,SC.shake-dt);SC.flash=Math.max(0,SC.flash-dt*2);
}
function drawScene(){
  g.save();
  if(SC.shake>0)g.translate(rnd(-8,8)*SC.shake,rnd(-8,8)*SC.shake);
  tryDraw(()=>art.bg(SC.bg,g,W,H,T,{}));
  if(!_dc.box||_dc.boxW!==W||_dc.boxH!==H||T-_dc.boxT>.5){_dc.box=$('dlg').getBoundingClientRect();_dc.boxW=W;_dc.boxH=H;_dc.boxT=T}const box=_dc.box;
  const feet=Math.min(H-box.height-10+Math.min(70,H*.08),H*.86);
  const s0=clamp(Math.min(W*.0105,(feet-40)/62),1.6,6);const feetY=feet+s0*6;const s=Math.max(1.2,Math.min(s0*1.32,(feetY-14)/76)); // keep heads on screen in landscape
  const sp=SC.who;
  const drawP=(id,x,face)=>{if(!id)return;const talk=sp===id&&SC.typing;const dim=!(sp===id)&&!(sp==='think'&&id==='me')&&!(sp==='log'&&id==='me')&&sp!=='nar'&&sp!=='crowd';
    if(hasPort(id)){drawBust(id,x,box.top,face<0,dim,talk,!!(SC.L&&SC.R));return}
    drawStill(id,x,feetY,s*(dim?.94:1),face<0?1:3,{talk,dim,kmax:W*.205/17*(dim?.94:1),boxTop:box.top})};
  const lx=W<600?W*.27:W*.3,rx=W<600?W*.73:W*.7;
  if(SC.L&&SC.R){if(sp===SC.L){drawP(SC.R,rx,-1);drawP(SC.L,lx,1)}else{drawP(SC.L,lx,1);drawP(SC.R,rx,-1)}}
  else{drawP(SC.L,SC.R?lx:(SC.L?lx:lx),1);drawP(SC.R,rx,-1)}
  g.restore();
  if(SC.flash>0){g.fillStyle=`rgba(255,255,255,${SC.flash*.8})`;g.fillRect(0,0,W,H)}
}

/* ================= CINE (measuring stone) ================= */
let CN=null;
function startCine(o,done){CN=Object.assign({t:0,done,ready:false,shk:0,stamped:false,sp:0,motes:[]},o);setMode('cine');au.music(null);au.sfx('crowd')}
function cineEnd(){const d=CN&&CN.done;CN=null;d&&d()}
function cineTL(){const big=!!CN.big,mv=big?1.1:CN.show?1.5:3;const a={raise:.9,fly:1.5,hit:1.5+mv};a.stamp=a.hit+(big?1.6:1.1);a.mark=a.stamp+.45;a.crowd=a.mark+1.3;a.end=a.crowd+(CN.lines||[]).length*1.35+.9;return a}
function cineSkip(){const a=cineTL(),t=CN.t;const ks=[a.fly,a.hit,a.stamp,a.mark,a.crowd];for(const k of ks)if(t<k-.05){CN.t=k;return}const L=(CN.lines||[]).length;for(let i=0;i<L;i++){const k=a.crowd+i*1.35+.05;if(t<k){CN.t=k;return}}CN.t=a.end;CN.ready=true}
function updateCine(dt){const a=cineTL(),p=CN.t;CN.t+=dt;const t=CN.t;if(CN.shk>0)CN.shk-=dt;
  if(p<a.raise&&t>=a.raise&&CN.show)au.sfx('sigil');if(p<a.fly&&t>=a.fly&&CN.show)au.sfx(CN.show==='comet'?'dash':CN.show==='aegis'?'halo':'blink');if(CN.show==='blade'&&p<a.fly+.9&&t>=a.fly+.9)au.sfx('streak');if(p<a.hit&&t>=a.hit){if(CN.big||CN.show){CN.shk=CN.show==='blade'?.75:CN.show?.45:.6;au.sfx(CN.show==='blade'?'tslam':'explode')}else au.sfx('mote')}
  if(p<a.mark&&t>=a.mark){CN.shk=Math.max(CN.shk,CN.big?.5:.25);au.sfx(CN.big?'rankup':'slam')}
  const L=CN.lines||[];for(let i=0;i<L.length;i++){const k=a.crowd+i*1.35;if(p<k&&t>=k)au.sfx('text')}
  if(t>=a.end)CN.ready=true}
function cineP(id,x,bottom,sz,o){o=o||{};const bob=o.talk?Math.sin(T*7)*sz*.004:Math.sin(T*1.6+x)*sz*.003;drawPortAt(id,x,bottom+bob,sz,o)}
function drawCine(){const C=CN,t=C.t,a=cineTL(),big=!!C.big;g.save();
  if(C.shk>0){const m=C.shk*(big?14:7);g.translate(rnd(-m,m),rnd(-m,m))}
  tryDraw(()=>art.bg('hall',g,W,H,T,{}));g.fillStyle='rgba(6,5,8,.38)';g.fillRect(0,0,W,H);
  const s=clamp(Math.min(W,H)/190,1.5,3.2),tY=H*.62,tX0=W*.06,tX1=W*.94,th=Math.max(14,H*.035);
  // Quill behind the table
  cineP('quill',W*.5,tY+th*.6,Math.min(H*.5,W*.46,520),{talk:t>a.mark&&t<a.mark+.9});
  // table, felt, plates
  g.fillStyle='#3b2a1d';g.fillRect(tX0,tY,tX1-tX0,th);g.fillStyle='#5a4130';g.fillRect(tX0,tY,tX1-tX0,4);g.fillStyle='#2c1f15';g.fillRect(tX0+W*.18,tY+th,tX1-tX0-W*.18,H*.1);g.fillStyle='#3a2a1c';for(let i=0;i<4;i++)g.fillRect(tX0+W*.2+i*(tX1-tX0-W*.22)/4,tY+th+H*.015,(tX1-tX0-W*.22)/4-10,H*.07);g.fillStyle='#24180f';g.fillRect(tX0+10,tY+th,8,H*.1);
  const fx=W*.84,fw=Math.max(46,W*.1),fh=H*.22,fyT=tY-fh;if(!(C.show==='blade'&&t>a.hit+.06)){g.fillStyle='#1f4a2c';g.fillRect(fx-fw/2,fyT,fw,fh);g.strokeStyle='#6b4a2a';g.lineWidth=4;g.strokeRect(fx-fw/2,fyT,fw,fh);
  g.fillStyle='rgba(10,10,8,.35)';for(let i=0;i<14;i++){const rx=fx-fw/2+((i*37)%100)/100*fw,ry=fyT+((i*53)%100)/100*fh;g.beginPath();g.arc(rx,ry,2+(i%3)*2,0,6.283);g.fill()}}
  for(let i=0;i<4;i++){const px=W*.33+i*W*.055,glow=t>a.raise&&t<a.hit?.5+.5*Math.sin(T*10+i):0;g.fillStyle='#b08a3e';g.fillRect(px-12,tY-5,24,6);if(glow||big&&t>a.fly){g.fillStyle=hexA(big?'#fff1b0':'#ffe39a',(big?.8:.35)*(glow||1));g.fillRect(px-14,tY-8,28,4)}}
  // the scorch a big mote leaves
  const mx0=W*.24,my0=tY-s*34,mx1=fx-fw*.1,my1=fyT+fh*.45;
  if(big&&t>a.hit){g.fillStyle='rgba(10,6,4,.9)';g.beginPath();g.ellipse(mx1,my1,fw*.36,fh*.24,0,0,6.283);g.fill();g.fillStyle=hexA('#ffb060',.6*Math.max(0,1-(t-a.hit)/2));g.beginPath();g.ellipse(mx1,my1,fw*.3,fh*.2,0,0,6.283);g.fill()}
  // Ren
  const fr=t<a.raise?0:t<a.fly?1+(t-a.raise)/(a.fly-a.raise)*4:5;const lift=C.show==='comet'&&t>a.fly&&t<a.hit?Math.sin(clamp((t-a.fly)/(a.hit-a.fly),0,1)*Math.PI)*H*.22:0;const rx=C.show==='comet'&&t>a.fly?W*.17+(W*.55-W*.17)*clamp((t-a.fly)/(a.hit-a.fly),0,1)*0:W*.17;
  {const rs=Math.min(H*.62,W>H?W*.42:W*.6,560);cineP('me',Math.max(rx,rs*.36),H*.93-lift,rs)}
  if(C.show)cineShowFx(C,t,a,s,mx0,my0,mx1,my1,tY,th,fx,fw,fh,fyT);
  // the mote
  if(!C.show&&t>a.raise+.2&&t<a.hit+.5){const k=clamp((t-a.fly)/(a.hit-a.fly),0,1),mx=t<a.fly?mx0:mx0+(mx1-mx0)*k,dip=big?0:Math.sin(clamp((k-.4)/.2,0,1)*Math.PI)*s*10,my=(t<a.fly?my0:my0+(my1-my0)*k)+dip;
    let r=big?s*9:s*2.2,al=1;if(t>a.hit){const f=(t-a.hit)/.5;al=1-f;r*=big?1+f*3:1-f}
    g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(mx,my,0,mx,my,r*4);gr.addColorStop(0,hexA(big?'#ffffff':'#fff2c8',.9*al));gr.addColorStop(.3,hexA(big?'#9fe0ff':'#ffd98a',.5*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(mx,my,r*4,0,6.283);g.fill();
    if(big&&t<a.hit){g.strokeStyle=hexA('#e8fbff',.8);g.lineWidth=2;for(let i=0;i<3;i++)rlZig(mx,my,mx+rnd(-40,40),my+rnd(-40,40),8,5)}
    g.globalCompositeOperation='source-over'}
  // benches of watchers in the foreground
  const bY=H*.9;g.fillStyle='#1a1412';g.fillRect(0,bY,W,H-bY);const heads=Math.max(7,Math.floor(W/70));
  for(let i=0;i<heads;i++){const hx=(i+.5)*W/heads,hy=bY-2+((i*7)%5),turn=t>a.mark?Math.sin(i*1.7)*3:0;g.fillStyle=i%3?'#120e0d':'#17110f';g.beginPath();g.ellipse(hx+turn,hy-s*10,s*7,s*8,0,0,6.283);g.fill();g.fillRect(hx-s*11,hy-s*4,s*22,H);}
  // the stamp
  if(t>a.stamp&&t<a.mark+.7){const k=t<a.mark?clamp((t-a.stamp)/(a.mark-a.stamp),0,1):1-clamp((t-a.mark-.2)/.5,0,1),sx=W*.5,sy=tY-H*.32*(1-k)-s*6;g.fillStyle='#4a3020';g.fillRect(sx-s*6,sy-s*24,s*12,s*18);g.fillStyle='#2b1c12';g.fillRect(sx-s*12,sy-s*7,s*24,s*7)}
  if(t>a.mark){const k=clamp((t-a.mark)/.25,0,1),sc=1+(1-k)*1.4,cx=W*.5,cy=W>H?H*.2:H*.3,col=big?'#f2c46a':'#c8463c';g.save();g.translate(cx,cy);g.rotate(-.08);g.scale(sc,sc);g.globalAlpha=k;
    const bw=Math.min(W*.62,360),bh=Math.min(H*.22,150);g.fillStyle='rgba(240,230,210,.92)';g.fillRect(-bw/2,-bh/2,bw,bh);g.strokeStyle=col;g.lineWidth=5;g.strokeRect(-bw/2+8,-bh/2+8,bw-16,bh-16);
    g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=`700 ${Math.min(bh*.5,72)}px "Barlow Condensed",sans-serif`;g.fillText(C.rank,0,-bh*.1);g.font=`600 ${Math.min(bh*.15,18)}px "Barlow Condensed",sans-serif`;g.fillText(C.sub||'',0,bh*.3);g.restore()}
  // reactions from the benches
  const L=C.lines||[];g.textAlign='left';g.textBaseline='alphabetic';
  for(let i=0;i<L.length;i++){const k=a.crowd+i*1.35;if(t<k)break;const last=i===L.length-1,age=t-k,al=clamp(age/.2,0,1)*(last||age<2.5?1:clamp(1-(age-2.5)/.3,0,1));if(al<=0)continue;
    const left=i%2===0,mw=W*.44,fs=Math.min(16,W*.036);g.font=`500 ${fs}px Spectral,Georgia,serif`;const words=L[i][1].split(' '),ls=[];let ln='';for(const w of words){const tt=ln?ln+' '+w:w;if(g.measureText(tt).width>mw-20&&ln){ls.push(ln);ln=w}else ln=tt}ls.push(ln);
    let tw=0;for(const l of ls)tw=Math.max(tw,g.measureText(l).width);g.font=`600 ${Math.min(12,W*.028)}px "Barlow Condensed",sans-serif`;tw=Math.min(mw-20,Math.max(tw,g.measureText(L[i][0]).width));
    const pad=10,bw=tw+pad*2,bh=26+ls.length*(fs+4),bx=left?W*.04:W*.96-bw,by=bY-s*22-bh-(Math.floor(i/2)%2)*0,hx=bx+bw*(left?.3:.7);
    g.globalAlpha=al;g.fillStyle='rgba(18,14,20,.92)';g.strokeStyle='rgba(232,220,196,.35)';g.lineWidth=1;g.beginPath();g.rect(bx,by,bw,bh);g.fill();g.stroke();g.beginPath();g.moveTo(hx-6,by+bh);g.lineTo(hx,by+bh+9);g.lineTo(hx+6,by+bh);g.fill();
    g.fillStyle='#b9a98a';g.fillText(L[i][0],bx+pad,by+16);g.fillStyle='#efe6d4';g.font=`500 ${fs}px Spectral,Georgia,serif`;ls.forEach((l,j)=>g.fillText(l,bx+pad,by+20+(j+1)*(fs+4)));g.globalAlpha=1}
  // captions
  const cap=(C.caps||[]).map(c=>[a[c[0]]+c[1],c[2]]).filter(c=>t>=c[0]).pop();if(cap&&t<a.mark+.3){const al=clamp((t-cap[0])/.3,0,1);g.globalAlpha=al;g.fillStyle='rgba(6,5,8,.7)';g.fillRect(0,H*.06,W,46);g.fillStyle='#e8dcc4';g.textAlign='center';g.font=`italic ${Math.min(19,W*.042)}px Spectral,Georgia,serif`;g.fillText(cap[1],W/2,H*.06+29);g.globalAlpha=1}
  g.restore();if(t<.6){g.fillStyle=`rgba(0,0,0,${1-t/.6})`;g.fillRect(0,0,W,H)}$('tapc').style.opacity=C.ready?1:0}
/* the felt board does not survive the sword: it splits along the X, the pieces go, a stump is left */
function cineBreak(h,s,fx,fw,fh,fyT,hr){const h2=Math.max(0,h-.06),G=s*300,cy=fyT+fh/2,L=fx-fw/2,R=fx+fw/2,B=fyT+fh,C=[fx,cy],hot=Math.max(0,1-h/1.4),ember=Math.max(0,1-h/3.2);
  g.save();g.globalCompositeOperation='source-over';
  // dust rises off the table
  for(let i=0;i<7;i++){const k=h/2.6;if(k>=1)break;const px=fx+(hr(i+200)-.5)*fw*2.4+h*s*14*(hr(i+210)-.3),py=B-s*6-h*s*(8+14*hr(i+220)),r=s*(8+10*hr(i+230))*(1+h*1.4),gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,140,125,${.32*(1-k)})`);gr.addColorStop(1,'rgba(150,140,125,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,r,0,6.283);g.fill()}
  // the stump: a jagged bit of frame left standing
  const sh=fh*.11;g.fillStyle='#1f4a2c';g.beginPath();g.moveTo(L,B);g.lineTo(L,B-sh);g.lineTo(L+fw*.22,B-sh*.45);g.lineTo(L+fw*.4,B-sh*1.1);g.lineTo(L+fw*.62,B-sh*.3);g.lineTo(L+fw*.8,B-sh*.8);g.lineTo(R,B-sh*.5);g.lineTo(R,B);g.closePath();g.fill();
  g.strokeStyle='#6b4a2a';g.lineWidth=4;g.beginPath();g.moveTo(L,B-sh);g.lineTo(L,B);g.lineTo(R,B);g.lineTo(R,B-sh*.5);g.stroke();
  g.strokeStyle=hot>.25?hexA('#bfeaff',hot):hexA('#ff9a40',.8*ember);g.lineWidth=2;g.beginPath();g.moveTo(L,B-sh);g.lineTo(L+fw*.22,B-sh*.45);g.lineTo(L+fw*.4,B-sh*1.1);g.lineTo(L+fw*.62,B-sh*.3);g.lineTo(L+fw*.8,B-sh*.8);g.lineTo(R,B-sh*.5);g.stroke();
  if(ember>0){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const px=L+fw*(.1+.2*i),py=B-sh*.6-((h*s*20+i*13)%(s*26)),a2=ember*(1-((h*s*20+i*13)%(s*26))/(s*26));g.fillStyle=hexA('#ffb060',a2*.9);g.fillRect(px+Math.sin(h*4+i)*3,py,2,2)}g.globalCompositeOperation='source-over'}
  // four big pieces, cut along the X
  const top=B-sh,cs=[[L,fyT],[R,fyT],[R,top],[L,top]],cc=[fx,(fyT+top)/2],V=[[.45,-.9,4.2],[1.25,-.35,-6.5],[.7,.1,3],[.25,-.55,-5.2]];
  for(let q=0;q<4;q++){const a1=cs[q],b1=cs[(q+1)%4],gx=(a1[0]+b1[0]+cc[0])/3,gy=(a1[1]+b1[1]+cc[1])/3,v=V[q],px=gx+v[0]*s*150*h2,py=gy+v[1]*s*150*h2+.5*G*h2*h2,rot=v[2]*h2;if(py>H+fh)continue;
    g.save();g.translate(px,py);g.rotate(rot);const P=[[a1[0]-gx,a1[1]-gy],[b1[0]-gx,b1[1]-gy],[cc[0]-gx,cc[1]-gy]];
    g.fillStyle='#1f4a2c';g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.closePath();g.fill();
    g.fillStyle='rgba(10,10,8,.35)';g.beginPath();g.arc((P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3,3,0,6.283);g.fill();
    g.strokeStyle='#6b4a2a';g.lineWidth=4;g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.stroke();
    g.strokeStyle=hot>.25?hexA('#dff6ff',hot):hexA('#ff9a40',.7*ember);g.lineWidth=2.5;g.beginPath();g.moveTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.lineTo(P[0][0],P[0][1]);g.stroke();g.restore()}
  // shards
  for(let i=0;i<26;i++){const ox=L+fw*hr(i+300),oy=fyT+(top-fyT)*hr(i+310),dx=ox-C[0],dy=oy-C[1],dl=Math.hypot(dx,dy)||1,sp=s*(90+220*hr(i+320)),vx=dx/dl*sp*.6+s*120*hr(i+330),vy=dy/dl*sp*.6-s*80*hr(i+340),px=ox+vx*h2,py=oy+vy*h2+.5*G*h2*h2,z=s*(1.2+2.6*hr(i+350));if(py>H+20)continue;
    g.save();g.translate(px,py);g.rotate(h2*(hr(i+360)-.5)*22);g.fillStyle=i%5===0?'#6b4a2a':i%7===0&&hot>.4?hexA('#dff6ff',hot):'#24502f';g.beginPath();g.moveTo(-z,-z*.6);g.lineTo(z,-z*.2);g.lineTo(-z*.2,z);g.closePath();g.fill();g.restore()}
  g.restore()}
/* the sword reveal on the measuring stage: circles fold into the hand, the sword forms, lightning climbs it, one swing, the wave splits the felt */
function cineBlade(t,a,s,sum,end,rx,feet,mx0,my0,mx1,my1,fx,fw,fh,fyT){const d=t-a.fly,hr=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)},A=Math.atan2(my1-my0,mx1-mx0),PI2=Math.PI/2,lerp=(x,y,f)=>x+(y-x)*f,eo=f=>1-Math.pow(1-f,3),SW=.9,WL=1.0,cy=fyT+fh*.5;
  if(t>a.raise&&end>0){
    // 1 · the circles turn at the hand, then fold into it
    if(d<.3){const fold=d>0?eo(d/.3):0,al=Math.min(1,sum*3)*(1-fold*.9),sc=1-fold;
      kitRune(mx0,my0,(s*30*(1-.6*sum)+8)*sc+2,T*8,'#9fe0ff',al,1);kitRune(mx0,my0,(s*6+s*22*sum)*sc+2,-T*6,'#e8fbff',al,1);kitRune(rx,feet,s*34,T*2,'#5fc8ff',.6*al,.38);
      if(sum>.15)vfxDraw('rad',0,(T*24|0)%2,mx0,my0,T*4,.12+.3*sum*(1-fold),.8*al);
      if(d>0&&d<.12){const f=d/.12,gr=g.createRadialGradient(mx0,my0,0,mx0,my0,s*30);gr.addColorStop(0,hexA('#ffffff',.9*(1-f)));gr.addColorStop(.35,hexA('#9fe0ff',.5*(1-f)));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(mx0,my0,s*30,0,6.283);g.fill()}}
    // 2 · the sword: forms, rises, charges, swings once, then breaks into light
    if(d>0){const grow=eo(clamp(d/.22,0,1)),rz=clamp((d-.18)/.45,0,1),er=1-Math.pow(1-rz,2),sw=clamp((d-SW)/.14,0,1),es=sw*sw*(3-2*sw),UP=-2.05,DN=A+1.05,
        ba=sw>0?lerp(UP,DN,es):lerp(-.55,UP,er),hx=rx+s*8+s*3*es,hy=feet-s*31-s*3*er*(1-es),len=s*42*grow,dis=d>1.2?clamp(1-(d-1.2)/.32,0,1):1,al=end*dis;
      if(sw>0&&sw<1)for(let j=4;j>=1;j--)kitBlade(hx,hy,lerp(UP,DN,Math.max(0,es-j*.09)),len,al*.22*(1-j/5));
      if(al>0)kitBlade(hx,hy,ba,len,al);
      const tx=hx+Math.cos(ba)*len,ty=hy+Math.sin(ba)*len;
      if(d>.3&&d<SW+.05){const ch=clamp((d-.3)/.5,0,1);g.strokeStyle=hexA('#e8fbff',.55+.4*ch);g.lineWidth=1.6;for(let n=0;n<1+(ch*3|0);n++)rlZig(hx,hy,tx+rnd(-6,6),ty+rnd(-6,6),6+8*ch,7);
        vfxDraw('rad',0,(T*28|0)%2,tx,ty,T*5,.14+.22*ch,.5+.5*ch);vfxDraw('chg',0,(T*14|0)%7,tx,ty,T*1.5,s*(.12+.2*ch),.35+.4*ch);if(ch>.4)vfxDraw('cring',0,1+((T*10|0)%3),hx,hy,-T*3,s*.22*ch,.5*ch);
        const gr=g.createRadialGradient(hx,hy,0,hx,hy,s*26*ch+4);gr.addColorStop(0,hexA('#bfeaff',.35*ch));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(hx,hy,s*26*ch+4,0,6.283);g.fill()}
      if(dis<1&&dis>0){const k2=1-dis;for(let i=0;i<18;i++){const u=hr(i),px=hx+Math.cos(ba)*len*u+(hr(i+40)-.5)*s*10*k2,py=hy+Math.sin(ba)*len*u-s*(10+26*hr(i+80))*k2;g.fillStyle=hexA(i%3?'#9fe0ff':'#ffffff',dis);g.fillRect(px-1.5,py-1.5,3,3)}}}
    // 3 · the swing itself, in slash art
    if(d>SW-.02&&d<SW+.34){const f=(d-SW+.02)/.36,fr=f*6,cx=rx+s*8+Math.cos(A)*s*22,cy2=feet-s*36+Math.sin(A)*s*22;
      const eo2=x=>1-Math.pow(1-x,3),UP=-2.05,DN=A+1.05,hd=eo2(Math.min(1,f/.45)),tl=eo2(Math.max(0,(f-.15)/.85)),fa=f>.55?1-(f-.55)/.45:1;crescent(rx+s*8,feet-s*31,s*44*(1+.06*f),UP+(DN-UP)*tl,UP+(DN-UP)*hd,s*9*(1-.3*f),fa,.9,0);crescent(rx+s*8,feet-s*31,s*34,UP+(DN-UP)*tl,UP+(DN-UP)*hd*.97,s*3.5,.5*fa,.9,0)}
    // 4 · the wave crosses the hall
    if(d>WL&&t<a.hit){const f=clamp((d-WL)/(a.hit-a.fly-WL),0,1),e=f*f*(1.6-.6*f),sx0=rx+s*22,sy0=feet-s*42,P2=u=>[sx0+(mx1-sx0)*u,sy0+(my1-sy0)*u],sc=s*(.55+.4*f);
      const [qx,qy]=P2(Math.max(0,e-.35)),[wx,wy]=P2(e),gl=g.createLinearGradient(qx,qy,wx,wy);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,hexA('#9fe0ff',.45));g.strokeStyle=gl;g.lineWidth=s*10;g.lineCap='round';g.beginPath();g.moveTo(qx,qy);g.lineTo(wx,wy);g.stroke();
      for(let j=4;j>=0;j--){const [gx,gy]=P2(Math.max(0,e-j*.04)),Rw=sc*30*(1-j*.05);crescent(gx-Math.cos(A)*Rw,gy-Math.sin(A)*Rw,Rw,A-.95*(1-j*.1),A+.95*(1-j*.1),sc*6.5*(1-j*.15),j?.35*(1-j/5):1,1,1)}
      vfxDraw('rad',0,(T*30|0)%2,wx+Math.cos(A)*s*8,wy,T*6,.25+.2*f,.7);
      g.strokeStyle=hexA('#ffffff',.85);g.lineWidth=1.6;for(let n=0;n<2;n++){const ra=A+PI2*(n?1:-1)+rnd(-.5,.5);rlZig(wx,wy,wx+Math.cos(ra)*s*rnd(14,26),wy+Math.sin(ra)*s*rnd(14,26),5,5)}
      for(let i=0;i<20;i++){const u=hr(i)*e,age=e-u;if(age>.3)continue;const [px,py]=P2(u),o=(hr(i+30)-.5)*s*22,dr=age*s*30;g.fillStyle=hexA(i%4?'#9fe0ff':'#ffffff',1-age/.3);g.fillRect(px-Math.sin(A)*o-1.5,py+Math.cos(A)*o+dr-1.5,3,3)}}}
  // 5 · the hit: flash, burst, an X through the felt, the cut stays
  if(t>a.hit){const h=t-a.hit;cineBreak(h,s,fx,fw,fh,fyT,hr);
    if(h<.35){const f=h/.35,wx=mx1+f*W*.5,Rw=s*30*(1+f*.4);crescent(wx-Math.cos(A)*Rw,my1+f*s*6-Math.sin(A)*Rw,Rw,A-.95,A+.95,s*6*(1-f*.5),1-f,1,1)}
    if(h<.25){g.fillStyle=hexA('#dff6ff',.32*(1-h/.25));g.fillRect(-60,-60,W+120,H+120)}
    if(h<.5){const f=h/.5;vfxDraw('zap',0,Math.min(6,3+f*4),mx1,my1,.4,s*(.38+.18*f),.6*(1-f*f));vfxDraw('xcut',0,f*5,fx,cy,-.2,fh/150*1.05,.85*(1-f*f))}
    if(h<.6){const f=h/.6;g.save();g.translate(mx1,my1+s*6);g.scale(1,.55);vfxDraw('shock',0,5+f*5.9,0,0,0,s*(.7+.5*f),.55*(1-f));g.restore();vfxDraw('blast',0,5+f*3.9,mx1,my1,0,s*.5,.25*(1-f))}
    if(h<.5){const k3=1-h/.5;vfxDraw('rad',0,(h*28|0)%2,mx1,my1,1.1,s*.26*(1+h*2.2),k3*.7);vfxDraw('rad',0,((h*28|0)+1)%2,mx1,my1,2.4,s*.2*(1+h*2.6),k3*.5)}
    if(h<.45){const f=h/.45,fr=f*6,sc=fh/150*1.15;vfxDraw('sl',4,fr,fx,cy,-.42,sc,1.3*(1-f*.6));vfxDraw('sl',4,Math.max(0,fr-.8),fx,cy,.42,sc,1.3*(1-f*.6),1)}
    if(h<.4){const f=h/.4,R=s*14+f*W*.45;g.strokeStyle=hexA('#bfeaff',.8*(1-f));g.lineWidth=3*(1-f)+1;g.beginPath();g.ellipse(mx1,my1,R,R*.55,0,0,6.283);g.stroke()}
    if(h<.9)for(let i=0;i<28;i++){const an=Math.PI+(hr(i)-.5)*3.6,v=s*(50+150*hr(i+60)),px=mx1+Math.cos(an)*v*h,py=my1+Math.sin(an)*v*h+s*90*h*h,al=1-h/.9;g.strokeStyle=hexA(i%3?'#9fe0ff':'#ffffff',al);g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(px-Math.cos(an)*6,py-Math.sin(an)*6-s*4*h);g.stroke()}
}}

function cineShow(){const k=KITK.indexOf(P&&P.kit)>=0?P.kit:'blade';const fly={blade:'Two circles of light turn at his hand, and a sword comes out of them.',aegis:'Four shields of light come up around him and start to turn.',comet:'He jumps. He goes up a lot higher than a person should.'}[k];
  return {rank:'E-',sub:'PROJECTILE · NEGLIGIBLE',show:k,caps:[['raise',0,'He does not send the mote.'],['fly',0,fly],['hit',0,'The plates hum, then go quiet. They only know how to read motes.'],['stamp',0,k==='blade'?'Quill looks at what is left of the felt for a long time. Then he stamps anyway.':'Quill looks at the felt for a long time. Then he stamps anyway.']],
   lines:[['Ticket ninety-three','That wasn\'t a mote.'],['Somewhere at the back','Is that allowed? Is anyone going to say if that\'s allowed?'],['Ticket eighty-eight','I got a D for lighting a candle.'],['The girl in the borrowed coat','…forty-one Cistern Street. Forty-one…'],['Proctor Quill','The plates read motes, Mr Vey. Only motes. Sit down.']]}}
function cineShowFx(C,t,a,s,mx0,my0,mx1,my1,tY,th,fx,fw,fh,fyT){const k=C.show,rx=W*.17,feet=tY+th+s*18;g.save();g.globalCompositeOperation='lighter';
  const sum=clamp((t-a.raise)/(a.fly-a.raise),0,1),end=t>a.stamp+.6?clamp(1-(t-a.stamp-.6)/.5,0,1):1;
  if(k==='blade')cineBlade(t,a,s,sum,end,rx,feet,mx0,my0,mx1,my1,fx,fw,fh,fyT);
  if(k==='aegis'&&t>a.raise&&end>0){const al=Math.min(1,sum*2.5)*end,cy=feet-s*30;kitRune(rx,feet,s*38,T*1.5,'#ffe9a8',.7*al,.38);if(t<a.fly+.4)kitRune(rx,cy,s*40*(1-.5*sum)+10,-T*5,'#fff4c0',al*(t>a.fly?1-(t-a.fly)/.4:1),1);
    const sp=clamp((t-a.fly)/.4,0,1);for(let i=0;i<4;i++){const an=T*3.6+i*1.5708,x=rx+Math.cos(an)*s*28*sp,y=cy+Math.sin(an)*s*18*sp,h=s*9,sx=.55+.45*Math.abs(Math.cos(an));if(sp<=0)break;g.save();g.translate(x,y);g.scale(sx,1);g.fillStyle=hexA('#ffe08a',.75*al);g.strokeStyle=hexA('#ffffff',al);g.lineWidth=2;g.beginPath();g.moveTo(0,-h);g.lineTo(h*.7,-h*.55);g.lineTo(h*.6,h*.35);g.lineTo(0,h);g.lineTo(-h*.6,h*.35);g.lineTo(-h*.7,-h*.55);g.closePath();g.fill();g.stroke();g.restore()}}
  if(k==='comet'&&t>a.raise){const al=Math.min(1,sum*2.5);if(t<a.hit)kitRune(rx,feet,s*36*(.4+.6*sum),T*6,'#ffb35a',al,.38);
    if(t>a.fly&&t<a.hit){const f=clamp((t-a.fly)/(a.hit-a.fly),0,1),ly=feet-s*30-Math.sin(f*Math.PI)*H*.22,gr=g.createRadialGradient(rx,ly,0,rx,ly,s*26);gr.addColorStop(0,hexA('#ffffff',.85));gr.addColorStop(.4,hexA('#ffcf6a',.5));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(rx,ly,s*26,0,6.283);g.fill();
      if(f>.5){g.strokeStyle=hexA('#ffb35a',.6);g.lineWidth=s*10;g.lineCap='round';g.beginPath();g.moveTo(rx,ly);g.lineTo(rx,ly-s*40);g.stroke()}}
    if(t>a.hit){const f=clamp((t-a.hit)/.7,0,1);if(f<1){g.strokeStyle=hexA('#ffcf8a',1-f);g.lineWidth=4;g.beginPath();g.ellipse(rx,feet,s*20+f*W*.5,(s*20+f*W*.5)*.38,0,0,6.283);g.stroke()}
      g.fillStyle=hexA('#ff7a2a',.25*Math.max(.3,1-(t-a.hit)/2));g.beginPath();g.ellipse(rx,feet,s*26,s*10,0,0,6.283);g.fill()}}
  g.restore()}
const CINE={measure:{rank:'E-',sub:'PROJECTILE · NEGLIGIBLE',caps:[['raise',0,'Same mote. Same pace.'],['fly',1.3,'Halfway across, it dips, as if it has remembered something.'],['hit',0,'It touches the felt. It goes out.'],['stamp',0,'Quill breathes on the dry pad, and stamps.']],
 lines:[['Ticket ninety-three','Was that the whole thing?'],['Somewhere at the back','My nan\'s kettle gives off more than that.'],['Ticket eighty-eight, not looking up','Bad luck, mate.'],['The girl in the borrowed coat','…forty-one Cistern Street. Forty-one Cistern Street…'],['Ticket ninety-two','Oh no. I\'m next.']]}};
