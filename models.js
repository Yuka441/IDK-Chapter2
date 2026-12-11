// Modelos opcionais (por exemplo do Sketchfab): põe os ficheiros .glb junto ao index.html.
// Se um ficheiro não existir, o jogo continua com o objeto atual.
const SWAP=[['card.glb',['card'],.62,'max'],['generator.glb',['gen'],1.7,'y'],['battery.glb',['source'],.9,'y'],['fuse.glb',['f1','f2'],.8,'y'],
['note.glb',['note'],.6,'max'],['keypad.glb',['pad'],.6,'y'],['lever.glb',['l1','l2','l3'],.9,'y'],['core.glb',['core'],1.7,'y'],
['cassette.glb',['tape'],.6,'max'],['vhs.glb',['vhs'],.65,'max'],['backpack.glb',['pack'],.75,'y'],['arcade.glb',['g1','g2','g3'],2.2,'y']];
const credits=document.querySelector('#credits p');
for(const[file,keys,size,axis]of SWAP)new THREE.GLTFLoader().load(file,r=>{
const b=new THREE.Box3().setFromObject(r.scene),sz=b.getSize(new THREE.Vector3()),k=size/(axis==='y'?sz.y:Math.max(sz.x,sz.y,sz.z)||1),c=b.getCenter(new THREE.Vector3());
r.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(o.material.isMeshStandardMaterial&&keys[0]==='gen')o.material=o.material.clone()}});
keys.forEach((key,i)=>{const it=World.items[key];if(!it)return;const m=i?r.scene.clone(true):r.scene;m.scale.setScalar(k);m.position.copy(c).multiplyScalar(-k);
const holder=new THREE.Group();holder.add(m);if(key==='gen')World.genModel=holder;it.add(holder);it.material=it.material.clone();it.material.visible=false;it.children.forEach(ch=>{if(ch.material&&ch.material.map&&ch.parent===it&&key[0]==='g'&&key.length===2)ch.visible=true})});
const a=r.asset&&r.asset.extras;if(a&&a.title&&credits)credits.insertAdjacentHTML('beforeend',`<br>"${a.title}" by ${a.author||'unknown'}, ${(a.license||'').split(' ')[0]||'license'}`)},undefined,()=>{});
(function glow(){requestAnimationFrame(glow);if(World.genModel)World.genModel.traverse(o=>{if(o.isMesh&&o.material.emissive)o.material.emissive.setHex(S.power?0x114422:0)})})();
