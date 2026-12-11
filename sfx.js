const SFX={buf:{},last:{},started:false,music:null,mvol:.4,breath:3,voice:25,beat:0,hit:0,servo:0,
files:{amb:'universfield-horror-background-atmosphere-025-499631',door:'main-door-opening-closing-38280',growl:'dragon-studio-monster-growl-376892',zombie:'freesound_community-growling-zombie-104988',breath:'freesound_community-zombie-breathing-groan-71514',help:'freesound_community-help-echo-81995',scream:'time-traveling-city-crowd-panic-scream-1-390796',eat:'dragon-studio-creature-eating-482885',snap:'saboteurcomics-bone-snap-408148',whoosh:'floraphonic-swing-whoosh-weapon-1-189819',velcro:'bandeag-velcro-pull-02-38722',crash:'rsf_studios-car-crash-swerving-and-crash-592672'},
load(){if(this.started)return;this.started=true;try{navigator.audioSession.type='playback'}catch(e){}
const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});
for(const[k,f]of Object.entries(this.files))get('sons/'+f+'.mp3').catch(()=>get('https://raw.githubusercontent.com/jrcv922vpw-gif/horror-sounds/main/'+f+'.mp3'))
.then(a=>Snd.ctx.decodeAudioData(a,b=>{this.buf[k]=b;if(k==='amb')this.music=this.play('amb',this.mvol,{loop:true})},()=>{})).catch(()=>{})},
play(k,v=.7,{rate=1,loop=false,dur=0,pan=0,wait=0}={}){const b=this.buf[k],c=Snd.ctx;if(!b||!c)return null;const t=c.currentTime;if(wait&&t-(this.last[k]??-99)<wait)return true;this.last[k]=t;
const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=loop;s.playbackRate.value=rate;g.gain.value=v;let out=g;
if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}s.connect(g);out.connect(Snd.out);s.start();
if(dur){g.gain.setValueAtTime(v,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);s.stop(t+dur)}return{gain:g.gain}},
noise(v,freq,d){const c=Snd.ctx;if(!c)return;if(!this.nb){this.nb=c.createBuffer(1,c.sampleRate*.3,c.sampleRate);const a=this.nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=this.nb;f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(Snd.out);s.start();s.stop(t+d)},
update(dt){if(this.music)this.music.gain.value=this.mvol*(Monster.chase?1.7:1);const hit=Yellow.hit;
if(this.hit>0&&hit<=0&&mode!=='menu')this.play('crash',.6,{rate:.7,dur:1.5});this.hit=hit;
if(mode!=='play')return;const m=Monster.mesh.position,dx=m.x-pos.x,dz=m.z-pos.z,d=Math.hypot(dx,dz);
if(Monster.active&&d<18&&(this.breath-=dt)<0){this.breath=Monster.chase?2.5:5;this.play(Monster.chase?'zombie':'breath',Math.max(.1,1-d/18),{dur:3,pan:(dx*Math.cos(yaw)-dz*Math.sin(yaw))/(d||1)})}
if(Monster.chase&&(this.beat-=dt)<0){this.beat=.32;Snd.tone(55,.18,'sawtooth',.25,40);this.noise(.12,3000,.05)}
if(Yellow.g.visible&&Yellow.moving&&(this.servo-=dt)<0&&Math.hypot(Yellow.g.position.x-pos.x,Yellow.g.position.z-pos.z)<14){this.servo=.4;Snd.tone(900,.12,'square',.04,300)}
if((this.voice-=dt)<0){this.voice=30+Math.random()*30;this.play('help',.25,{pan:Math.random()*1.6-.8,dur:5})}}};
{const old={};for(const n of['init','door','growl','scare','hand','step'])old[n]=Snd[n];
Snd.init=function(){old.init.call(this);SFX.load()};
Snd.door=function(){SFX.play('door',.8,{dur:2.2,wait:.5})||old.door.call(this)};
Snd.growl=function(v=1,pan=0){SFX.play('growl',.7*v,{dur:3,wait:3,pan})||old.growl.call(this,v,pan)};
Snd.scare=function(){SFX.play('scream',.8,{dur:2.5,wait:2})||old.scare.call(this)};
Snd.hand=function(){SFX.play('whoosh',.6)||old.hand.call(this);SFX.play('velcro',.35,{rate:1.4,dur:.4})};
Snd.step=function(){SFX.noise(.35,380+Math.random()*250,.12);this.tone(70,.07,'sine',.2,40)};
const jump=Horror.scare;Horror.scare=function(){jump.call(this);SFX.play('snap',1);SFX.play('eat',.8,{dur:1.8})}}
$('mus').oninput=e=>SFX.mvol=+e.target.value;
