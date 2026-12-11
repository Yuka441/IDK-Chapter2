/* PC support: mouse look (pointer lock), keyboard, fullscreen, controls hint */
const PC={on:matchMedia('(pointer:fine)').matches&&!/iPhone|iPad|Android/i.test(navigator.userAgent),locked:false,release:false,
lock(){if(!this.on||mode!=='play'||this.locked)return;try{const p=renderer.domElement.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}},
unlock(){if(document.pointerLockElement){this.release=true;document.exitPointerLock()}}};
if(PC.on){
document.body.classList.add('pc');renderer.setPixelRatio(Math.min(devicePixelRatio,2));resize();
const hint=document.createElement('div');hint.id='pcHint';
hint.innerHTML='<b>WASD</b> move · <b>Mouse</b> look · <b>E / Click</b> use · <b>Q</b> blue hand · <b>R</b> orange hand · <b>Shift</b> run · <b>Esc</b> pause · <b>F</b> fullscreen';
$('hud').append(hint);
const click=document.createElement('div');click.id='pcClick';click.textContent='Click to look around';$('hud').append(click);
// pointer lock state
document.addEventListener('pointerlockchange',()=>{PC.locked=document.pointerLockElement===renderer.domElement;
if(!PC.locked){const was=PC.release;PC.release=false;if(!was&&mode==='play'){mode='pause';show('pause')}}});
document.addEventListener('pointerlockerror',()=>{});
// mouse look
addEventListener('mousemove',e=>{if(!PC.locked||mode!=='play')return;const k=$('sens').value/1000*.5;yaw-=e.movementX*k;pitch=Math.max(-1.45,Math.min(1.45,pitch-e.movementY*k))});
// click: lock first, then use
renderer.domElement.addEventListener('mousedown',e=>{if(mode!=='play')return;if(!PC.locked)return PC.lock();if(e.button===0)use();else if(e.button===2)use('blue')});
addEventListener('contextmenu',e=>e.preventDefault());
// resume re-locks
$('bRes').addEventListener('click',()=>setTimeout(()=>PC.lock(),0));
$('bPlay').addEventListener('click',()=>setTimeout(()=>PC.lock(),50));
$('bCont').addEventListener('click',()=>setTimeout(()=>PC.lock(),50));
// keyboard
const keypadBtn=n=>[...$('pad').lastElementChild.children].find(b=>b.textContent===String(n));
addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'&&e.target.type!=='range')return;
 if(e.code==='ArrowUp')keys.KeyW=1;if(e.code==='ArrowDown')keys.KeyS=1;if(e.code==='ArrowLeft')keys.KeyA=1;if(e.code==='ArrowRight')keys.KeyD=1;
 if(e.code==='ShiftRight')keys.ShiftLeft=1;
 if(e.code==='Space'&&mode==='play'){e.preventDefault();use()}
 if(e.code==='KeyF'&&!e.repeat){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}
 if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){if(mode==='play'){PC.unlock();if(!document.pointerLockElement){mode='pause';show('pause')}}else if(mode==='pause'&&e.code==='KeyP'){resume();PC.lock()}}
 if(e.code==='Escape'&&mode==='pad'&&!$('pad').classList.contains('hide'))keypadBtn('X').click();
 if(mode==='pad'&&!$('pad').classList.contains('hide')){if(/^(Digit|Numpad)\d$/.test(e.code)){const b=keypadBtn(e.code.slice(-1));b&&b.click()}if(e.code==='Backspace'){const b=keypadBtn('X');b&&b.click()}}
 if((e.code==='Enter'||e.code==='Space')&&mode==='cine'&&!$('cine').classList.contains('hide'))Cine.finish();
},true);
addEventListener('keyup',e=>{if(e.code==='ArrowUp')keys.KeyW=0;if(e.code==='ArrowDown')keys.KeyS=0;if(e.code==='ArrowLeft')keys.KeyA=0;if(e.code==='ArrowRight')keys.KeyD=0;if(e.code==='ShiftRight')keys.ShiftLeft=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
// mouse must be free for menus, minigames, keypad, TV
setInterval(()=>{if(PC.locked&&mode!=='play')PC.unlock();
$('pcClick').style.display=(mode==='play'&&!PC.locked)?'block':'none';
$('pcHint').style.display=mode==='play'?'block':'none'},150);
}
