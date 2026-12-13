// ===== CHAPTER 2: Daybreak Depths — a chain of themed rooms, each with a different challenge =====
(()=>{
const W=61,o=n=>'.'.repeat(n),h=n=>'#'.repeat(n),R=[h(W),...[1,2,3].map(()=>'#'+o(9)+h(51)),'#####2#####'+h(50)];
const sep={10:'3',20:'4',30:'5',40:'6',50:'7'},pill=new Set(['43,6','43,8','47,6','47,8','45,7']);
for(let r=5;r<10;r++){let s='';for(let c=0;c<W;c++)s+=(c===0||c===60)?'#':sep[c]?(r===7?sep[c]:'#'):pill.has(c+','+r)?'#':'.';R.push(s)}
R.push('#####1#####'+h(50),'#'+o(9)+h(51),'#'+o(9)+h(51),'#####g#####'+h(50));
MAP.length=0;R.forEach(r=>MAP.push(r));
const keep=new Set([camera,...Object.values(World.items),...Object.values(World.doors),...World.boxes,Monster.mesh,boss,Yellow.g,ring,voidM,flareM,Net.mate,...plates,...rims,World.dust]);
for(const c of[...scene.children])if(!(c.isLight||c.isPoints||keep.has(c)))scene.remove(c);rain.visible=false;
const M=map=>mat(0xffffff,{map,bumpMap:map,bumpScale:1.2,roughness:.85}),mats={p:M(plaster),i:M(indus),t:M(tiles),n:M(nursery),k:M(tech),a:M(arcadeWall)};
const wm=(c,r)=>(r>=11||r<=4)?mats.p:c<=10?((c+r)%2?mats.p:mats.i):c<=20?mats.t:c<=30?mats.n:c<=40?mats.i:c<=50?mats.k:mats.a;
MAP.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch!=='#'||![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(MAP[r+b]||'')[c+a]&&MAP[r+b][c+a]!=='#'))return;box(4,4,4,wm(c,r),c*4,2,r*4)}));
for(let r=0;r<5;r++)for(let c=0;c<11;c++)if(MAP[r][c]!=='.')box(4,4,4,mats.p,c*4,6,r*4);box(44,.2,16,mat(0x0c0a09),20,8.1,6);
const f2=floorT.clone(),c2=ceilT.clone();f2.repeat.set(30.5,7);c2.repeat.set(30.5,4.5);f2.needsUpdate=c2.needsUpdate=true;
box(244,.2,56,mat(0xffffff,{map:f2,bumpMap:f2,bumpScale:1.4,roughness:.55}),120,-.1,26);box(244,.2,36,mat(0xffffff,{map:c2,roughness:.85}),120,4.1,32);
// doors between rooms (+ invisible interaction proxies)
const dm=mat(0xffffff,{map:doorTex,metalness:.5,roughness:.45});
for(const[c,k]of[[10,3],[20,4],[30,5],[40,6],[50,7]]){World.doors['d'+k]=box(.5,4,4,dm,c*4,2,28);const px=box(1,2.4,3,mat(0xffffff),c*4-1.1,1.4,28);px.material=px.material.clone();px.material.visible=false;World.items['d'+k]=px;label['d'+k]='Door'}
// signs and props
const sg=(t,x,z,ry=0)=>plane(5,1.5,sign(t,'#1b1411','#d6a21e',640,192),x,3.1,z,ry,true);
sg(['LIFT LANDING'],8,42.06);sg(['MAINTENANCE HALL'],12,18.06);sg(['TOY HOSPITAL'],60,18.06);sg(['ORCHESTRA HALL'],100,18.06);sg(['PRODUCTION LINE'],140,18.06);sg(['DARK WING'],180,18.06);sg(['PROJECTION ROOM'],208,18.06);
plane(3.4,2.2,sign(['MR. DAYBREAK SAYS','3 BLOCKS','1 BEAR','4 WHEELS'],'#d8a526','#5a140f',512,340),14,2.4,42.06);
const crate=mat(0xffffff,{map:noise,color:0x8a6a44,roughness:.9});
for(const[x,z]of[[8,50],[32,50],[16,36],[20,24],[56,23],[64,22],[96,36],[116,24],[120,36],[132,22],[152,34],[172,34],[196,22],[210,36],[228,34]]){const b=box(1.3,1.3,1.3,crate,x,.65,z);b.rotation.y=x}
for(const[x,z]of[[50,34],[58,34],[66,34],[72,26]]){box(2.3,.5,1,mat(0xdcdcd0,{map:noise}),x,.4,z);box(.6,.2,.8,mat(0xf2eee0),x-.8,.62,z)}
box(3,2,1,crate,28,1,37.3);box(1.4,2.4,.8,mat(0xdcdcd0,{map:tiles}),76,1.2,37.3);box(1.4,.9,1.4,crate,192,.45,36);
box(1.5,.75,1,mat(0x3a2a1c,{map:woodTv}),tvx,.375,tvz+.1);for(const x of[208,214,226])box(2,.7,1,mat(0x5a1c1c,{map:noise}),x,.35,30);
// move existing game objects into the rooms; park the ones this chapter does not use
const P=(k,x,y,z,ry)=>{const it=World.items[k];it.position.set(x,y,z);if(ry!==undefined)it.rotation.y=ry};
for(const k of['f1','f2','source','gen','b1','b2','b3','s1','s2','s3','note','g1','g2','g3','tape','pack'])P(k,0,-100,0);
P('card',28,2.6,37.2);P('hg',46,1.15,24);P('key',76,1.4,36.6);P('hr',168,1.15,24);P('vhs',192,.7,36);P('lift',232,1.7,18.2);
label.key='Surgery key';label.card='Keycard';
// locker puzzle (start room)
const lockT=T(128,256,c=>{c.fillStyle='#5d6a72';c.fillRect(0,0,128,256);c.fillStyle='#1c2227';for(let y=20;y<90;y+=10)c.fillRect(30,y,68,5);c.fillStyle='#0b1a10';c.fillRect(34,130,60,30);c.fillStyle='#3dff7a';c.font='bold 22px monospace';c.fillText('- - -',40,154);for(let i=0;i<9;i++){c.fillStyle='#c8c4b4';c.fillRect(34+(i%3)*22,172+(i/3|0)*20,18,14)}blotch(c,128,256,8,'40,20,8',.3,35)});
World.items.locker=box(.9,2.2,1.4,mat(0xffffff,{map:lockT,emissive:0x222222,emissiveMap:lockT,emissiveIntensity:.4,metalness:.4}),2.6,1.1,46);label.locker='Locker';
// orchestra: 4 instruments + music box
const iconT=(t,bg)=>T(128,96,c=>{c.fillStyle=bg;c.fillRect(0,0,128,96);c.fillStyle='#fff8e0';c.font='bold 26px Impact';c.textAlign='center';c.fillText(t,64,58);c.strokeStyle='#0006';c.lineWidth=6;c.strokeRect(3,3,122,90);speck(c,128,96,200,'rgba(0,0,0,A)')});
const NAMES=['PIANO','DRUM','XYLO','HARP'],COLS=['#a8324e','#1d6f8c','#b88a1c','#5a3aa0'];
NAMES.forEach((n,i)=>{const t=iconT(n,COLS[i]);const m=World.items['i'+(i+1)]=box(1.8,1.3,1.1,mat(0xffffff,{map:t,emissive:0x111111,emissiveMap:t,emissiveIntensity:1}),90+i*8,.65,22);label['i'+(i+1)]=n[0]+n.slice(1).toLowerCase()});
World.items.maestro=box(.9,1.1,.9,mat(0xffffff,{map:iconT('MUSIC BOX','#6b4a2e'),emissive:0x331a00}),102,.8,34);label.maestro='Music box';
const Orch={seq:[],i:0,ph:'idle',notes:[330,392,494,659],cols:[0xe8467c,0x2fd0c8,0xf2c230,0x8a5cff],
flash(n){const m=World.items['i'+(n+1)].material;Snd.tone(this.notes[n],.5,'triangle',.3,0,true);m.emissive.setHex(this.cols[n]);setTimeout(()=>m.emissive.setHex(0x111111),350)},
start(){if(S.m1)return say('The melody is already complete.');if(this.ph==='play')return;this.seq=Array.from({length:5},()=>Math.random()*4|0);this.ph='play';say('Listen carefully...');this.seq.forEach((n,k)=>setTimeout(()=>this.flash(n),900+k*700));setTimeout(()=>{this.ph='input';this.i=0;say('Now play it back on the instruments.')},900+5*700)},
press(n){this.flash(n);if(this.ph!=='input')return;if(n!==this.seq[this.i]){Snd.growl();this.ph='idle';return say('Wrong note. Press the music box to hear it again.')}if(++this.i===5){this.ph='done';act('m1');say('The hall door unlocks!');Aud.boom(.5)}}};
// production line: crushers + stop lever
const CR=[132,140,148].map((x,i)=>{const m=box(2,2.4,19.4,mat(0xffffff,{map:doorTex,metalness:.4,roughness:.5,emissive:0}),x,3.1,28);m.userData={x,off:i*1.3,y:3.1};return m});
World.items.press=box(.8,1.3,.35,mat(0xffffff,{map:leverT,emissive:0x660000,emissiveMap:leverT,emissiveIntensity:.7,metalness:.5}),152,1.7,19.9);label.press='Stop lever';
const die=()=>{if(mode!=='play')return;mode='dead';CH.deaths++;Snd.scare();$('fade').style.opacity=1;setTimeout(()=>{if(mode!=='dead')return;Object.assign(pos,checkpoint);Yellow.safe=3;$('fade').style.opacity=0;mode='play';say('Back to the last checkpoint')},1500)};
// code lock overlay
function askCode(title,code,win){const p=document.createElement('div');p.className='panel';p.style.zIndex=7;p.innerHTML=`<h3>${title}</h3><output style="font-size:30px;letter-spacing:10px;height:40px"></output><div style="display:grid;grid-template-columns:repeat(3,64px);gap:6px"></div><button>Cancel</button>`;document.body.append(p);mode='pad';
const out=p.children[1],g=p.children[2],close=()=>{p.remove();if(mode==='pad')mode='play'};p.lastChild.onclick=close;
[1,2,3,4,5,6,7,8,9,'<',0].forEach(n=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='min-width:0;width:64px';b.onclick=()=>{Snd.tone(900,.05,'square',.1);if(n==='<')out.textContent=out.textContent.slice(0,-1);else if(out.textContent.length<code.length)out.textContent+=n;
if(out.textContent.length===code.length){if(out.textContent===code){close();win()}else{Snd.growl();out.textContent='';say('Wrong code')}}};g.append(b)})}
// interaction hook (called from use())
const need={d3:['card','Door unlocked','Locked. You need a keycard.'],d4:['key','Door unlocked','Locked. You need the surgery key from the hospital.'],d5:['m1',0,'The door is sealed by the music. Solve the melody in this hall.'],d6:['press',0,'The production line must be stopped first.'],d7:['vhs',0,'Locked. Something on a VHS tape opens it.']};
globalThis.Ch2={ids:new Set(['locker','maestro','i1','i2','i3','i4','press','d3','d4','d5','d6','d7']),
use(id){if(id==='locker')return askCode('Locker code','314',()=>{Snd.pick();act('door1');say('The locker opens. The service door unlocks!')});
if(id==='maestro')return Orch.start();if(/^i[1-4]$/.test(id))return Orch.press(+id[1]-1);if(id==='press'){Snd.door();act('press');return say('Production line stopped.')}
const[f,ok,no]=need[id];if(S[f]&&ok){Snd.door();act(id);say(ok)}else say(no)}};
Chapter.ambush=()=>{World.flicker=5;Snd.growl()};
// objectives and arrow
const GOAL=()=>!S.door1?'locker':!S.card?'card':!S.d3?'d3':!S.key?'key':!S.d4?'d4':!S.m1?'maestro':!S.press?'press':!S.vhs?'vhs':!S.watched?'tv':!S.lift?'lift':!S.door2?'pad':!S.l1?'l1':!S.l2?'l2':!S.l3?'l3':!S.fell?'drop':'core';
globalThis.GOAL2=GOAL;
const TXT={locker:'Crack the locker code. The poster on the wall has the clue.',card:'Find the keycard on the shelf in the Maintenance Hall (use the blue hand).',d3:'Open the Toy Hospital door with the keycard.',key:'Find the surgery key in the Toy Hospital. Bolt moves only when you look away. The Pulse Hand can freeze him.',d4:'Unlock the Orchestra Hall door with the key.',maestro:'Press the music box and repeat the melody on the 4 instruments.',press:'Cross the crushers and pull the lever to stop the production line.',vhs:'Cross the Dark Wing and find the VHS tape. Use the Flare Hand to lure Patches away.',tv:'Watch the tape on the TV in the Projection Room.',lift:'Take the service lift back to the Maintenance Hall.',pad:'Enter the code from the tape on the keypad.'};
{const r0=refresh;refresh=function(){r0();const g=GOAL();if(TXT[g])$('goal').textContent=TXT[g];$('inv').textContent='Inventory: '+(['keycard','VHS tape'].filter((x,i)=>i?S.vhs:S.card).concat(S.key?['surgery key']:[]).join(', ')||'empty')}}
// doors animate and open on progress; checkpoints
{const ss=setState;setState=function(n){ss(n);for(const k of[3,4,5,6,7])Anim.door(World.doors['d'+k],!!S['d'+k])}}
const cps={d3:44,d4:84,d5:124,d6:164,d7:204};let prev={};
(function tick(now){requestAnimationFrame(tick);const t=now/1000;
if(!Net.guest){if(S.m1&&!S.d5)act('d5');if(S.press&&!S.d6)act('d6');if(S.vhs&&!S.d7)act('d7')}
for(const k in cps){if(S[k]&&!prev[k]&&mode==='play'){checkpoint={x:cps[k],z:28};save()}prev[k]=S[k]}
for(const k of['d3','d4','d5','d6','d7'])World.items[k].visible=!S[k];
for(const m of CR){const u=((t+m.userData.off)%4)/4;let y=u<.5?3.1:u<.58?3.1-(u-.5)/.08*2:u<.8?1.1:u<.9?1.1+(u-.8)/.1*2:3.1;if(S.press)y=3.4;const was=m.userData.y;m.position.y=y;m.userData.y=y;m.material.emissive.setHex(!S.press&&u>.4&&u<.58?0x661100:0);
if(was>1.3&&y<=1.3&&Math.abs(pos.x-m.userData.x)<30)Snd.slam();if(mode==='play'&&y<2.7&&Math.abs(pos.x-m.userData.x)<1.6&&pos.z>18&&pos.z<38)die()}
const lv=World.items.press;lv.rotation.x=S.press?2.6:0;
// dark wing: fog, dim light, Patches ambush
const dark=mode==='play'&&pos.x>=164&&pos.x<200&&pos.z<40;scene.fog.density+=((dark?.075:.045)-scene.fog.density)*.05;
if(dark&&!prev.dk){prev.dk=1;if(!Net.guest&&!S.vhs){Monster.spawn(192,28);say('Something is breathing in the dark...')}}
})(0);
// TV: new tape that reveals the keypad code
SCRIPT.length=0;SCRIPT.push(['Welcome to the lower floors of Daybreak Toy Factory. Down here we built the toys that never slept.',0],['The Night Keeper guards the core. The door code was changed after the incident.',2],['We hid the new code where the old night shift would remember it.',0],['Seven. Three. Nine. One.',1],['Seven, three, nine, one. Do not forget it.',3],['They are still listening. Please... run.',4]);
{const st=TV.stop;TV.stop=function(){const was=TV.on;st.apply(this,arguments);if(was){say('The code is 7 3 9 1. Take the service lift.');if(!S.watched)act('watched')}}}
// room-entry establishing shots
ROOMS.length=0;[['hospital',44,'TOY HOSPITAL',0x66ffcc],['orchestra',84,'ORCHESTRA HALL',0xffcc66],['production',124,'PRODUCTION LINE',0xff9944],['projection',204,'PROJECTION ROOM',0x66ccff]].forEach(([k,x,n,c])=>ROOMS.push([k,x,x+6,n,[[x+.5,2.7,34],[x+4,3,30]],[[x+12,1.5,24],[x+16,2,22]],c]));
// lights for the new layout
const spots=[[12,48,0xffcf9a],[28,48,0xffcf9a],[10,24,0xffb070],[28,28,0xffb070],[52,24,0xcfe8ff],[68,32,0xcfe8ff],[92,26,0xffcc66],[108,30,0xffcc66],[128,26,0xff9944],[144,30,0xff9944],[152,26,0xff9944],[180,28,0xff2a10],[208,26,0x66ccff],[228,30,0x66ccff],[10,8,0xff9060],[30,8,0xff9060]];
lamps.forEach((l,i)=>{const s=spots[i];if(s){l.position.set(s[0],i>13?6:3.4,s[1]);l.color.setHex(s[2]);l.intensity=1}else{l.position.set(0,-60,0);l.intensity=0}});
// start with the Spring Arms, no intro cutscene
const _start=start;start=function(data){const r=_start.call(this,data,false);if(!data){S.pack=1;Pack.had=true;refresh();say('Find a way out of the Lift Landing.')}return r};
document.title='Toy Factory: Chapter 2';const sub=$('sub');if(sub)sub.textContent='Chapter 2 · Daybreak Depths';
})();
