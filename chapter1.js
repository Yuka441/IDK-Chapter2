// ===== Chapter 1 final: Doll Workshop, Power Hall, Control Room, service lift, boss intro, end card =====
const CH={deaths:0,t0:performance.now()};
const nursery=T(256,256,c=>{c.fillStyle='#b8998a';c.fillRect(0,0,256,256);for(let x=0;x<256;x+=32){c.fillStyle='rgba(120,60,70,.35)';c.fillRect(x,0,14,256)}c.fillStyle='rgba(70,40,30,.5)';c.fillRect(0,170,256,86);for(let i=0;i<14;i++){c.fillStyle='rgba(235,220,170,.5)';c.font='20px serif';c.fillText('★',R(0,240),R(20,150))}blotch(c,256,256,30,'30,15,8',.25,55);drips(c,256,256,12,'20,10,5');speck(c,256,256,2000,'rgba(0,0,0,A)')});
const indus=T(256,256,c=>{c.fillStyle='#5b5f5c';c.fillRect(0,0,256,256);c.strokeStyle='#202422';c.lineWidth=5;c.strokeRect(0,0,256,256);c.fillStyle='#d3a12a';for(let x=-40;x<256;x+=44){c.beginPath();c.moveTo(x,256);c.lineTo(x+22,256);c.lineTo(x+66,200);c.lineTo(x+44,200);c.fill()}blotch(c,256,256,26,'60,30,10',.28,50);drips(c,256,256,16,'110,50,15');speck(c,256,256,2200,'rgba(0,0,0,A)')});
const tech=T(256,256,c=>{c.fillStyle='#1c2430';c.fillRect(0,0,256,256);c.strokeStyle='#33e0d0';c.lineWidth=2;for(let i=0;i<4;i++)c.strokeRect(10+i*60,14,50,100);c.fillStyle='#0c1118';for(let y=140;y<240;y+=12)c.fillRect(20,y,216,6);c.fillStyle='#33e0d0';for(let i=0;i<10;i++)c.fillRect(R(10,240),R(120,240),4,4);speck(c,256,256,1200,'rgba(0,0,0,A)')});
const wallM=[nursery,indus,tech].map(t=>mat(0xffffff,{map:t,bumpMap:t,bumpScale:1,roughness:.85}));
scene.traverse(o=>{const p=o.isMesh&&o.geometry.parameters;if(p&&p.width===4&&p.height===4&&p.depth===4&&o.position.x>=124)o.material=wallM[o.position.x<154?0:o.position.x<186?1:2]});
const f2=floorT.clone(),c2=ceilT.clone();f2.repeat.set(12.5,7);c2.repeat.set(12.5,4.5);f2.needsUpdate=c2.needsUpdate=true;
box(100,.2,56,mat(0xffffff,{map:f2,bumpMap:f2,bumpScale:1.4,roughness:.55}),170,-.1,26);box(100,.2,36,mat(0xffffff,{map:c2,roughness:.85}),170,4.1,32);
const light=(c,x,y,z,i=1,d=14)=>{const l=new THREE.PointLight(c,i,d);l.position.set(x,y,z);scene.add(l);lamps.push(l)};
[[0xffb070,132,3.4,24],[0xff4030,146,3.2,34],[0x66ccff,160,3.5,24],[0x66ccff,176,3.5,32],[0x44ffcc,196,3.5,28],[0x44ffcc,208,3.5,22]].forEach(a=>light(...a));
// textures for the new objects
const keyT=T(128,64,c=>{c.fillStyle='#b8902a';c.fillRect(0,0,128,64);c.strokeStyle='#5a4210';c.lineWidth=6;c.beginPath();c.arc(30,32,18,0,7);c.stroke();c.fillStyle='#5a4210';c.fillRect(50,28,70,8);c.fillRect(98,36,8,16);c.fillRect(110,36,8,12);speck(c,128,64,200,'rgba(0,0,0,A)')});
const sockT=T(64,64,c=>{c.fillStyle='#3a4046';c.fillRect(0,0,64,64);c.fillStyle='#111';c.beginPath();c.arc(32,34,18,0,7);c.fill();c.fillStyle='#d3a12a';c.fillRect(24,26,5,16);c.fillRect(36,26,5,16);c.fillStyle='#fff';c.fillRect(28,6,8,6)});
const liftT=T(128,192,c=>{c.fillStyle='#7a828a';c.fillRect(0,0,128,192);c.strokeStyle='#2b3036';c.lineWidth=5;c.strokeRect(4,4,120,184);c.beginPath();c.moveTo(64,4);c.lineTo(64,188);c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(64,20);c.lineTo(80,40);c.lineTo(48,40);c.fill();c.fillStyle='#d3a12a';c.font='bold 13px Impact';c.fillText('SERVICE',36,170);blotch(c,128,192,8,'40,20,8',.3,35)});
const dollT=T(64,64,c=>{c.fillStyle='#e0d2bc';c.fillRect(0,0,64,64);c.fillStyle='#8e2b22';c.beginPath();c.arc(20,34,5,0,7);c.arc(44,34,5,0,7);c.fill();c.fillRect(24,46,16,3);c.fillStyle='rgba(200,80,80,.4)';c.fillRect(8,40,10,6);c.fillRect(46,40,10,6);crack(c,32,4,6)});
const feed=document.createElement('canvas');feed.width=128;feed.height=96;const fx=feed.getContext('2d'),feedT=new THREE.CanvasTexture(feed);
// Room A: Doll Workshop
const it=World.items,wood2=mat(0x6b4a2e,{map:noise,roughness:.8}),porc=mat(0xffffff,{map:dollT,roughness:.4});
box(2.4,.9,1,wood2,140,.45,21.2);box(1,.8,2.4,wood2,128,.4,30);
it.key=box(.6,.06,.3,mat(0xffffff,{map:keyT,metalness:.7,roughness:.3,emissive:0x664400,emissiveMap:keyT,emissiveIntensity:.5}),140,1.1,21.2);
for(let i=0;i<9;i++){const x=126+i*2.6,z=21+(i*7%13)*1.1,len=1.6+i%3*.6;const s=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,len,4),mat(0x222222));s.position.set(x,4-len/2,z);scene.add(s);
const b=box(.3,.5,.2,mat(0x7d3b4a,{map:noise}),x,4-len-.2,z),h=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),porc);h.position.set(0,.4,0);b.add(h);b.rotation.y=i;b.userData.sw=i}
for(const x of[125,150])for(let y=.9;y<3.2;y+=.9)for(let k=0;k<3;k++){const h=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),porc);h.position.set(x,y+.2,34.4-k*.4+ (x>130?-12:0));h.rotation.y=2.4+k;scene.add(h)}
// Room B: Power Hall
for(const z of[22,34]){box(22,.45,1.4,mat(0x2a2a2a,{map:noise,roughness:.9}),168,.3,z);for(let x=158;x<=178;x+=2)box(.2,.5,1.5,mat(0x777777,{metalness:.8}),x,.35,z)}
const cellM=()=>mat(0xffffff,{map:cellT,emissive:0x44ccff,emissiveMap:cellT,emissiveIntensity:.4,roughness:.4});
[['b1',160,20],['b2',176,36],['b3',168,28]].forEach(([k,x,z])=>it[k]=box(.5,.8,.5,cellM(),x,.9,z));
[['s1',20],['s2',28],['s3',32]].forEach(([k,z])=>{const s=it[k]=box(.2,.6,.6,mat(0xffffff,{map:sockT,emissive:0x661111,emissiveMap:sockT,emissiveIntensity:.8}),181.85,1.5,z)});
// Room C: Control Room
for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2,1.4),new THREE.MeshBasicMaterial({map:feedT}));m.position.set(191+i*4.2,2.4,18.1);scene.add(m);box(2.2,1.6,.08,mat(0x181818),191+i*4.2,2.4,18.04)}
box(10,.9,1.4,wood2,200,.45,32);box(1,.9,1,mat(0x2a2f36,{map:noise}),192,.45,24);
const lift=it.lift=box(2,3.2,.3,mat(0xffffff,{map:liftT,metalness:.5,roughness:.45,emissive:0x330000,emissiveMap:liftT,emissiveIntensity:.5}),200,1.7,18.2);
Object.assign(label,{key:'Brass key',b1:'Battery',b2:'Battery',b3:'Battery',s1:'Socket',s2:'Socket',s3:'Socket',lift:'Service lift'});
// objects follow progress; feed animates; dolls sway
setInterval(()=>{fx.fillStyle='#0b1210';fx.fillRect(0,0,128,96);for(let i=0;i<120;i++){fx.fillStyle=`rgba(180,255,220,${Math.random()*.35})`;fx.fillRect(Math.random()*128,Math.random()*96,R(2,14),1)}
const t=performance.now()/1000;fx.fillStyle='#02060a';fx.fillRect((t*14)%160-20,30,12,50);fx.fillStyle='#9fe';fx.font='9px monospace';fx.fillText('CAM 0'+(1+(t/4|0)%5)+'  REC',6,12);feedT.needsUpdate=true},120);
(function tick(){requestAnimationFrame(tick);const t=performance.now()/1000;
it.key.visible=!S.key;it.key.rotation.y=t;it.key.position.y=1.15+Math.sin(t*2)*.05;
for(const i of[1,2,3]){it['b'+i].visible=!S['b'+i];it['b'+i].rotation.y=t;it['s'+i].material.emissive.setHex(S['s'+i]?0x22ff66:S['b'+i]?0xaa8800:0x661111)}
lift.material.emissive.setHex(S.key&&S.s1&&S.s2&&S.s3?0x1a9a44:0x330000);
scene.children.forEach(o=>{if(o.userData&&o.userData.sw!==undefined)o.rotation.z=Math.sin(t*1.2+o.userData.sw)*.12})})();
// story beats
const Chapter={
ambush(){World.flicker=5;Snd.growl();setTimeout(()=>{if(mode==='play'&&!Net.guest)Monster.spawn(124,32)},2500)},
lift(){if(!(S.key&&S.s1&&S.s2&&S.s3))return say('The lift is dead. Find the brass key and power all 3 sockets.');
mode='cine';$('hud').classList.add('hide');Snd.door();Cine.play([[1.6,'Service lift: going up...',()=>$('fade').style.opacity=1],[1.6,'',()=>{Snd.door();Epic.shake=.03}]],()=>{Epic.shake=0;pos.x=20;pos.z=21;yaw=pitch=0;act('lift');resume()})},
bossIntro(end){Cine.play([
shot(2.6,'The door is open.',[20,1.7,19.5],[20,1.7,14],[20,3,8],[20,4.5,5],70,60,()=>{World.flicker=6;Epic.shake=.05}),
shot(3,'THE NIGHT KEEPER',[15,1.2,11],[20,.8,10],[20,5.5,3.6],[20,6.4,3.6],65,45,()=>{Epic.shake=.12;Snd.growl();Snd.slam()}),
shot(1.8,'',[20,1.7,13],[20,1.7,12],[20,5.8,3.6],[20,6,3.6],50,35,()=>{Snd.scare();flash('#600',140)})],()=>{Epic.shake=0;end()})},
end(){mode='cine';try{localStorage.removeItem('toyfactory');localStorage.setItem('tf_done','1')}catch(e){}
const m=Math.floor((performance.now()-CH.t0)/60000),s=Math.floor((performance.now()-CH.t0)/1000)%60,d=document.createElement('div');d.className='panel';d.style.zIndex=8;
d.innerHTML=`<h1>Chapter 1 complete<small>The Forgotten Toys</small></h1><p>Time ${m}:${String(s).padStart(2,'0')} · Deaths ${CH.deaths}</p><p>Chapter 2 — coming soon</p><button>Back to menu</button>`;
document.body.append(d);d.lastChild.onclick=()=>{d.remove();toMenu()}}};
const _start=start;start=function(...a){CH.t0=performance.now();CH.deaths=0;return _start.apply(this,a)};
const _caught=caught;caught=function(...a){if(mode==='play')CH.deaths++;return _caught.apply(this,a)};
