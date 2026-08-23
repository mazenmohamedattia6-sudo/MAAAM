// ── NOTES ──
const WHITE_KEYS = [
  {note:'C4',label:'A',key:'a',special:false},
  {note:'D4',label:'S',key:'s',special:false},
  {note:'E4',label:'D',key:'d',special:true},
  {note:'F4',label:'F',key:'f',special:false},
  {note:'G4',label:'G',key:'g',special:false},
  {note:'A4',label:'H',key:'h',special:false},
  {note:'B4',label:'J',key:'j',special:false},
  {note:'C5',label:'K',key:'k',special:true},
  {note:'D5',label:'L',key:'l',special:false},
  {note:'E5',label:'Z',key:'z',special:false},
  {note:'F5',label:'X',key:'x',special:false},
  {note:'G5',label:'C',key:'c',special:false},
  {note:'A5',label:'V',key:'v',special:true},
  {note:'B5',label:'B',key:'b',special:false},
];

const BLACK_KEYS = [
  {after:0,note:'Cs4',label:'W',key:'w'},
  {after:1,note:'Ds4',label:'E',key:'e'},
  {after:3,note:'Fs4',label:'T',key:'t'},
  {after:4,note:'Gs4',label:'Y',key:'y'},
  {after:5,note:'As4',label:'U',key:'u'},
  {after:7,note:'Cs5',label:'O',key:'o'},
  {after:8,note:'Ds5',label:'P',key:'p'},
  {after:10,note:'Fs5',label:'[',key:'['},
  {after:11,note:'Gs5',label:']',key:']'},
  {after:12,note:'As5',label:'\\',key:'\\'},
];

const FREQS = {
  C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392.00,A4:440.00,B4:493.88,
  C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880.00,B5:987.77,
  Cs4:277.18,Ds4:311.13,Fs4:369.99,Gs4:415.30,As4:466.16,
  Cs5:554.37,Ds5:622.25,Fs5:739.99,Gs5:830.61,As5:932.33,
};

const MESSAGES = {
  C4:'كنتي فين من زمان؟ ❤️',
  D4:'ضحكتك بتطمن قلبي 💛',
  E4:'عيونك شبه الخمرة… بتسكريني 🌹',
  F4:'بحب حضنك أكتر من أي حاجة 🤍',
  G4:'بفكر فيكِ كل ثانية 💭',
  A4:'إنتِ أحلى من القمر والبحر 🌙',
  B4:'صوتك بيهديني دايماً 🎵',
  C5:'بحبك أوي… أوي… أوي 💗',
  D5:'وجودك في حياتي أحلى هدية 🎁',
  E5:'معاكِ الرومانسية في كل حاجة ✨',
  F5:'خايف أفقدك… وده أكتر خوف عندي 🌀',
  G5:'إنتِ البداية وإنتِ كل إحساسي 🌸',
  A5:'فرحتك هي فرحتي دايماً ❤️🎶',
  B5:'بحبك يا ملك… أكتر من أي كلام 💗',
  Cs4:'ضحكتك لوحدها بتصلح يومي ☀️',
  Ds4:'بحبك وإنتِ مكسوفة وبحبك وإنتِ بجحة 🌸',
  Fs4:'قلبي مليان بيكِ يا ملك 💝',
  Gs4:'أنا محتاجك جنبي دايماً 🌙',
  As4:'ريحة حضنك بتسكرني من زمان 🌹',
  Cs5:'إنتِ الأمان اللي كنت بدوّر عليه 💫',
  Ds5:'كل يوم بحبك أكتر من اللي قبله 💗',
  Fs5:'مش قادر أتخيل حياتي من غيرك 🌀',
  Gs5:'إنتِ مش بس حبيبتي، إنتِ روحي 🤍',
  As5:'لأن فرحتك… هي فرحتي ❤️🎶',
};

