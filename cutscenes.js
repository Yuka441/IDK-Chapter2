const Cine={on:false,timers:[],end:null,
play(steps,end){this.stop();this.on=true;this.end=end;$('cine').classList.remove('hide');let t=0;
for(const[d,text,fn]of steps){this.timers.push(setTimeout(()=>{$('cine').firstElementChild.textContent=text;fn&&fn()},t*1000));t+=d}
this.timers.push(setTimeout(()=>this.finish(),t*1000))},
stop(){this.timers.forEach(clearTimeout);this.timers=[];this.on=false;$('cine').classList.add('hide');$('fade').style.opacity=0},
finish(){const e=this.end;this.end=null;this.stop();Anim.list.forEach(a=>a.t=a.dur);e&&e()},
fly(a,b,d,look){Anim.add(d,k=>{camera.position.set(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k);camera.lookAt(...look)})},
intro(end){const f=$('fade');f.style.opacity=1;this.play([
[3,'"They are still waiting for you. Come back."'],
[4,'The toy factory closed years ago.',()=>{f.style.opacity=0;this.fly([20,5,75],[20,2,58],4,[20,3,52])}],
[3,'The gate opens by itself.',()=>Anim.door(World.gate,true)],
[3,'',()=>this.fly([20,2,58],[20,1.7,48],3,[20,1.7,30])]],()=>{Anim.door(World.gate,false);end()})},
encounter(end){Monster.spawn(36,24);World.flicker=4;this.play([
[2,'The lights...',()=>{this.fly([20,1.7,36],[20,1.7,30],2,[20,2,24]);Monster.mesh.position.set(20,0,21);World.boxes.forEach(b=>Anim.fall(b))}],
[2.5,'Something is there.',()=>{this.fly([20,1.7,30],[20,2.4,25],2.5,[20,3,21]);Snd.growl()}],
[1.5,'',()=>{Snd.scare();Monster.vanish()}]],()=>{Monster.vanish();end()})},
finale(end){Monster.vanish();Snd.music();this.play([
[4,'The core lights up. Hundreds of recordings.',()=>this.fly([20,1.7,16],[20,3,11],4,[20,2,8])],
[4,'The toys’ voices were copied memories of their designers.'],
[4,'The message you received is in your own voice.',()=>{Monster.spawn(20,5);Monster.mesh.visible=true;Snd.scare()}],
[4,'Toy Factory: The Forgotten Toys. Thanks for playing.',()=>$('fade').style.opacity=1]],end)}};
