import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, collection, query, orderBy, limit, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app=initializeApp(firebaseConfig), auth=getAuth(app), db=getFirestore(app);
const $=id=>document.getElementById(id);
let activeUser=null;
function message(s){$("appMsg").textContent=s}
function fail(e){console.error("NEXORA admin error:",e);message("Error code: "+(e?.code||"unknown")+" | Message: "+(e?.message||String(e)))}
async function audit(action,target,details={}) {
  await addDoc(collection(db,"adminAudit"),{actor:activeUser.uid,action,target,details,createdAt:serverTimestamp()});
}
$("signin").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);$("loginMsg").textContent="Signed in."}catch(e){$("loginMsg").textContent=e.message}};
$("logout").onclick=()=>signOut(auth);
onAuthStateChanged(auth,async user=>{
  activeUser=user;
  if(!user){$("login").classList.remove("hidden");$("dashboard").classList.add("hidden");$("logout").classList.add("hidden");return}
  try{
    const token=await user.getIdTokenResult(true);
    if(token.claims.admin!==true)throw new Error("এই account-এ admin permission নেই।");
    $("login").classList.add("hidden");$("dashboard").classList.remove("hidden");$("logout").classList.remove("hidden");
    message("Admin access verified. Firestore connection ready.");
    const cfg=await getDoc(doc(db,"adminConfig","match"));
    if(cfg.exists()){$("mapId").value=cfg.data().mapId||"";$("maxPlayers").value=cfg.data().maxPlayers||50}
  }catch(e){await signOut(auth);$("loginMsg").textContent=e.message}
});
$("search").onclick=async()=>{try{
  const uid=$("playerUid").value.trim();if(!uid)throw new Error("Player UID লিখুন।");
  const snap=await getDoc(doc(db,"users",uid));if(!snap.exists())throw new Error("Player পাওয়া যায়নি।");
  const d=snap.data();$("playerResult").textContent=JSON.stringify({uid,displayName:d.displayName||null,email:d.email||null,suspended:d.suspended===true,createdAt:d.createdAt?.toDate?.().toISOString()||null},null,2);
  await audit("player.search",uid);
  message("Player পাওয়া গেছে।");
}catch(e){fail(e)}};
async function setSuspended(value){const uid=$("playerUid").value.trim();if(!uid)throw new Error("আগে Player UID লিখুন।");const ref=doc(db,"users",uid);const snap=await getDoc(ref);if(!snap.exists())throw new Error("Player পাওয়া যায়নি।");await updateDoc(ref,{suspended:value,suspendedAt:value?serverTimestamp():null,suspendedBy:value?activeUser.uid:null});await audit(value?"player.suspend":"player.unsuspend",uid);$("playerResult").textContent=JSON.stringify({uid,suspended:value},null,2);message(value?"Player suspended.":"Player unsuspended.");}
$("suspend").onclick=async()=>{if(confirm("এই player-কে suspend করবেন?"))try{await setSuspended(true)}catch(e){fail(e)}};
$("unsuspend").onclick=async()=>{if(confirm("এই player-এর suspension তুলে দেবেন?"))try{await setSuspended(false)}catch(e){fail(e)}};
$("saveMatch").onclick=async()=>{try{const mapId=$("mapId").value.trim(),maxPlayers=Number($("maxPlayers").value);if(!mapId)throw new Error("Map ID লিখুন।");if(!Number.isInteger(maxPlayers)||maxPlayers<2||maxPlayers>100)throw new Error("Max players 2 থেকে 100 হতে হবে।");await setDoc(doc(db,"adminConfig","match"),{mapId,maxPlayers,updatedAt:serverTimestamp(),updatedBy:activeUser.uid},{merge:true});await audit("match.update","adminConfig/match",{mapId,maxPlayers});$("matchResult").textContent="Match settings saved.";message("Match settings saved.")}catch(e){fail(e)}};
$("publish").onclick=async()=>{try{const title=$("eventTitle").value.trim(),body=$("eventMessage").value.trim();if(!title||!body)throw new Error("Title এবং Message দুটোই লিখুন।");const ref=await addDoc(collection(db,"announcements"),{title,message:body,active:true,createdAt:serverTimestamp(),createdBy:activeUser.uid});await audit("announcement.publish",ref.id);message("Announcement published.");$("eventTitle").value="";$("eventMessage").value=""}catch(e){fail(e)}};
$("refreshAudit").onclick=async()=>{try{const q=query(collection(db,"adminAudit"),orderBy("createdAt","desc"),limit(30));const snap=await getDocs(q);const items=snap.docs.map(d=>{const x=d.data();return{id:d.id,actor:x.actor,action:x.action,target:x.target,details:x.details||{},createdAt:x.createdAt?.toDate?.().toISOString()||null}});$("auditResult").textContent=JSON.stringify(items,null,2);message("Audit log loaded.")}catch(e){fail(e)}};