const NOTE_ICONS = {
  C4:'❤️',D4:'💛',E4:'🌹',F4:'🤍',G4:'💭',A4:'🌙',B4:'🎵',
  C5:'💗',D5:'🎁',E5:'✨',F5:'🌀',G5:'🌸',A5:'🎶',B5:'💗',
  Cs4:'☀️',Ds4:'🌸',Fs4:'💝',Gs4:'🌙',As4:'🌹',
  Cs5:'💫',Ds5:'💗',Fs5:'🌀',Gs5:'🤍',As5:'🎶',
};

// ── AUDIO ──
let audioCtx;
function getAudio(){
  if(!audioCtx) audioCtx=new(window.AudioContext||window.webkitAudioContext)();
  return audioCtx;
}

function playNote(note){
  const freq=FREQS[note];if(!freq)return;
  const ctx=getAudio();
  const t=ctx.currentTime;

  // Main oscillator
  const osc=ctx.createOscillator();
  const gain=ctx.createGain();
  const filter=ctx.createBiquadFilter();
  filter.type='lowpass';
  filter.frequency.value=3000;

  osc.type='triangle';
  osc.frequency.value=freq;

  // Second harmonic
  const osc2=ctx.createOscillator();
  const gain2=ctx.createGain();
  osc2.type='sine';
  osc2.frequency.value=freq*2;
  gain2.gain.value=0.12;

  // Third for richness
  const osc3=ctx.createOscillator();
  const gain3=ctx.createGain();
  osc3.type='sine';
  osc3.frequency.value=freq*.5;
  gain3.gain.value=0.08;

  // Reverb (simple delay)
  const delay=ctx.createDelay(.04);
  const delGain=ctx.createGain();
  delGain.gain.value=.15;

  osc.connect(filter);filter.connect(gain);
  osc2.connect(gain2);gain2.connect(gain);
  osc3.connect(gain3);gain3.connect(gain);
  gain.connect(delay);delay.connect(delGain);delGain.connect(ctx.destination);
  gain.connect(ctx.destination);

  gain.gain.setValueAtTime(0,t);
  gain.gain.linearRampToValueAtTime(.45,t+.008);
  gain.gain.exponentialRampToValueAtTime(.001,t+1.8);

  [osc,osc2,osc3].forEach(o=>{o.start(t);o.stop(t+1.8);});
}

// ── BUILD PIANO ──
const keysWrap=document.getElementById('keys-wrap');

// White keys
WHITE_KEYS.forEach(k=>{
  const el=document.createElement('div');
  el.className='key-w'+(k.special?' special':'');
  el.dataset.note=k.note;
  el.innerHTML=`<span class="key-label">${k.label}</span>`;
  el.addEventListener('mousedown',()=>pressKey(k.note,el,false));
  el.addEventListener('touchstart',e=>{e.preventDefault();pressKey(k.note,el,false);},{passive:false});
  keysWrap.appendChild(el);
});

// Black keys positioned absolutely
WHITE_KEYS.forEach((wk,i)=>{
  BLACK_KEYS.forEach(bk=>{
    if(bk.after===i){
      const el=document.createElement('div');
      el.className='key-b';
      el.dataset.note=bk.note;
      el.innerHTML=`<span class="key-label">${bk.label}</span>`;
      // Position: center between wk[i] and wk[i+1]
      el.style.left=`calc(${(i+1)/WHITE_KEYS.length*100}% - 3.25%)`;
      el.addEventListener('mousedown',e=>{e.stopPropagation();pressKey(bk.note,el,true);});
      el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();pressKey(bk.note,el,true);},{passive:false});
      keysWrap.appendChild(el);
    }
  });
});

// ── PRESS ──
const noteDisplay=document.getElementById('note-display');
const noteMsg=document.getElementById('note-msg');
const noteIcon=document.getElementById('note-icon');
const vizBars=document.getElementById('viz-bars');
const active={};
let vizTimeout;

