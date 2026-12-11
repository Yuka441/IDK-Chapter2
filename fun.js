// ---------- salão de jogos (ala nova) ----------
const carpet=paint(128,128,c=>{c.fillStyle='#151030';c.fillRect(0,0,128,128);for(let i=0;i<60;i++){c.fillStyle=['#e8467c','#2fd0c8','#f2c230'][i%3];c.save();c.translate(Math.random()*128,Math.random()*128);c.rotate(Math.random()*6);c.fillRect(0,0,10,3);c.restore()}});
carpet.wrapS=carpet.wrapT=THREE.RepeatWrapping;carpet.repeat.set(7,8);plane(28,32,carpet,104,.02,34).rotation.x=-Math.PI/2;
[['g1','COLORS','#2fd0c8',112,24],['g2','SMASH!','#e8467c',96,44],['g3','WIRES','#f2c230',116,48]].forEach(([id,name,col,x,z])=>{
const cab=World.items[id]=box(1.4,2.2,1,mat(0x2a1650,{roughness:.35,metalness:.3}),x,1.1,z);
const front=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.9),new THREE.MeshBasicMaterial({map:sign([name,'PLAY'],'#0a0616',col),side:THREE.DoubleSide}));front.position.set(0,.45,.51);cab.add(front);
const back=front.clone();back.position.z=-.51;back.rotation.y=Math.PI;cab.add(back);
const l=new THREE.PointLight(col,1.1,12);l.position.set(x,3,z);scene.add(l);lamps.push(l)});
for(const[z,c]of[[18.1,0xe8467c],[49.9,0x2fd0c8]])box(26,.08,.08,new THREE.MeshBasicMaterial({color:c}),104,3.2,z);
plane(5,1.6,sign(['GAME ROOM'],'#2a1650','#f2c230',768,240),88,2.9,19.95,-Math.PI/2,true);
// ---------- texturas: teto, portas, riscos e correntes ----------
const ceil=paint(128,128,c=>{c.fillStyle='#3a342c';c.fillRect(0,0,128,128);c.strokeStyle='#15120e';c.lineWidth=5;c.strokeRect(0,0,128,128);for(let i=0;i<900;i++){c.fillStyle=`rgba(${i%9?0:90},${i%9?0:60},0,.3)`;c.fillRect(Math.random()*128,Math.random()*128,3,3)}});
ceil.wrapS=ceil.wrapT=THREE.RepeatWrapping;ceil.repeat.set(31,9);plane(124,36,ceil,60,3.99,32).rotation.x=Math.PI/2;
const doorTex=paint(256,256,c=>{c.fillStyle='#59616a';c.fillRect(0,0,256,256);for(let x=-256;x<256;x+=64){c.fillStyle='#d3a12a';c.beginPath();c.moveTo(x,256);c.lineTo(x+32,256);c.lineTo(x+96,196);c.lineTo(x+64,196);c.fill()}c.fillStyle='#222';for(let y=20;y<190;y+=40)for(const x of[16,236])c.fillRect(x,y,6,6);c.strokeStyle='#2b3036';c.lineWidth=8;c.strokeRect(40,30,176,150)});
for(const d of Object.values(World.doors)){d.material=mat(0xffffff,{map:doorTex,metalness:.5,roughness:.45})}
for(const[t,x,z,ry]of[['THEY SEE',4,18.04,0],['DON’T LOOK',36,38-.04,Math.PI],['HIDE',72,18.04,0]]){
const tx=paint(256,96,c=>{c.font='italic bold 34px serif';c.fillStyle='#8e1a12';c.textAlign='center';c.fillText(t,128,55);for(let i=0;i<14;i++)c.fillRect(40+Math.random()*180,55,2,Math.random()*35)});
const p=plane(3,1.1,tx,x,2.3,z,ry);p.material.transparent=true}
const chain=mat(0x55504a,{metalness:.9,roughness:.35});
for(const[x,z]of[[9,23],[30,35],[22,6],[14,10],[78,34],[100,36]])for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.09,.022,6,10),chain);r.position.set(x,3.9-i*.14,z);r.rotation.y=i%2*Math.PI/2;scene.add(r)}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
// ---------- mini jogos ----------
const mini=document.createElement('div');mini.className='panel hide';document.body.append(mini);
const Fun={timers:[],
later(f,ms){this.timers.push(setTimeout(f,ms))},
close(){this.timers.forEach(clearTimeout);this.timers=[];mini.classList.add('hide');if(mode==='pad')mode='play'},
open(id){mode='pad';mini.innerHTML='<h3></h3><div style="display:grid;gap:8px"></div><button>Exit</button>';mini.classList.remove('hide');
const[title,grid,exit]=mini.children;exit.onclick=()=>this.close();
const btn=(color,cols)=>{grid.style.gridTemplateColumns=`repeat(${cols},70px)`;const b=document.createElement('button');b.style.cssText=`min-width:0;width:70px;height:52px;background:${color}`;grid.append(b);return b};
const win=k=>{title.textContent='YOU WIN!';Snd.pick();this.later(()=>{this.close();act(k);say('Medal earned')},900)};
if(id==='g1'){const seq=[],cols=['#c0392b','#2471a3','#d4ac0d','#1e8449'];let i=0,locked=true;
const bs=cols.map((c,n)=>{const b=btn(c,2);b.style.opacity=.4;b.onclick=()=>{if(locked)return;lit(n);if(n!==seq[i]){Snd.growl();seq.length=0;locked=true;title.textContent='Wrong! Start again';this.later(next,900)}else if(++i===seq.length){locked=true;if(seq.length===5)win('m1');else this.later(next,700)}};return b});
const lit=n=>{Snd.tone([330,415,494,659][n],.35,'triangle',.3);bs[n].style.opacity=1;this.later(()=>bs[n].style.opacity=.4,300)};
const next=()=>{seq.push(Math.random()*4|0);title.textContent='Repeat the colors: '+seq.length+'/5';seq.forEach((n,k)=>this.later(()=>lit(n),500*k+300));this.later(()=>{i=0;locked=false},500*seq.length+300)};next()}
if(id==='g2'){let score=0,on=-1,bad=false,left=25;const bs=[...Array(9)].map((_,n)=>{const b=btn('#2a2119',3);b.onclick=()=>{if(n!==on)return;score=bad?Math.max(0,score-3):score+1;Snd.tone(bad?90:700,.15,'square',.25);b.textContent='';on=-1;if(score>=10){on=-2;win('m2')}};return b});
const tick=()=>{if(on===-2)return;bs.forEach(b=>b.textContent='');on=Math.random()*9|0;bad=Math.random()<.25;bs[on].textContent=bad?'💣':'🧸';left-=.8;
title.textContent=`Tap the bears, not the bombs: ${score}/10 (${Math.ceil(left)}s)`;if(left<0){score=0;left=25;Snd.growl()}this.later(tick,800)};tick()}
if(id==='g3'){const cols=['#c0392b','#2471a3','#d4ac0d','#1e8449','#7d3c98'],right=[...cols].sort(()=>Math.random()-.5);let pick=null,done=0;title.textContent='Connect wires of the same color';
cols.forEach((c,n)=>{const a=btn(c,2),b=btn(right[n],2);a.textContent='●─';b.textContent='─●';a.onclick=()=>{pick={c,a};Snd.tone(500,.1)};
b.onclick=()=>{if(!pick||b.disabled)return;if(pick.c===right[n]){pick.a.disabled=b.disabled=true;pick.a.style.opacity=b.style.opacity=.3;Snd.noise(.2,'highpass',3000,.4);pick=null;if(++done===5)win('m3')}else{Snd.tone(80,.4,'sawtooth',.3);pick=null}}})}}};
// ---------- jumpscares ----------
const glare=new THREE.PointLight(0xffffff,0,7);camera.add(glare);
const Jump={t:9,kind:'',who:null,
start(p){this.who=p===Yellow.g.position?Yellow.g:p===boss.position?boss:Monster.mesh;this.kind=this.who===boss?'boss':this.who===Yellow.g?'robot':'monster';this.t=0;Monster.roar=2;
if(this.kind==='robot')for(let i=0;i<14;i++)setTimeout(()=>Snd.tone(200+Math.random()*2500,.09,'square',.35),i*65);
else if(this.kind==='boss'){[0,250,500].forEach(d=>setTimeout(()=>Snd.slam(),d));Snd.tone(55,1.6,'sawtooth',.5,30,true)}
else{for(const f of[880,933,1244])Snd.tone(f,1.1,'sawtooth',.2,f*1.5,true);Snd.noise(1.1,'bandpass',1800,.8,600,true)}
if(navigator.vibrate)navigator.vibrate(400)},
update(dt){face.visible=false;this.t+=dt;const on=this.t<1.4&&mode==='dead';glare.intensity=on&&Math.random()>.2?2:0;
document.querySelector('canvas').style.filter=on&&Math.random()<.35?'invert(.8) hue-rotate(140deg) contrast(2)':'';if(!on)return;
const w=this.who.position,boss_=this.kind==='boss',h=boss_?5.4:this.kind==='robot'?1.9:2.9;
const a=Math.atan2(pos.x-w.x,pos.z-w.z),k=Math.min(1,this.t/.18),d=(boss_?6:3.2)-k*(boss_?3.6:1.9);
this.who.rotation.y=a+(this.kind==='robot'?Math.sin(this.t*50)*.5:0);
camera.position.set(w.x+Math.sin(a)*d+(Math.random()-.5)*.12,h-(boss_?1.5*(1-k):0)+(Math.random()-.5)*.12,w.z+Math.cos(a)*d);
camera.lookAt(w.x,h,w.z);camera.rotateZ((Math.random()-.5)*.35);camera.fov=95-k*35;camera.updateProjectionMatrix()},
reset(){if(this.t>=1.4&&this.who&&mode!=='cine'){this.who=null;camera.fov=70;camera.updateProjectionMatrix()}}};
