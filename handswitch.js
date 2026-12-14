// ===== one hand at a time: Switch button cycles the hands, Hand button fires the equipped one =====
const HS={cur:'blue',hg:0,hr:0,names:{blue:'Blue hand',orange:'Orange hand',green:'Pulse hand',red:'Flare hand'},cols:{blue:'#39a0ff',orange:'#ff8a1f',green:'#3ddc5a',red:'#ff3a2a'},
tips:{blue:'grabs far objects and presses buttons',orange:'carries power',green:'stuns monsters',red:'lures monsters with a flare'},
list(){return['blue','orange',...(S.hg?['green']:[]),...(S.hr?['red']:[])]},
set(k){if(!this.list().includes(k)||k===this.cur)return;this.cur=k;Snd.tone(520,.06,'square',.12);Snd.tone(780,.08,'triangle',.1);const g=gloves[k];if(g)Anim.add(.3,u=>{g.scale.setScalar(.2+.8*u);g.rotation.z=(1-u)*(k==='blue'||k==='green'?-.9:.9)});say(this.names[k]+': '+this.tips[k])},
next(){const l=this.list(),i=l.indexOf(this.cur);this.set(l[(i+1)%l.length])},
fire(){use(this.cur)}};
const st=document.createElement('style');st.textContent='#bBlue,#bOrange,#bGreen,#bRedH{display:none!important}';document.head.append(st);
const mk=(id,text,bottom)=>{const b=document.createElement('button');b.id=id;b.textContent=text;b.style.cssText=`right:120px;bottom:${bottom}px;font-size:13px;min-width:92px`;$('hud').append(b);return b};
const bF=mk('bFire','Blue hand',20),bS=mk('bSwitch','Switch hand',82);bF.onpointerdown=()=>HS.fire();bS.onpointerdown=()=>HS.next();
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='KeyQ')HS.next();if(e.code==='KeyR')HS.fire();const n={Digit1:'blue',Digit2:'orange',Digit3:'green',Digit4:'red'}[e.code];if(n)HS.set(n)});
{let last=performance.now(),init=false;(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
if(!init){HS.hg=S.hg;HS.hr=S.hr;init=true}
if(S.hg&&!HS.hg)HS.set('green');if(S.hr&&!HS.hr)HS.set('red');HS.hg=S.hg;HS.hr=S.hr;if(!HS.list().includes(HS.cur))HS.cur='blue';
const has=!!S.pack;bF.classList.toggle('hide',!has);bS.classList.toggle('hide',!has);
const cd=HS.cur==='green'?Hands.cd.green:HS.cur==='red'?Hands.cd.red:0,left=Math.ceil((cd-now)/1000);bF.textContent=left>0?HS.names[HS.cur]+' '+left+'s':HS.names[HS.cur];bF.style.borderColor=HS.cols[HS.cur]})(last)}
