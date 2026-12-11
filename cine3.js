// ===== cutscene polish v3: grade, edge blur, punch/whip, slow motion, room establishing shots =====
Cine.ts=1;Cine.kick=0;
Cine.punch=a=>Anim.add(.35,k=>Cine.kick=a*(1-k)*(1-k));
Cine.whip=()=>{const c=document.querySelector('canvas');c.style.filter='blur(6px) brightness(1.3)';setTimeout(()=>c.style.filter='',130)};
Cine.slow=(s,ms)=>{Cine.ts=s;setTimeout(()=>Cine.ts=1,ms)};
{const au=Anim.update;Anim.update=function(dt){return au.call(this,dt*Cine.ts)}}
{const play=Cine.play,stop=Cine.stop;Cine.play=function(){document.body.classList.add('grade');return play.apply(this,arguments)};Cine.stop=function(){document.body.classList.remove('grade');Cine.ts=1;Cine.kick=0;return stop.call(this)}}
// slow-motion on the big moments
{const fl=Monster.spawn;const gr=Snd.growl;Snd.growl=function(){gr.apply(this,arguments);if(mode==='cine'&&Epic.force==='lunge')Cine.slow(.4,700)}}
const SEEN={},ROOMS=[
['arcade',92,98,'GAME ROOM',[[92,2.7,34],[97,3,30]],[[106,1.2,28],[110,1.8,24]],0xff66aa],
['lab',44,48,'THE LAB',[[44.5,2.7,34],[48,3,30]],[[56,1.5,24],[58,2,22]],0x66ffcc],
['dolls',124,130,'DOLL WORKSHOP',[[125,2.6,35],[130,2.8,31]],[[140,1.5,24],[142,2.2,21]],0xffaa66],
['power',156,162,'POWER HALL',[[157,2.6,35],[162,2.8,31]],[[168,1,28],[170,1.5,23]],0x66ccff],
['control',188,194,'CONTROL ROOM',[[189,2.6,35],[194,2.8,31]],[[200,1.6,22],[200,2,19]],0x44ffcc]];
setInterval(()=>{if(mode!=='play'||Monster.chase||Fight.st==='chase'||pos.z<18||pos.z>38)return;
for(const[k,x0,x1,name,cam,look,col]of ROOMS){if(SEEN[k]||pos.x<x0||pos.x>x1)continue;SEEN[k]=1;mode='cine';$('hud').classList.add('hide');
Cine.play([sh(4.2,name,cam,look,68,52,()=>{World.flicker=2;Aud.creak();Epic.shake=0},{light:[col,look[0][0],2.6,look[0][2],1.6]})],()=>resume());break}},400);
