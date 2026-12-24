// Run ONLY in a trusted local environment after npm install and Firebase Admin SDK credentials setup.
// Usage: node set-admin.js FIREBASE_UID
// Never deploy this script as an HTTP endpoint and never commit service-account keys.
const {initializeApp,applicationDefault}=require("firebase-admin/app");
const {getAuth}=require("firebase-admin/auth");
initializeApp({credential:applicationDefault()});
(async()=>{const uid=process.argv[2];if(!uid)throw new Error("Pass the exact Firebase Auth UID.");await getAuth().setCustomUserClaims(uid,{admin:true});console.log("Admin claim set for",uid);process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
