// ===== Desempenho e imagem =====
(function(){
const mobile=/iPhone|iPad|Android/i.test(navigator.userAgent),MAX=mobile?4:8;
// só as luzes mais próximas ficam ligadas (número fixo = sem recompilar shaders)
const lights=[];scene.traverse(o=>{if(o.isPointLight)lights.push(o)});
const v=new THREE.Vector3(),render=renderer.render.bind(renderer);
renderer.render=(sc,cam)=>{for(const l of lights){l.getWorldPosition(v);l.userData.rank=l.intensity>0?v.distanceTo(cam.position)-l.distance:1e6}
lights.sort((a,b)=>a.userData.rank-b.userData.rank).forEach((l,i)=>l.visible=i<MAX);render(sc,cam)};
// luz ambiente mais natural, para compensar as luzes desligadas
const fill=new THREE.HemisphereLight(0xb8c4d8,0x3a2414,.28);scene.add(fill);
renderer.toneMappingExposure=1.4;
// chão húmido com reflexos
World.mats.floor.roughness=.38;World.mats.floor.metalness=.25;
// vinheta de cinema (imagem fixa, quase sem custo)
const g=document.getElementById('grain');if(mobile&&g)g.remove();
const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at center,transparent 52%,rgba(0,0,0,.72) 100%)';document.body.append(d);
if(!mobile)return;
// resolução automática: baixa se o jogo engasgar, sobe se estiver fluido
let ratio=Math.min(devicePixelRatio,1.25),n=0,t0=performance.now();
const apply=()=>{renderer.setPixelRatio(ratio);resize()};apply();
(function fps(){requestAnimationFrame(fps);if(++n<90)return;const now=performance.now(),f=n*1000/(now-t0);n=0;t0=now;
if(document.hidden)return;if(f<40&&ratio>.8){ratio-=.15;apply()}else if(f>57&&ratio<Math.min(devicePixelRatio,1.4)){ratio+=.1;apply()}})();
})();
