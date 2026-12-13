// ===== Chapter 2 expansion: 4 more rooms and 4 mini games =====
(()=>{
const W=101,rows=MAP.map(r=>r.slice(0,60)+'#'.repeat(W-60)),sepc={60:'8',70:'9',80:'A',90:'B'},pill=new Set(['65,6','65,8','85,6','85,8','86,7']);
for(let r=5;r<10;r++){let s=rows[r].slice(0,60);for(let c=60;c<W;c++)s+=(c===100)?'#':sepc[c]?(r===7?sepc[c]:'#'):pill.has(c+','+r)?'#':'.';rows[r]=s}
MAP.length=0;rows.forEach(r=>MAP.push(r));
for(const c of[...scene.children])if(c.isMesh&&c.position.x===240&&c.position.z===28&&c.geometry.parameters&&c.geometry.parameters.width===4)scene.remove(c);
const M=map=>mat(0xffffff,{map,bumpMap:map,bumpScale:1.2,roughness:.85}),wmat=c=>c<=70?M(tiles):c<=80?M(nursery):c<=90?M(tech):M(indus);const cache={};
MAP.forEach((row,r)=>{if(r<5||r>9)return;[...row].forEach((ch,c)=>{if(c<60||ch!=='#'||![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(MAP[r+b]||'')[c+a]&&MAP[r+b][c+a]!=='#'))return;const k=c<=70?0:c<=80?1:c<=90?2:3;box(4,4,4,cache[k]||(cache[k]=wmat(c)),c*4,2,r*4)})});
for(const[c,r]of[[61,4],[62,4]])0;
// walls above/below the new rooms (rows 4 and 10) so the rooms are closed
for(let c=61;c<=100;c++){for(const r of[4,10])box(4,4,4,cache[c<=70?0:c<=80?1:c<=90?2:3]||(cache[c<=70?0:c<=80?1:c<=90?2:3]=wmat(c)),c*4,2,r*4)}
const f2=floorT.clone(),c2=ceilT.clone();f2.repeat.set(20.5,7);c2.repeat.set(20.5,4.5);f2.needsUpdate=c2.needsUpdate=true;
box(164,.2,56,mat(0xffffff,{map:f2,bumpMap:f2,bumpScale:1.4,roughness:.55}),326,-.1,26);box(164,.2,36,mat(0xffffff,{map:c2,roughness:.85}),326,4.1,32);
// doors
const dm=mat(0xffffff,{map:doorTex,metalness:.5,roughness:.45});
for(const[c,k]of[[60,'8'],[70,'9'],[80,'A'],[90,'B']]){World.doors['d'+k]=box(.5,4,4,dm,c*4,2,28);const px=box(1,2.4,3,mat(0xffffff),c*4-1.1,1.4,28);px.material=px.material.clone();px.material.visible=false;World.items['d'+k]=px;label['d'+k]='Door'}
// props and signs
const sg=(t,x)=>plane(5,1.5,sign(t,'#1b1411','#d6a21e',640,192),x,3.1,18.06,0,true);sg(['CANDY KITCHEN'],260);sg(['TOY REPAIR SHOP'],300);sg(['POWER PANELS'],340);sg(['SERVICE LIFT HUB'],380);
const iconT=(t,bg)=>T(128,96,c=>{c.fillStyle=bg;c.fillRect(0,0,128,96);c.fillStyle='#fff8e0';c.font='bold 22px Impact';c.textAlign='center';c.fillText(t,64,56);c.strokeStyle='#0006';c.lineWidth=6;c.strokeRect(3,3,122,90);speck(c,128,96,200,'rgba(0,0,0,A)')});
const crate=mat(0xffffff,{map:noise,color:0x8a6a44,roughness:.9}),steel=mat(0xffffff,{map:noise,color:0xb8bec4,metalness:.7,roughness:.35});
for(const[x,z]of[[250,36],[270,22],[290,36],[310,22],[330,36],[350,24],[370,24],[390,36]]){const b=box(1.3,1.3,1.3,crate,x,.65,z);b.rotation.y=x}
for(const x of[252,268])box(3,.9,1.4,steel,x,.45,28);for(const x of[292,308])box(3,.9,1.4,mat(0x6b4a2e,{map:noise}),x,.45,28);
for(let i=0;i<6;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),mat(0xffffff,{map:dollT,roughness:.4}));h.position.set(288+i*5,1.5,19.4);scene.add(h)}
for(let i=0;i<5;i++)box(1,2.6,.5,mat(0x14202a,{emissive:0x0a3a44}),332+i*3.2,1.3,21);
const it=(id,w,h,d,tex,x,y,z,name,em)=>{const m=World.items[id]=box(w,h,d,mat(0xffffff,{map:tex,emissive:em,emissiveMap:tex,emissiveIntensity:.5}),x,y,z);label[id]=name;return m};
it('oven',2.4,1.8,1.4,iconT('OVEN','#8a2a1a'),260,.9,19.7,'Oven',0x883300);it('bench',2.2,1.1,1.3,iconT('REPAIR BENCH','#4a3a22'),300,.55,34,'Repair bench',0x332200);
it('panel',1.8,2.6,.5,iconT('POWER PANEL','#12303a'),340,1.3,19.8,'Power panel',0x007788);it('memo',1.6,1.1,1,iconT('CONSOLE','#1a4a2a'),374,.55,34,'Console',0x00aa44);
const lift=World.items.lift;lift.position.set(392,1.7,18.2);
// lights
let sp=[[252,26,0xfff0d0],[268,30,0xfff0d0],[292,26,0xffb060],[308,30,0xffb060],[332,26,0x44ddff],[348,30,0x44ddff],[372,26,0x66ff99],[388,30,0x66ff99]];
lamps.filter(l=>l.position.y<-50).forEach((l,i)=>{const s=sp[i];if(s){l.position.set(s[0],3.4,s[1]);l.color.setHex(s[2]);l.intensity=1}});
// rooms entry shots
[['kitchen',244,'CANDY KITCHEN',0xffddaa],['repair',284,'TOY REPAIR SHOP',0xffaa66],['panels',324,'POWER PANELS',0x44ddff],['hub',364,'SERVICE LIFT HUB',0x66ff99]].forEach(([k,x,n,c])=>ROOMS.push([k,x,x+6,n,[[x+.5,2.7,34],[x+4,3,30]],[[x+12,1.5,24],[x+16,2,22]],c]));
// mini games
function overlay(title){const p=document.createElement('div');p.className='panel';p.style.zIndex=7;p.innerHTML='<h3></h3><div style="display:grid;gap:6px;justify-items:center"></div><button>Exit</button>';document.body.append(p);mode='pad';const ids=[],t=p.children[0],box2=p.children[1];t.textContent=title;
const close=()=>{ids.forEach(i=>{clearInterval(i);clearTimeout(i)});p.remove();if(mode==='pad')mode='play'};p.lastChild.onclick=close;
return{t,b:box2,close,later:(f,ms)=>{const i=setTimeout(f,ms);ids.push(i);return i},every:(f,ms)=>{const i=setInterval(f,ms);ids.push(i)},win(k){Snd.pick();t.textContent='SOLVED!';this.later(()=>{close();act(k);say('Solved!')},900)}}}
const btn=(txt,w,h,css)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText=`min-width:0;width:${w}px;height:${h}px;font-size:24px;padding:0;${css||''}`;return b};
function timing(){const o=overlay('Bake the cake: stop the marker in the green zone (1/3)');let round=0,x=0,dir=1,zl=100,zw=70;const bar=document.createElement('div');bar.style.cssText='position:relative;width:280px;height:30px;background:#222;border:2px solid #8a6a3f';const z=document.createElement('div'),m=document.createElement('div');
z.style.cssText='position:absolute;top:0;height:100%;background:#2e9b4a';m.style.cssText='position:absolute;top:-4px;width:6px;height:36px;background:#fff';bar.append(z,m);o.b.append(bar);
const setZone=()=>{zw=[70,48,32][round];zl=20+Math.random()*(240-zw);z.style.left=zl+'px';z.style.width=zw+'px'};setZone();o.every(()=>{x+=dir*(4+round*2.5);if(x<0||x>272)dir*=-1;m.style.left=x+'px'},16);
const go=btn('STOP',140,48);go.onclick=()=>{if(x+3>=zl&&x+3<=zl+zw){Snd.tone(700,.15,'sine',.3);if(++round===3)return o.win('cake');setZone();o.t.textContent=`Bake the cake: stop the marker in the green zone (${round+1}/3)`}else{Snd.growl();o.t.textContent='Missed! Try again.'}};o.b.append(go)}
function slide(){const o=overlay('Repair the toy: slide the tiles into order');const g=[1,2,3,4,5,6,7,8,0],nb=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]],E=['','🧸','🚂','🎲','🪀','🎈','🪁','🧩','🎨'];let z=8,last=-1;
for(let i=0;i<90;i++){const c=nb[z].filter(k=>k!==last),m=c[Math.random()*c.length|0];g[z]=g[m];g[m]=0;last=z;z=m}
o.b.style.gridTemplateColumns='repeat(3,70px)';const cells=g.map((_,i)=>{const b=btn('',70,70);o.b.append(b);b.onclick=()=>{const zi=g.indexOf(0);if(!nb[zi].includes(i))return;Snd.tone(300,.06,'square',.1);g[zi]=g[i];g[i]=0;draw();if(g.every((v,k)=>v===(k+1)%9))o.win('bear')};return b});
const draw=()=>cells.forEach((b,i)=>{b.textContent=E[g[i]];b.style.opacity=g[i]?1:.15});draw()}
function lights(){const o=overlay('Restore power: turn all the lights on');const st=Array(9).fill(true),nb=i=>[i,...[[-1,0],[1,0],[0,-1],[0,1]].map(([a,b])=>{const x=i%3+a,y=(i/3|0)+b;return x>=0&&x<3&&y>=0&&y<3?y*3+x:-1}).filter(k=>k>=0)];
const press=i=>nb(i).forEach(k=>st[k]=!st[k]);for(let i=0;i<9;i++)if(Math.random()<.5)press(i);if(st.every(v=>v))press(4);
o.b.style.gridTemplateColumns='repeat(3,70px)';const cells=st.map((_,i)=>{const b=btn('',70,70);o.b.append(b);b.onclick=()=>{Snd.tone(500,.06,'square',.1);press(i);draw();if(st.every(v=>v))o.win('panel')};return b});
const draw=()=>cells.forEach((b,i)=>{b.style.background=st[i]?'#f2c230':'#14110d';b.textContent=st[i]?'💡':''});draw()}
function memory(){const o=overlay('Wake the console: match all the toy pairs');const E=['🧸','🚂','🎲','🪀','🎈','🪁','🧩','🎨'],d=[...E,...E].sort(()=>Math.random()-.5);let open=[],done=0,lock=false;o.b.style.gridTemplateColumns='repeat(4,62px)';
const cells=d.map((e,i)=>{const b=btn('?',62,62);o.b.append(b);b.onclick=()=>{if(lock||open.includes(i)||b.disabled)return;Snd.tone(420,.06,'square',.1);b.textContent=e;open.push(i);if(open.length===2){lock=true;const[a,c]=open;if(d[a]===d[c]){cells[a].disabled=cells[c].disabled=true;open=[];lock=false;Snd.tone(900,.15,'sine',.2);if(++done===8)o.win('match')}else o.later(()=>{cells[a].textContent=cells[c].textContent='?';open=[];lock=false},750)}};return b})}
const GAMES={oven:timing,bench:slide,panel:lights,memo:memory},u0=Ch2.use;['oven','bench','panel','memo','d8','d9','dA','dB'].forEach(k=>Ch2.ids.add(k));
Ch2.use=function(id){if(id==='oven'&&S.cake||id==='bench'&&S.bear||id==='panel'&&S.panel||id==='memo'&&S.match)return say('Already solved.');if(/^d[89AB]$/.test(id))return say(id==='d8'?'Locked. Watch the tape first.':'Locked. Solve the puzzle in this room first.');if(GAMES[id])return GAMES[id]();return u0.call(this,id)};
// objectives
const g0=GOAL2;globalThis.GOAL2=()=>{const g=g0();return g!=='tv'&&g!=='lift'&&g!=='pad'&&g!=='vhs'&&g!=='press'?g:g==='lift'?(!S.cake?'oven':!S.bear?'bench':!S.panel?'panel':!S.match?'memo':'lift'):g};
const T2={oven:'Bake the cake in the Candy Kitchen: stop the marker in the green zone.',bench:'Repair the toy at the bench in the Toy Repair Shop.',panel:'Restore the Power Panels: turn all the lights on.',memo:'Win the memory game on the console in the Lift Hub.'};
{const r1=refresh;refresh=function(){r1();const g=GOAL2();if(T2[g])$('goal').textContent=T2[g];else if(g==='lift')$('goal').textContent='Take the service lift back to the Maintenance Hall.'}}
{const ss=setState;setState=function(n){ss(n);for(const k of['8','9','A','B'])Anim.door(World.doors['d'+k],!!S['d'+k])}}
const cps={d8:244,d9:284,dA:324,dB:364};let prev={};
(function tick(){requestAnimationFrame(tick);if(!Net.guest){if(S.watched&&!S.d8)act('d8');if(S.cake&&!S.d9)act('d9');if(S.bear&&!S.dA)act('dA');if(S.panel&&!S.dB)act('dB')}
for(const k in cps){if(S[k]&&!prev[k]&&mode==='play'){checkpoint={x:cps[k],z:28};save()}prev[k]=S[k]}for(const k of['d8','d9','dA','dB'])World.items[k].visible=!S[k]})();
})();
