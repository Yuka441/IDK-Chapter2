const Posters={list:[
{who:()=>Monster.mesh,h:3.4,bg:'#d8a526',ink:'#5a140f',top:'MEET PATCHES!',bottom:'HE LOVES HIDE AND SEEK'},
{who:()=>Yellow.g,h:2.3,bg:'#1d6f8c',ink:'#fff0c4',top:'BOLT THE ROBOT',bottom:'HE MOVES WHEN YOU LOOK AWAY'},
{who:()=>boss,h:7.4,bg:'#2a1038',ink:'#ff6a4a',top:'THE NIGHT KEEPER',bottom:'HE NEVER SLEEPS'}],
draw(p,shot){const c=p.tex.image.getContext('2d');c.fillStyle='#e8dcb8';c.fillRect(0,0,400,520);c.fillStyle=p.bg;c.fillRect(16,16,368,488);
c.save();c.translate(200,250);c.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<14;i++){c.rotate(Math.PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(300,-34);c.lineTo(300,34);c.fill()}c.restore();
if(shot){const src=renderer.domElement,w=Math.min(src.width,src.height*.9);c.drawImage(shot,(shot.width-w)/2,0,w,shot.height,20,80,360,370)}
c.textAlign='center';c.textBaseline='middle';
for(const[text,y,size]of[[p.top,52,44],[p.bottom,470,28]]){c.fillStyle=p.bg;c.fillRect(20,y-28,360,56);c.fillStyle=p.ink;c.font=`${size}px Bungee,Impact,sans-serif`;c.fillText(text,200,y,348)}
for(let i=0;i<900;i++){c.fillStyle=`rgba(40,25,10,${Math.random()*.3})`;c.fillRect(Math.random()*400,Math.random()*520,3,Math.random()*8)}
c.fillStyle='#17100b';c.beginPath();c.moveTo(400,520);c.lineTo(340,520);c.lineTo(400,450);c.fill();p.tex.needsUpdate=true},
// fotografa cada monstro 3D verdadeiro para o respetivo cartaz
photograph(){const studio=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,innerWidth/innerHeight,.1,60),sun=new THREE.DirectionalLight(0xffffff,1.1);
sun.position.set(2,3,4);studio.add(sun,new THREE.HemisphereLight(0xffffff,0x443322,.8));
for(const p of this.list){const o=p.who(),parent=o.parent,saved={p:o.position.clone(),r:o.rotation.clone(),v:o.visible};
studio.add(o);o.position.set(0,0,0);o.rotation.set(0,.25,0);o.visible=true;studio.background=new THREE.Color(p.bg);
cam.position.set(0,p.h*.6,p.h*1.85);cam.lookAt(0,p.h*.52,0);renderer.render(studio,cam);this.draw(p,renderer.domElement);
parent.add(o);o.position.copy(saved.p);o.rotation.copy(saved.r);o.visible=saved.v}}};
for(const p of Posters.list){const c=document.createElement('canvas');c.width=400;c.height=520;p.tex=new THREE.CanvasTexture(c);p.tex.anisotropy=4;Posters.draw(p);
p.mat=new THREE.MeshStandardMaterial({map:p.tex,emissive:0xffffff,emissiveMap:p.tex,emissiveIntensity:.22,roughness:.7})}
{const faces=[];MAP.forEach((row,r)=>[...row].forEach((c,i)=>{if(c!=='#')return;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if((MAP[r+b]||'')[i+a]==='.')faces.push({x:i*4+a*2.06,z:r*4+b*2.06,ry:Math.atan2(a,b)})}));
const taken=[[12,42],[28,42],[12,38],[28,18],[4,18],[36,38],[72,18],[88,20]].map(([x,z])=>({x,z}));
[[3,46],[37,46],[16,34],[24,28],[8,22],[52,30],[72,34],[80,46],[104,26],[100,46],[2,8],[38,8]].forEach(([x,z],n)=>{
const free=faces.filter(f=>taken.every(t=>Math.hypot(f.x-t.x,f.z-t.z)>3.2));
free.sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));const f=free[0];if(!f)return;taken.push(f);
const m=new THREE.Mesh(new THREE.PlaneGeometry(1.95,2.5),Posters.list[n%3].mat);m.position.set(f.x,2.6,f.z);m.rotation.set(0,f.ry,(Math.random()-.5)*.09);scene.add(m)})}
{const loaded=THREE.DefaultLoadingManager.onLoad;let timer;
const later=()=>{clearTimeout(timer);timer=setTimeout(()=>Posters.photograph(),700)};
THREE.DefaultLoadingManager.onLoad=()=>{loaded&&loaded();later()};setTimeout(later,21000)}
