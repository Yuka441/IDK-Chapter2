// ---------- cenário ----------
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)}
function plane(w,h,map,x,y,z,ry=0,glow=false){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new(glow?THREE.MeshBasicMaterial:THREE.MeshStandardMaterial)({map}));o.position.set(x,y,z);o.rotation.y=ry;scene.add(o);return o}
const sign=(text,bg,fg,w=512,h=256)=>paint(w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=`bold ${h/(text.length+1.4)}px Impact,sans-serif`;
text.forEach((s,i)=>c.fillText(s,w/2,h*(i+1)/(text.length+1)));c.lineWidth=10;c.strokeStyle=fg;c.strokeRect(14,14,w-28,h-28);for(let i=0;i<1500;i++){c.fillStyle=`rgba(20,12,5,${Math.random()*.4})`;c.fillRect(Math.random()*w,Math.random()*h,3,Math.random()*9)}});
// rodapé pintado em todas as paredes (uma só chamada de desenho)
{const faces=[];MAP.forEach((row,r)=>[...row].forEach((c,i)=>{if(c!=='#')return;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if((MAP[r+b]||'')[i+a]==='.')faces.push([i*4+a*2.02,r*4+b*2.02,Math.atan2(a,b)])}));
const band=paint(128,64,c=>{c.fillStyle='#7d1f1a';c.fillRect(0,0,128,64);c.fillStyle='#d3a12a';c.fillRect(0,0,128,7);c.fillStyle='#1d5a78';for(let x=0;x<128;x+=32)c.fillRect(x,7,16,57);for(let i=0;i<500;i++){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(Math.random()*128,Math.random()*64,3,3)}});
const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(4,1.3),mat(0xffffff,{map:band,roughness:.4}),faces.length),d=new THREE.Object3D();
faces.forEach(([x,z,ry],i)=>{d.position.set(x,.65,z);d.rotation.y=ry;d.updateMatrix();mesh.setMatrixAt(i,d.matrix)});scene.add(mesh)}
// chão aos quadrados na receção, cartazes e candeeiros
const check=paint(128,128,c=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#8f2a22':'#cfc3a4';c.fillRect(i*32,j*32,32,32)}for(let i=0;i<700;i++){c.fillStyle='rgba(30,20,10,.3)';c.fillRect(Math.random()*128,Math.random()*128,4,4)}});
check.wrapS=check.wrapT=THREE.RepeatWrapping;check.repeat.set(9,2);plane(36,8,check,20,.015,46).rotation.x=-Math.PI/2;
plane(3.4,1.9,sign(['PLAY','FOREVER'],'#d8a526','#5a140f'),12,2.5,42.05);plane(3.4,1.9,sign(['SMILE!','THEY SEE YOU'],'#1d5a78','#efe3c0'),28,2.5,42.05);
plane(2.8,1.5,sign(['SAFETY','FIRST'],'#cfc3a4','#7d1f1a'),12,2.4,37.95,Math.PI);plane(2.8,1.5,sign(['DO NOT OPEN','PRODUCTION'],'#7d1f1a','#efe3c0'),28,2.4,18.05);
const tube=new THREE.MeshBasicMaterial({color:0xfff1c4}),shaft=new THREE.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
for(const l of World.lamps){box(1.6,.1,.25,tube,l.position.x,3.8,l.position.z);const cone=new THREE.Mesh(new THREE.ConeGeometry(1.8,3.8,16,1,true),shaft);cone.position.set(l.position.x,1.9,l.position.z);scene.add(cone)}
const toyCols=[0xb3322a,0x1f6f96,0xd3a12a,0x3f7d3a].map(c=>mat(c,{roughness:.35}));
for(const[x,z]of[[7,49],[33,49],[14,33.4],[26,26.4],[46,45]])for(let i=0;i<5;i++){const b=box(.6,.6,.6,toyCols[i%4],x+(i%3)*.62-.6,.3+(i>2?.6:0),z);b.rotation.y=Math.random()*.4}
// exterior
const night=mat(0x2b1c18,{map:World.mats.wall.map});box(132,6,3.9,night,56,7,52);box(90,.2,50,mat(0x0b0d10,{metalness:.6,roughness:.25}),30,-.2,79);
plane(14,3.4,sign(['TOY FACTORY'],'#7d1f1a','#f2d27a',1024,248),20,6.6,54.1,0,true);
for(const x of[2,10,34]){const c=new THREE.Mesh(new THREE.CylinderGeometry(1,1.4,12,10),night);c.position.set(x,15,50);scene.add(c)}
const moon=new THREE.Mesh(new THREE.SphereGeometry(2.5,16,12),new THREE.MeshBasicMaterial({color:0xcfd8ff,fog:false}));moon.position.set(-8,28,25);scene.add(moon);
const porch=new THREE.PointLight(0xff9944,1.6,22);porch.position.set(20,5,57);scene.add(porch);
const rainPos=new Float32Array(1800);for(let i=0;i<600;i++)rainPos.set([Math.random()*44-2,Math.random()*14,55+Math.random()*28],i*3);
const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rainPos,3));const rain=new THREE.Points(rg,new THREE.PointsMaterial({color:0x8fa8cc,size:.07}));scene.add(rain);
const lamps=scene.children.filter(o=>o.isPointLight);
// ---------- cutscenes ----------
const V=a=>new THREE.Vector3(...a);
function shot(d,text,a,b,la,lb,f0=70,f1=f0,fn){return[d,text,()=>{fn&&fn();Anim.add(d,k=>{camera.position.lerpVectors(V(a),V(b),k);camera.lookAt(V(la).lerp(V(lb),k));camera.fov=f0+(f1-f0)*k;camera.updateProjectionMatrix()})}]}
const flash=(color,ms=160)=>{const f=$('fade');f.style.transition='none';f.style.background=color;f.style.opacity=1;setTimeout(()=>{f.style.transition='';f.style.opacity=0},ms)};
const stop=Cine.stop;Cine.stop=function(){stop.call(this);Epic.shake=0;Epic.force=null;Epic.finale=false;camera.fov=70;camera.updateProjectionMatrix();scene.fog.density=.045;$('fade').style.background='#000'};
const put=(x,z,ry=0)=>{Monster.spawn(x,z);Monster.mesh.rotation.y=ry};
Cine.intro=function(end){const go=()=>{Monster.vanish();Anim.door(World.gate,false);end()};this.play([
[3.5,'"They still remember you. Come back."',()=>{scene.fog.density=.016;camera.position.set(20,20,95)}],
shot(5,'Daybreak Factory. Closed for many years.',[-6,17,84],[18,7,72],[20,8,50],[20,6,52],55),
shot(4,'No worker ever spoke of it again.',[27,.5,64],[22,1,60],[20,6,54],[20,4,53],75,60),
shot(3,'',[20,1.7,60],[20,1.7,56],[20,2,50],[20,2,46],60,70,()=>{Anim.door(World.gate,true);Epic.shake=.07}),
shot(4,'',[20,1.7,56],[20,1.7,48],[20,2,40],[20,2.2,42],70,60,()=>{Epic.shake=0;scene.fog.density=.045;put(24,42,-.4)}),
shot(1.4,'...',[22,2,46],[23.2,2.8,43.6],[24,2.9,42],[24,3,42],45,30,()=>Snd.growl()),
[1.2,'',()=>{flash('#000',900);Monster.vanish()}]],go)};
Cine.encounter=function(end){this.play([
shot(2.5,'The lights are dying...',[17,3.5,36],[20,1.7,33],[20,3,28],[20,2,24],70,60,()=>{World.flicker=8;World.boxes.forEach(b=>Anim.fall(b));Epic.shake=.04}),
shot(3,'You are not alone.',[20,1.2,31],[20,1.8,28],[20,1,22],[20,2.6,22],60,45,()=>{Epic.shake=0;put(20,22);Epic.force='idle'}),
shot(2,'',[21,2.9,25],[20.4,3,23.8],[20,2.9,22],[20,3,22],40,28,()=>{Epic.force='crouch';Snd.growl()}),
shot(1.8,'',[20,1.6,29],[20,1.6,29.6],[20,2.4,22],[20,2.6,25],65,80,()=>{Epic.force='roar';Epic.shake=.16;Snd.scare();flash('#600',120)}),
shot(.8,'',[20,1.6,29.6],[20,1.6,30],[20,2.6,25],[20,2.8,29],80,95,()=>{Epic.force='lunge';const p=Monster.mesh.position;Anim.add(.8,k=>p.z=22+6*k)}),
[1,'',()=>{flash('#000',800);Monster.vanish()}]],()=>{Monster.vanish();end()})};
Cine.chase=function(end){const p=()=>Monster.mesh.position;put(36,24,-Math.PI/2);this.play([
shot(2,'The generator woke everything up.',[30,3.6,24],[27,1,24],[36,1,24],[36,2.8,24],70,50,()=>{Epic.force='crouch';World.flicker=6}),
shot(1.8,'',[33,2.8,25],[34,3,24.3],[36,2.9,24],[36,3,24],40,30,()=>{Epic.force='roar';Epic.shake=.12;Snd.scare()}),
shot(2.4,'RUN!',[19,.6,24],[16,1.6,24],[36,2,24],[24,2.4,24],75,92,()=>{Epic.force='run';Epic.shake=.08;flash('#600',100);Anim.add(2.4,k=>p().x=36-16*k)})],
()=>{put(4,24);Monster.chase=true;Monster.lost=0;Monster.goal={x:pos.x,z:pos.z};Monster.path=World.path(p(),pos);end()})};
Cine.finale=function(end){Monster.vanish();Snd.music();this.play([
shot(3.5,'The core awakens.',[30,1,13],[24,3,12],[20,2,8],[20,3,6],70,55,()=>{Epic.finale=true;Epic.fall=0;Epic.shake=.05}),
shot(3,'The guardian will not allow it.',[20,1,11],[20,2,10],[20,3,4],[20,6,4],80,60,()=>{Snd.scare();Epic.shake=.14}),
shot(4,'',[12,5,13],[16,3,12],[20,5,4],[20,0,3],60,65,()=>{Anim.add(4,k=>Epic.fall=k);Snd.slam();Snd.growl()}),
shot(4,'The voices were memories of the toy designers.',[20,3,13],[20,2.2,10],[20,2,8],[20,2,8],60,35,()=>{flash('#fff',400);Snd.slam();Epic.shake=0}),
shot(4,'And the message you received was in your own voice.',[20,1.7,12],[20,1.7,13],[20,2,8],[20,2,8],40,55,()=>Snd.music()),
shot(2,'',[20,1.7,13],[20,1.7,13],[20,2,8],[20,2.8,9],55,40,()=>{put(20,9);Epic.force='roar';Snd.scare()}),
[5,'TOY FACTORY: THE FORGOTTEN TOYS. Thanks for playing.',()=>{$('fade').style.opacity=1}]],end)};
// ---------- animação dos monstros ----------
Monster.mesh.rotation.order=boss.rotation.order='YXZ';
const Epic={shake:0,force:null,finale:false,fall:0,w:{},chasing:false,roar:0,pause:0,lean:0,prev:0,quake:0,
update(dt,t){const m=Monster.mesh;
if(Monster.chase&&!this.chasing&&!Cine.on){this.roar=1.1;Monster.roar=1.1;anim&&anim.roar.reset().play()}this.chasing=Monster.chase;this.roar-=dt;
if((this.pause-=dt)<-8)this.pause=1.6;
if(anim&&m.visible){const near=Math.hypot(m.position.x-pos.x,m.position.z-pos.z)<6;
const state=this.force||(mode==='menu'?'idle':this.roar>0?'roar':Monster.chase?(near?'lunge':'run'):this.pause>0?'crouch':'walk');
for(const k in anim){const a=anim[k];this.w[k]=(this.w[k]||0)+((k===state?1:0)-(this.w[k]||0))*Math.min(1,dt*7);a.play();a.setEffectiveWeight(this.w[k])}foe.update(mode==='menu'?dt*.5:dt);
this.lean+=((state==='run'||state==='lunge'?.28:0)-this.lean)*dt*5;m.rotation.x=this.lean;m.position.y=this.lean>.1?Math.abs(Math.sin(t*11))*.18:0;m.rotation.z=Math.random()<.03?(Math.random()-.5)*.25:m.rotation.z*.85}
// boss: respira, levanta-se e esmaga
const hit=Yellow.hit,aim=hit>.35?-.3:hit>0?.6:(this.lean||0);boss.rotation.x+=(aim-boss.rotation.x)*Math.min(1,dt*(aim>0?18:4));
boss.scale.set(2,2+Math.sin(t*1.7)*.05,2);boss.position.y=(hit>.35?(1.3-hit)*.5:0)+(this.bob||0)-(this.rise||0);
if(this.prev>0&&hit<=0)this.quake=.5;this.prev=hit;this.quake-=dt;
if(this.finale){boss.visible=true;boss.rotation.x=-this.fall*1.1;boss.position.y=-this.fall*this.fall*8;World.items.core.rotation.y+=dt*8}
const s=Math.max(this.shake,this.quake>0&&mode==='play'?this.quake*.3:0);if(s){camera.position.x+=(Math.random()-.5)*s;camera.position.y+=(Math.random()-.5)*s}
// chuva e só as 6 luzes mais próximas (mais fluidez)
for(let i=1;i<1800;i+=3){rainPos[i]-=dt*13;if(rainPos[i]<0)rainPos[i]=14}rg.attributes.position.needsUpdate=true;
lamps.sort((a,b)=>a.position.distanceToSquared(camera.position)-b.position.distanceToSquared(camera.position)).forEach((l,i)=>l.visible=i<6)}};
