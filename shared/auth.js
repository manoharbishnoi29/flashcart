import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, sendEmailVerification } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import { compressImage } from "./img.js";
import { parseDob, emailAgeCheck } from "./age.js";
const form = document.getElementById("authForm");
const msgBox = document.getElementById("msg");
const btn = document.getElementById("submitBtn");
const { role, mode, next } = form.dataset;
if (mode === "login") {
  const fp = document.createElement("p");
  fp.className = "switch";
  fp.innerHTML = '<a href="#">Forgot password?</a>';
  form.after(fp);
  fp.querySelector("a").onclick = async (e) => {
    e.preventDefault();
    const em = (document.getElementById("email").value || prompt("Enter your email") || "").trim();
    if (!em) return;
    try { await sendPasswordResetEmail(auth, em); show("Password reset link sent to your email (check Spam too)", "ok"); }
    catch (err) { show(ERRORS[err.code] || "Invalid email", "err"); }
  };
}

const ERRORS = {
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password.",
  "auth/email-already-in-use": "This email is already registered. Please log in.",
  "auth/weak-password": "Password must be at least 8 characters.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
  "auth/network-request-failed": "Check your internet and try again.",
  "permission-denied": "Permission denied. Please check the Firestore rules."
};

function show(text, type) {
  msgBox.textContent = text;
  msgBox.className = "msg show " + type;
}
let locked = false, fails = 0;
function busy(on) {
  btn.disabled = on || locked;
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
    throw { custom: "This account doesn't belong to this panel. Log in from the right panel." };
  }
  if (data.status === "pending") {
    await signOut(auth);
    throw { custom: "Your account is awaiting Admin approval." };
  }
  if (data.minor) {
    await signOut(auth);
    throw { custom: "FlashCart is only for people aged 18 and above. This account is closed." };
  }
  if (data.status === "rejected" || data.status === "blocked") {
    await signOut(auth);
    throw { custom: "This account is disabled. Contact the Admin." };
  }
  location.href = next;
}

async function signup(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;
  sendEmailVerification(cred.user).catch(() => {});
  const status = role === "seller" ? "pending" : "active";
  await setDoc(doc(db, "users", uid), {
    name: val("name"), phone: val("phone"), email, role, status,
    dob: parseDob(val("dob")).date, consentAt: serverTimestamp(), consentVersion: "2026-12",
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
    show("Signup complete! The Admin will approve your shop, then you can log in.", "ok");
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
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) return show("Password must be at least 8 characters with letters and numbers.", "err");
    if (!/^[6-9]\d{9}$/.test(val("phone"))) return show("Enter a valid 10-digit mobile number.", "err");
    const confirm = document.getElementById("confirm");
    if (confirm && confirm.value !== password) return show("Both passwords must match.", "err");
    const pd = parseDob(val("dob"));
    if (!pd.ok) return show(pd.msg, "err");
    if (pd.age < 18) return show("FlashCart is only for people aged 18 and above. We cannot create your account.", "err");
    const hint = emailAgeCheck(email, pd.y);
    if (hint.block) return show(hint.block, "err");
    if (hint.ask && window.confirm(hint.ask)) return show("Your email suggests you are under 18. FlashCart is only for people aged 18 and above.", "err");
  }

  busy(true);
  try {
    if (mode === "login") await login(email, password);
    else await signup(email, password);
  } catch (err) {
    show(err.custom || ERRORS[err.code] || "Something went wrong. Please try again.", "err");
    if (mode === "login" && ++fails >= 5) {
      locked = true; show("Too many attempts. Try again in 30 seconds.", "err");
      setTimeout(() => { locked = false; fails = 0; btn.disabled = false; }, 30000);
    }
  } finally {
    busy(false);
  }
});
