// ===== sound v3: room acoustics, per-room ambience, positional monster audio, boss music, danger layer =====
const Z=()=>pos.z>40?'hall':(S.door2&&pos.z<15)?'arena':pos.x>=188?'control':pos.x>=156?'power':pos.x>=124?'dolls':pos.x>=92?'arcade':(pos.x>=44&&pos.x<70&&pos.z>=18&&pos.z<40)?'lab':'corr';
const REV={hall:.35,arena:.95,control:.25,power:.75,dolls:.55,arcade:.4,lab:.7,corr:.45};
const rel=p=>{const dx=p.x-pos.x,dz=p.z-pos.z,d=Math.hypot(dx,dz)||1;return{d,pan:Math.max(-1,Math.min(1,(dx*Math.cos(yaw)-dz*Math.sin(yaw))/d))}};
Aud.stomp=function(v){const r=rel(Monster.mesh.position);this.t(58,.22,'sine',.5*v,28,true,r.pan);this.n(.18,'lowpass',260,.5*v,60,true,r.pan)};
const lull=[392,330,262,330,392,523,494,392,349,440,392,330],chip=[262,330,392,523,392,330],pent=[220,262,294,330,392,440];let step=0,bed=null,rainG=null,sfxT=0;
function mkRain(){const c=Snd.ctx,s=c.createBufferSource(),f=c.createBiquadFilter();rainG=c.createGain();rainG.gain.value=0;s.buffer=Snd.white;s.loop=true;f.type='highpass';f.frequency.value=3800;s.connect(f).connect(rainG).connect(Snd.out);s.start()}
setInterval(()=>{if(!Snd.ctx||Snd.ctx.state!=='running'||typeof mode==='undefined')return;step++;if(!rainG)mkRain();
const z=Z(),play=mode==='play',c=Snd.ctx;if(Snd.wetG)Snd.wetG.gain.setTargetAtTime(REV[z],c.currentTime,.6);
rainG.gain.setTargetAtTime(play&&z==='hall'?.045:0,c.currentTime,.8);
if(!play)return;const p=Math.random()*1.4-.7;
if(z==='hall'&&step%24===0)Aud.bang();
if(z==='arcade'){if(step%2===0)Aud.t(chip[step/2%6|0]*(step%12<6?1:1.5),.2,'square',.022,0,true,p);if(step%9===0)Aud.n(.4,'bandpass',3000,.05,5000,true,p)}
if(z==='dolls'){if(step%3===0){const f=lull[step/3%12|0]*(Math.random()<.04?.94:1);Aud.t(f,1.6,'sine',.05,0,true,-.4);Aud.t(f*2.01,1,'triangle',.015,0,true,-.4)}if(step%30===0)Aud.whisper()}
if(z==='power'){if(step%2===0)Aud.n(.07,'bandpass',900,.1,500,true,Math.sin(step/5));if(step%8===0)Aud.t(55,.8,'sawtooth',.035,50,false)}
if(z==='control'){if(step%5===0)Aud.t(1500+Math.random()*900,.07,'square',.025,0,true,p);if(step%17===0)Aud.n(.5,'bandpass',2000,.07,900,true,p)}
if(z==='lab'){if(step%6===0)Aud.t(110,.5,'sawtooth',.03,98,true);if(step%11===0)Aud.drip()}
if(z==='arena'&&step%10===0){Aud.t(46,2.2,'sine',.14,38,true);Aud.n(1.6,'lowpass',200,.1,80,true,p)}
// robot servos and a clack when it freezes
if(Yellow.g.visible&&S.power){const r=rel(Yellow.g.position);if(r.d<26){if(Yellow.moving)Aud.t(700+Math.random()*500,.12,'square',.035*(1-r.d/26),0,true,r.pan);else if(Aud.was){Aud.t(180,.06,'square',.12*(1-r.d/26),90,false,r.pan)}}Aud.was=Yellow.moving}
// boss footsteps and music
const b=Fight.st;if(S.door2&&!S.fell&&b!=='sleep'&&boss.visible&&['chase','charge','windup'].includes(b)){const r=rel(boss.position);if(b!=='windup'&&step%2===0){Aud.t(48,.35,'sine',.5*Math.max(.25,1-r.d/30),24,true,r.pan);Aud.n(.3,'lowpass',180,.35,50,true,r.pan)}}
// danger layer when a monster is near but not chasing
if(Monster.active&&!Monster.chase){const d=rel(Monster.mesh.position).d;if(d<22)Aud.t(41,.55,'sine',.09*(1-d/22),38,true)}},250);
let bar=0;setInterval(()=>{if(!Snd.ctx||typeof mode==='undefined'||mode!=='play'||!S.door2||S.fell||['sleep','fall'].includes(Fight.st))return;bar=(bar+1)%16;const bass=[73,73,87,73,98,87,73,65][bar>>1&7];
if(bar%4===0){Aud.t(130,.25,'sine',.45,38);}if(bar===4||bar===12){Aud.n(.15,'highpass',1800,.28,4000,true)}if(bar===6||bar===14)Aud.t(95,.2,'sine',.35,50);
if(bar%2===0)Aud.t(bass,.22,'sawtooth',.09,bass*.97);if(bar===0)[147,174,220].forEach(f=>Aud.t(f,.9,'sawtooth',.045,f*.98,true));if(bar===8)[130,155,196].forEach(f=>Aud.t(f,.9,'sawtooth',.04,f*.98,true))},250);
{const sc=Snd.scare,sl=Snd.slam;Snd.scare=function(){sc.apply(this,arguments);if(mode==='cine'){Cine.punch(14);Cine.whip()}};Snd.slam=function(){sl.apply(this,arguments);if(mode==='cine')Cine.punch(9)}}
