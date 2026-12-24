const $=id=>document.getElementById(id);
const lobby=$("lobby"), game=$("game"), canvas=$("world"), ctx=canvas.getContext("2d");
let running=false, player={x:0,y:0,hp:100}, enemies=[], bullets=[], ammo=30,kills=0, coins=1500, move={x:0,y:0}, last=0;
function modal(title,msg){$("modalTitle").textContent=title;$("modalText").textContent=msg;$("modal").classList.remove("hidden")}
$("close").onclick=$("modalOk").onclick=()=>$("modal").classList.add("hidden");
document.querySelectorAll("[data-panel]").forEach(b=>b.onclick=()=>modal(b.dataset.panel, b.dataset.panel+" will be unlocked in a later development update."));
$("settings").onclick=()=>modal("SETTINGS","Prototype settings: sound and graphics options will be added in the next update.");
$("invite").onclick=()=>modal("TEAM INVITE","Friends and online squad invites will be connected after multiplayer is implemented.");
$("mode").onclick=()=>modal("GAME MODE","Training is available now. Solo, Duo, Squad and Ranked are planned for the online version.");
$("start").onclick=()=>startGame();
$("exit").onclick=()=>{running=false;game.classList.add("hidden");lobby.classList.remove("hidden")};
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener("resize",resize);resize();
function startGame(){lobby.classList.add("hidden");game.classList.remove("hidden");player={x:0,y:0,hp:100};ammo=30;kills=0;enemies=[];bullets=[];for(let i=0;i<7;i++)enemies.push({x:(Math.random()-.5)*900,y:(Math.random()-.5)*900,hp:2,alive:true});$("ammo").textContent=ammo;$("kills").textContent="ELIMINATIONS 0";running=true;last=performance.now();requestAnimationFrame(loop)}
function drawWorld(){let w=innerWidth,h=innerHeight;ctx.clearRect(0,0,w,h);ctx.fillStyle="#244c43";ctx.fillRect(0,0,w,h);
 // island ground grid / paths
 let ox=w/2-player.x*.45, oy=h/2-player.y*.45;
 ctx.strokeStyle="#ffffff13";ctx.lineWidth=1;for(let x=-1000;x<2000;x+=70){ctx.beginPath();ctx.moveTo((x+ox%70),0);ctx.lineTo((x+ox%70),h);ctx.stroke()}for(let y=-1000;y<2000;y+=70){ctx.beginPath();ctx.moveTo(0,y+oy%70);ctx.lineTo(w,y+oy%70);ctx.stroke()}
 // buildings and trees
 for(let i=0;i<18;i++){let bx=((i*173+ox*.2)%(w+180)+w+180)%(w+180)-90,by=((i*97+oy*.2)%(h+180)+h+180)%(h+180)-90;ctx.fillStyle=i%2?"#526477":"#384c60";ctx.fillRect(bx,by,55,38);ctx.fillStyle="#9e78c8";ctx.fillRect(bx+8,by+8,9,7);ctx.fillRect(bx+30,by+8,9,7)}
 for(let i=0;i<25;i++){let tx=((i*131+ox*.32)%(w+100)+w+100)%(w+100)-50,ty=((i*79+oy*.32)%(h+100)+h+100)%(h+100)-50;ctx.fillStyle="#164a39";ctx.beginPath();ctx.arc(tx,ty,13,0,Math.PI*2);ctx.fill();ctx.fillStyle="#327d51";ctx.beginPath();ctx.arc(tx-4,ty-4,8,0,Math.PI*2);ctx.fill()}
 // enemies
 enemies.forEach(e=>{if(!e.alive)return;let x=w/2+(e.x-player.x)*.6,y=h/2+(e.y-player.y)*.6;if(x<-30||x>w+30||y<-30||y>h+30)return;ctx.fillStyle="#ff625f";ctx.beginPath();ctx.arc(x,y,12,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.fillRect(x-8,y-19,16,3);ctx.fillStyle="#64e78b";ctx.fillRect(x-8,y-19,16*(e.hp/2),3)});
 // player
 ctx.save();ctx.translate(w/2,h/2);ctx.fillStyle="#a56bff";ctx.beginPath();ctx.arc(0,0,16,0,Math.PI*2);ctx.fill();ctx.fillStyle="#f4d4bd";ctx.beginPath();ctx.arc(0,-4,8,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#f7d65b";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(22,3);ctx.stroke();ctx.restore();
 bullets.forEach(b=>{let x=w/2+(b.x-player.x)*.6,y=h/2+(b.y-player.y)*.6;ctx.fillStyle="#ffe36c";ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill()});
 ctx.fillStyle="#ffffffcc";ctx.font="12px Arial";ctx.fillText("SOLARA · TRAINING ZONE",14,h-18);
}
function loop(t){if(!running)return;let dt=Math.min((t-last)/16,2);last=t;player.x+=move.x*4*dt;player.y+=move.y*4*dt;
 enemies.forEach(e=>{if(!e.alive)return;let dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);if(d>45){e.x+=dx/d*.48*dt;e.y+=dy/d*.48*dt}else{player.hp=Math.max(0,player.hp-.035*dt)}});$("hp").textContent="HP "+Math.ceil(player.hp);if(player.hp<=0){running=false;modal("TRAINING OVER","You were knocked out. Press OK, then START MATCH to try again.");game.classList.add("hidden");lobby.classList.remove("hidden");return}
 bullets.forEach(b=>{b.x+=b.dx*14*dt;b.y+=b.dy*14*dt;b.life-=dt;enemies.forEach(e=>{if(e.alive&&Math.hypot(e.x-b.x,e.y-b.y)<22){e.hp--;b.life=0;if(e.hp<=0){e.alive=false;kills++;$("kills").textContent="ELIMINATIONS "+kills;coins+=25;$("coins").textContent=coins}}})});bullets=bullets.filter(b=>b.life>0);drawWorld();requestAnimationFrame(loop)}
function shoot(){if(!running||ammo<=0)return;if(ammo===0)return;ammo--;$("ammo").textContent=ammo;let target=enemies.filter(e=>e.alive).sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y))[0];let dx=target?target.x-player.x:1,dy=target?target.y-player.y:0,d=Math.hypot(dx,dy)||1;bullets.push({x:player.x,y:player.y,dx:dx/d,dy:dy/d,life:35})}
$("fire").addEventListener("pointerdown",e=>{e.preventDefault();shoot()});$("reload").onclick=()=>{ammo=30;$("ammo").textContent=ammo};
let stick=$("stick"),knob=$("knob"),drag=false;
stick.addEventListener("pointerdown",e=>{drag=true;stick.setPointerCapture(e.pointerId);updateStick(e)});
stick.addEventListener("pointermove",e=>{if(drag)updateStick(e)});
function updateStick(e){let r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),max=38;if(len>max){dx=dx/len*max;dy=dy/len*max}knob.style.left=(34+dx)+"px";knob.style.top=(34+dy)+"px";move={x:dx/max,y:dy/max}}
function resetStick(){drag=false;move={x:0,y:0};knob.style.left="34px";knob.style.top="34px"}
stick.addEventListener("pointerup",resetStick);stick.addEventListener("pointercancel",resetStick);
addEventListener("keydown",e=>{if(e.key==="w"||e.key==="ArrowUp")move.y=-1;if(e.key==="s"||e.key==="ArrowDown")move.y=1;if(e.key==="a"||e.key==="ArrowLeft")move.x=-1;if(e.key==="d"||e.key==="ArrowRight")move.x=1;if(e.code==="Space")shoot()});
addEventListener("keyup",e=>{if(["w","s","ArrowUp","ArrowDown"].includes(e.key))move.y=0;if(["a","d","ArrowLeft","ArrowRight"].includes(e.key))move.x=0});
