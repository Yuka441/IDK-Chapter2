/* Visual upgrade: soft shadows, anti-aliasing, light halos, lamp fixtures, soft dust, film grain, sharper textures */
(function(){
const mobile=/iPhone|iPad|Android/i.test(navigator.userAgent);
const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.35)');g.addColorStop(.6,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const halo=(color,size,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(size,size,1);s.userData.op=op;return s};

// 1. Soft shadows from the flashlight (on by default on PC; the Shadows setting still works)
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
World.torch.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);World.torch.shadow.camera.near=.2;World.torch.shadow.camera.far=26;World.torch.shadow.bias=-.0004;
if(!mobile)setTimeout(()=>{const s=$('shad');s.checked=true;s.dispatchEvent(new Event('change'))},300);

// 2. Sharper textures at an angle
const maxA=renderer.capabilities.getMaxAnisotropy();
const sharpen=()=>scene.traverse(o=>{const m=o.material;if(!m)return;for(const mm of[].concat(m))for(const k of['map','bumpMap','emissiveMap','roughnessMap'])if(mm[k]&&mm[k].anisotropy<maxA){mm[k].anisotropy=mobile?Math.min(maxA,4):maxA;mm[k].needsUpdate=true}});
sharpen();setTimeout(sharpen,3000);setTimeout(sharpen,9000);

// 3. Lamp fixtures with visible bulbs and halos
const housing=new THREE.MeshStandardMaterial({color:0x2a2a2a,metalness:.8,roughness:.4}),bulbM=new THREE.MeshBasicMaterial({color:0xffe2a8});
const halos=[];
World.lamps.forEach(l=>{const p=l.position;
const cord=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.4,5),housing);cord.position.set(p.x,3.8,p.z);
const cap=new THREE.Mesh(new THREE.CylinderGeometry(.28,.12,.18,10,1,true),housing);cap.position.set(p.x,3.72,p.z);cap.material.side=THREE.DoubleSide;
const bulb=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),bulbM);bulb.position.set(p.x,3.58,p.z);
const h=halo(0xffb866,3.4,.55);h.position.set(p.x,3.58,p.z);scene.add(cord,cap,bulb,h);halos.push([l,h])});

// 4. Glow around important items (bloom-like)
const itemGlow={card:[0xffd23f,1.6],source:[0xff8a1f,2.4],f1:[0x35d5ff,1.2],f2:[0x35d5ff,1.2],core:[0x66ffee,4.2],gen:[0x44ff88,0]};
for(const k in itemGlow){const it=World.items[k];if(!it)continue;const[c,s]=itemGlow[k];if(!s)continue;const h=halo(c,s,.5);it.add(h);halos.push([null,h,k])}

// 5. Soft round dust motes instead of square dots
if(World.dust){const m=World.dust.material;m.map=glow;m.size=.12;m.transparent=true;m.opacity=.35;m.blending=THREE.AdditiveBlending;m.depthWrite=false;m.needsUpdate=true}

// 6. Per-frame: halos follow lamp flicker, pulse
(function tick(){requestAnimationFrame(tick);const t=performance.now()/1000;
for(const[l,h,k]of halos){if(l)h.material.opacity=h.userData.op*Math.min(1,l.intensity/.8);else h.material.opacity=h.userData.op*(.8+Math.sin(t*2.2+h.id)*.2)*(k==='gen'?0:1)}
bulbM.color.setHex(World.flicker>0&&Math.random()<.2?0x554433:0xffe2a8)})();

// 7. Film grain overlay (cheap, animated)
const g=document.createElement('canvas');g.width=g.height=96;g.id='grain';document.body.append(g);
const gx=g.getContext('2d'),img=gx.createImageData(96,96);
if(!mobile)setInterval(()=>{if(document.hidden)return;const d=img.data;for(let i=0;i<d.length;i+=4){const v=Math.random()*255;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}gx.putImageData(img,0,0)},90);
const st=document.createElement('style');st.textContent='#grain{position:fixed;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;opacity:.07;mix-blend-mode:overlay;image-rendering:pixelated}';document.head.append(st);
})();
