// If already logged in, send the user straight to their dashboard (skip the login page)
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const HOME = { customer: "customer/home.html", seller: "seller/dashboard.html", delivery: "delivery/home.html", admin: "admin/dashboard.html" };
const here = ["customer", "seller", "delivery", "admin"].find((r) => location.pathname.includes("/" + r + "/"));

onAuthStateChanged(auth, async (u) => {
  if (!u) return;
  try {
    const d = (await getDoc(doc(db, "users", u.uid))).data();
    if (!d || !HOME[d.role] || ["blocked", "pending", "rejected"].includes(d.status) || d.minor) return;
    if (here && here !== d.role) return; // another panel's login page: let it show
    location.replace(new URL("../" + HOME[d.role], import.meta.url).href);
  } catch (e) {}
});
