import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import { compressImage } from "./img.js";
const form = document.getElementById("authForm");
const msgBox = document.getElementById("msg");
const btn = document.getElementById("submitBtn");
const { role, mode, next } = form.dataset;
if (mode === "login") {
  const fp = document.createElement("p");
  fp.className = "switch";
  fp.innerHTML = '<a href="#">Password bhool gaye?</a>';
  form.after(fp);
  fp.querySelector("a").onclick = async (e) => {
    e.preventDefault();
    const em = (document.getElementById("email").value || prompt("Apna email likho") || "").trim();
    if (!em) return;
    try { await sendPasswordResetEmail(auth, em); show("Password badalne ka link email par bhej diya (Spam bhi dekho)", "ok"); }
    catch (err) { show(ERRORS[err.code] || "Email sahi nahi hai", "err"); }
  };
}

const ERRORS = {
  "auth/invalid-credential": "Email ya password galat hai.",
  "auth/user-not-found": "Is email se koi account nahi mila.",
  "auth/wrong-password": "Password galat hai.",
  "auth/email-already-in-use": "Ye email pehle se registered hai. Login karo.",
  "auth/weak-password": "Password kam se kam 6 akshar ka rakho.",
  "auth/invalid-email": "Email sahi format mein daalo.",
  "auth/too-many-requests": "Bahut baar try ho gaya. Thodi der baad try karo.",
  "auth/network-request-failed": "Internet check karo aur dobara try karo.",
  "permission-denied": "Permission nahi mili. Firestore rules check karo."
};

function show(text, type) {
  msgBox.textContent = text;
  msgBox.className = "msg show " + type;
}
function busy(on) {
  btn.disabled = on;
}
function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

document.querySelectorAll(".pw button").forEach((b) => {
  b.addEventListener("click", () => {
    const input = b.parentElement.querySelector("input");
    const hide = input.type === "password";
    input.type = hide ? "text" : "password";
    b.textContent = hide ? "Hide" : "Show";
  });
});

async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  const snap = await getDoc(doc(db, "users", cred.user.uid));
  const data = snap.exists() ? snap.data() : null;
  if (!data || data.role !== role) {
    await signOut(auth);
    throw { custom: "Ye account is panel ka nahi hai. Sahi panel se login karo." };
  }
  if (data.status === "pending") {
    await signOut(auth);
    throw { custom: "Aapka account abhi Admin approval ke wait mein hai." };
  }
  if (data.status === "rejected" || data.status === "blocked") {
    await signOut(auth);
    throw { custom: "Ye account band hai. Admin se baat karo." };
  }
  location.href = next;
}

async function signup(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;
  const status = role === "seller" ? "pending" : "active";
  await setDoc(doc(db, "users", uid), {
    name: val("name"), phone: val("phone"), email, role, status,
    createdAt: serverTimestamp()
  });
  if (role === "seller") {
    await setDoc(doc(db, "shops", uid), {
      ownerId: uid, shopName: val("shopName"), category: val("category"),
      address: val("address"), status: "pending", plan: null, planEnds: null,
      createdAt: serverTimestamp()
    });
    const docs = {};
    for (const k of ["Drug", "Fssai", "Gst", "Trade"]) {
      const card = document.getElementById("card" + k);
      if (card && card.hidden) continue;
      const no = val("num" + k), el = document.getElementById("doc" + k);
      if (no) docs[k.toLowerCase() + "No"] = no;
      if (el && el.files[0]) docs[k.toLowerCase() + "Photo"] = await compressImage(el.files[0]);
    }
    if (Object.keys(docs).length) await setDoc(doc(db, "shopDocs", uid), { ...docs, createdAt: serverTimestamp() });
    await signOut(auth);
    form.reset();
    show("Signup ho gaya! Admin aapki dukaan approve karega, uske baad login kar paoge.", "ok");
    return;
  }
  location.href = next;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msgBox.className = "msg";
  const email = val("email");
  const password = document.getElementById("password").value;

  if (mode === "signup") {
    if (!/^[6-9]\d{9}$/.test(val("phone"))) return show("10 digit ka sahi mobile number daalo.", "err");
    const confirm = document.getElementById("confirm");
    if (confirm && confirm.value !== password) return show("Dono password same hone chahiye.", "err");
  }

  busy(true);
  try {
    if (mode === "login") await login(email, password);
    else await signup(email, password);
  } catch (err) {
    show(err.custom || ERRORS[err.code] || "Kuch gadbad hui. Dobara try karo.", "err");
  } finally {
    busy(false);
  }
});
