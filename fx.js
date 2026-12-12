// ===== visual effects: particles (sparks, smoke, embers, steam), arcs, shockwaves, item glow, sprint FOV =====
class FxPool{constructor(n,add){this.n=n;this.i=0;this.px=new Float32Array(n*3).fill(-999);this.col=new Float32Array(n*4);this.sz=new Float32Array(n);this.v=new Float32Array(n*3);this.life=new Float32Array(n);this.max=new Float32Array(n).fill(1);this.s0=new Float32Array(n);this.gr=new Float32Array(n);this.gw=new Float32Array(n);this.a0=new Float32Array(n);this.rgb=new Float32Array(n*3);
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(this.px,3));g.setAttribute('acol',new THREE.BufferAttribute(this.col,4));g.setAttribute('size',new THREE.BufferAttribute(this.sz,1));
this.u={sc:{value:600}};this.mesh=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:this.u,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
vertexShader:'attribute float size;attribute vec4 acol;varying vec4 vc;uniform float sc;void main(){vc=acol;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.,size*sc/-mv.z);gl_Position=projectionMatrix*mv;}',
fragmentShader:'varying vec4 vc;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vc.rgb,smoothstep(1.,.15,d)*vc.a);}'}));this.mesh.frustumCulled=false;scene.add(this.mesh)}
emit(x,y,z,vx,vy,vz,life,size,grow,hex,a,grav=0,drag=0){const k=this.i++%this.n,c=new THREE.Color(hex);this.px.set([x,y,z],k*3);this.v.set([vx,vy,vz],k*3);this.life[k]=this.max[k]=life;this.s0[k]=size;this.gw[k]=grow;this.rgb.set([c.r,c.g,c.b],k*3);this.a0[k]=a;this.gr[k]=grav}
update(dt){for(let k=0;k<this.n;k++){if(this.life[k]<=0)continue;this.life[k]-=dt;const t=Math.max(0,this.life[k]/this.max[k]),j=k*3;
if(t<=0){this.px[j+1]=-999;this.col[k*4+3]=0;continue}this.v[j+1]-=this.gr[k]*dt;this.px[j]+=this.v[j]*dt;this.px[j+1]+=this.v[j+1]*dt;this.px[j+2]+=this.v[j+2]*dt;
this.sz[k]=this.s0[k]+this.gw[k]*(1-t);this.col.set([this.rgb[j],this.rgb[j+1],this.rgb[j+2],this.a0[k]*Math.min(1,t*2.5)*Math.min(1,(1-t)*8+.2)],k*4)}
const g=this.mesh.geometry.attributes;g.position.needsUpdate=g.acol.needsUpdate=g.size.needsUpdate=true}}
const Glow=new FxPool(700,true),Smoke=new FxPool(400,false);
const rnd=(a,b)=>a+Math.random()*(b-a);
const FX={t:0,pw:null,arcT:0,arc:null,sprintK:0,tick:{},
burst(x,y,z,hex,n=14,sp=2.2,life=.7,size=.07){for(let i=0;i<n;i++)Glow.emit(x,y,z,rnd(-sp,sp),rnd(0,sp*1.2),rnd(-sp,sp),rnd(life*.5,life),size,-size*.6,hex,.9,5)},
puff(x,y,z,hex,a=.3,size=.5,grow=1.2,vy=.6,life=2){Smoke.emit(x+rnd(-.2,.2),y,z+rnd(-.2,.2),rnd(-.15,.15),vy,rnd(-.15,.15),life,size,grow,hex,a,0)},
shock(x,z){const m=new THREE.Mesh(new THREE.RingGeometry(.6,1,36),new THREE.MeshBasicMaterial({color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.06,z);scene.add(m);
Anim.add(.6,k=>{m.scale.setScalar(1+k*7);m.material.opacity=(1-k)*.9},()=>{scene.remove(m);m.geometry.dispose()});
for(let i=0;i<26;i++){const a=i/26*6.28;Smoke.emit(x,.2,z,Math.cos(a)*rnd(2,5),rnd(.2,.8),Math.sin(a)*rnd(2,5),1.6,.5,1.6,0x8a7a66,.45,0)}this.burst(x,.3,z,0xffa040,24,4,.8,.09)},
arcs(a,b,dur){this.arcT=dur;this.arcA=a;this.arcB=b;if(!this.arc){this.arc=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:9},()=>new THREE.Vector3())),new THREE.LineBasicMaterial({color:0x9fd0ff,blending:THREE.AdditiveBlending,depthWrite:false}));this.arc.frustumCulled=false;scene.add(this.arc)}},
update(dt,t){this.t+=dt;const cp=camera.position,on=mode!=='menu';const sc=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));Glow.u.sc.value=Smoke.u.sc.value=sc;
const every=(k,s)=>(this.tick[k]=(this.tick[k]||0)-dt)<0&&((this.tick[k]=s),true);
if(on){if(every('mote',.08))Glow.emit(cp.x+rnd(-4,4),rnd(.3,3.4),cp.z+rnd(-4,4),rnd(-.05,.05),rnd(-.03,.05),rnd(-.05,.05),6,.025,0,0xffe6bb,.28);
if(Math.abs(cp.x-168)<30&&every('steam',.14))for(const[x,z]of[[162,24],[174,24.6],[168,32]])this.puff(x,.2,z,0xbfc4c8,.28,.4,1.6,1.1,2.4);
if(S.power&&Math.hypot(cp.x-32,cp.z-24)<18&&every('gen',.8))this.burst(32+rnd(-.6,.6),rnd(1,2.2),24+rnd(-.6,.6),0x66aaff,8,1.6,.4,.05);
if(Fight.k>.2&&Math.abs(cp.z-9)<14&&every('ember',.04))Glow.emit(rnd(11,29),.05,rnd(6,11),rnd(-.3,.3),rnd(1.5,3.2),rnd(-.3,.3),1.8,.07,-.04,0xff6a1a,.9,-.2);
if(Monster.active&&Monster.mesh.visible&&every('mist',.1))this.puff(Monster.mesh.position.x,.15,Monster.mesh.position.z,0x1c1a22,.4,.7,1.4,.3,1.8);
if(S.door2&&!S.fell&&['chase','charge'].includes(Fight.st)&&every('bdust',.07))this.puff(boss.position.x+rnd(-1,1),.1,boss.position.z+rnd(-1,1),0x8a7a66,.35,.8,2,.5,1.5);
if(Hands.ft>0&&every('flare',.05))Glow.emit(FL.position.x+rnd(-.1,.1),.5,FL.position.z+rnd(-.1,.1),rnd(-.4,.4),rnd(1,2.4),rnd(-.4,.4),1.1,.06,-.04,0xffa040,.9,-.5)}
if(this.pw===null)this.pw=S.power;if(S.power&&!this.pw){this.pw=1;this.arcs(V3([32,1.6,24]),V3([32,4,24]),3.5)}
if(this.arcT>0){this.arcT-=dt;if(every('arc',.05)){const a=this.arcA,b=this.arcB,pts=[];for(let i=0;i<9;i++){const k=i/8,j=i&&i<8?.5:0;pts.push(new THREE.Vector3(a.x+(b.x-a.x)*k+rnd(-j,j),a.y+(b.y-a.y)*k+rnd(-j*.4,j*.4),a.z+(b.z-a.z)*k+rnd(-j,j)))}this.arc.geometry.setFromPoints(pts);if(Math.random()<.4)this.burst(a.x,a.y,a.z,0x9fd0ff,6,2,.3)}this.arc.visible=this.arcT>0}else if(this.arc)this.arc.visible=false;
Glow.update(dt);Smoke.update(dt);
// sprint FOV and speed lines
if(mode==='play'){const mv=Math.hypot(move.x+(keys.KeyD||0)-(keys.KeyA||0),move.y+(keys.KeyS||0)-(keys.KeyW||0))>.1,fast=mv&&(run||keys.ShiftLeft);this.sprintK+=((fast?1:0)-this.sprintK)*Math.min(1,dt*6);
const f=70+this.sprintK*7;if(Math.abs(camera.fov-f)>.05){camera.fov=f;camera.updateProjectionMatrix()}speed.style.opacity=this.sprintK*.5}else speed.style.opacity=0}};
const speed=document.createElement('div');speed.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 0deg,#ffffff22 0 .8deg,transparent .8deg 7deg);-webkit-mask-image:radial-gradient(circle,transparent 48%,#000 92%);mask-image:radial-gradient(circle,transparent 48%,#000 92%)';document.body.insertBefore(speed,$('hud'));
// glow halos on collectibles
{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d').createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.4,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');const x=c.getContext('2d');x.fillStyle=g;x.fillRect(0,0,64,64);const tex=new THREE.CanvasTexture(c);
const cols={card:0xffd23f,note:0xffffcc,source:0xff8a1f,f1:0x33d5ff,f2:0x33d5ff,vhs:0xff6666,key:0xffcc44,b1:0x44ccff,b2:0x44ccff,b3:0x44ccff,hg:0x3ddc5a,hr:0xff3a2a,pack:0xffaa44,tape:0xff5555,pad:0x66ff88};
for(const k in cols){const it=World.items[k];if(!it)continue;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:cols[k],transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));s.scale.setScalar(1.3);it.add(s);it.userData.halo=s}}
// hooks
{const pk=Snd.pick;Snd.pick=function(){pk.apply(this,arguments);if(mode==='play'){const d=camera.getWorldDirection(new THREE.Vector3());FX.burst(camera.position.x+d.x*1.5,1.4,camera.position.z+d.z*1.5,0xffd870,18,1.8,.8,.06)}};
const sl=Snd.slam;Snd.slam=function(){sl.apply(this,arguments);if(mode==='play'&&S.door2&&!S.fell&&Fight.st!=='sleep'&&Fight.st!=='fall'){const p=Fight.st==='stun'?boss.position:ring.position;FX.shock(p.x,p.z)}}}
{let last=performance.now();(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;FX.update(dt,now/1000);
for(const k in World.items){const h=World.items[k].userData.halo;if(h)h.material.opacity=.3+.15*Math.sin(now/300+h.id)}})(last)}
