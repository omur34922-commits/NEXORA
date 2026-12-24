NEXORA – Unity 3D Battle Royale Starter Project
================================================

গুরুত্বপূর্ণ সত্য:
এটি একটি Unity C# starter source package, সম্পূর্ণ তৈরি/পরীক্ষিত 3D গেম বা APK নয়।
এই ZIP-এ gameplay architecture, starter scripts, scene setup checklist এবং Firebase/Photon
integration নির্দেশনা আছে। Unity Editor-এ scene, prefabs, materials, UI, assets বসিয়ে
Photon Fusion SDK import করে compile/test/build করতে হবে। এই কাজ শুধু Android ফোনে
সম্পন্ন করা বাস্তবসম্মত নয়; Windows/Mac/Linux PC-তে Unity Editor প্রয়োজন।

এই প্যাকেজে:
- Third-person player movement starter
- Health / damage system
- Hitscan weapon starter
- Shrinking safe-zone starter
- Match state manager starter
- Photon Fusion network player starter (SDK import করার পরে)
- Admin/backend security architecture guide
- Firebase configuration guidance

শুরু করার জন্য:
1. Unity Hub-এ Unity 2022.3 LTS বা Unity 6 LTS দিয়ে 3D Core project বানাও।
2. এই ZIP-এর Assets/NEXORA ফোল্ডারটি নতুন Unity project-এর Assets ফোল্ডারে কপি করো।
3. Photon Dashboard-এ Photon Fusion SDK download করে Unity-তে import করো।
4. Fusion App ID project-এর Photon Fusion settings/configuration-এ বসাও; কখনো public repo-তে secret রাখবে না।
5. README_SETUP.txt-এর scene/prefab checklist অনুসরণ করো।
6. Unity Console-এর compile errors ঠিক করে Editor-এ test করো।

Firebase:
- Firebase Unity SDK (Auth, Firestore) আলাদাভাবে import করতে হবে।
- Firebase Admin SDK/service account key কখনো client build-এ রাখা যাবে না।
- Admin role trusted server থেকে custom claims দিয়ে দিতে হবে। Client থেকে role set করার কোনো code নেই।

Photon:
- Fusion scripts compile করতে Photon Fusion SDK প্রয়োজন।
- Fusion SDK না থাকলে `using Fusion;` reference-এর কারণে সংশ্লিষ্ট script compile হবে না।
- Photon App ID একা multiplayer তৈরি করে না; Runner, NetworkObject prefabs, spawning,
  session management, authority, server validation ও testing configure করতে হবে।

অসম্পূর্ণ/এখনো তৈরি নয়:
- 3D character models, animations, map, vehicles, weapon models, sound, menus/art
- production-grade anti-cheat, dedicated server deployment, matchmaking backend
- voice chat, inventory persistence, store/payment, moderation tools
- Firebase/Photon live credentials wiring
- signed Android APK

কোনো paid service কিনতে বলা হচ্ছে না। Free tier/limits provider অনুযায়ী বদলাতে পারে।
