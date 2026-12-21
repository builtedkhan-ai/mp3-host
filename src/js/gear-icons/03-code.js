var GEAR={"focus":[53,8,59,52,41,24,30,56,65,58],"gloves":[16,14,3,19,42,70,85,4,72,62],"coat":[28,66,84,5,34,69,75,39,22,48],"hood":[63,81,27,40,64,36,73,2,51,10],"boots":[47,79,33,18,32,83,25,13,1,7],"ring":[31,55,77,29,80,12,9,67,57,15],"amulet":[61,37,20,26,21,50,11,0,60,71]}, MAT={"slime":35,"bat":44,"wolf":45,"goblin":38,"archer":43,"golem":49,"knight":82,"mage":76,"spider":78,"wraith":74,"ogre":46,"drake":54}, BOX={"plain":6,"lock":68,"reliq":17,"gild":86,"myth":23,"umt":23};
var css='';
for(var i=0;i<P.length;i++){css+='.gi'+i+'{--m:url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='"+P[i]+"'/></svg>")+'")}';}
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function slotOf(s){return s==='ring1'||s==='ring2'?'ring':s}
var UQ={"k_gavel":87,"k_crack":88,"k_breach":89,"k_sound":90,"k_wick":91,"k_ledger":92,"k_arm":93,"k_lure":94,"k_hiwat":95,"k_names":96,"k_hook":97,"k_tether":98,"k_ballast":99,"k_deepeye":100,"k_chainb":101,"k_third":102,"k_ninth":103,"k_hunt":104,"k_snap":105,"k_drinker":106,"k_stair":107,"k_ladle":108,"k_weight":109,"k_spy":110,"k_siege":111,"k_wyrm":112,"k_fist":113,"k_took":114,"k_hollow":115,"k_lampeat":116,"k_council":117,"r_door":118,"r_forty":119,"r_nine":120,"r_heart":121,"r_flare":122,"r_scale":123,"r_shade":189,"r_debt":190,"r_lowtide":191,"r_match":192,"r_hollow":193,"r_coin":194,"s_ironrow_0":124,"s_ironrow_1":125,"s_ironrow_2":126,"s_ironrow_3":127,"s_gold_0":128,"s_gold_1":129,"s_gold_2":130,"s_gold_3":131,"s_diver_0":132,"s_diver_1":133,"s_diver_2":134,"s_diver_3":135,"s_wall_0":136,"s_wall_1":137,"s_wall_2":138,"s_wall_3":139,"u_sky":182,"u_hands":183,"u_tithe":184,"u_clear":185,"u_tide":186,"u_beyond":187,"u_blank":188},LB={"focus":[140,141,142,143,144,145],"gloves":[146,147,148,149,150,151],"coat":[152,153,154,155,156,157],"hood":[158,159,160,161,162,163],"boots":[164,165,166,167,168,169],"ring":[170,171,172,173,174,175],"amulet":[176,177,178,179,180,181]};
function idOf(it){if(!it)return 0;if(it.tr)return GEAR.amulet[9];var uk=it.um?'u_'+it.um:it.st?'s_'+it.st+'_'+it.sp:it.ku?'k_'+it.ku:it.rl?'r_'+it.rl:null;if(uk&&UQ[uk]!=null)return UQ[uk];if(it.lb!=null&&LB[slotOf(it.s)])return LB[slotOf(it.s)][it.lb%6];var g=GEAR[slotOf(it.s)]||GEAR.ring;return g[(it.b|0)%g.length]}
function a2(c,a){if(!c||c[0]!=='#')return c;var s=c.slice(1);if(s.length===3)s=s.replace(/./g,'$&$&');return '#'+s+a}
function tileId(id,col,r,sz){return '<span class="gt r'+(r|0)+'" style="--c:'+col+';--c3:'+a2(col,'40')+';--c6:'+a2(col,'99')+(sz?';--gs:'+sz+'px':'')+'"><i class="gi'+id+'"></i></span>'}
var cache={};
A.gi={
  N:N,
  tile:function(it,sz){var L=A.loot,col=L&&L.col?L.col(it):'#ccc';return tileId(idOf(it),col,it.r,sz)},
  mat:function(k,col,r,sz){return tileId(MAT[k]!=null?MAT[k]:MAT.slime,col,r,sz)},
  slot:function(s,col,r,sz){var g=GEAR[slotOf(s)]||GEAR.ring;return tileId(g[0],col,r,sz)},
  box:function(k,col,r,sz){return tileId(BOX[k]!=null?BOX[k]:BOX.plain,col,r,sz)},
  p2d:function(it){var id=it&&it.box!=null?(BOX[it.box]!=null?BOX[it.box]:BOX.plain):idOf(it);if(!cache[id]){try{cache[id]=new Path2D(P[id])}catch(e){cache[id]=null}}return cache[id]}
};
})();
