// Sirf APNE computer par chalao: node make-admin.js apna@email.com
// Pehle us email se login.html par normal account banao. Phir ye script usse admin bana degi.
// serviceAccount.json (Firebase Console > Project settings > Service accounts) GitHub par KABHI upload mat karna.
const admin=require('firebase-admin');
admin.initializeApp({credential:admin.credential.cert(require('./serviceAccount.json'))});
(async()=>{const u=await admin.auth().getUserByEmail(process.argv[2]);
 await admin.auth().setCustomUserClaims(u.uid,{role:'admin'});console.log('Admin set:',u.uid,'(ek baar logout/login karo)')})();
