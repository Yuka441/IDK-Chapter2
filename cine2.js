// ===== cinematic engine v2: spline cameras, easing, colored cut-scene light, narration, new scenes =====
const CL=new THREE.PointLight(0xff2200,0,14);scene.add(CL);Epic.rise=0;
const V3=a=>new THREE.Vector3(...a),curveOf=p=>p.length>2?new THREE.CatmullRomCurve3(p.map(V3)):null,nar=(t,m=0)=>{try{TV.speak(t,m)}catch(e){}};
function sh(d,text,cam,look,f0=70,f1=f0,fn,o={}){const cc=curveOf(cam),lc=curveOf(look);
return[d,text,()=>{fn&&fn();if(o.light){CL.color.setHex(o.light[0]);CL.position.set(o.light[1],o.light[2],o.light[3]);CL.intensity=o.light[4]}
Anim.add(d,()=>{const k=Math.min(1,e.t/e.dur),u=o.ease==='in'?k*k:o.ease==='out'?1-(1-k)*(1-k):o.ease==='lin'?k:k*k*(3-2*k);
camera.position.copy(cc?cc.getPoint(u):V3(cam[0]).lerp(V3(cam[cam.length-1]),u));camera.lookAt(lc?lc.getPoint(u):V3(look[0]).lerp(V3(look[look.length-1]),u));
if(o.roll)camera.rotateZ(o.roll*u);camera.fov=f0+(f1-f0)*u+(Cine.kick||0);camera.updateProjectionMatrix()});const e=Anim.list[Anim.list.length-1]}]}
{const stop=Cine.stop;Cine.stop=function(){CL.intensity=0;Epic.rise=0;return stop.call(this)}}
Cine.intro=function(end){const f=$('fade'),go=()=>{Monster.vanish();Anim.door(World.gate,false);end()};f.style.opacity=1;this.play([
[3.6,'"They still remember you. Come back."',()=>{scene.fog.density=.016;camera.position.set(20,20,95);nar('They still remember you. Come back.',3);Aud.whisper()}],
sh(6,'Daybreak Factory. Closed for many years.',[[-12,22,100],[4,14,86],[18,8,72]],[[20,12,50],[20,7,54],[20,6.5,54]],60,48,()=>{f.style.opacity=0;setTimeout(()=>{flash('#cfe',200);Aud.bang()},3200)}),
sh(4,'No worker ever spoke of it again.',[[36,.5,72],[28,.8,66],[23,1,61]],[[20,5,54],[20,4,53]],75,58,()=>Aud.drip()),
sh(3,'',[[20,1.7,61],[20,1.7,57]],[[20,3,52],[20,2,50]],60,70,()=>{Anim.door(World.gate,true);Epic.shake=.07;Aud.creak()}),
sh(5,'The gate opens by itself.',[[20,1.7,57],[20,1.7,52],[20,1.7,46]],[[20,2,48],[20,1.6,45]],70,65,()=>{Epic.shake=0;scene.fog.density=.045}),
sh(4,'Something is waiting for you.',[[19,1.5,47.5],[20.4,1.6,45.8]],[[20,1.4,44.5]],55,40,()=>Snd.pick()),
sh(3,'There is no way back.',[[20,1.7,47],[20,1.6,48.5]],[[20,2,52]],60,60,()=>{Anim.door(World.gate,false);setTimeout(()=>{Aud.bang();Epic.shake=.1},1400)}),
sh(2.4,'',[[20,1.7,48.5],[21.5,1.8,47.5]],[[26,2.6,43.5]],50,30,()=>{World.flicker=3;put(26,43.5,-.6);Epic.force='idle';Snd.growl()},{light:[0xff2200,25,2.2,45,2]}),
[1.2,'',()=>{flash('#000',900);Monster.vanish()}]],go)};
Cine.encounter=function(end){this.play([
sh(3,'The lights are dying...',[[20,1.7,41],[20,1.7,36],[20,1.7,33]],[[20,2,28],[20,2,22]],70,62,()=>{World.flicker=9;Epic.shake=.03;Aud.whisper()}),
sh(2.2,'',[[17,2.8,36],[19,2,33]],[[20,3.2,26],[20,2.4,24]],66,55,()=>{World.boxes.forEach(b=>Anim.fall(b));setTimeout(()=>Aud.bang(),500);Epic.shake=.05}),
sh(3,'Do not look away.',[[20,1.2,31],[20,1.4,28]],[[20,1.2,21],[20,2.7,22]],60,42,()=>{Epic.shake=0;put(20,22);Epic.force='idle';Snd.growl()},{ease:'out',light:[0xff2200,20,2.4,24,2.4]}),
sh(2.6,'',[[21,2.9,26],[20.3,3.05,24.3]],[[20,2.9,22]],40,26,()=>{Epic.force='crouch';Aud.creak()},{light:[0xff2200,20,2.4,24,2.4]}),
sh(1.7,'',[[20,1.6,29],[20,1.6,30.5]],[[20,2.5,22],[20,2.6,27]],65,95,()=>{Epic.force='roar';Epic.shake=.16;Snd.scare();flash('#600',120)},{ease:'in'}),
sh(.9,'',[[20,1.6,30.5],[20,1.6,31]],[[20,2.6,27],[20,2.8,30]],95,95,()=>{Epic.force='lunge';const p=Monster.mesh.position;Anim.add(.8,k=>p.z=22+6*k)}),
[1,'',()=>{flash('#000',800);Monster.vanish()}]],()=>{Monster.vanish();end()})};
Cine.chase=function(end){const p=()=>Monster.mesh.position;this.play([
sh(2.4,'The generator roars to life.',[[29,1.8,27],[30.5,1.6,25.6]],[[32,1.3,24]],65,45,()=>{Aud.boom();Epic.shake=.05;World.flicker=4}),
sh(2,'',[[30.5,1.6,25.6],[30,1.8,25]],[[32,1.3,24],[36,2.6,24]],50,50,()=>{put(36,24,-Math.PI/2);Epic.force='crouch'},{light:[0xff2200,35,2.4,25,2.2]}),
sh(1.8,'',[[33,2.8,25],[34,3,24.3]],[[36,2.9,24]],40,30,()=>{Epic.force='roar';Epic.shake=.12;Snd.scare()}),
sh(2.4,'RUN!',[[19,.6,24],[16,1.6,24]],[[36,2,24],[24,2.4,24]],75,92,()=>{Epic.force='run';Epic.shake=.08;flash('#600',100);Anim.add(2.4,k=>p().x=36-16*k)})],
()=>{put(4,24);Monster.chase=true;Monster.lost=0;Monster.goal={x:pos.x,z:pos.z};Monster.path=World.path(p(),pos);end()})};
Chapter.bossIntro=function(end){Cine.play([
sh(2.6,'The door is open.',[[20,1.7,19.5],[20,1.7,15],[20,1.7,13]],[[20,3,8],[20,4.5,5]],70,60,()=>{Epic.rise=7;World.flicker=6;Epic.shake=.04}),
sh(3.5,'THE NIGHT KEEPER',[[15,1.2,11],[18,.8,10.5],[20,.9,10]],[[20,1,3.6],[20,5.5,3.6]],65,50,()=>{Anim.add(3.5,k=>Epic.rise=7*(1-k));Epic.shake=.1;Aud.riser(3,.3);Snd.growl();nar('Sleep tight.',3)}),
sh(1.8,'',[[20,1.7,13],[20,1.7,12]],[[20,5.8,3.6],[20,6,3.6]],50,35,()=>{Snd.scare();flash('#600',140);Epic.shake=.15})],()=>{Epic.shake=0;Epic.rise=0;end()})};
Chapter.lift=function(){if(!(S.key&&S.s1&&S.s2&&S.s3))return say('The lift is dead. Find the brass key and power all 3 sockets.');
mode='cine';$('hud').classList.add('hide');Snd.door();const ding=()=>Aud.t(1760,.6,'sine',.15,0,true);
Cine.play([[1.6,'Service lift: going up...',()=>$('fade').style.opacity=1],[1,'B2',()=>{Epic.shake=.03;Snd.slam()}],[1,'B1',ding],[1,'1F',()=>{ding();Snd.door()}]],()=>{Epic.shake=0;pos.x=20;pos.z=21;yaw=pitch=0;act('lift');resume()})};
Cine.armsReveal=function(end){const g=Object.values(gloves);mode='cine';$('hud').classList.add('hide');g.forEach(x=>x.scale.setScalar(.05));const fw=[pos.x-Math.sin(yaw)*5,1.6,pos.z-Math.cos(yaw)*5];
this.play([sh(2.6,'The Spring Arms.',[[20,1.5,47.8],[20,1.45,45.9]],[[20,1.4,44.5]],55,38,()=>{Snd.pick();Aud.boom(.4)}),
sh(3,'Try them.',[[20,1.45,45.9],[pos.x,1.7,pos.z]],[[20,1.4,44.5],fw],38,70,()=>{Snd.hand();Anim.add(1.4,k=>g.forEach(x=>{x.scale.setScalar(.05+.95*k);x.rotation.z=(1-k)*6}))})],()=>{g.forEach(x=>{x.scale.setScalar(1);x.rotation.z=0});say('Spring Arms equipped! Try the blue hand.');end()})};
Cine.finale=function(end){Monster.vanish();Snd.music();this.play([
sh(3.5,'The core awakens.',[[30,1,13],[24,3,12],[21,2.6,11]],[[20,2,8],[20,3,6]],70,55,()=>{Epic.finale=true;Epic.fall=0;Epic.shake=.05},{light:[0x66ffee,20,2.6,8,2.5]}),
sh(3,'The guardian will not allow it.',[[20,1,11],[20,2,10]],[[20,3,4],[20,6,4]],80,60,()=>{Snd.scare();Epic.shake=.14}),
sh(4,'THE KEEPER FALLS',[[12,5,13],[16,3,12],[20.5,2.4,11]],[[20,5,4],[20,1,3.2]],60,68,()=>{Anim.add(4,k=>Epic.fall=k);Snd.slam();Snd.growl()}),
sh(4,'The voices were memories of the toy designers.',[[20,3,13],[20,2.2,10]],[[20,2,8]],60,35,()=>{flash('#fff',400);Snd.slam();Epic.shake=0;nar('The voices were memories of the toy designers.',0)},{light:[0xffffff,20,2.6,8,3]}),
sh(4,'And the message you received was in your own voice.',[[20,1.7,12],[20,1.7,13]],[[20,2,8]],40,55,()=>{Snd.music();nar('And the message you received... was in your own voice.',3)}),
sh(2,'',[[20,1.7,13],[20,1.7,13]],[[20,2,8],[20,2.8,9]],55,40,()=>{put(20,9);Epic.force='roar';Snd.scare()},{light:[0xff2200,20,2,10,2]}),
[5,'CHAPTER 1 COMPLETE',()=>{$('fade').style.opacity=1;Aud.boom(.5)}]],end)};
