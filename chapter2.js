// ===== Capítulo 2: The Salvage Floor =====
// ambiente: fábrica inundada de ferrugem e alarmes
scene.background.setHex(0x080302);scene.fog.color.setHex(0x080302);scene.fog.density=.052;
World.lamps.forEach((l,i)=>l.color.setHex(i%3?0xff6a2a:0x4fd0a0));
const tinted=new Set();scene.traverse(o=>{const m=o.material;if(o.isMesh&&m&&(m===World.mats.wall||m===World.mats.floor||wallM.includes(m))&&!tinted.has(m)){tinted.add(m);m.color.setHex(0xa87a62)}});

Cine.intro=function(end){const f=$('fade');f.style.opacity=1;this.play([
[3,'Chapter 2: The Salvage Floor'],
[3.5,'The core is dark. But something is still ticking.',()=>{f.style.opacity=0;this.fly([20,4,62],[20,2,55],3.5,[20,2,48])}],
[3.5,'RATCHET 07 was built to collect broken toys.',()=>{Anim.door(World.gate,true);this.fly([20,2,55],[20,1.7,50],3.5,[20,2,44]);Monster.spawn(20,40);Monster.mesh.rotation.y=0}],
[3,'Now it thinks you are one of them.',()=>{this.fly([20,1.7,50],[20,2.2,45],3,[20,2.6,40]);Snd.scare()}]],
()=>{Monster.vanish();Anim.door(World.gate,false);end()})};

Cine.finale=function(end){Monster.vanish();Snd.music();this.play([
[4,'The salvage core stops. The ticking slows down.',()=>this.fly([20,1.7,16],[20,3,11],4,[20,2,8])],
[4,'Every toy it collected is finally free.'],
[3,'Then, behind you, someone winds the key again.',()=>{Monster.spawn(20,12);Snd.scare()}],
[3,'END OF CHAPTER 2',()=>$('fade').style.opacity=1]],end)};

Chapter.end=function(){mode='cine';try{localStorage.removeItem('toyfactory2')}catch(e){}
const s=Math.floor((performance.now()-CH.t0)/1000),d=document.createElement('div');d.className='panel';d.style.zIndex=8;
d.innerHTML=`<h1>Chapter 2 complete<small>The Salvage Floor</small></h1><p>Time ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} · Deaths ${CH.deaths}</p><button>Back to menu</button>`;
document.body.append(d);d.lastChild.onclick=()=>{d.remove();toMenu()}};
