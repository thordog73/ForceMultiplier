/* Block Academy Voice Director v9 — voice type on the announcer screen, offline, player-controlled */
(function(){
'use strict';
if(window.BAVoice)return;
const KEY='fmba-voice-director-v7';
const PROFILES=[
 {id:'arcade',name:'Arcade Announcer',icon:'🎮',tag:'Fast, punchy, victory energy',rate:1.13,pitch:1.22,
  sample:'BLOCK ACADEMY! One puzzle. One pattern. Are you ready to spot the signal?',
  correct:['Signal spotted! Nice move!','That block fits! Keep it rolling.','You caught the pattern!','Beautiful play. The data agrees.','You are on a roll!','Bingo! Another block earned.','YES! That is statistical thinking.','Nailed it. The next puzzle awaits.'],
  wrong:['Close! Check the rule and try the next one.','Sneaky one! Look for the pattern, not the noise.','Not this time! The next block is yours.','Missed it! No worries: use the evidence.'],
  rule:['NEW RULE UNLOCKED! {rule}','Listen up, signal hunter! {rule}'],
  life:['Extra life earned! Studying just paid off.','Knowledge is power. And now it is an extra life!'],
  picture:['TEN BLOCKS! Picture complete!','LEVEL CLEARED! You built that one.'],
  streak:['Three in a row! The streak is alive!','Five straight! You are dialed in!']},
 {id:'gameshow',name:'Game Show Host',icon:'🎤',tag:'Dramatic reveals and big celebrations',rate:1.04,pitch:1.32,
  sample:'Ladies and gentlemen! The charts are in. Three choices! ONE winning answer!',
  correct:['And we have a WINNER!','Ding ding ding! Correct answer!','The judges say... absolutely correct!','The correct block... is YOURS!','Round of applause! That is right.','You found the golden answer!'],
  wrong:['Ooooh! Not quite. The next round is yours.','A daring choice! But the data disagrees.','The audience gasps! Review the clue.'],
  rule:['And now, a BRAND NEW RULE! {rule}','Contestants! Here is your next challenge: {rule}'],
  life:['Bonus round! You just earned a life.'],
  picture:['We have a complete picture! Put that trophy on the shelf!'],
  streak:['A winning streak! Someone stop the clock!']},
 {id:'professor',name:'The Curious Professor',icon:'🎓',tag:'Smart, warm, teaches the why',rate:.95,pitch:.99,
  sample:'Here is the fascinating thing about statistics: every pattern tells us what question to ask next.',
  correct:['Correct. You used the evidence.','Exactly. That distinction matters.','Good reasoning. The answer follows from the rule.','You spotted what the numbers show.','Precisely. Keep testing your understanding.'],
  wrong:['A useful mistake. Recheck the rule and the denominator.','Not quite. The evidence points elsewhere.','Interesting hypothesis. Let us test it against the data.'],
  rule:['Today we add a new idea. {rule}','Consider this rule carefully: {rule}'],
  life:['Good review. Knowledge regained, and one life restored.'],
  picture:['You completed the puzzle. That is meaningful progress.'],
  streak:['Several correct decisions in succession. Very good.']},
 {id:'drill',name:'Drill Instructor',icon:'🪖',tag:'Energetic commands, constructive discipline',rate:1.11,pitch:.76,
  sample:'EYES ON THE DATA! Find that pattern! Make the call and MOVE!',
  correct:['OUTSTANDING! You found it!','CORRECT! Execute the next round!','Strong decision! Keep moving!','THAT is how you read a chart!'],
  wrong:['NEGATIVE! Recheck the rule. Then get after it!','Not the target! Analyze and reload!','Missed signal! Review and move forward!'],
  rule:['NEW TRAINING STANDARD! {rule}','LISTEN UP! Your next rule is: {rule}'],
  life:['REINFORCEMENTS! One life restored!'],
  picture:['MISSION ACCOMPLISHED! Ten blocks secured!'],
  streak:['You are building a streak! Do not lose focus!']},
 {id:'chill',name:'Chill Coach',icon:'😎',tag:'Calm, relaxed, never rushed',rate:.90,pitch:.90,
  sample:'Hey. Take your time. There is a pattern here, and you can find it.',
  correct:['Nice. You saw it.','Smooth. That block is in place.','There you go. Another one.','Good eye. Just keep going.','Exactly. You are learning fast.'],
  wrong:['No stress. This one is part of learning.','Almost. Check the clue and reset.','Not quite, but you are getting sharper.'],
  rule:['Okay, here is the next idea. {rule}'],
  life:['Free life! Keep learning at your own pace.'],
  picture:['That is a complete picture. Well done.'],
  streak:['You have found your rhythm.']},
 {id:'scientist',name:'Mad Scientist',icon:'🧪',tag:'Eureka moments, playful experiments',rate:1.05,pitch:1.57,
  sample:'EUREKA! The charts are ALIVE! Observe the signal, my brilliant apprentice!',
  correct:['EUREKA! My experiment succeeds!','Magnificent! The data applauds!','A triumph of empirical reasoning!','Aha! You caught my secret pattern!','The laboratory celebrates! Correct!'],
  wrong:['CURSES! The hypothesis needs revision!','Ah, a failed experiment. Excellent! New data!','The signal has escaped! Try again!'],
  rule:['A NEW DISCOVERY! {rule}','Behold! A fresh statistical law to investigate! {rule}'],
  life:['The lab has synthesized... an EXTRA LIFE!'],
  picture:['Behold your masterpiece! All ten blocks!'],
  streak:['Unstoppable! The data cannot hide!']},
 {id:'trailer',name:'Movie Trailer',icon:'🎬',tag:'Deep and dramatic, big moments',rate:.83,pitch:.66,
  sample:'In a world... filled with random variation... one mind will discover the signal.',
  correct:['One chart. One decision. Correct.','The pattern... has been found.','Another victory. Another step toward mastery.'],
  wrong:['The signal... remains hidden. For now.','Every expert... starts with questions.'],
  rule:['A new chapter begins. {rule}'],
  life:['When all seems lost... a new life appears.'],
  picture:['Ten blocks. One completed masterpiece.'],
  streak:['The streak... continues.']},
 {id:'mission',name:'Mission Control',icon:'🚀',tag:'Space mission status and countdowns',rate:.99,pitch:.87,
  sample:'Mission Control to learner. We have a statistical signal. Requesting your analysis. Over.',
  correct:['Mission Control confirms: correct choice.','Signal acquired. Excellent work.','Green across the board. Proceed to next puzzle.','Analysis verified. Good job.'],
  wrong:['Negative on that reading. Recheck the signal.','Trajectory correction required. Review the rule.'],
  rule:['New mission parameter. {rule}'],
  life:['Life support restored. One extra life added.'],
  picture:['Mission accomplished. All ten blocks recovered.'],
  streak:['Consecutive successful missions. Proceed.']},
 {id:'lame',name:'The Boring Instructor',icon:'🥱',tag:'Deliberately monotone — for comparison',rate:.82,pitch:.82,
  sample:'Welcome. Today we will look at a chart. This is, technically, exciting.',
  correct:['Correct.','That is correct.'],wrong:['Incorrect.'],rule:['The new rule is. {rule}'],life:['One life awarded.'],picture:['Level complete.'],streak:['Correct.']},
 {id:'off',name:'No Voice',icon:'🔇',tag:'Silent game; visual feedback remains',rate:1,pitch:1,
  sample:'',correct:[],wrong:[],rule:[],life:[],picture:[],streak:[]}
];
const defaults={profile:'arcade',enabled:true,frequency:'key',nativeVoice:'auto',voiceGender:'auto',rate:1,volume:1};
let settings={...defaults};
let deviceVoices=[],lineHistory={},lastSpeech='',announces=0;
const store=()=>window.BlockAcademyStore||window.localStorage;
try{let saved=JSON.parse(store().getItem(KEY)||'null');if(saved&&typeof saved==='object'){
  for(const k of Object.keys(defaults))if(typeof saved[k]===typeof defaults[k])settings[k]=saved[k];
}}catch(_){}
if(!PROFILES.some(p=>p.id===settings.profile))settings.profile='arcade';
if(!['auto','male','female'].includes(settings.voiceGender))settings.voiceGender='auto';
function save(){try{store().setItem(KEY,JSON.stringify(settings))}catch(_){}}
function prof(){return PROFILES.find(p=>p.id===settings.profile)||PROFILES[0]}
function clean(t){return String(t||'').replace(/\bUCL\b/g,'upper control limit').replace(/\bLCL\b/g,'lower control limit')
  .replace(/\bCL\b/g,'center line').replace(/R²/g,'R squared').replace(/σ/g,' sigma ').replace(/±/g,' plus or minus ')
  .replace(/→/g,' then ').replace(/÷/g,' divided by ').replace(/×/g,' times ').replace(/\s+/g,' ').trim().slice(0,600)}
function tellNative(data){try{const h=window.webkit?.messageHandlers?.academyVoice;if(h&&typeof h.postMessage==='function'){h.postMessage(data);return true}}catch(_){}return false}
function stop(){tellNative({action:'stop'});try{window.speechSynthesis?.cancel()}catch(_){}}
function localVoices(){try{return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^en([_-]|$)/i.test(v.lang))}catch(_){return []}}
function available(){return deviceVoices.length?deviceVoices:localVoices().map(v=>({id:v.voiceURI,name:v.name,lang:v.lang,gender:'unspecified'}))}
// Native iOS reports Apple's actual AVSpeechSynthesisVoice.gender metadata.
// Browser speechSynthesis does not consistently expose voice gender, so its
// name-based fallback is a best effort; users can always choose the exact voice.
function genderFor(v){
 const g=String(v?.gender||'unspecified').toLowerCase();
 if(g==='male'||g==='female')return g;
 const name=String(v?.name||'').toLowerCase();
 if(/\b(male|alex|daniel|fred|tom|aaron|david|reed|ralph|rocko|jorge|oliver|arthur|lee)\b/.test(name))return 'male';
 if(/\b(female|samantha|victoria|ava|allison|susan|zoe|tessa|serena|kate|karen|moira|fiona|jill)\b/.test(name))return 'female';
 return 'unspecified';
}
function selectedVoice(){
 const vs=available();
 if(settings.nativeVoice!=='auto')return vs.find(v=>v.id===settings.nativeVoice)||null;
 if(settings.voiceGender==='auto')return null;
 return vs.filter(v=>genderFor(v)===settings.voiceGender)
   .sort((a,b)=>Number(/^en[-_]US$/i.test(b.lang))-Number(/^en[-_]US$/i.test(a.lang)))[0]||null;
}
function speak(msg,opts={}){
 const message=clean(msg);if(!message||(!settings.enabled&&!opts.force)||settings.profile==='off')return false;
 stop();const p=prof(),rate=Math.min(1.7,Math.max(.65,p.rate*settings.rate)),pitch=Math.min(1.9,Math.max(.6,p.pitch));
 let voice=selectedVoice()?.id||settings.nativeVoice;
 if(tellNative({action:'speak',text:message,rate,pitch,volume:settings.volume,voice,gender:settings.voiceGender}))return true;
 try{if(!('speechSynthesis' in window))return false;const u=new SpeechSynthesisUtterance(message);
  let v=localVoices().find(v=>v.voiceURI===voice||v.name===voice);if(v){u.voice=v;u.lang=v.lang}else u.lang='en-US';
  u.rate=rate;u.pitch=pitch;u.volume=settings.volume;window.speechSynthesis.speak(u);return true;}catch(_){return false}
}
function phrase(event,context={}){
 const p=prof(),lines=p[event]||[];if(!lines.length)return '';
 const old=lineHistory[event],possible=lines.filter((_,i)=>i!==old),pool=possible.length?possible:lines;
 const text=pool[Math.floor(Math.random()*pool.length)];lineHistory[event]=lines.indexOf(text);
 return text.replaceAll('{rule}',context.rule||context.skill||'Notice the pattern').replaceAll('{skill}',context.skill||'this skill');
}
function announce(event,context={}){
 if(!settings.enabled||settings.profile==='off'||settings.frequency==='silent')return false;
 if(settings.frequency==='key' && event==='correct' && (context.count||0)%3!==0)return false;
 if(settings.frequency==='key' && event==='wrong' && (announces++%2===1))return false;
 if(settings.frequency==='key' && event==='streak' && ![3,5,10].includes(context.count))return false;
 const line=phrase(event,context);if(!line)return false;
 return speak(line);
}
function rule(ruleText,context={}){
 if(!settings.enabled||settings.profile==='off'||settings.frequency==='silent')return false;
 return speak(phrase('rule',{rule:clean(ruleText),skill:context.skill}));
}
function setNativeVoices(v){if(Array.isArray(v)){deviceVoices=v.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string');refreshVoices()}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function injectCSS(){if(document.getElementById('ba-voice-css'))return;let style=document.createElement('style');style.id='ba-voice-css';style.textContent=`
.ba-voice-overlay{position:fixed;inset:0;z-index:2147483200;background:#050e27d9;display:flex;justify-content:center;align-items:center;padding:calc(14px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));backdrop-filter:blur(7px)}
.ba-voice-dialog{background:linear-gradient(155deg,#1c376f,#111e45);border:2px solid #8dbbee;border-radius:20px;box-shadow:0 20px 80px #000b;width:min(540px,100%);max-height:92dvh;overflow:auto;color:#fff;padding:16px;overscroll-behavior:contain;font:14px/1.42 system-ui,-apple-system,sans-serif}
.ba-voice-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.ba-voice-dialog h2{margin:0;font-size:22px;color:#fff}.ba-voice-dialog p{color:#c6e0f5;margin:5px 0 12px;font-size:12px}.ba-voice-close{font-size:23px;border:1px solid #91b8e4;border-radius:9px;background:#284776;color:#fff;min-width:37px;min-height:37px}
.ba-voice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.ba-voice-card{border:1px solid #5e8aba;border-radius:12px;background:#253f75;color:#fff;text-align:left;padding:9px;display:flex;gap:8px;min-height:64px}.ba-voice-card[aria-pressed="true"]{border:2px solid #8df6c5;background:#18665e}.ba-voice-emoji{font-size:21px;line-height:1.2}.ba-voice-card b{display:block;font-size:12px}.ba-voice-card small{display:block;color:#d0e5fb;font-size:10px;line-height:1.25;margin-top:3px}
.ba-voice-type{margin:12px 0 4px;padding:11px;border:1px solid #5988c4;border-radius:13px;background:#152c60}
.ba-voice-type-title{font-size:13px;font-weight:850;color:#fff;margin:0 0 8px}
.ba-voice-type-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.ba-voice-type-button{min-height:46px;border:2px solid #638ac0;border-radius:10px;background:#28477a;color:#f4fbff;font-weight:850;font-size:14px;padding:7px 4px;touch-action:manipulation}
.ba-voice-type-button[aria-pressed="true"]{border-color:#9ef9d3;background:#14695c;box-shadow:0 0 0 1px #9ef9d370 inset}
.ba-voice-type-hint{font-size:11px;color:#b9d6f4;margin:8px 1px 0;line-height:1.4}
.ba-voice-setting{display:grid;grid-template-columns:1fr;gap:4px;font-size:12px;font-weight:750;margin:10px 0;color:#dfedff}.ba-voice-setting select,.ba-voice-setting input[type=range]{width:100%;min-height:30px;border:1px solid #7eabdd;border-radius:9px;background:#1c3466;color:#fff;font-size:13px;padding:6px}.ba-voice-dialog input[type=checkbox]{accent-color:#7df5c8;width:18px;height:18px}.ba-voice-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.ba-voice-actions button{min-height:41px;border-radius:10px;border:1px solid #78b9df;background:#24508e;color:#fff;padding:9px 12px;font-weight:800;font-size:13px}.ba-voice-actions .ba-primary{color:#082944;background:#95f0d1}.ba-voice-dialog button:focus-visible{outline:3px solid #ffe5a5;outline-offset:2px}
@media(max-width:345px){.ba-voice-grid{grid-template-columns:1fr}.ba-voice-card{min-height:47px}}
`;document.head.appendChild(style)}
function refreshVoiceType(){
 const dialog=document.getElementById('ba-voice-overlay');if(!dialog)return;
 dialog.querySelectorAll('[data-voice-gender]').forEach(btn=>btn.setAttribute('aria-pressed',String(settings.nativeVoice==='auto'&&btn.dataset.voiceGender===settings.voiceGender)));
 const label=dialog.querySelector('#ba-voice-type-status');if(!label)return;
 const chosen=selectedVoice();
 if(settings.nativeVoice!=='auto')label.textContent='Using your exact selection: '+(chosen?.name||'selected device voice')+'.';
 else if(settings.voiceGender==='auto')label.textContent='Using your device’s automatic voice. Tap Male or Female for a different sound.';
 else if(chosen)label.textContent='Selected: '+chosen.name+' ('+(settings.voiceGender==='male'?'male':'female')+' voice). Tap Preview to compare.';
 else label.textContent='No matching '+settings.voiceGender+' voice was found in this preview. On iPhone, choose an installed voice below if needed.';
}
function refreshVoices(){let sel=document.getElementById('ba-device-voices');if(!sel)return;
 const vs=available();sel.innerHTML='<option value="auto">Use selected voice type</option>'+vs.map(v=>'<option value="'+escapeHtml(v.id)+'">'+escapeHtml(v.name+' · '+v.lang+(genderFor(v)==='unspecified'?'':' · '+genderFor(v)))+'</option>').join('');sel.value=vs.some(v=>v.id===settings.nativeVoice)?settings.nativeVoice:'auto';
 refreshVoiceType();
}
let restoreFocus=null;
function close(){stop();const el=document.getElementById('ba-voice-overlay');if(el)el.remove();if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});restoreFocus=null}
function open(){injectCSS();if(document.getElementById('ba-voice-overlay'))return;
 restoreFocus=document.activeElement;let layer=document.createElement('div');layer.id='ba-voice-overlay';layer.className='ba-voice-overlay';layer.innerHTML=`<section class="ba-voice-dialog" role="dialog" aria-modal="true" aria-labelledby="ba-voice-title">
 <div class="ba-voice-head"><h2 id="ba-voice-title">🎙 Choose Your Announcer</h2><button class="ba-voice-close" type="button" data-voice-action="close" aria-label="Close voice settings">×</button></div>
 <p>Different personalities, surprise reactions, and lessons spoken out loud. Everything works offline.</p>
 <div class="ba-voice-grid">${PROFILES.map(p=>`<button type="button" class="ba-voice-card" data-voice-profile="${p.id}" aria-pressed="${p.id===settings.profile}"><span class="ba-voice-emoji">${p.icon}</span><span><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.tag)}</small></span></button>`).join('')}</div>
 <div class="ba-voice-type" role="group" aria-label="Voice type"><div class="ba-voice-type-title">Voice type — choose here</div>
 <div class="ba-voice-type-choices"><button class="ba-voice-type-button" type="button" data-voice-gender="male" aria-pressed="${settings.voiceGender==='male'&&settings.nativeVoice==='auto'}">Male</button><button class="ba-voice-type-button" type="button" data-voice-gender="female" aria-pressed="${settings.voiceGender==='female'&&settings.nativeVoice==='auto'}">Female</button><button class="ba-voice-type-button" type="button" data-voice-gender="auto" aria-pressed="${settings.voiceGender==='auto'&&settings.nativeVoice==='auto'}">Auto</button></div>
 <div class="ba-voice-type-hint" id="ba-voice-type-status" role="status">Tap Male or Female to hear a sample. Choose a specific voice below if you prefer.</div></div>
 <label class="ba-voice-setting"><span>Exact iPhone / device voice (optional)</span><select id="ba-device-voices"><option value="auto">Use selected voice type</option></select></label>
 <label class="ba-voice-setting"><span>How often should the announcer talk?</span><select id="ba-voice-frequency"><option value="key">Big moments (recommended)</option><option value="all">Every answer</option><option value="silent">Only when I tap Preview / Read Aloud</option></select></label>
 <label class="ba-voice-setting"><span>Voice speed <strong id="ba-rate-label">${Math.round(settings.rate*100)}%</strong></span><input type="range" id="ba-rate" min="0.75" max="1.35" step="0.05" value="${settings.rate}"></label>
 <label class="ba-voice-setting" style="display:flex;align-items:center;gap:9px"><input type="checkbox" id="ba-voice-on" ${settings.enabled?'checked':''}> <span>Voice enabled</span></label>
 <div class="ba-voice-actions"><button class="ba-primary" data-voice-action="preview" type="button">▶ Preview Voice</button><button data-voice-action="stop" type="button">■ Stop</button><button data-voice-action="close" type="button">Done</button></div>
 <p style="margin-top:10px">Speech uses the voices installed on your device. Announcer personalities change scripts, pace, and pitch; they are not recordings by professional actors.</p>
 </section>`;
 layer.addEventListener('click',e=>{
  if(e.target===layer){close();return}
  const p=e.target.closest('[data-voice-profile]');if(p){settings.profile=p.dataset.voiceProfile;settings.enabled=p.dataset.voiceProfile!=='off';save();layer.querySelectorAll('[data-voice-profile]').forEach(c=>c.setAttribute('aria-pressed',String(c===p)));layer.querySelector('#ba-voice-on').checked=settings.enabled;if(settings.enabled)speak(prof().sample);else stop();return}
  const g=e.target.closest('[data-voice-gender]');if(g){settings.voiceGender=g.dataset.voiceGender;settings.nativeVoice='auto';save();refreshVoices();if(settings.enabled&&settings.profile!=='off')speak(prof().sample,{force:true});return}
  const b=e.target.closest('[data-voice-action]');if(!b)return;switch(b.dataset.voiceAction){case 'close':close();break;case 'stop':stop();break;case 'preview':speak(prof().sample,{force:true});break;}
 });
 layer.addEventListener('change',e=>{if(e.target.id==='ba-device-voices'){settings.nativeVoice=e.target.value;save();refreshVoiceType();speak(prof().sample)}if(e.target.id==='ba-voice-frequency'){settings.frequency=e.target.value;save()};if(e.target.id==='ba-voice-on'){settings.enabled=e.target.checked;if(!settings.enabled)stop();save()}});
 layer.addEventListener('input',e=>{if(e.target.id==='ba-rate'){settings.rate=Number(e.target.value);layer.querySelector('#ba-rate-label').textContent=Math.round(settings.rate*100)+'%';save()}});
 document.body.appendChild(layer);refreshVoices();layer.querySelector('.ba-voice-close').focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('ba-voice-overlay')){e.preventDefault();close()}});
if('speechSynthesis' in window)try{window.speechSynthesis.addEventListener('voiceschanged',refreshVoices)}catch(_){}
window.BAVoice={profiles:PROFILES,settings,speak,stop,announce,rule,open,close,setNativeVoices,available,clean};
})();
