/* reactions */
function bkWho(){if(!B)return null;if(B.helper&&BKX.f[B.helper.id])return B.helper.id;if(B.witness&&BKX.f[B.witness])return B.witness;if(B.prot&&BKX.f[B.prot.id])return B.prot.id;return null}
function bkPick(a){return a[Math.floor(Math.random()*a.length)]}
let bkEl=null,bkT=0;
function bark(id,line){if(!line||B&&B.p3)return;if(!bkEl){bkEl=document.createElement('div');bkEl.id='bark';bkEl.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 118px);transform:translateX(-50%);max-width:min(88vw,420px);background:rgba(12,14,18,.9);border:1px solid rgba(232,220,190,.35);border-left:3px solid #e8c37a;border-radius:10px;padding:8px 12px;font:15px/1.3 "Crimson Pro",Georgia,serif;color:#efe6d4;z-index:60;pointer-events:none;transition:opacity .3s;opacity:0';document.body.appendChild(bkEl)}
  const c=CAST[id],nm=c?fillN(c.name):'';bkEl.innerHTML=(nm?`<b style="color:#e8c37a;font-family:'Barlow Condensed',sans-serif;letter-spacing:.03em">${esc(nm)}</b> `:'')+esc(fillN(line).replace('{t}',B?fmtT(B.t):''));bkEl.style.opacity=1;clearTimeout(bkT);bkT=setTimeout(()=>{bkEl.style.opacity=0},3800)}
function bkSay(kind){if(!B||B.ended)return;B.bk=B.bk||{};const now=B.t;if(B.bk.last&&now-B.bk.last<7)return;if(B.bk[kind]&&now-B.bk[kind]<22)return;const who=bkWho();
  if(!who){B.bk.missed=B.bk.missed||kind;return}const L=BKX.f[who][kind];if(!L)return;B.bk.last=now;B.bk[kind]=now;bark(who,bkPick(L))}
