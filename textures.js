const R=(a,b)=>a+Math.random()*(b-a);
function speck(c,w,h,n,col,s=3){for(let i=0;i<n;i++){c.fillStyle=col.replace('A',R(.05,.4).toFixed(2));c.fillRect(R(0,w),R(0,h),R(1,s),R(1,s))}}
function blotch(c,w,h,n,rgb,a,rad){for(let i=0;i<n;i++){const x=R(0,w),y=R(0,h),r=R(rad/3,rad),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}}
function drips(c,w,h,n,rgb){for(let i=0;i<n;i++){const x=R(0,w),l=R(30,h*.8),g=c.createLinearGradient(0,0,0,l);g.addColorStop(0,`rgba(${rgb},.3)`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x,0,R(2,9),l)}}
function crack(c,x,y,n){c.strokeStyle='rgba(15,10,6,.7)';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);for(let i=0;i<n;i++){x+=R(-9,9);y+=R(3,12);c.lineTo(x,y)}c.stroke()}
const T=(w,h,fn,rx=1,ry=1)=>{const t=paint(w,h,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const plaster=T(256,256,c=>{c.fillStyle='#8a7862';c.fillRect(0,0,256,256);blotch(c,256,256,40,'40,28,18',.22,60);blotch(c,256,256,20,'200,185,150',.16,50);drips(c,256,256,14,'30,20,10');
for(let i=0;i<5;i++){const x=R(20,200),y=R(20,200);c.fillStyle='#5a4636';c.beginPath();c.moveTo(x,y);for(let k=0;k<7;k++)c.lineTo(x+R(-30,30),y+R(-30,30));c.fill();c.strokeStyle='rgba(220,205,170,.5)';c.stroke()}
for(let i=0;i<4;i++)crack(c,R(0,256),R(0,100),14);speck(c,256,256,2500,'rgba(20,12,6,A)')});
const tiles=T(256,256,c=>{c.fillStyle='#6c675c';c.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=R(188,222);c.fillStyle=`rgb(${v},${v-6},${v-26})`;c.fillRect(i*32+2,j*32+2,28,28);if(Math.random()<.07)crack(c,i*32+R(4,28),j*32+3,3)}
c.fillStyle='#2f6b5a';c.fillRect(0,0,256,32);blotch(c,256,256,30,'60,40,20',.25,50);drips(c,256,256,18,'90,45,15');speck(c,256,256,2000,'rgba(0,0,0,A)')});
const arcadeWall=T(256,256,c=>{c.fillStyle='#1b1233';c.fillRect(0,0,256,256);for(let i=0;i<90;i++){c.fillStyle=['#e8467c','#2fd0c8','#f2c230','#fff'][i%4];c.globalAlpha=R(.3,.9);c.beginPath();c.arc(R(0,256),R(0,256),R(1,2.6),0,7);c.fill()}c.globalAlpha=1;
c.fillStyle='#2fd0c8';c.fillRect(0,126,256,4);c.fillStyle='#e8467c';c.fillRect(0,136,256,2);blotch(c,256,256,12,'0,0,0',.3,50)});
const floorT=T(256,256,c=>{c.fillStyle='#625d55';c.fillRect(0,0,256,256);blotch(c,256,256,40,'25,20,15',.2,60);blotch(c,256,256,3,'10,8,5',.55,35);blotch(c,256,256,12,'160,150,130',.12,45);
c.strokeStyle='#17140f';c.lineWidth=4;c.strokeRect(0,0,256,256);c.beginPath();c.moveTo(128,0);c.lineTo(128,256);c.moveTo(0,128);c.lineTo(256,128);c.stroke();
c.fillStyle='#c79a1c';for(let x=10;x<120;x+=34)c.fillRect(x,6,20,5);crack(c,R(0,256),R(0,50),20);speck(c,256,256,3000,'rgba(0,0,0,A)',4)},15.5,7);
const ceilT=T(256,256,c=>{c.fillStyle='#4a453d';c.fillRect(0,0,256,256);blotch(c,256,256,25,'70,35,12',.25,50);blotch(c,256,256,15,'10,10,8',.3,50);c.strokeStyle='#14110d';c.lineWidth=6;c.strokeRect(0,0,256,256);
c.fillStyle='#8f8a7c';for(const x of[12,244])for(const y of[12,244]){c.beginPath();c.arc(x,y,5,0,7);c.fill()}drips(c,256,256,12,'110,50,15');speck(c,256,256,1800,'rgba(0,0,0,A)')},15,4.5);
const noise=T(128,128,c=>{c.fillStyle='#bbb';c.fillRect(0,0,128,128);blotch(c,128,128,16,'0,0,0',.25,40);speck(c,128,128,900,'rgba(0,0,0,A)');for(let i=0;i<6;i++){c.strokeStyle='rgba(0,0,0,.25)';c.beginPath();c.moveTo(R(0,128),R(0,128));c.lineTo(R(0,128),R(0,128));c.stroke()}});
const blockT=T(128,128,c=>{c.fillStyle='#fff';c.fillRect(0,0,128,128);c.strokeStyle='#00000055';c.lineWidth=6;c.strokeRect(5,5,118,118);c.fillStyle='#fff8e0';c.font='bold 80px Bungee,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ABC'[Math.random()*3|0],64,70);speck(c,128,128,300,'rgba(0,0,0,A)')});
// ---------- objetos ----------
const cardT=T(256,160,c=>{c.fillStyle='#e0b01c';c.fillRect(0,0,256,160);c.fillStyle='#1b1a18';c.fillRect(0,26,256,22);c.fillStyle='#8e2b22';c.fillRect(0,0,256,10);c.fillStyle='#d9d2bc';c.fillRect(14,64,64,76);c.fillStyle='#6b6456';c.beginPath();c.arc(46,92,13,0,7);c.fill();c.fillRect(30,108,32,32);
c.fillStyle='#2a1c0a';c.font='bold 17px Impact,sans-serif';c.fillText('STAFF · LEVEL 2',92,78);c.font='12px monospace';c.fillText('DAYBREAK FACTORY',92,98);c.fillText('ID 0417-TF',92,116);for(let x=92;x<240;x+=4)c.fillRect(x,126,R(1,3),18);
c.fillStyle='#c9c9c9';c.fillRect(214,58,26,20);speck(c,256,160,500,'rgba(60,40,0,A)');c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(20,150);c.lineTo(120,100);c.stroke()});
const genT=T(256,256,c=>{c.fillStyle='#46525a';c.fillRect(0,0,256,256);c.strokeStyle='#1b2227';c.lineWidth=5;c.strokeRect(6,6,244,244);for(let i=0;i<4;i++)c.strokeRect(20,100+i*0,0,0);
for(let y=130;y<230;y+=14){c.fillStyle='#14191c';c.fillRect(24,y,110,8)}c.fillStyle='#d3a12a';for(let x=-20;x<256;x+=40){c.beginPath();c.moveTo(x,240);c.lineTo(x+20,240);c.lineTo(x+40,222);c.lineTo(x+20,222);c.fill()}
for(const[x,y]of[[190,50],[190,110]]){c.fillStyle='#dcdad0';c.beginPath();c.arc(x,y,24,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-14,14),y-16);c.stroke()}
c.fillStyle='#0c1410';c.fillRect(24,24,110,50);c.fillStyle='#d3d3c8';c.font='bold 18px Impact';c.fillText('GENERATOR 2',26,98);c.font='11px monospace';c.fillText('KEEP CLEAR · HIGH VOLTAGE',24,118);
blotch(c,256,256,18,'40,20,8',.3,45);drips(c,256,256,12,'110,50,15');speck(c,256,256,1800,'rgba(0,0,0,A)')});
const genL=T(256,256,c=>{c.fillStyle='#000';c.fillRect(0,0,256,256);c.fillStyle='#fff';c.fillRect(30,30,98,38);for(const[x,col]of[[30,'#fff'],[56,'#fff'],[82,'#fff']]){c.fillStyle=col;c.beginPath();c.arc(x+10,160,7,0,7);c.fill()}});
const cellT=T(128,128,c=>{c.fillStyle='#e8741a';c.fillRect(0,0,128,128);c.fillStyle='#1b1a18';for(let x=-128;x<128;x+=32){c.beginPath();c.moveTo(x,128);c.lineTo(x+16,128);c.lineTo(x+144,0);c.lineTo(x+128,0);c.fill()}c.fillStyle='#f4e8c0';c.fillRect(20,40,88,48);c.fillStyle='#1b1a18';c.font='bold 16px Impact';c.fillText('POWER CELL',26,70);speck(c,128,128,300,'rgba(0,0,0,A)')});
const fuseT=T(64,128,c=>{c.fillStyle='#9aa0a4';c.fillRect(0,0,64,128);c.fillStyle='#35d5ff';c.fillRect(8,22,48,84);c.fillStyle='#fff';c.globalAlpha=.4;c.fillRect(14,24,8,80);c.globalAlpha=1;c.strokeStyle='#123';c.lineWidth=3;c.beginPath();c.moveTo(32,26);c.lineTo(26,60);c.lineTo(38,70);c.lineTo(32,102);c.stroke()});
const paperT=T(128,160,c=>{c.fillStyle='#e3d8b4';c.fillRect(0,0,128,160);blotch(c,128,160,8,'90,60,20',.3,40);c.strokeStyle='#4b3a22';c.lineWidth=2;for(let y=24;y<140;y+=16){c.beginPath();c.moveTo(10,y);for(let x=10;x<110;x+=8)c.lineTo(x,y+R(-3,3));c.stroke()}c.fillStyle='#8e1a12';c.font='bold 38px serif';c.fillText('?',52,60);speck(c,128,160,300,'rgba(60,30,0,A)')});
const padT=T(128,160,c=>{c.fillStyle='#3a3f44';c.fillRect(0,0,128,160);c.fillStyle='#0b1a10';c.fillRect(14,12,100,28);c.fillStyle='#3dff7a';c.font='bold 20px monospace';c.fillText('----',34,34);for(let i=0;i<12;i++){c.fillStyle='#c8c4b4';c.fillRect(16+(i%3)*34,52+(i/3|0)*26,28,20);c.fillStyle='#222';c.font='14px monospace';c.fillText(i<9?i+1:['X','0','✓'][i-9],26+(i%3)*34,67+(i/3|0)*26)}speck(c,128,160,300,'rgba(0,0,0,A)')});
const leverT=T(64,128,c=>{c.fillStyle='#515a60';c.fillRect(0,0,64,128);c.fillStyle='#14181b';c.fillRect(26,16,12,70);c.fillStyle='#c91f1f';c.beginPath();c.arc(32,92,14,0,7);c.fill();c.fillStyle='#d3a12a';c.fillRect(0,112,64,6);speck(c,64,128,200,'rgba(0,0,0,A)')});
const coreT=T(256,256,c=>{c.fillStyle='#07201f';c.fillRect(0,0,256,256);c.strokeStyle='#4dfff0';c.lineWidth=3;for(let i=0;i<22;i++){c.beginPath();let x=R(0,256),y=R(0,256);c.moveTo(x,y);for(let k=0;k<5;k++){x+=R(-50,50);y=Math.min(255,Math.max(0,y+R(-50,50)));c.lineTo(x,y)}c.stroke()}c.fillStyle='#bffff8';for(let i=0;i<30;i++)c.fillRect(R(0,250),R(0,250),6,6)});
const tapeT=T(128,80,c=>{c.fillStyle='#17110e';c.fillRect(0,0,128,80);c.fillStyle='#e0d6b6';c.fillRect(10,8,108,34);c.fillStyle='#2a0f0b';c.font='bold 14px monospace';c.fillText('DO NOT PLAY',18,30);c.fillStyle='#777';for(const x of[34,94]){c.beginPath();c.arc(x,60,9,0,7);c.fill()}});
const bagT=T(128,160,c=>{c.fillStyle='#5a3d28';c.fillRect(0,0,128,160);blotch(c,128,160,12,'20,10,5',.35,35);c.strokeStyle='#d9b878';c.setLineDash([5,4]);c.lineWidth=2;c.strokeRect(8,8,112,144);c.setLineDash([]);c.fillStyle='#16110d';c.fillRect(20,0,14,160);c.fillRect(94,0,14,160);c.fillStyle='#b0a070';c.fillRect(48,70,32,22);speck(c,128,160,500,'rgba(0,0,0,A)')});
const cabT=T(128,256,c=>{c.fillStyle='#2a1650';c.fillRect(0,0,128,256);for(let i=0;i<40;i++){c.fillStyle=['#e8467c','#2fd0c8','#f2c230'][i%3];c.fillRect(R(0,120),R(0,250),5,5)}c.fillStyle='#14091f';c.fillRect(0,120,128,14);for(let i=0;i<3;i++){c.fillStyle=['#c0392b','#2471a3','#d4ac0d'][i];c.beginPath();c.arc(30+i*34,185,11,0,7);c.fill()}speck(c,128,256,300,'rgba(0,0,0,A)')});
// ---------- aplicar ----------
const std=(m,map,o={})=>{Object.assign(m,{map,bumpMap:map,bumpScale:o.b??.5,needsUpdate:true},o.m||{});return m};
const flat=(it,w,h,d)=>{it.geometry.dispose();it.geometry=new THREE.BoxGeometry(w,h,d)};
{const wallB=World.mats.wall,variants={plaster:mat(0xffffff,{map:plaster,bumpMap:plaster,bumpScale:1.2,roughness:.95}),tile:mat(0xffffff,{map:tiles,bumpMap:tiles,bumpScale:1.5,roughness:.35,metalness:.05}),arc:mat(0xffffff,{map:arcadeWall,emissive:0xffffff,emissiveMap:arcadeWall,emissiveIntensity:.18,roughness:.5})};
const floorM=mat(0xffffff,{map:floorT,bumpMap:floorT,bumpScale:1.4,roughness:.55,metalness:.12}),ceilM=mat(0xffffff,{map:ceilT,bumpMap:ceilT,bumpScale:1,roughness:.85});
scene.traverse(o=>{if(!o.isMesh||!o.geometry.parameters)return;const p=o.geometry.parameters,y=o.position.y;
if(p.width===4&&p.height===4&&p.depth===4&&(y===2||y===6)){const x=o.position.x,k=(Math.round(x/4)*7+Math.round(o.position.z/4)*13)%10;o.material=x>=92?variants.arc:x>=44&&x<68&&o.position.z>=20?variants.tile:k<6?variants.plaster:wallB}
else if(p.width>=44&&Math.abs(y+.1)<.01)o.material=floorM;else if(p.width>=44&&(Math.abs(y-4.1)<.01||Math.abs(y-3.99)<.01))o.material=ceilM})}
const I=World.items;
I.card.material=mat(0xffffff,{map:cardT,emissive:0xffffff,emissiveMap:cardT,emissiveIntensity:.35,roughness:.4});flat(I.card,.56,.36,.03);I.card.rotation.y=Math.PI/2;
I.gen.material=mat(0xffffff,{map:genT,bumpMap:genT,bumpScale:1,emissive:0x000000,emissiveMap:genL,roughness:.5,metalness:.4});
I.source.material=mat(0xffffff,{map:cellT,emissive:0xff7a1a,emissiveMap:cellT,emissiveIntensity:.3,roughness:.4});
for(const k of['f1','f2'])I[k].material=mat(0xffffff,{map:fuseT,emissive:0x33d5ff,emissiveMap:fuseT,emissiveIntensity:.5,roughness:.2,metalness:.3});
I.note.material=mat(0xffffff,{map:paperT,emissive:0x6a6048,emissiveMap:paperT,emissiveIntensity:.3});flat(I.note,.5,.02,.64);I.note.rotation.y=.4;
I.pad.material=mat(0xffffff,{map:padT,emissive:0x555555,emissiveMap:padT,emissiveIntensity:.5});flat(I.pad,.5,.62,.2);
for(const k of['l1','l2','l3'])I[k].material=mat(0xffffff,{map:leverT,roughness:.4,metalness:.5});
I.core.material=mat(0xffffff,{map:coreT,emissive:0x66ffee,emissiveMap:coreT,emissiveIntensity:1.1});
I.tape.material=mat(0xffffff,{map:tapeT,emissive:0x331111,roughness:.6});
I.pack.material=mat(0xffffff,{map:bagT,bumpMap:bagT,bumpScale:1,roughness:.9});
for(const k of['g1','g2','g3'])I[k].material=mat(0xffffff,{map:cabT,emissive:0x331a55,emissiveMap:cabT,emissiveIntensity:.35,roughness:.35,metalness:.3});
// o resto: o que ainda é só um bloco liso
const done=new Set(Object.values(I).map(o=>o.material));
scene.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial||done.has(o.material)||o.material.metalness>.5||Object.values(gloves).some(g=>g.children.includes(o)))return;
const m=o.material;if(m.map&&m.map!==grime&&m.map!==noise)return;if(o.parent!==scene)return;const p=o.geometry.parameters||{};
o.material=m.clone();o.material.map=o.material.bumpMap=(p.width&&p.width<=1.3?blockT:noise);o.material.bumpScale=.6;o.material.needsUpdate=true});
(function spin(){requestAnimationFrame(spin);const t=performance.now()/1000;I.card.rotation.y=Math.PI/2+Math.sin(t*1.5)*.6;I.card.position.y=2.6+Math.sin(t*2)*.05})();
