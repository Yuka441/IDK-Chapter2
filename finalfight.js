// ===== Final battle: chase the Night Keeper across the floor panels, then pull the big lever to drop him into the void =====
const PIT={x0:11,x1:29,z0:6,z1:11},inPit=(x,z)=>x>PIT.x0&&x<PIT.x1&&z>PIT.z0&&z<PIT.z1,ST=['sleep','chase','windup','charge','stun','stagger','fall'];
World.items.core.position.set(20,2.2,3.1);boss.position.set(20,0,5.6);
const plateM=mat(0x8d949b,{map:noise,metalness:.6,roughness:.4}),plates=[],glowM=new THREE.MeshBasicMaterial({color:0xff5a10});
for(const[cx,col]of[[14,0],[20,1],[26,2]])for(const z of[7.25,9.75]){const p=box(6,.2,2.5,plateM,cx,.1,z);p.userData={cx,col};plates.push(p)}
const voidM=new THREE.Mesh(new THREE.PlaneGeometry(18,5),new THREE.MeshBasicMaterial({color:0}));voidM.rotation.x=-Math.PI/2;voidM.position.set(20,.012,8.5);scene.add(voidM);
const rims=[[20,5.95,18,.2],[20,11.05,18,.2],[10.95,8.5,.2,5],[29.05,8.5,.2,5]].map(([x,z,w,d])=>box(w,.05,d,glowM,x,.04,z));
const setPlates=k=>{plates.forEach(p=>{const s=Math.max(.001,1-k),{col}=p.userData;p.scale.x=s;p.position.x=col===0?11+3*s:col===2?29-3*s:20;p.visible=k<.98});voidM.visible=k>.03;rims.forEach(r=>r.visible=k>.03)};setPlates(0);
World.items.drop=box(.9,1.5,.35,mat(0xffffff,{map:leverT,emissive:0x660000,emissiveMap:leverT,emissiveIntensity:.7,metalness:.5}),31,1.7,14.2);label.drop='BIG LEVER';
let prevMode='';
const Fight={st:'sleep',t:0,k:0,open:false,keep:false,cool:0,slam:3,charge:7,dx:0,dz:1,hintT:0,
reset(){this.st='sleep';boss.position.set(20,0,5.6);boss.rotation.set(0,0,0);this.open=this.keep=false;this.k=0;Epic.rise=Epic.lean=Epic.bob=0;Yellow.hit=0;ring.visible=false;this.cool=0},
pack(){return[boss.position.x,boss.position.z,boss.rotation.y,ST.indexOf(this.st),+this.open,Epic.rise||0,Epic.lean||0]},
recv(b){boss.position.set(b[0],0,b[1]);boss.rotation.y=b[2];this.st=ST[b[3]];this.open=!!b[4];Epic.rise=b[5];Epic.lean=b[6]},
onLever(){const n=S.l1+S.l2+S.l3;say('The floor locks release ('+n+'/3)');Snd.growl();Epic.shake=.14;setTimeout(()=>Epic.shake=0,500);if(!Net.guest&&['chase','windup','charge','stun'].includes(this.st)){this.st='stagger';this.t=2.4}},
pull(){if(!(S.l1&&S.l2&&S.l3))return say('The mechanism is locked ('+(S.l1+S.l2+S.l3)+'/3).');Snd.hand();if(Net.guest)Net.send({e:'drop'});else this.drop()},
drop(){if(Net.guest||this.cool>0||!(S.l1&&S.l2&&S.l3))return;this.cool=6.5;this.open=true;Snd.door();Aud.boom(.6);Epic.shake=.1;setTimeout(()=>Epic.shake=0,500);setTimeout(()=>{if(this.st!=='fall'&&!this.keep)this.open=false},4200)},
mv(dx,dz,sp,dt){const l=Math.hypot(dx,dz)||1,p=boss.position,ox=p.x,oz=p.z;p.x=Math.min(37,Math.max(3,p.x+dx/l*sp*dt));p.z=Math.min(13.4,Math.max(2.8,p.z+dz/l*sp*dt));boss.rotation.y=Math.atan2(dx,dz);return Math.hypot(p.x-ox,p.z-oz)<sp*dt*.5},
fall(){if(this.st==='fall')return;this.st='fall';this.keep=true;Snd.growl();const x=boss.position.x,z=boss.position.z;Anim.add(3.4,k=>{Epic.rise=15*k*k;Epic.lean=-k*.9});Aud.whoosh(2.2,.5);Aud.t(260,2.4,'sawtooth',.2,35,true);
if(mode==='play'){mode='cine';$('hud').classList.add('hide');Cine.play([
sh(2.4,'',[[20,3.2,13.4],[x+2,3.4,12.4]],[[x,1.6,z],[x,.4,z]],65,55,()=>{Epic.shake=.12}),
sh(3,'THE KEEPER FALLS',[[x,5.5,z+3.5],[x,7.5,z+.5]],[[x,-2,z],[x,-9,z]],70,55,()=>{Epic.shake=.05;Snd.slam()}),
[1,'',()=>flash('#fff',500)]],()=>{Epic.shake=0;act('fell');resume()})}else setTimeout(()=>act('fell'),3500)},
ai(dt){const T=[...(mode==='play'?[{x:pos.x,z:pos.z}]:[]),...Net.others()].filter(q=>q.z<14.6),m=boss.position;this.t-=dt;this.slam-=dt;this.charge-=dt;this.cool-=dt;Epic.lean=0;Epic.bob=0;
const aim=T.sort((a,b)=>Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z))[0],d=aim?Math.hypot(aim.x-m.x,aim.z-m.z):99,ph=S.l1+S.l2+S.l3;
switch(this.st){
case'sleep':if(aim&&mode==='play'){this.st='chase';this.slam=2.5;this.charge=6}break;
case'chase':if(Yellow.hit>0||!aim)break;this.mv(aim.x-m.x,aim.z-m.z,3+ph*.55,dt);Epic.bob=Math.abs(Math.sin(performance.now()/260))*.18;
if(d<5&&this.slam<0){Yellow.strike(aim.x,aim.z);Net.send({k:[aim.x,aim.z]});this.slam=3.4-ph*.35}
else if(d>8&&this.charge<0){this.st='windup';this.t=1.1;this.dx=aim.x-m.x;this.dz=aim.z-m.z;Snd.growl();Epic.shake=.08}break;
case'windup':Epic.lean=-.25;boss.rotation.y=Math.atan2(this.dx,this.dz);if(this.t<0){this.st='charge';this.t=1.3;Epic.shake=0}break;
case'charge':Epic.lean=.35;Epic.bob=Math.abs(Math.sin(performance.now()/120))*.25;if(this.mv(this.dx,this.dz,11,dt)||this.t<0){this.st='stun';this.t=2.6;Snd.slam();Epic.shake=.2;setTimeout(()=>Epic.shake=0,400)}break;
case'stun':case'stagger':if(this.t<0){this.st='chase';this.charge=7}break}
if(this.k>.6&&this.st!=='fall'&&inPit(m.x,m.z))this.fall()},
update(dt){const live=S.door2&&mode!=='menu';boss.visible=!S.fell;if(S.fell)this.open=true;
if(prevMode==='dead'&&mode==='play'&&!Net.guest&&live&&!S.fell)this.reset();prevMode=mode;
this.k+=((this.open?1:0)-this.k)*Math.min(1,dt*6);if(S.door2)setPlates(this.k);
if(!live||S.fell){ring.visible=false;Yellow.hit=0;return}if(mode==='cine')return;
if(!Net.guest)this.ai(dt);const m=boss.position;
if(Yellow.hit>0&&(Yellow.hit-=dt)<=0){ring.visible=false;Snd.slam();if(mode==='play'&&Yellow.safe<0&&Math.hypot(pos.x-ring.position.x,pos.z-ring.position.z)<2.4)caught(m)}
if(mode==='play'&&Yellow.safe<0&&(this.st==='chase'||this.st==='charge')&&Math.hypot(pos.x-m.x,pos.z-m.z)<2.1)caught(m);
if(mode==='play'&&this.k>.6&&inPit(pos.x,pos.z)){mode='dead';CH.deaths++;Snd.scare();Aud.whoosh(.8,.4);$('fade').style.opacity=1;setTimeout(()=>{if(mode!=='dead')return;Object.assign(pos,checkpoint);Yellow.safe=3;$('fade').style.opacity=0;mode='play';say('Back to the last checkpoint')},1500)}
if(S.l1&&S.l2&&S.l3&&!S.fell&&!this.open&&inPit(m.x,m.z)&&(this.st==='chase'||this.st==='charge')&&performance.now()>this.hintT){say('NOW! Pull the big lever!');this.hintT=performance.now()+2500}}};
Yellow.boss=(dt,t)=>Fight.update(dt,t);
Cine.finale=function(end){Monster.vanish();Snd.music();this.play([
sh(3.5,'The core awakens.',[[20,2,13],[20,2.4,9],[20,2.4,7]],[[20,2.2,3]],70,50,()=>{Epic.shake=.04},{light:[0x66ffee,20,2.6,5,2.5]}),
sh(3,'Far below, something stops screaming.',[[28,2.5,9.5],[22,2.2,9.5]],[[20,-4,8.5],[20,2,3]],65,55,()=>Snd.slam()),
sh(4,'The voices were memories of the toy designers.',[[20,2.6,9],[20,2.2,6]],[[20,2.2,3]],60,35,()=>{flash('#fff',400);Epic.shake=0;nar('The voices were memories of the toy designers.',0)},{light:[0xffffff,20,2.6,5,3]}),
sh(4,'And the message you received was in your own voice.',[[20,1.7,12],[20,1.7,13]],[[20,2.2,3]],40,55,()=>{Snd.music();nar('And the message you received... was in your own voice.',3)}),
[5,'CHAPTER 1 COMPLETE',()=>{$('fade').style.opacity=1;Aud.boom(.5)}]],end)};
