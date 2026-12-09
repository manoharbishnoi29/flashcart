import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAt801QzI3PMN_Z0zv89vFS8iJdCGyK5Js",
  authDomain: "flashcart-8a25f.firebaseapp.com",
  projectId: "flashcart-8a25f",
  storageBucket: "flashcart-8a25f.firebasestorage.app",
  messagingSenderId: "952947573414",
  appId: "1:952947573414:web:502680fa93ae65cfc3ea67"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