/* Dynamic reactions: whoever is with him reacts to the move he just used. First sight is a question; after that the line depends on how strong he has become. */
const DYN={
 blade:{first:["It came out of your hand. The sword came out of your hand.","Where did that come from? You had nothing a second ago.","It's gone. Where did it go? It was right there."],
  lo:["Your papers say E-minus. That was not E-minus.","Careful. You nearly took my ear off.","Your hand's still glowing where you held it."],
  mid:["It came out quicker that time. I barely saw it.","It's longer than last time. I'm sure of it.","That cut went through the wall behind them too."],
  hi:["I don't think anything could stop that sword.","The air's still humming where you swung it.","I used to worry about you. Now I worry about them."]},
 aegis:{first:["What are those? Shields? Where are they coming from?","Things are bouncing off you. Why are things bouncing off you?","Those lights around you. Are they yours?"],
  lo:["Stay behind the lights. Got it.","That one should have hit you. It didn't.","I'm standing closer to you from now on."],
  mid:["They've stopped even trying to hit you.","More shields than last time. Four? Five?","You didn't even look. The shields did it for you."],
  hi:["Nothing gets through that. Nothing.","They're hitting it like rain on a window.","I've seen city walls with more gaps in them."]},
 comet:{first:["You jumped. You went up past the roofs. People don't do that.","Where did you go? Up? How far up?","Did you just fall out of the sky on purpose?"],
  lo:["My ears are still ringing.","The ground's still hot where you landed.","Warn me before you do that. Please."],
  mid:["That hole wasn't there before you landed.","You came down right on the biggest group. You aimed that.","I felt that through my boots."],
  hi:["That shook windows three streets away.","There's a crater. You made a crater.","I don't think you need the ground any more."]},
 starfall:{first:["Did the stars just fall on them? Was that you?","Lights came down out of the sky. Tell me that was you.","You pointed up. Then the sky answered."],
  lo:["One of those landed far too close to me.","Is it safe to look up now?","The ground's full of little burnt holes."],
  mid:["You're calling more down every time.","They hit exactly where you looked.","I'm getting used to the sky falling. I don't like that."],
  hi:["It's like a storm that does what it's told.","The whole street lit up. Every window.","Nobody stands under that and gets back up."]},
 thousand:{first:["How many was that? A hundred? More?","The air was full of them. All of them yours?","What did you just do? Everything went white."],
  lo:["I can't see. Give me a second. I can't see.","My hair's standing up. All of it.","That's not a mote. That's a lot of motes."],
  mid:["You did it again. The air still tastes of it.","They didn't even have time to turn round.","I counted to a hundred and gave up."],
  hi:["That wasn't a spell. That was weather.","There's nobody left to hit. You know that, right?","If the Registry saw that, they'd need a new letter."]},
 skip:{first:["They all got pulled in. Like water down a drain. Was that you?","You threw something and everything fell into it. What was that?","Where did they all go? They went into that little knot of light."],
  lo:["My boots slid towards it. Warn me next time.","It pulled the rubbish in too. Handy.","Everything just... went to one spot."],
  mid:["That pull is getting stronger.","You throw it and they line up for you. Neat.","Even the big one couldn't hold on."],
  hi:["It's like you pulled the plug out of the street.","Nothing can stand still near that.","I felt it in my teeth from here."]},
 volley:{first:["A whole ring of darts. They just waited in the air. Then they went. How?","They hung there. Like wasps. Then they all picked someone.","Where did that ring come from? It was all around you."],
  lo:["Some of them nearly picked me.","It's like a swarm that knows who to sting.","That's a lot of little holes."],
  mid:["More darts than last time. I counted.","They didn't miss once.","They wait for you to say go. Don't they?"],
  hi:["A wall of darts. Then no wall. Then no enemies.","They don't hang around now. They're gone before I blink.","I've seen fewer bees in a hive."]},
 halo:{first:["There's a crown of lights going round your head. Are you a king now?","Those lights are shooting by themselves. You're not even aiming.","They ate that arrow. The lights ate it."],
  lo:["Don't point that crown at me.","It shoots while you run. That's not fair. Good, but not fair.","Your hair's sticking up under it."],
  mid:["They catch everything thrown at you.","It lasts longer every time.","I stopped ducking. The crown does it for me."],
  hi:["Nothing gets near your head now. Nothing.","It's like a storm with a hat on.","Even their best shots just vanish into it."]},
 needle:{first:["That went straight through them. And the next one.","What was that line? It was so bright.","You held it, and then it just went. Like a nail."],
  lo:["Remind me never to stand in front of you.","There's a hole in the wall now. A neat one.","It went through three of them. Three."],
  mid:["You aimed that one. I watched you aim it.","Straighter than a ruler.","It's going further every time."],
  hi:["I think that went through the whole district.","I didn't even see it leave your hand.","You could hit a coin from across the river."]}
};
const DYNP={
 pia:{skip:"They all fell into the little ball! Do it to Bo's homework.",volley:"A RING of darts. They waited for you! Why do they wait for you?",halo:"You've got a CROWN. A light crown. I want one.",blade:"It came out of your HAND. A whole sword. Out of your HAND.",aegis:"Do it again. Can I stand in it? I'm standing in it.",comet:"You FLEW. Don't tell me you jumped. You flew.",starfall:"You made the sky fall down. I'm telling everyone. I'm not telling anyone.",thousand:"That was the best thing I've ever seen and I'm never sleeping again.",needle:"Teach me that one. I'll be careful. Mostly."},
 maren:{skip:"You pulled them all into one place. Like sweeping a floor. Who taught you to sweep like that?",volley:"All those little darts. In a ring. Around my son.",halo:"You've got a crown of lights. I don't know whether to be proud or scared.",blade:"Something came out of your hand. Was that a sword? Who taught you that?",aegis:"Those lights. Are they keeping you safe? Good. Keep them.",comet:"Get down from... oh. You're down. Don't do that again.",starfall:"That was you? The lights? Look at me. That was you?",thousand:"I'm your mother and I've never seen that. Why have I never seen that?",needle:"That's dangerous. Be careful where you point it."},
 ama:{blade:"A sword? Out of your hand? {N}, what is that?",aegis:"What are those lights going round you? Are they yours?",comet:"You went over the roof. People don't go over roofs!"},
 varga:{blade:"A sword. Your papers say projectile. Explain the sword.",aegis:"Shields. You don't have shields. And yet. Shields.",comet:"Mr Vey. Where are you going? Up? Why up?"},
 corin:{blade:"Where did that blade come from? That's not in your file.",aegis:"Those shields aren't Registry issue. What are they?",comet:"You left the ground. Nobody told me you could leave the ground."},
 penhallow:{blade:"A sword now. Where was the sword hiding?",aegis:"Shields that move on their own. Interesting.",comet:"Up and down like a siege stone. Very interesting."},
 bran:{skip:"Pulled them all into a heap. Saves walking.",volley:"Darts in a ring. Like wasps with manners.",halo:"Lights round your head. Don't let it go to your head.",blade:"Sword out of thin air. Right. Of course it is.",aegis:"Shields. Good. Means I don't have to be one.",comet:"Next time you go up, take me. No. Don't.",starfall:"Long time doing this job. Never seen the sky help.",thousand:"I've stood next to B-ranks. None of them did that.",needle:"Clean hole. I respect a clean hole."}
};
/* After the fight: the watcher asks about the move they saw, not just the sparks. W = the watcher. */
const ASK={
 _:{starfall:[['W',"And the lights that fell out of the sky. Right where you pointed. Was that you?"],['me',"Maybe a little."],['W',"There's no 'a little' with the sky."]],
  thousand:[['W',"And that last thing. The air went white. How many sparks was that? A hundred?"],['me',"I don't really count them."],['W',"Somebody will. Somebody always counts."]],
  skip:[['W',"And that thing you threw. Everything got sucked into it. Like a drain."],['me',"It pulls. Then it pops."],['W',"Pulls and pops. That's not a spell they teach at the Registry."]],
  volley:[['W',"And that ring of darts. They waited in the air. Then they all went at once."],['me',"They wait for me."],['W',"Darts don't wait for people. Yours do. Think about that."]],
  halo:[['W',"And the crown of lights. It shot by itself. It ate arrows."],['me',"It looks after my head."],['W',"Most people use a hat."]],
  needle:[['W',"And that line of light. It went through three of them, then the wall."],['me',"I aimed it."],['W',"That's what worries me. You aimed it."]]},
 ama:{blade:[['ama',"And the sword. Don't tell me there was no sword. It came out of your hand. Then it was gone."],['me',"It just comes when I need it."],['ama',"Give me your hand. ... It's hot. Of course it's hot. Does it burn after?"],['me',"A bit."],['ama',"Then that's one more thing for my notes."]],
  aegis:[['ama',"And those lights going round you. Things hit them and bounced off. What are they?"],['me',"Shields. I think. They just turn up."],['ama',"Good. I like anything that keeps you in one piece. I'd still like to know where they come from."]],
  comet:[['ama',"And you jumped. Over the roofs. Then you came down like a dropped anvil."],['me',"I landed okay."],['ama',"Knees, {N}. Nobody's knees do that. Sit. I'm looking at your knees."]]},
 varga:{blade:[['varga',"And then there's the sword."],['varga',"Your papers say projectile. A sword made of lightning is not a projectile, Mr Vey. I don't have a form for it."],['me',"Maybe it's a very short projectile."],['varga',"Don't be clever. It makes me want to write things down."]],
  aegis:[['varga',"And the shields. Four of them. They caught the shots and sent them back."],['varga',"Projectile casters throw things. They don't catch them. Who taught you to catch?"],['me',"Nobody. They just started."],['varga',"That is the worst answer you could give me. Thank you for it."]],
  comet:[['varga',"You also jumped about forty feet straight up."],['varga',"Then you came down on them like a bell off a tower. The floor is cracked. I checked."],['me',"I can pay for the floor."],['varga',"It's a sewer, Mr Vey. I'm not worried about the floor."]]},
 corin:{blade:[['corin',"And the blade. Where does a projectile caster get a blade?"],['me',"It's just light. Shaped a bit."],['corin',"Light doesn't cut through a shield. I'll have to write 'blade, origin unknown'. I hate writing 'unknown'."]],
  aegis:[['corin',"The shields too. One stopped a bolt at the back of your head. You never turned round."],['me',"They look out for me."],['corin',"Shields don't look. Unless yours do. Then that's another line in my report."]],
  comet:[['corin',"And you left the ground. Higher than the culvert roof. I watched you go up and come down."],['me',"Big jump."],['corin',"I've trained jumpers for ten years. That wasn't a jump. That was a fall you picked."]]},
 maren:{blade:[['maren',"And that sword. Out of your hand, like pulling a thread out of a sleeve."],['maren',"Does it hurt? Tell me the truth."],['me',"It tingles. Like when your foot goes to sleep."],['maren',"Then be careful with it. You only get two hands."]],
  aegis:[['maren',"The little lights going round you. They stopped every stone."],['me',"They keep me safe."],['maren',"Good. Then I'll stop holding my breath every time you go out. A little."]],
  comet:[['maren',"And you jumped over the washing lines. Over the roofs."],['me',"Sorry about the sheets."],['maren',"Forget the sheets. You flew, {N}. My son flew, and I was holding a peg."]]},
 penhallow:{blade:[['penhallow',"And a sword out of nowhere. Your file doesn't mention a sword."],['me',"It's new-ish."],['penhallow',"The army would pay a lot for new-ish."]],
  aegis:[['penhallow',"Shields that think for themselves. Do you know how many soldiers I'd trade for that?"],['me',"Please don't."],['penhallow',"I said 'would'. Listen to my words."]],
  comet:[['penhallow',"You dropped out of the sky like a siege stone. On a field, that breaks a line of men."],['me',"I don't want to break lines."],['penhallow',"Nobody does. Then one day they do."]]}
};
/* Which moves a watcher saw. The one he used most is saved as flag ask_<who>_<move>, so later scenes can ask about it ({ask:'who'} in a story step). */
const ASKK=['blade','aegis','comet','thousand','starfall','needle','halo','volley','skip'];
function abSeen(ab){if(!B||!B.witness||!DYN[ab])return;B.abN=B.abN||{};B.abN[ab]=(B.abN[ab]||0)+1;B.lastAb=ab;if(B.seen)askMark()}
function askMark(){const w=B&&B.witness;if(!w||w==='crowd'||!B.abN)return;let best=null,n=0;for(const k of ASKK){const c=(B.abN[k]||0)+(k===P.kit?.5:0);if(B.abN[k]&&c>n){n=c;best=k}}if(!best)return;for(const k of ASKK)delete P.flags['ask_'+w+'_'+k];P.flags['ask_'+w+'_'+best]=1}
function askSteps(w){const L=(ASK[w]||{}),out=[];let tail=out;for(const k of ASKK){const lines=L[k]||(ASK._[k]||[]).map(x=>[x[0]==='W'?w:x[0],x[1]]);if(!lines.length)continue;const node={if:'ask_'+w+'_'+k,then:lines,else:[]};tail.push(node);tail=node.else}return out}
function dynBand(){const t=+P.tier||0,r=P.rk?1:0;return t+r>=6?'hi':t+r>=3?'mid':'lo'}
function dynWho(){if(!B)return null;if(B.helper&&CAST[B.helper.id])return B.helper.id;if(B.prot&&CAST[B.prot.id])return B.prot.id;if(B.witness&&B.witness!=='crowd'&&B.seen&&CAST[B.witness])return B.witness;return null}
function dynSay(ab,force){if(!B||B.ended||!DYN[ab])return false;B.bk=B.bk||{};const now=B.t;if(B.bk.last&&now-B.bk.last<6)return false;const who=force&&CAST[force]?force:dynWho();if(!who)return false;
  P.flags.dynS=P.flags.dynS||{};const key=who+':'+ab,hall=P.flags.c1_show&&ab===P.kit&&['pia','quill','a1_coat'].includes(who),first=!P.flags.dynS[key]&&!hall;if(!first&&B.bk['d_'+ab]&&now-B.bk['d_'+ab]<25)return false;
  const line=first?((DYNP[who]&&DYNP[who][ab])||bkPick(DYN[ab].first)):bkPick(DYN[ab][dynBand()]);
  P.flags.dynS[key]=1;B.bk.last=now;B.bk['d_'+ab]=now;bark(who,line);
  if(first&&B.prot&&B.prot.id===who&&!P.knows.includes(who)){P.knows.push(who);P.flags['saw_'+who]=1;setTimeout(()=>{if(B)toast(fillN(CAST[who].name)+' knows.')},1400)}
  return true}