function pressKey(note,el,isBlack){
  if(active[note])return;
  active[note]=true;

  el.classList.add('pressed');
  playNote(note);
  updateDisplay(note,el,isBlack);

  // Ripple
  spawnRipple(el,isBlack);

  // Viz bars
  vizBars.classList.add('playing');
  clearTimeout(vizTimeout);
  vizTimeout=setTimeout(()=>vizBars.classList.remove('playing'),1200);

  // Float note
  spawnNoteParticle(note);

  setTimeout(()=>{el.classList.remove('pressed');delete active[note];},280);
}

function updateDisplay(note,el,isBlack){
  const msg=MESSAGES[note]||'🎵';
  const icon=NOTE_ICONS[note]||'🎵';

  noteDisplay.classList.add('active');
  noteMsg.classList.add('changing');

  setTimeout(()=>{
    noteMsg.textContent=msg;
    noteIcon.textContent=icon;
    noteMsg.classList.remove('changing');
  },150);

  setTimeout(()=>noteDisplay.classList.remove('active'),1200);
}

// ── RIPPLE ──
function spawnRipple(el,isBlack){
  const rect=el.getBoundingClientRect();
  const r=document.createElement('div');
  r.className='ripple';
  const size=isBlack?30:40;
  r.style.width=size+'px';r.style.height=size+'px';
  r.style.left=(rect.width/2-size/2)+'px';
  r.style.top=(rect.height/3)+'px';
  r.style.background=isBlack?'rgba(201,168,76,.4)':'rgba(240,170,196,.4)';
  el.appendChild(r);
  setTimeout(()=>r.remove(),600);
}

// ── KEYBOARD ──
const KEY_MAP={};
WHITE_KEYS.forEach(k=>KEY_MAP[k.key]=k.note);
BLACK_KEYS.forEach(k=>KEY_MAP[k.key]=k.note);

document.addEventListener('keydown',e=>{
  if(e.repeat)return;
  const note=KEY_MAP[e.key.toLowerCase()];
  if(!note)return;
  e.preventDefault();
  const el=keysWrap.querySelector(`[data-note="${note}"]`);
  if(el)pressKey(note,el,el.classList.contains('key-b'));
});

// ── FLOAT NOTE PARTICLE ──
function spawnNoteParticle(note){
  if(Math.random()>.45)return;
  const s=['♪','♫','🎵','💗','✨'];
  const h=document.createElement('div');
  h.className='float-p';
  h.textContent=s[Math.floor(Math.random()*s.length)];
  h.style.cssText+=`left:${20+Math.random()*60}vw;font-size:${.7+Math.random()*.7}rem;animation-duration:${1.8+Math.random()*1.5}s;`;
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),4000);
}

// ── BG CANVAS ──
const bgC=document.getElementById('bg-canvas'),bgX=bgC.getContext('2d');
function resizeBg(){bgC.width=innerWidth;bgC.height=innerHeight;}
resizeBg();window.addEventListener('resize',resizeBg);
const pts=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:Math.random()*.8+.15,vx:(Math.random()-.5)*.1,vy:(Math.random()-.5)*.1,a:Math.random(),da:(Math.random()-.5)*.005,c:Math.random()>.5?'201,168,76':'201,107,138'}));
function drawBg(){const W=bgC.width,H=bgC.height;bgX.clearRect(0,0,W,H);pts.forEach(p=>{p.x+=p.vx/W;p.y+=p.vy/H;p.a+=p.da;if(p.a<.05||p.a>.82)p.da*=-1;if(p.x<0)p.x=1;if(p.x>1)p.x=0;if(p.y<0)p.y=1;if(p.y>1)p.y=0;const px=p.x*W,py=p.y*H,g=bgX.createRadialGradient(px,py,0,px,py,p.r*6);g.addColorStop(0,`rgba(${p.c},${p.a})`);g.addColorStop(1,`rgba(${p.c},0)`);bgX.beginPath();bgX.arc(px,py,p.r*6,0,Math.PI*2);bgX.fillStyle=g;bgX.fill();});requestAnimationFrame(drawBg);}
drawBg();
