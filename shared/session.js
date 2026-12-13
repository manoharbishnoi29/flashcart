// Pehle se login ho to seedha uske dashboard par bhej do (login page dobara nahi dikhega)
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const HOME = { customer: "customer/home.html", seller: "seller/dashboard.html", delivery: "delivery/home.html", admin: "admin/dashboard.html" };
const here = ["customer", "seller", "delivery", "admin"].find((r) => location.pathname.includes("/" + r + "/"));

onAuthStateChanged(auth, async (u) => {
  if (!u) return;
  try {
    const d = (await getDoc(doc(db, "users", u.uid))).data();
    if (!d || !HOME[d.role] || ["blocked", "pending", "rejected"].includes(d.status)) return;
    if (here && here !== d.role) return; // doosre panel ka login page: dikhne do
    location.replace(new URL("../" + HOME[d.role], import.meta.url).href);
  } catch (e) {}
});