function bkSkill(big){if(!B)return;B.bk=B.bk||{};B.bk.sk=B.t;B.bk.sk0=B.kills;if(big)setTimeout(()=>bkSay('big'),600)}
function bkKill(){if(!B||!B.bk||B.bk.sk==null)return;if(B.t-B.bk.sk<1.3&&B.kills-B.bk.sk0>=4){B.bk.sk=null;bkSay('big')}}
function bkLoot(x){if(!B)return;if(x.r>=4){P.flags=P.flags||{};const best=P.flags.bkLoot;if(!best||x.r>best.r)P.flags.bkLoot={r:x.r,n:ASC.loot.name(x)};B.bk=B.bk||{};const who=bkWho();if(who&&BKX.f[who].loot&&!(B.bk.loot&&B.t-B.bk.loot<10)){B.bk.loot=B.t;B.bk.last=B.t;setTimeout(()=>bark(who,bkPick(BKX.f[who].loot)),900)}}}
function bkHub(){if(mode!=='hub'||!P||!P.flags||!P.flags.bkLoot)return;const L=P.flags.bkLoot;delete P.flags.bkLoot;save();const k=L.r>=5?'myth':'leg',pool=['pia','odile','maren'].filter(k=>k!=='pia'||P.ch<=CHAP.findIndex(c=>c.id==='c108'));if(LGC(P.ch)>=2)pool.push('wex','wex');const who=bkPick(pool.filter(w=>BKX.h[w]&&BKX.h[w][k]));if(who)bark(who,bkPick(BKX.h[who][k]))}
/*BKXEND*/
