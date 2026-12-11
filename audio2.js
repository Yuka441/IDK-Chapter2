// ===== better sound design, cutscene audio, VHS/TV audio, richer ambience =====
const Aud={n(d,type,f,v,end,wet,pan){Snd.noise(d,type,f,v,end,wet,pan)},t(f,d,type,v,end,wet,pan){Snd.tone(f,d,type,v,end,wet,pan)},
whoosh(d=.7,v=.3){this.n(d,'bandpass',300,v,3500,true);this.n(d,'bandpass',3500,v*.6,300,true)},
boom(v=.7){this.t(70,1.3,'sine',v,24,true);this.n(.9,'lowpass',500,v*.8,60,true)},
riser(d=3,v=.25){this.n(d,'bandpass',200,v,4500,true);this.t(110,d,'sawtooth',v*.35,880,true)},
whisper(){const p=Math.random()*1.6-.8;for(let i=0;i<5;i++)setTimeout(()=>this.n(.28,'bandpass',1400+Math.random()*1800,.13,900,true,p),i*230)},
creak(){const p=Math.random()*1.6-.8;this.t(180+Math.random()*60,1.6,'sawtooth',.07,120+Math.random()*90,true,p);this.n(1.5,'bandpass',900,.12,350,true,p)},
drip(){const p=Math.random()*1.6-.8;this.t(2400,.09,'sine',.12,900,true,p);setTimeout(()=>this.t(1800,.07,'sine',.05,700,true,p),90)},
squeak(){const p=Math.random()*1.6-.8;this.t(500,.18,'triangle',.1,1300,true,p);setTimeout(()=>this.t(1200,.14,'triangle',.08,700,true,p),160)},
bang(){const p=Math.random()*1.6-.8;this.n(.8,'lowpass',420,.55,70,true,p);this.t(65,.7,'sine',.4,30,true,p)},
foot:0,stomp(v){this.t(58,.2,'sine',.5*v,28);this.n(.18,'lowpass',260,.5*v,60,true)}};
Snd.pick=function(){[784,988,1319,1760].forEach((f,i)=>setTimeout(()=>{this.tone(f,.5,'sine',.1,0,true);this.tone(f*2,.3,'triangle',.03,0,true)},i*55))};
Snd.step=function(){if(!this.ctx)return;const side=(Aud.foot^=1)?-.25:.25,wood=pos.z>40;Aud.n(.05,'bandpass',wood?1500:2200,.14+Math.random()*.05,900,false,side);Aud.n(.14,'lowpass',wood?420:320+Math.random()*120,.3,90,true,side);this.tone(66+Math.random()*10,.09,'sine',.2,36,false,side)};
Snd.door=function(){if(!SFX.play('door',.8,{dur:2.2,wait:.5})){Aud.creak();Aud.n(1.3,'bandpass',700,.25,140,true);setTimeout(()=>Aud.bang(),1100)}};
Snd.hand=function(){SFX.play('whoosh',.5)||Aud.whoosh(.35,.3);Aud.t(150,.35,'triangle',.25,700,false);setTimeout(()=>{Aud.t(620,.2,'triangle',.15,150);Aud.n(.07,'highpass',3000,.3)},330)};
Snd.slam=function(){Aud.boom(.8);Aud.n(.5,'highpass',2000,.25,500,true);Aud.t(40,1.1,'sine',.5,20,true)};
// ambient events while playing
setInterval(()=>{if(!Snd.ctx||typeof mode==='undefined'||mode!=='play')return;const r=Math.random();
if(r<.25)Aud.drip();else if(r<.4)Aud.creak();else if(r<.5)Aud.whisper();else if(r<.6)Aud.squeak();else if(r<.66)Aud.bang()},7000);
setInterval(()=>{if(!Snd.ctx||mode!=='play'||!Monster.active)return;const m=Monster.mesh.position,d=Math.hypot(m.x-pos.x,m.z-pos.z);if(d<22)Aud.stomp((1-d/22)*(Monster.chase?1.3:.7))},420);
document.addEventListener('pointerdown',e=>{if(Snd.ctx&&e.target.closest&&e.target.closest('button'))Aud.t(1100,.05,'square',.05,600)},true);
// cutscenes: letterbox, fade-in titles, stingers, handheld sway
{const play=Cine.play;Cine.play=function(steps,end){const el=$('cine'),p=el.firstElementChild;el.classList.remove('bars');Aud.riser(2.2,.18);
const wrapped=steps.map(([d,text,fn],i)=>[d,text,()=>{p.className=text&&text===text.toUpperCase()&&/[A-Z]/.test(text)&&text.length<22?'big':'';p.style.opacity=0;setTimeout(()=>p.style.opacity=1,80);
if(i)Aud.whoosh(.5,.2);if(text&&p.className==='big')Aud.boom(.6);else if(text)Aud.t(220,.6,'sine',.05,0,true);fn&&fn()}]);
play.call(this,wrapped,end);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('bars')))};
const stop=Cine.stop;Cine.stop=function(){$('cine').classList.remove('bars');return stop.call(this)};
const upd=Anim.update;let st=0;Anim.update=function(dt){upd.call(this,dt);if(mode==='cine'&&!TV.on){st+=dt;camera.position.y+=Math.sin(st*1.7)*.012;camera.position.x+=Math.sin(st*1.1)*.01;camera.rotateZ(Math.sin(st*.9)*.008)}}}
// VHS + CRT audio
const TVA={nodes:[],glitch:0,
start(){const c=Snd.ctx;if(!c)return;Aud.n(.12,'highpass',2500,.4);Aud.t(90,.12,'square',.3,50);setTimeout(()=>{Aud.t(60,1.3,'sawtooth',.18,170,true);Aud.n(1.2,'bandpass',900,.1,2600,true)},300);
setTimeout(()=>{Aud.t(300,.05,'square',.2);Aud.t(220,.05,'square',.2)},1500);
const hiss=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),hum=c.createOscillator(),hg=c.createGain(),h2=c.createOscillator(),h2g=c.createGain();
hiss.buffer=Snd.white;hiss.loop=true;f.type='bandpass';f.frequency.value=3200;f.Q.value=.6;g.gain.value=.0001;g.gain.linearRampToValueAtTime(.05,c.currentTime+2);hiss.connect(f).connect(g).connect(Snd.out);hiss.start();
hum.frequency.value=60;hg.gain.value=.05;hum.connect(hg).connect(Snd.out);hum.start();h2.type='triangle';h2.frequency.value=120;h2g.gain.value=.02;h2.connect(h2g).connect(Snd.out);h2.start();
this.nodes=[hiss,hum,h2];this.g=g;this.timer=setInterval(()=>this.tick(),900)},
tick(){if(!TV.on)return;const bad=TV.line>=6,r=Math.random();if(r<(bad?.7:.25)){const d=.1+Math.random()*.25;Aud.n(d,'bandpass',1500+Math.random()*2500,bad?.4:.2,600);Aud.t(120+Math.random()*100,d,'sawtooth',.06,60);
if(window.speechSynthesis&&speechSynthesis.speaking){speechSynthesis.pause();setTimeout(()=>speechSynthesis.resume(),d*1000+60)}}
if(bad&&r>.85)Aud.t(2600,.5,'sine',.04,2200,true)},
stop(){clearInterval(this.timer);const c=Snd.ctx;if(!c||!this.nodes.length)return;Aud.t(60,.9,'sawtooth',.16,25,true);Aud.n(.15,'highpass',2500,.35);setTimeout(()=>{Aud.t(8000,.35,'sine',.1,200,true);Aud.n(.3,'lowpass',500,.4,60,true)},500);
this.g.gain.linearRampToValueAtTime(0,c.currentTime+.4);this.nodes.forEach(n=>{try{n.stop(c.currentTime+.5)}catch(e){}});this.nodes=[]}};
{const use=TV.use,stop=TV.stop;TV.use=function(){const was=this.on;use.call(this);if(!was&&this.on)TVA.start()};TV.stop=function(){const was=this.on;stop.apply(this,arguments);if(was)TVA.stop()};stopB.onclick=()=>TV.stop()}
