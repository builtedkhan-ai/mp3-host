/* MEASURED — helper dev mode, part 1 of 2 (part 2 is js/dev.js; docs in tools/README.md and HANDOFF.md).
   For Claude helpers and test bots only. It is OFF unless the address has ?dev=1, and nothing turns it on by itself.
   A normal player only ever runs the one address test on the next line.
   When it is on, it runs before every other script and moves all game storage into a sandbox:
   - localStorage keys get a "dev:" prefix (the real save "msr.save" is never read or written),
   - IndexedDB databases get a "dev-" prefix (the spare save copy in phone.js),
   - the artifact-host cloud save is switched off.
   So jumping chapters or changing flags in dev mode can never touch a real save on the same browser. */
(function(){
var on=false;try{on=/[?&]dev=1(?:&|#|$)/.test(location.search)}catch(e){}
if(!on)return;
var A=window.ASC=window.ASC||{};A.devOn=true;
try{
  var S=Storage.prototype,gi=S.getItem,si=S.setItem,ri=S.removeItem,ky=S.key,PF='dev:';
  var lenGet=(Object.getOwnPropertyDescriptor(S,'length')||{}).get;
  var own=function(st){var out=[],n=lenGet?lenGet.call(st):0;for(var i=0;i<n;i++){var k=ky.call(st,i);if(k&&k.indexOf(PF)===0)out.push(k)}return out};
  S.getItem=function(k){return gi.call(this,PF+k)};
  S.setItem=function(k,v){return si.call(this,PF+k,v)};
  S.removeItem=function(k){return ri.call(this,PF+k)};
  S.key=function(i){var k=own(this)[i];return k==null?null:k.slice(PF.length)};
  var ln=Object.getOwnPropertyDescriptor(S,'length');if(ln&&ln.get)Object.defineProperty(S,'length',{configurable:true,get:function(){return own(this).length}});
  S.clear=function(){var st=this;own(st).forEach(function(k){ri.call(st,k)})};
}catch(e){}
try{if(window.indexedDB){var idb=window.indexedDB,op=idb.open.bind(idb),del=idb.deleteDatabase.bind(idb);
  idb.open=function(n,v){return v===undefined?op('dev-'+n):op('dev-'+n,v)};
  idb.deleteDatabase=function(n){return del('dev-'+n)}}}catch(e){}
try{if(window.claude)window.claude={use:function(){return Promise.resolve(null)}}}catch(e){}
})();
