const Snd={ctx:null,vol:.7,buf:{},beat:0,next:6,growlT:3,
init(){if(this.ctx){this.ctx.resume();return}
if(navigator.audioSession)navigator.audioSession.type='playback';
const c=this.ctx=new(window.AudioContext||window.webkitAudioContext)();c.resume();
this.out=c.createGain();this.out.gain.value=this.vol;const comp=c.createDynamicsCompressor();this.out.connect(comp).connect(c.destination);
const ir=c.createBuffer(2,c.sampleRate*2.2,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
this.rev=c.createConvolver();this.rev.buffer=ir;const wet=this.wetG=c.createGain();wet.gain.value=.45;this.rev.connect(wet).connect(this.out);
this.white=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const w=this.white.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1;
// vento e zumbido contínuos
const wind=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),depth=c.createGain();
wind.buffer=this.white;wind.loop=true;f.type='bandpass';f.frequency.value=320;f.Q.value=2;g.gain.value=.07;lfo.frequency.value=.08;depth.gain.value=170;
lfo.connect(depth).connect(f.frequency);wind.connect(f).connect(g).connect(this.out);wind.start();lfo.start();
for(const hz of[49,49.6]){const o=c.createOscillator(),v=c.createGain();o.frequency.value=hz;v.gain.value=.05;o.connect(v).connect(this.out);o.start()}
// ficheiros opcionais que substituem os sons gerados
for(const n of['musica','perseguicao','rosnado','susto','porta','passos'])fetch(n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>c.decodeAudioData(a,b=>this.buf[n]=b)).catch(()=>{});
setInterval(()=>this.tick(),250)},
env(node,d,v,wet,pan=0){const c=this.ctx,t=c.currentTime,g=c.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.03,d/4));g.gain.exponentialRampToValueAtTime(.001,t+d);
let n=node.connect(g);if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;n=g.connect(p)}n.connect(this.out);if(wet)n.connect(this.rev)},
tone(f,d,type='square',v=.15,end,wet,pan){if(!this.ctx)return;const c=this.ctx,t=c.currentTime,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);this.env(o,d,v,wet,pan);o.start(t);o.stop(t+d)},
noise(d,type,f,v,end,wet,pan){if(!this.ctx)return;const c=this.ctx,t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=this.white;s.loop=true;b.type=type;b.Q.value=4;b.frequency.setValueAtTime(f,t);if(end)b.frequency.exponentialRampToValueAtTime(end,t+d);s.connect(b);this.env(b,d,v,wet,pan);s.start(t,Math.random());s.stop(t+d)},
file(n,v=1){const b=this.buf[n];if(!b)return false;const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(this.out);s.start();return s},
step(){if(!this.ctx||this.file('passos',.5))return;this.noise(.12,'lowpass',500+Math.random()*300,.35,90,true);this.tone(75,.1,'sine',.2,40)},
door(){if(!this.ctx||this.file('porta'))return;this.noise(1.4,'bandpass',900,.3,160,true);this.tone(70,1.4,'sawtooth',.1,48,true);setTimeout(()=>this.slam(),1250)},
slam(){this.noise(.7,'lowpass',700,.8,60,true);this.tone(90,.8,'sine',.6,28,true)},
pick(){[880,1320,1760].forEach((f,i)=>setTimeout(()=>this.tone(f,.4,'sine',.12,0,true),i*60))},
hand(){this.tone(130,.3,'triangle',.3,620);this.noise(.35,'bandpass',600,.25,3500);setTimeout(()=>this.tone(520,.2,'triangle',.2,140),300)},
growl(v=1,pan=0){if(!this.ctx||this.file('rosnado',v))return;for(const f of[62,66,93])this.tone(f*(1+Math.random()*.15),1.3,'sawtooth',.16*v,f*.6,true,pan);this.noise(1.2,'bandpass',480,.4*v,170,true,pan)},
scare(){if(!this.ctx||this.file('susto'))return;for(const f of[410,437,622,933])this.tone(f,1.3,'sawtooth',.13,f*.45,true);this.noise(1,'highpass',1200,.35,4000,true);this.slam()},
music(){[220,262,330,440,392,330,262,220].forEach((f,i)=>setTimeout(()=>{this.tone(f,2.4,'triangle',.16,0,true);this.tone(f/2,2.4,'sine',.18,0,true)},i*550))},
loop(n,on,v){const k=n+'S';if(on&&!this[k]&&this.buf[n]){this[k]=this.file(n,v);if(this[k])this[k].loop=true}else if(!on&&this[k]){this[k].stop();this[k]=null}},
tick(){if(this.ctx.state!=='running')return;const play=typeof mode!=='undefined'&&mode==='play',chase=play&&Monster.chase;this.beat++;
this.loop('perseguicao',chase,.8);this.loop('musica',!chase,.5);
if(chase){if(!this.buf.perseguicao&&typeof SFX==='undefined'){this.tone(110,.2,'sine',.5,40);if(this.beat%2)this.noise(.08,'highpass',5000,.2);const n=[110,117,110,104][(this.beat>>2)%4];this.tone(n,.24,'sawtooth',.13);this.tone(n*6.1,.24,'sawtooth',.04,0,true)}}
else if(!this.buf.musica&&!(typeof SFX!=='undefined'&&SFX.music)&&this.beat%20===0){const ch=[[110,131,165],[87,131,175],[98,117,147],[82,124,156]][(this.beat/20)%4];ch.forEach(f=>this.tone(f,5.5,'triangle',.045,0,true))}
if((this.next-=.25)<0){this.next=4+Math.random()*7;const p=Math.random()*1.6-.8,k=Math.floor(Math.random()*4);
if(k===0)[523,1307,2090].forEach(f=>this.tone(f,1.5,'sine',.035,0,true,p));else if(k===1)this.noise(1.6,'bandpass',300,.15,1100,true,p);else if(k===2)this.tone(1500,.15,'sine',.1,500,true,p);else[784,659,740,523].forEach((f,i)=>setTimeout(()=>this.tone(f,1,'sine',.04,f*.97,true,p),i*420))}
if(play&&Monster.active&&(this.growlT-=.25)<0){this.growlT=chase?1.8:5;const m=Monster.mesh.position,dx=m.x-pos.x,dz=m.z-pos.z,d=Math.hypot(dx,dz);if(d<30)this.growl(1-d/32,Math.max(-1,Math.min(1,(dx*Math.cos(yaw)-dz*Math.sin(yaw))/(d||1))))}},
setVol(v){this.vol=v;if(this.out)this.out.gain.value=v}};
