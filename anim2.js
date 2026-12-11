// ===== Animação do urso: passos, balanço, inclinação e respiração =====
(function(){
const rigs=new Map();let last=performance.now(),scan=0;
const find=()=>{for(const g of scene.children)for(const o of g.children){let skin=false;o.traverse(n=>{if(n.isSkinnedMesh)skin=true});
if(skin&&!rigs.has(o))rigs.set(o,{g,y:o.position.y,rx:o.rotation.x,rz:o.rotation.z,px:g.position.x,pz:g.position.z,ry:g.rotation.y,v:0,ph:0,turn:0})}};
(function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,Math.max(.001,(now-last)/1000||.016));last=now;
if((scan-=dt)<0){scan=1;find()}
for(const[o,r]of rigs){const g=r.g;if(!g.visible)continue;
let d=Math.hypot(g.position.x-r.px,g.position.z-r.pz);if(d>2)d=0;r.px=g.position.x;r.pz=g.position.z;
let a=g.rotation.y-r.ry;a=Math.atan2(Math.sin(a),Math.cos(a));r.ry=g.rotation.y;
const k=1-Math.exp(-6*dt);r.v+=(d/dt-r.v)*k;r.turn+=(a/dt-r.turn)*k;
const w=Math.min(1,r.v/1.5),run=Math.min(1,Math.max(0,(r.v-2.2)/2)),t=now/1000;r.ph+=d*2.4;
o.position.y=r.y+Math.abs(Math.sin(r.ph))*(.09+run*.1)*w+Math.sin(t*1.8)*.025*(1-w);
o.rotation.x=r.rx+w*.06+run*.2+Math.sin(t*1.8)*.015;
o.rotation.z=r.rz+Math.sin(r.ph)*(.075-run*.03)*w-Math.max(-.15,Math.min(.15,r.turn*.05))+Math.sin(t*.7)*.02*(1-w)}
})(last)})();
