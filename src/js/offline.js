(function(){if(!('serviceWorker' in navigator))return;var had=!!navigator.serviceWorker.controller,done=false;
function safe(){try{var m=window.ASC&&ASC.dbg&&ASC.dbg.mode;return !m||m==='title'||m==='hub'}catch(e){return true}}
function go(){if(done)return;if(safe()){done=true;location.reload()}else setTimeout(go,1500)}
navigator.serviceWorker.addEventListener('controllerchange',function(){if(had)go();had=true});
var dlE=null;function dlShow(t,done){try{if(!dlE){dlE=document.createElement('div');dlE.id='dlm';dlE.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translateX(-50%);z-index:9999;padding:6px 14px 8px;border-radius:14px;background:rgba(8,10,14,.82);border:1px solid rgba(159,243,255,.35);color:#cfeeff;font:600 13px system-ui,sans-serif;min-width:170px;text-align:center;pointer-events:none;transition:opacity .6s';dlE.innerHTML='<div></div><div style="height:4px;margin-top:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden"><i style="display:block;height:100%;width:0;background:linear-gradient(90deg,#4fc3e8,#9ff3ff);transition:width .3s"></i></div>';document.body.appendChild(dlE)}
dlE.firstChild.textContent=t;dlE.querySelector('i').style.width=(done?100:Math.max(30,+t.replace(/\D/g,'')||0))+'%';
/* the pill only shows on the title screen, where nothing sits under it. In a story scene, a fight or the hub it would cover
   the health bar or the top buttons, so it stays hidden there and the game's own pop-up (which knows where the HUD is) says when it's done */
if(onTitle()){dlE.style.opacity=1;dlWatch()}else{dlE.style.opacity=0;if(done)dlToast(t)}
if(done)setTimeout(function(){dlE.style.opacity=0},3500)}catch(e){}}
function onTitle(){try{var m=window.ASC&&ASC.eng&&ASC.eng.mode;return !m||m==='title'}catch(e){return true}}
function dlToast(t){try{ASC.eng.toast(t,3200)}catch(e){}}
var dlW=0;function dlWatch(){if(dlW)return;dlW=setInterval(function(){if(!dlE||dlE.style.opacity==='0'){clearInterval(dlW);dlW=0;return}if(!onTitle()){dlE.style.opacity=0;clearInterval(dlW);dlW=0}},300)}
navigator.serviceWorker.addEventListener('message',function(ev){var m=ev.data||{};if(m.t!=='dl')return;if(m.p<0)dlShow('Offline save failed. Reopen with internet.',true);else if(m.p>=100)dlShow('✓ Ready to play offline',true);else dlShow('Saving for offline… '+m.p+'%',false)});
addEventListener('load',function(){if(window.caches)caches.keys().then(function(ks){var has=ks.some(function(k){return k.indexOf('measured-')===0});if(!has){dlShow('Saving for offline…',false);setTimeout(function(){if(dlE&&dlE.firstChild.textContent==='Saving for offline…')dlE.style.opacity=0},20000)}}).catch(function(){});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){
var up=function(){try{r.update()}catch(e){}};up();document.addEventListener('visibilitychange',function(){if(!document.hidden)up()});setInterval(up,30*60*1000)}).catch(function(){})})})()