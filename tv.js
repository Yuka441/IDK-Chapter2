// ---------- TV antiga + cassete VHS ----------
const woodTv=T(128,128,c=>{c.fillStyle='#6b4528';c.fillRect(0,0,128,128);for(let y=0;y<128;y+=5){c.fillStyle=`rgba(${R(20,60)},${R(10,30)},0,.25)`;c.fillRect(0,y,128,2)}blotch(c,128,128,10,'0,0,0',.3,30);speck(c,128,128,500,'rgba(0,0,0,A)')});
const sc=document.createElement('canvas');sc.width=240;sc.height=180;const g=sc.getContext('2d'),screenTex=new THREE.CanvasTexture(sc);
const tvx=220,tvz=18.55,wood=mat(0xffffff,{map:woodTv,roughness:.7});
box(1.5,.75,1,mat(0x3a2a1c,{map:woodTv}),tvx,.375,tvz+.1);
const body=World.items.tv=box(1.4,1.05,.95,wood,tvx,1.275,tvz);
const scr=new THREE.Mesh(new THREE.PlaneGeometry(.88,.68),new THREE.MeshBasicMaterial({map:screenTex}));scr.position.set(-.18,0,.48);body.add(scr);
const knob=mat(0xd3c9a8,{metalness:.6});for(let i=0;i<2;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,10),knob);k.rotation.x=Math.PI/2;k.position.set(.5,.22-i*.3,.49);body.add(k)}
for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.1,5),mat(0xaaaaaa,{metalness:.9}));a.position.set(s*.25,.52+.5,0);a.rotation.z=-s*.5;body.add(a)}
const crate2=box(1,.6,1,mat(0x6a5238,{map:noise}),76,.3,48),vhs=World.items.vhs=box(.62,.1,.35,mat(0xffffff,{map:tapeT,emissive:0x221111}),76,.65,48);vhs.rotation.y=.5;
const glow=new THREE.PointLight(0x66aaff,0,9);glow.position.set(tvx,1.4,tvz+1.4);scene.add(glow);lamps.push(glow);
label.tv='Old TV';label.vhs='VHS tape';
const SCRIPT=[
['Welcome, new employee, to Daybreak Toy Factory. Where every smile is built by hand.',0],
['In the reception you will find our shop. Please do not touch the toys after closing time.',0],
['Patches, our friendliest toy, loves hide and seek. Never run from him. He is faster when you run.',1],
['Bolt, our little robot, is shy. Keep your eyes on him, and he will stay perfectly still.',1],
['The generator powers the whole production floor. Collect two fuses, then bring it energy with the orange hand.',0],
['Deep in production sleeps the Night Keeper. Pull three levers to weaken him. Then the core is yours.',2],
['Something went wrong with the toys. They learned to remember us. They remember everything.',3],
['Please... do not let them out. Come and play with us.',4]];
const sub=document.createElement('div');sub.style.cssText='position:fixed;left:6%;right:6%;bottom:30px;z-index:4;text-align:center;font-size:19px;text-shadow:0 0 6px #000,0 0 3px #000;display:none';document.body.append(sub);
const stopB=document.createElement('button');stopB.textContent='Stop';stopB.style.cssText='position:fixed;right:20px;top:14px;z-index:6;display:none';document.body.append(stopB);
const TV={on:false,line:-1,t0:0,timers:[],talk:0,played:false,
speak(text,mood){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=mood>=3?.65:.82;u.pitch=mood>=3?.2:.55;u.volume=.9;const v=speechSynthesis.getVoices().find(v=>/en[-_](US|GB)/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)},
use(){if(this.on)return;if(!S.vhs)return say('The TV is off. The tape slot is empty.');Snd.pick();Snd.door();this.on=true;this.t0=performance.now();mode='cine';$('hud').classList.add('hide');
const from=camera.position.clone(),look=new THREE.Vector3(),to=new THREE.Vector3(tvx,1.4,tvz+1.9);glow.intensity=.9;
Anim.add(1,k=>{camera.position.lerpVectors(from,to,k);camera.lookAt(tvx,1.35,tvz)});
let t=1200;SCRIPT.forEach(([text,mood],i)=>{this.timers.push(setTimeout(()=>{this.line=i;this.talk=text.length*.075;sub.textContent=text;sub.style.display='block';this.speak(text,mood);Snd.noise(.4,'highpass',3000,.15)},t));t+=Math.max(3000,text.length*85)+500});
this.timers.push(setTimeout(()=>this.stop(true),t+800));stopB.style.display='block'},
stop(){this.timers.forEach(clearTimeout);this.timers=[];if(window.speechSynthesis)speechSynthesis.cancel();if(!this.on)return;this.on=false;this.played=true;this.line=-1;sub.style.display=stopB.style.display='none';glow.intensity=.3;
if(mode==='cine'){mode='play';$('hud').classList.remove('hide')}},
draw(t){const w=240,h=180;if(!this.on){g.fillStyle=this.played?'#1c2230':'#0b0d10';g.fillRect(0,0,w,h);if(this.played)for(let i=0;i<300;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;g.fillRect(Math.random()*w,Math.random()*h,2,1)}else{g.fillStyle='rgba(120,150,190,.06)';g.fillRect(10,10,100,60)}screenTex.needsUpdate=true;return}
const i=this.line,mood=i<0?0:SCRIPT[i][1],e=(performance.now()-this.t0)/1000,bg=['#2b4a5e','#5e3a2b','#3a2b5e','#1a1a1a','#220000'][mood];
g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.07)';for(let x=0;x<w;x+=24)g.fillRect(x,0,12,h);
if(i<0){g.fillStyle='#fff';g.font='bold 22px monospace';g.fillText('▶ PLAY',20,34)}
else{const bad=mood>=3,jit=bad?Math.sin(t*40)*(mood===4?6:2):0;g.save();g.translate(120+jit,92);g.fillStyle=mood===4?'#7a0f0f':'#f2c230';for(let k=0;k<12;k++){g.rotate(Math.PI/6);g.fillRect(36,-4,18,8)}
g.beginPath();g.arc(0,0,34,0,7);g.fill();g.fillStyle=bad?'#d00':'#2a1c0a';const blink=Math.sin(t*3)>.96?1:8;g.fillRect(-16,-10,8,blink);g.fillRect(8,-10,8,mood===4?3:blink);
const open=this.talk>0?Math.abs(Math.sin(t*14))*10:2;g.fillRect(-12,10,24,open+2);g.restore();this.talk-=.016;
g.fillStyle='#fff';g.font='bold 11px monospace';g.fillText('DAYBREAK TOY FACTORY - TRAINING TAPE 3',8,14);if(mood===4){g.fillStyle='#e22';g.font='bold 20px monospace';g.fillText('COME PLAY',64,162)}}
if(e<2){g.fillStyle='#4dff6a';g.font='bold 14px monospace';g.fillText('PLAY ▶  00:'+String(e|0).padStart(2,'0'),150,168)}
for(let y=0;y<h;y+=3){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,y,w,1)}
const n=mood>=3?.45:.12;for(let k=0;k<260*n;k++){g.fillStyle=`rgba(255,255,255,${Math.random()*.5})`;g.fillRect(Math.random()*w,Math.random()*h,R(2,12),1)}
const band=(t*60)%(h+40)-20;g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,band,w,14);screenTex.needsUpdate=true}};
stopB.onclick=()=>TV.stop();
(function loop(now){requestAnimationFrame(loop);TV.draw(now/1000);vhs.visible=!S.vhs;vhs.position.y=.7+Math.sin(now/500)*.03;vhs.rotation.y+=.01;
if(TV.on&&Math.random()<.04)Snd.noise(.12,'bandpass',2500,.05)})(0);
