function slotOf(s){return s==='ring1'||s==='ring2'?'ring':s}
var SL=['focus','gloves','coat','hood','boots','ring','amulet'],GEAR={},LB={};
SL.forEach(function(s){GEAR[s]=[];LB[s]=[];for(var i=0;i<10;i++)if(IM['b_'+s+'_'+i]!=null)GEAR[s].push(IM['b_'+s+'_'+i]);for(var j=0;j<6;j++)if(IM['l_'+s+'_'+j]!=null)LB[s].push(IM['l_'+s+'_'+j])});
function idOf(it){if(!it)return 0;if(it.tr)return GEAR.amulet[9];
  var uk=it.um?'u_'+it.um:it.st?'s_'+it.st+'_'+it.sp:it.ku?'k_'+it.ku:it.rl?'r_'+it.rl:it.q!=null?'q_'+it.q:null;
  if(uk&&IM[uk]!=null)return IM[uk];
  if(it.lb!=null&&LB[slotOf(it.s)]&&LB[slotOf(it.s)].length){var l=LB[slotOf(it.s)];return l[it.lb%l.length]}
  var g=GEAR[slotOf(it.s)]||GEAR.ring;return g[(it.b|0)%g.length]}
function boxId(k){return IM['x_'+k]!=null?IM['x_'+k]:IM.x_plain}
function matId(k){return IM['m_'+k]!=null?IM['m_'+k]:IM.m_slime}
var css='.gt i.ia{background-image:url("'+AT+'");background-repeat:no-repeat;background-size:'+COLS*100+'% '+ROWS*100+'%}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function a2(c,a){if(!c||c[0]!=='#')return c;var s=c.slice(1);if(s.length===3)s=s.replace(/./g,'$&$&');return '#'+s+a}
function pos(id){var c=id%COLS,r=Math.floor(id/COLS);return (c/(COLS-1)*100).toFixed(3)+'% '+(r/(ROWS-1)*100).toFixed(3)+'%'}
function tileId(id,col,r,sz){return '<span class="gt r'+(r|0)+'" style="--c:'+col+';--c3:'+a2(col,'40')+';--c6:'+a2(col,'99')+(sz?';--gs:'+sz+'px':'')+'"><i class="ia" style="background-position:'+pos(id)+'"></i></span>'}
var img=null;function sheet(){if(!img){img=new Image();img.decoding='async';img.src=AT}return img}
function draw(g,id,x,y,s,al){var im=sheet();if(!im.complete||!im.naturalWidth)return false;var c=id%COLS,r=Math.floor(id/COLS);
  if(al!=null){var o=g.globalAlpha;g.globalAlpha=o*al}g.drawImage(im,c*CELL,r*CELL,CELL,CELL,x-s/2,y-s/2,s,s);if(al!=null)g.globalAlpha=o;return true}
A.gi={
  N:Object.keys(IM).length,
  tile:function(it,sz){var L=A.loot,col=L&&L.col?L.col(it):'#ccc';return tileId(idOf(it),col,it.r,sz)},
  mat:function(k,col,r,sz){return tileId(matId(k),col,r,sz)},
  slot:function(s,col,r,sz){var g=GEAR[slotOf(s)]||GEAR.ring;return tileId(g[0],col,r,sz)},
  box:function(k,col,r,sz){return tileId(boxId(k),col,r,sz)},
  // canvas: an icon handle {id}; draw(g,handle or item,x,y,size,alpha) draws it centred, returns false until the sheet has loaded
  pic:function(it){return {gid:it&&it.box!=null?boxId(it.box):idOf(it)}},
  draw:function(g,h,x,y,s,al){if(!h)return false;var id=h.gid!=null?h.gid:idOf(h);return draw(g,id,x,y,s,al)},
  sheet:sheet
};
setTimeout(sheet,800);
})();
