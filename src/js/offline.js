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
/* New versions. The page knows its own build (<meta name="measured-build">, written by tools/build.js) and asks the
   server for version.json (a few bytes) when the app opens or comes back to the front. When a newer build is out:
   on the title screen it updates right away; in the hub it asks first ("A new version is out"); in a story scene or
   a fight it waits until you are back in the hub. Updating saves first, then reloads: the offline helper (sw.js)
   then shows its "Getting the new version" screen with a progress bar and starts the new game when it is kept. */
;(function(){var me=document.querySelector('meta[name="measured-build"]'),mine=me&&me.content;if(!mine||mine.charAt(0)==='@'||!window.fetch)return;
var want=null,card=null,busy=false;
function mode(){try{return ASC.dbg.mode}catch(e){return 'title'}}
function go(){try{sessionStorage.setItem('msr.upd',want)}catch(e){}try{ASC.eng.save()}catch(e){}setTimeout(function(){location.reload()},150)}
function hide(){if(card){card.remove();card=null}}
function show(){if(card)return;card=document.createElement('div');card.id='msr-upd';
  card.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:10000;width:min(300px,84vw);padding:18px 18px 14px;border-radius:14px;background:rgba(10,12,18,.96);border:1px solid rgba(216,178,92,.7);box-shadow:0 10px 40px rgba(0,0,0,.6);color:#f1e6c8;font:15px/1.4 system-ui,-apple-system,sans-serif;text-align:center';
  card.innerHTML='<div style="font-weight:700;font-size:17px;margin-bottom:6px">A new version is out</div><div style="color:#c9bfa6;font-size:14px">Update now? Your game is saved first.</div>'+
    '<button data-a="go" style="display:block;width:100%;margin-top:14px;padding:12px;border:0;border-radius:9px;background:linear-gradient(180deg,#f0d48a,#c99a3c);color:#1a1206;font:700 16px system-ui,sans-serif">Update</button>'+
    '<button data-a="later" style="display:block;width:100%;margin-top:8px;padding:10px;border:1px solid rgba(216,178,92,.45);border-radius:9px;background:transparent;color:#e9d9ae;font:600 15px system-ui,sans-serif">Later</button>';
  card.addEventListener('click',function(ev){var a=ev.target&&ev.target.getAttribute('data-a');if(a==='go')go();else if(a==='later'){hide();try{sessionStorage.setItem('msr.upd',want)}catch(e){}}});
  document.body.appendChild(card)}
function offer(){if(!want)return;var m=mode();if(m==='title'||!m){hide();go();return}
  if(m==='hub'){show();return}hide();setTimeout(offer,2000)}// a story scene or a fight: ask once you are back in the hub
function check(){if(busy||document.hidden||navigator.onLine===false)return;busy=true;
  fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){busy=false;
    var done='';try{done=sessionStorage.getItem('msr.upd')||''}catch(e){}
    if(j&&j.v&&j.v!==mine&&j.v!==done&&!want){want=j.v;offer()}}).catch(function(){busy=false})}
addEventListener('load',function(){setTimeout(check,3000)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(check,800)});
setInterval(check,20*60*1000)})();
