// Firebase Console > Project Settings > Web app ka config yahan paste karo.
// (Ye config public hota hai; asli security firestore.rules se aati hai.)
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {getFunctions,httpsCallable} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-functions.js";
const cfg={apiKey:"AIzaSyAl4fW_DbMN_tl30-Ov_FUKSBwEV6pVSl4",authDomain:"flashcart-d139f.firebaseapp.com",projectId:"flashcart-d139f",storageBucket:"flashcart-d139f.firebasestorage.app",messagingSenderId:"682542613280",appId:"1:682542613280:web:d0d5e8d79d40472818cd45"};
export const app=initializeApp(cfg);
export const auth=getAuth(app),db=getFirestore(app),fn=getFunctions(app,"asia-south1");
export const call=n=>httpsCallable(fn,n);
