// ===== two more Spring Arms hands: green Pulse Hand (stuns) and red Flare Hand (lures monsters) =====
Object.assign(COL,{green:0x3ddc5a,red:0xff3a2a});
for(const[n,s]of[['green',-1],['red',1]]){const g=new THREE.Group(),h=makeHand(COL[n]);h.rotation.y=Math.PI;h.scale.setScalar(.72);h.position.set(0,0,-.1);g.add(h);g.position.set(s*.7,-.3,-.62);g.rotation.set(.15,s*.14,0);g.visible=false;camera.add(g);gloves[n]=g}
for(const[id,col,x,z,name]of[['hg',COL.green,148,36,'Pulse Hand'],['hr',COL.red,212,36,'Flare Hand']]){box(.9,.5,.9,mat(0x2a2a2a,{metalness:.6,roughness:.4}),x,.25,z);
const it=World.items[id]=box(.5,.5,.5,mat(0xffffff),x,1.15,z);it.material=it.material.clone();it.material.visible=false;const h=makeHand(col);h.scale.setScalar(1.7);h.rotation.x=-Math.PI/2.3;it.add(h);label[id]=name;
const l=new THREE.PointLight(col,.9,8);l.position.set(x,1.9,z);scene.add(l);lamps.push(l)}
const FL=new THREE.PointLight(0xff5a20,0,16);scene.add(FL);const flareM=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),new THREE.MeshBasicMaterial({color:0xffb060}));flareM.visible=false;scene.add(flareM);
const mkBtn=(id,text,color,bottom)=>{const b=document.createElement('button');b.id=id;b.textContent=text;b.className='hide';b.style.cssText=`right:216px;bottom:${bottom}px;border-color:${color};font-size:13px`;$('hud').append(b);return b};
const bG=mkBtn('bGreen','Pulse hand','#3ddc5a',20),bR=mkBtn('bRedH','Flare hand','#ff3a2a',82);bG.onpointerdown=()=>use('green');bR.onpointerdown=()=>use('red');
addEventListener('keydown',e=>{if(e.code==='KeyF')use('green');if(e.code==='KeyG')use('red')});
const Hands={cd:{green:0,red:0},ft:0,
cand(){const look=camera.getWorldDirection(new THREE.Vector3()),L=[];if(Monster.active&&Monster.mesh.visible)L.push(['m',Monster.mesh.position,2]);if(Yellow.g.visible)L.push(['y',Yellow.g.position,1.2]);if(S.door2&&!S.fell&&boss.visible&&Fight.st!=='sleep')L.push(['b',boss.position,3]);
let best=null,bd=18;for(const[w,p,h]of L){const v=new THREE.Vector3(p.x,h,p.z).sub(camera.position),d=v.length();if(d<bd&&v.normalize().dot(look)>.8&&World.sight(pos,p)){bd=d;best=[w,new THREE.Vector3(p.x,h,p.z)]}}return best},
ray(range){const d=camera.getWorldDirection(new THREE.Vector3());let x=pos.x,z=pos.z;for(let t=.5;t<range;t+=.5){if(World.solid(pos.x+d.x*t,pos.z+d.z*t))break;x=pos.x+d.x*t;z=pos.z+d.z*t}return{x,z}},
stun(){if(!S.hg)return say('Find the Pulse Hand first.');const now=performance.now();if(now<this.cd.green)return say('Pulse Hand is recharging...');this.cd.green=now+6000;const t=this.cand();
Anim.hand(camera,COL.green,t?t[1]:camera.position.clone().addScaledVector(camera.getWorldDirection(new THREE.Vector3()),8));say(t?'ZAP!':'Nothing to stun in range.');if(!t)return;
setTimeout(()=>{sparks(t[1],COL.green);Aud.t(900,.3,'sawtooth',.25,120,true);Aud.n(.3,'highpass',2500,.4,6000,true);if(Net.guest)Net.send({e:'stun',w:t[0]});else this.apply(t[0])},280)},
apply(w){if(w==='m'&&Monster.active){Monster.roar=4;Epic.force='idle';setTimeout(()=>{if(Epic.force==='idle'&&mode==='play')Epic.force=null},4000)}else if(w==='y')Yellow.frozen=5;else if(w==='b'&&['chase','charge','windup'].includes(Fight.st)){Fight.st='stagger';Fight.t=2}},
flare(){if(!S.hr)return say('Find the Flare Hand first.');const now=performance.now();if(now<this.cd.red)return say('Flare Hand is recharging...');this.cd.red=now+10000;const r=this.ray(12);
Anim.hand(camera,COL.red,new THREE.Vector3(r.x,1,r.z));setTimeout(()=>this.place(r.x,r.z),300);say('Flare launched. Monsters will go to the light.')},
place(x,z,net){FL.position.set(x,.6,z);flareM.position.set(x,.15,z);flareM.visible=true;this.ft=25;if(!Net.guest)Monster.lure={x,z,t:25};if(!net)Net.send({e:'flare',x,z});Snd.hand();Aud.t(1200,.4,'sawtooth',.1,300,true)},
update(dt,t){const now=performance.now();bG.classList.toggle('hide',!S.hg);bR.classList.toggle('hide',!S.hr);
bG.textContent=now<this.cd.green?'Pulse '+Math.ceil((this.cd.green-now)/1000)+'s':'Pulse hand';bR.textContent=now<this.cd.red?'Flare '+Math.ceil((this.cd.red-now)/1000)+'s':'Flare hand';
for(const id of['hg','hr']){const it=World.items[id];it.visible=!S[id];it.rotation.y=t;it.position.y=1.15+Math.sin(t*2)*.06}
if(this.ft>0){this.ft-=dt;FL.intensity=this.ft<=0?0:2.4*(.75+Math.random()*.25)*Math.min(1,this.ft/3);if(this.ft<=0)flareM.visible=false}
if(Monster.lure){Monster.lure.t-=dt;if(Monster.lure.t<=0)Monster.lure=null}}};
{const yu=Yellow.update;Yellow.update=function(dt){if(this.frozen>0){this.frozen-=dt;this.moving=false;return}yu.call(this,dt)}}
{let last=performance.now();(function loop(now){requestAnimationFrame(loop);Hands.update(Math.min(.05,(now-last)/1000),now/1000);last=now})(last)}
