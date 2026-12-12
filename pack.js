const COL={blue:0x2a8fe8,orange:0xf07a12};
function makeHand(color){const h=new THREE.Group(),m=mat(color,{roughness:.3,metalness:.15,emissive:color,emissiveIntensity:.25}),dk=mat(0x1a1a1a,{roughness:.6}),steel=mat(0x999999,{metalness:.85,roughness:.25});
const add=(geo,ma,x,y,z,p=h)=>{const o=new THREE.Mesh(geo,ma);o.position.set(x,y,z);p.add(o);return o};
add(new THREE.SphereGeometry(.14,16,12),m,0,0,0).scale.set(1.15,.5,1);
add(new THREE.CylinderGeometry(.085,.075,.14,14),steel,0,0,-.17).rotation.x=Math.PI/2;
add(new THREE.TorusGeometry(.09,.022,8,18),dk,0,0,-.11);
add(new THREE.CircleGeometry(.065,18),new THREE.MeshBasicMaterial({color}),0,-.072,0).rotation.x=Math.PI/2;
h.fingers=[];const finger=(x,z,len,yaw)=>{const base=new THREE.Group();base.position.set(x,0,z);base.rotation.y=yaw;h.add(base);let p=base;const joints=[];
for(let s=0;s<2;s++){const j=new THREE.Group();j.position.z=s?len:0;p.add(j);add(new THREE.SphereGeometry(.036,8,8),dk,0,0,0,j);
add(new THREE.CylinderGeometry(.026,.033,len,8),m,0,0,len/2,j).rotation.x=Math.PI/2;joints.push(j);p=j}add(new THREE.SphereGeometry(.03,8,8),m,0,0,len,p);h.fingers.push(joints)};
for(let i=0;i<3;i++)finger((i-1)*.085,.11,.11,(i-1)*.18);finger(-Math.sign((color===COL.blue||color===COL.green)?-1:1)*.15,0,.09,(color===COL.blue||color===COL.green)?1:-1);
h.curl=k=>h.fingers.forEach(j=>{j[0].rotation.x=k*.9;j[1].rotation.x=k*1.2});return h}
function sparks(at,color){const v=[],dir=[];for(let i=0;i<24;i++){v.push(0,0,0);dir.push(new THREE.Vector3().randomDirection().multiplyScalar(.2+Math.random()*.5))}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
const p=new THREE.Points(g,new THREE.PointsMaterial({color,size:.07,transparent:true,blending:THREE.AdditiveBlending}));p.position.copy(at);scene.add(p);
Anim.add(.4,k=>{dir.forEach((d,i)=>g.attributes.position.setXYZ(i,d.x*k,d.y*k-k*k*.3,d.z*k));g.attributes.position.needsUpdate=true;p.material.opacity=1-k},()=>{scene.remove(p);g.dispose()})}
const busy={};
Anim.hand=function(cam,color,target,item){const side={[0x39a0ff]:'blue',[0xff8a1f]:'orange',[COL.green]:'green',[COL.red]:'red'}[color],s=(side==='blue'||side==='green')?-1:1;if(busy[side])return;busy[side]=true;
const tip=gloves[side].children.filter(o=>o.position.z<0);tip.forEach(o=>o.visible=false);Snd.hand();
const hand=makeHand(COL[side]),cargo=item&&item.clone(),cable=new THREE.Mesh(new THREE.BufferGeometry(),mat(0x222222,{roughness:.5,metalness:.4}));
scene.add(hand,cable);if(cargo)scene.add(cargo);let hit=false;
this.add(.8,()=>{const k=Math.min(1,e.t/e.dur),a=cam.localToWorld(new THREE.Vector3(s*(side==='green'||side==='red'?.7:.36),-.27,-.7));
const out=k<.35?1-Math.pow(1-k/.35,3):k<.55?1:1-Math.pow((k-.55)/.45,2);
const p=a.clone().lerp(target,out*.97);hand.position.copy(p);hand.lookAt(target);hand.rotateZ(k<.35?s*(1-k/.35)*5:0);
hand.curl(k<.3?-.25:Math.min(1,(k-.3)*8));
if(k>=.35&&!hit){hit=true;sparks(target,COL[side]);Snd.tone(180,.15,'square',.2,60)}
const mid=a.clone().lerp(p,.5),wob=k<.55?.12*(1-out)+.02:.14*Math.sin(k*40)*out;mid.y-=wob+(k>.55?.1*out:0);mid.x+=wob*s*.5;
cable.geometry.dispose();cable.geometry=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,mid,p.clone().addScaledVector(p.clone().sub(a).normalize(),-.2)),20,.025,6);
if(cargo){cargo.visible=k>=.45;cargo.position.copy(k<.55?target:p);cargo.rotation.y+=.2}},
()=>{scene.remove(hand,cable);cable.geometry.dispose();if(cargo)scene.remove(cargo);tip.forEach(o=>o.visible=true);busy[side]=false});
const e=this.list[this.list.length-1]};
// pedestal com os Braços-Mola
box(1.1,1,1.1,mat(0x7d1f1a,{roughness:.4}),20,.5,44.5);box(1.3,.1,1.3,mat(0xd3a12a,{metalness:.6,roughness:.3}),20,1.05,44.5);
const bag=World.items.pack=box(.55,.65,.3,mat(0x4a3526,{roughness:.8}),20,1.45,44.5);
for(const[n,s]of[['blue',-1],['orange',1]]){const h=makeHand(COL[n]);h.position.set(s*.45,.05,.05);h.rotation.x=-Math.PI/2;bag.add(h)}
const Pack={had:false,update(dt,t){const has=!!S.pack;bag.visible=!has;bag.position.y=1.45+Math.sin(t*2)*.06;bag.rotation.y=Math.sin(t*.8)*.5;
for(const k in gloves)gloves[k].visible=has&&mode!=='menu'&&(k==='green'?!!S.hg:k==='red'?!!S.hr:true);
$('bBlue').style.opacity=$('bOrange').style.opacity=has?1:.3;
if(has&&!this.had&&mode==='play'){Snd.pick();Snd.door();say('Spring Arms equipped! Try the blue hand.');
for(const g of Object.values(gloves))Anim.add(1,k=>{g.scale.setScalar(.05+.95*k);g.rotation.z=(1-k)*6})}
this.had=has}};
