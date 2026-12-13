import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAt801QzI3PMN_Z0zv89vFS8iJdCGyK5Js",
  authDomain: "flashcart-8a25f.firebaseapp.com",
  projectId: "flashcart-8a25f",
  storageBucket: "flashcart-8a25f.firebasestorage.app",
  messagingSenderId: "952947573414",
  appId: "1:952947573414:web:29073d248ddb39fac3ea67"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Login phone mein yaad rahe, jab tak user khud Logout na kare
setPersistence(auth, browserLocalPersistence).catch(() => {});
export const db = getFirestore(app);
