// Firebase Console > Project Settings > Web app ka config yahan paste karo.
// (Ye config public hota hai; asli security firestore.rules se aati hai.)
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {getFunctions,httpsCallable} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-functions.js";
const cfg={apiKey:"YOUR_KEY",authDomain:"YOUR_APP.firebaseapp.com",projectId:"YOUR_APP",storageBucket:"YOUR_APP.appspot.com",messagingSenderId:"000",appId:"YOUR_APP_ID"};
export const app=initializeApp(cfg);
export const auth=getAuth(app),db=getFirestore(app),fn=getFunctions(app,"asia-south1");
export const call=n=>httpsCallable(fn,n);
