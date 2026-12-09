// Apni FlashCart ki purani config values yahan paste karo (sirf neeche wale 5 fields badlo)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AlzaSyAt801QzI3PM N_Z0zv89vFS8iJdCGyK5Js",
  authDomain: "flashcart-8a25f. firebaseapp.com",
  projectId: "flashcart-8a25f",
  storageBucket: "flashcart-8a 25f.firebasestorage.app",
  messagingSenderId: "952947573414",
  appId: "1:952947573414:web :29073d248ddb39fac3ea67"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
