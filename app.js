import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js";
import { firebaseConfig } from "./firebase-config.js";
const app=initializeApp(firebaseConfig), auth=getAuth(app), functions=getFunctions(app);
const $=id=>document.getElementById(id);
const call=name=>httpsCallable(functions,name);
function message(s){$("appMsg").textContent=s}
$("signin").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("email").value,$("password").value);$("loginMsg").textContent="Signed in."; }catch(e){$("loginMsg").textContent=e.message}};
$("logout").onclick=()=>signOut(auth);
onAuthStateChanged(auth,async user=>{if(!user){$("login").classList.remove("hidden");$("dashboard").classList.add("hidden");$("logout").classList.add("hidden");return}
try{const token=await user.getIdTokenResult(true);if(token.claims.admin!==true)throw new Error("এই account-এ admin permission নেই।");$("login").classList.add("hidden");$("dashboard").classList.remove("hidden");$("logout").classList.remove("hidden");message("Admin access verified.");}catch(e){await signOut(auth);$("loginMsg").textContent=e.message}});
async function run(name,data){try{const r=await call(name)(data);message("Success");return r.data}catch(e){message(e.message);throw e}}
$("search").onclick=async()=>{try{$("playerResult").textContent=JSON.stringify(await run("adminSearchPlayer",{uid:$("playerUid").value.trim()}),null,2)}catch{}};
$("suspend").onclick=async()=>{if(confirm("Suspend this player?"))try{await run("adminSetSuspended",{uid:$("playerUid").value.trim(),suspended:true})}catch{}};
$("unsuspend").onclick=async()=>{if(confirm("Unsuspend this player?"))try{await run("adminSetSuspended",{uid:$("playerUid").value.trim(),suspended:false})}catch{}};
$("saveMatch").onclick=async()=>{try{await run("adminUpdateMatchConfig",{mapId:$("mapId").value.trim(),maxPlayers:Number($("maxPlayers").value)})}catch{}};
$("publish").onclick=async()=>{try{await run("adminPublishAnnouncement",{title:$("eventTitle").value.trim(),message:$("eventMessage").value.trim()})}catch{}};
$("refreshAudit").onclick=async()=>{try{$("auditResult").textContent=JSON.stringify(await run("adminGetAuditLog",{}),null,2)}catch{}};
