// ===== Cabeça que te segue, bote quando está perto e passos que tremem =====
(function(){
const bones=new WeakMap(),v=new THREE.Vector3(),q=new THREE.Quaternion(),pq=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),side=new THREE.Vector3(1,0,0);
const render=renderer.render.bind(renderer);let lunge=0,last=performance.now(),px=0,pz=0,walk=0;
renderer.render=(sc,cam)=>{
const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
const g=Monster.mesh;let head=bones.get(g);
if(!head){g.traverse(n=>{if(!head&&n.isBone&&/head/i.test(n.name))head=n});if(head)bones.set(g,head)}
if(!g.visible||mode!=='play'&&mode!=='cine')return render(sc,cam);
const dx=cam.position.x-g.position.x,dz=cam.position.z-g.position.z,dist=Math.hypot(dx,dz);
let a=Math.atan2(dx,dz)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));
lunge+=((mode==='play'&&dist<3.5?1:0)-lunge)*(1-Math.exp(-8*dt));
// passos pesados: a câmara treme quando ele anda perto
let d=Math.hypot(g.position.x-px,g.position.z-pz);px=g.position.x;pz=g.position.z;if(d>1)d=0;walk+=d*2.4;
const shake=mode==='play'&&d>.005&&dist<12?Math.pow(1-Math.abs(Math.sin(walk)),6)*.05*(1-dist/12):0;
const gy=g.position.y,sx=g.rotation.x,camY=cam.position.y;
g.position.y+=Math.sin(lunge*Math.PI*.5)*.18;g.rotation.x+=lunge*.2;cam.position.y-=shake;
let saved;
if(head){saved=head.quaternion.clone();g.updateMatrixWorld(true);head.parent.getWorldQuaternion(pq);
const yaw=Math.abs(a)<1.8?Math.max(-.7,Math.min(.7,a)):0,twitch=Math.sin(now/90)*(Math.sin(now/1300)>.93?.12:0);
// rotação no espaço do mundo, convertida para o osso
q.setFromAxisAngle(up,yaw+twitch);v.copy(side).applyAxisAngle(up,g.rotation.y);
q.multiply(new THREE.Quaternion().setFromAxisAngle(v,-lunge*.35));
head.quaternion.premultiply(pq.clone().invert().multiply(q).multiply(pq))}
render(sc,cam);
if(head)head.quaternion.copy(saved);g.position.y=gy;g.rotation.x=sx;cam.position.y=camY};
})();
