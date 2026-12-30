import { auth, db } from "./firebase.js";
import { parseDob, emailAgeCheck } from "./age.js";
import { signOut, sendPasswordResetEmail, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, updateDoc, collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const toD = (d) => (d ? (d.toDate ? d.toDate() : new Date(d)) : null);
const fmt = (d) => (toD(d) ? toD(d).toLocaleDateString("en-IN") : "-");
const list = async (q) => (await getDocs(q)).docs.map((d) => ({ id: d.id, ...d.data() }));
const byNew = (a, b) => (toD(b.createdAt || b.paidAt) || 0) - (toD(a.createdAt || a.paidAt) || 0);
const FIELDS = {
  customer: [["user", "name", "Full name"], ["user", "phone", "Mobile number"], ["user", "address", "Home address (optional)"]],
  seller: [["user", "name", "Your name"], ["user", "phone", "Mobile number"], ["shop", "shopName", "Shop name"], ["shop", "address", "Shop address"], ["shop", "upiId", "UPI ID (for payouts)"]],
  delivery: [["user", "name", "Full name"], ["user", "phone", "Mobile number"], ["user", "upiId", "UPI ID (for salary)"]],
  admin: [["user", "name", "Full name"], ["user", "phone", "Mobile number"]]
};
const READ = { customer: [["email", "Email"]], seller: [["email", "Email"], ["category", "Shop category"]], delivery: [["email", "Email"], ["salary", "Monthly salary (₹)"]], admin: [["email", "Email"]] };
let started = false;

export function initMenu({ role, uid, onOrders }) {
  if (started) return;
  started = true;
  const hd = document.querySelector("header"), brand = hd.querySelector(".brand");
  const accent = getComputedStyle(hd).backgroundColor;
  const st = document.createElement("style");
  st.textContent = `#fcLang .bt{display:none!important}
.fcb{background:#ffffff33;color:#fff;border:0;border-radius:10px;width:38px;height:38px;font-size:20px;cursor:pointer;display:grid;place-items:center;padding:0}
#fcD{position:fixed;inset:0;z-index:80;display:none}#fcD.o{display:block}
#fcD .bk{position:absolute;inset:0;background:#0007}
#fcD aside{position:absolute;left:0;top:0;bottom:0;width:80%;max-width:320px;background:#fff;color:#14201a;display:flex;flex-direction:column;font-family:system-ui,sans-serif}
#fcD .hd{background:${accent};color:#fff;padding:36px 18px 18px}#fcD .hd b{display:block;font-size:18px}#fcD .hd small{opacity:.85;word-break:break-all}
#fcD .i{display:flex;gap:14px;align-items:center;border:0;background:none;font:600 15px system-ui,sans-serif;padding:16px 20px;text-align:left;color:inherit;cursor:pointer;border-bottom:1px solid #eee;width:100%}
#fcS{position:fixed;inset:0;z-index:90;background:#f4f6f3;overflow:auto;font-family:system-ui,sans-serif;color:#14201a}
#fcS .tp{background:${accent};color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;font-weight:800;position:sticky;top:0}
#fcS .tp button{background:#ffffff33;color:#fff;border:0;border-radius:10px;padding:8px 14px;font:inherit}
#fcS .bd{max-width:560px;margin:0 auto;padding:14px}
#fcS .c{background:#fff;border-radius:14px;padding:12px 14px;margin-bottom:10px;font-size:14px;line-height:1.5}
#fcS .c p{color:#5d6a63;font-size:13px}
#fcS .r{display:flex;justify-content:space-between;gap:8px;align-items:center}
#fcS .t{font-size:11px;font-weight:700;background:#eef1ee;padding:3px 9px;border-radius:99px;text-transform:uppercase}
#fcS label{display:block;font-size:12px;font-weight:600;margin:10px 0 4px}
#fcS input{width:100%;font:inherit;font-size:15px;padding:12px;border:1.5px solid #dde3de;border-radius:12px;background:#fff}
#fcS input[readonly]{background:#eef1ee;color:#5d6a63}
#fcS .sv{width:100%;border:0;border-radius:14px;padding:14px;margin-top:14px;font:700 15px system-ui,sans-serif;background:${accent};color:#fff;cursor:pointer}
#fcS .al{border:0;background:none;color:${accent};font:700 13px system-ui,sans-serif;margin-top:12px;cursor:pointer}
#fcS .ms{margin-top:10px;font-size:13px;font-weight:600}`;
  document.head.append(st);

  const btn = document.createElement("button");
  btn.className = "fcb"; btn.type = "button"; btn.textContent = "☰"; btn.setAttribute("aria-label", "Menu");
  brand.prepend(btn);
  const out = document.getElementById("out"); if (out) out.style.display = "none";

  const dr = document.createElement("div"); dr.id = "fcD";
  dr.innerHTML = `<div class="bk"></div><aside><div class="hd"><b id="fcn"></b><small id="fce"></small></div>
<button class="i" data-m="p">👤 <span>Profile</span></button>
<button class="i" data-m="o">📦 <span>Order history</span></button>
<button class="i" data-m="y">💳 <span>Payment history</span></button>
<button class="i" data-m="l">🌐 <span>Change language</span></button>
<button class="i" data-m="s">🔔 <span>Sound & notifications</span></button>
<button class="i" data-m="t">📄 <span>Terms, Privacy & Policies</span></button>
<button class="i" data-m="d">🗑️ <span>Delete account</span></button>
<button class="i" data-m="x">🚪 <span>Logout</span></button><p style="margin:auto 0 0;padding:14px 20px;color:#8a948e;font-size:12px">Version 2.1</p></aside>`;
  document.body.append(dr);
  const close = () => dr.classList.remove("o");
  btn.onclick = async () => {
    dr.classList.add("o");
    if (!dr.dataset.n) {
      dr.dataset.n = "1";
      try { const u = (await getDoc(doc(db, "users", uid))).data() || {}; dr.querySelector("#fcn").textContent = u.name || ""; } catch (e) {}
      dr.querySelector("#fce").textContent = auth.currentUser?.email || "";
    }
  };
  dr.querySelector(".bk").onclick = close;

  function sheet(title) {
    const s = document.createElement("div"); s.id = "fcS";
    s.innerHTML = `<div class="tp"><span>${title}</span><button type="button">Close</button></div><div class="bd"><p class="c">Loading...</p></div>`;
    s.querySelector("button").onclick = () => s.remove();
    document.body.append(s);
    return s.querySelector(".bd");
  }
  const oneLine = (s) => esc(s);

  async function profile() {
    const bd = sheet("My profile");
    try {
      const u = (await getDoc(doc(db, "users", uid))).data() || {};
      const sh = role === "seller" ? (await getDoc(doc(db, "shops", uid))).data() || {} : {};
      const src = { user: u, shop: sh };
      const rd = READ[role].map(([k, l]) => `<label>${l}</label><input readonly value="${oneLine(k === "category" ? sh.category : k === "email" ? u.email || auth.currentUser.email : u[k])}">`).join("");
      const ed = FIELDS[role].map(([w, k, l]) => `<label>${l}</label><input data-w="${w}" data-k="${k}" value="${oneLine(src[w][k])}">`).join("");
      bd.innerHTML = `<div class="c">${rd}${ed}<div class="ms" id="pm"></div><button class="sv" type="button">Save</button><button class="al" type="button">Change password (link sent by email)</button></div>`;
      const msg = bd.querySelector("#pm"), say = (t, ok) => { msg.style.color = ok ? "#0c831f" : "#c62828"; msg.textContent = t; };
      bd.querySelector(".sv").onclick = async () => {
        const data = { user: {}, shop: {} };
        bd.querySelectorAll("input[data-k]").forEach((i) => (data[i.dataset.w][i.dataset.k] = i.value.trim()));
        const upi = data.user.upiId ?? data.shop.upiId;
        try {
          if (!data.user.name) throw { message: "Name cannot be empty" };
          if (data.user.phone && !/^[6-9]\d{9}$/.test(data.user.phone)) throw { message: "Enter a valid 10-digit mobile number" };
          if (upi && !/^[\w.\-]{2,}@\w{2,}$/.test(upi)) throw { message: "Invalid UPI ID" };
          if (role === "seller" && !data.shop.shopName) throw { message: "Shop name cannot be empty" };
          await updateDoc(doc(db, "users", uid), data.user);
          if (role === "seller") await updateDoc(doc(db, "shops", uid), data.shop);
          say("Profile saved", true);
        } catch (e) { say(e.message || e.code, false); }
      };
      bd.querySelector(".al").onclick = async () => {
        try { await sendPasswordResetEmail(auth, auth.currentUser.email); say("Password reset link sent to your email", true); }
        catch (e) { say(e.code || e.message, false); }
      };
    } catch (e) { bd.innerHTML = `<p class="c">Error: ${esc(e.code || e.message)}</p>`; }
  }

  const ocard = (o) => `<div class="c"><div class="r"><b>${esc(role === "seller" ? o.customerName : o.shopName)}</b><span class="t">${esc(o.status)}</span></div>
<p>#${esc(o.id.slice(0, 6).toUpperCase())} • ${fmt(o.createdAt)} • ${o.payment === "upi" ? "UPI" : "COD"}</p>
<p>${(o.items || []).map((i) => esc(i.name) + " ×" + esc(i.qty)).join(", ")}</p><p><b>₹${esc(role === "seller" ? o.itemsTotal : o.total)}</b></p></div>`;
  async function orders() {
    if (role === "admin" && onOrders) return onOrders();
    const bd = sheet("Order history");
    try {
      const f = { customer: "customerId", seller: "shopId", delivery: "deliveryId" }[role];
      const l = (await list(f ? query(collection(db, "orders"), where(f, "==", uid)) : collection(db, "orders"))).sort(byNew);
      bd.innerHTML = l.length ? l.slice(0, 100).map(ocard).join("") : `<p class="c">No orders found.</p>`;
    } catch (e) { bd.innerHTML = `<p class="c">Error: ${esc(e.code || e.message)}</p>`; }
  }

  async function payments() {
    const bd = sheet("Payment history");
    try {
      let h = "";
      if (role === "customer") {
        const l = (await list(query(collection(db, "orders"), where("customerId", "==", uid)))).filter((o) => o.status !== "cancelled").sort(byNew);
        h = l.map((o) => {
          const s = o.payment === "upi" ? (o.payStatus === "paid" ? "Paid online" : o.payStatus === "claimed" ? "Being verified" : "Payment pending") : o.status === "delivered" ? "Cash paid" : "To pay on delivery";
          return `<div class="c"><div class="r"><b>₹${esc(o.total)}</b><span class="t">${s}</span></div><p>${esc(o.shopName)} • #${esc(o.id.slice(0, 6).toUpperCase())} • ${fmt(o.createdAt)} • ${o.payment === "upi" ? "UPI" : "COD"}${o.utr ? " • UTR " + esc(o.utr) : ""}</p></div>`;
        }).join("");
      } else if (role === "seller") {
        const [o, p] = await Promise.all([list(query(collection(db, "orders"), where("shopId", "==", uid))), list(query(collection(db, "payouts"), where("shopId", "==", uid)))]);
        const due = o.filter((x) => x.status === "delivered" && !x.settled).reduce((a, x) => a + (+x.itemsTotal || 0), 0);
        h = `<div class="c"><div class="r"><b>Payout due</b><b>₹${due}</b></div></div>` + p.sort(byNew).map((x) => `<div class="c"><div class="r"><b>₹${esc(x.amount)}</b><span class="t">Payout received</span></div><p>${fmt(x.createdAt)} • ${(x.orderIds || []).length} order</p></div>`).join("");
      } else {
        const sal = await list(role === "delivery" ? query(collection(db, "salaries"), where("uid", "==", uid)) : collection(db, "salaries"));
        const pay = role === "admin" ? await list(collection(db, "payouts")) : [];
        const all = [...sal.map((x) => ({ d: x.paidAt, a: x.amount, n: (role === "admin" ? x.uid.slice(0, 6) + " • " : "") + x.month, t: role === "admin" ? "Salary paid" : "Salary received" })), ...pay.map((x) => ({ d: x.createdAt, a: x.amount, n: x.shopId.slice(0, 6), t: "Payout received" }))].sort((a, b) => (toD(b.d) || 0) - (toD(a.d) || 0));
        h = all.map((x) => `<div class="c"><div class="r"><b>₹${esc(x.a)}</b><span class="t">${x.t}</span></div><p>${esc(x.n)} • ${fmt(x.d)}</p></div>`).join("");
      }
      bd.innerHTML = h || `<p class="c">No payment records.</p>`;
    } catch (e) { bd.innerHTML = `<p class="c">Error: ${esc(e.code || e.message)}</p>`; }
  }

  async function delAcc() {
    if (role !== "customer") { alert("To delete this account, contact the Admin: officialmanoharbishnoi@gmail.com"); return; }
    if (!confirm("Your account will be deleted permanently. Are you sure?")) return;
    const pw = prompt("Enter your password to confirm");
    if (!pw) return;
    try {
      await reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, pw));
      await updateDoc(doc(db, "users", uid), { name: "Deleted user", phone: "", address: "", deleted: true });
      await deleteUser(auth.currentUser);
      location.href = "login.html";
    } catch (e) { alert(["auth/wrong-password", "auth/invalid-credential"].includes(e.code) ? "Incorrect password" : "Could not delete: " + (e.code || e.message)); }
  }
  async function ageGate() {
    let d;
    try { d = (await getDoc(doc(db, "users", uid))).data(); } catch (e) { return; }
    if (!d || d.dob || d.deleted) return;
    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:120;background:#000b;display:grid;place-items:center;padding:16px;font-family:system-ui,sans-serif";
    ov.innerHTML = `<div style="background:#fff;border-radius:18px;padding:20px;max-width:380px;width:100%;color:#14201a"><b style="font-size:18px">Confirm your age</b><p style="font-size:14px;margin:8px 0 12px;color:#5d6a63;line-height:1.5">To keep using FlashCart we need your exact date of birth. FlashCart is only for people aged 18 and above.</p><input id="agdob" type="date" style="width:100%;font:inherit;font-size:16px;padding:12px;border:1.5px solid #dde3de;border-radius:12px"><p id="agm" style="font-size:13px;font-weight:600;margin:8px 0;color:#c62828"></p><button id="agb" style="width:100%;border:0;border-radius:14px;padding:14px;font:700 15px system-ui,sans-serif;background:${accent};color:#fff;cursor:pointer">Confirm</button></div>`;
    document.body.append(ov);
    const msg = ov.querySelector("#agm");
    ov.querySelector("#agb").onclick = async () => {
      const p = parseDob(ov.querySelector("#agdob").value);
      if (!p.ok) { msg.textContent = p.msg; return; }
      if (p.age < 18) {
        try { await updateDoc(doc(db, "users", uid), { minor: true, name: "Removed (under 18)", phone: "", address: "", addresses: [] }); } catch (e) {}
        try { await deleteUser(auth.currentUser); } catch (e) {}
        try { await signOut(auth); } catch (e) {}
        alert("FlashCart is only for people aged 18 and above. Your account has been closed.");
        location.href = "login.html"; return;
      }
      const h = emailAgeCheck(auth.currentUser.email, p.y);
      if (h.block) { msg.textContent = h.block; return; }
      if (h.ask && window.confirm(h.ask)) { msg.textContent = "Your email suggests you are under 18. Please contact support."; return; }
      try { await updateDoc(doc(db, "users", uid), { dob: p.date }); ov.remove(); }
      catch (e) { msg.textContent = "Could not save. Please try again."; }
    };
  }
  ageGate();
  dr.querySelectorAll("[data-m]").forEach((b) => (b.onclick = async () => {
    const m = b.dataset.m; close();
    if (m === "p") profile();
    else if (m === "o") orders();
    else if (m === "y") payments();
    else if (m === "l") window.fcLangOpen && window.fcLangOpen();
    else if (m === "s") window.fcMuteToggle && window.fcMuteToggle();
    else if (m === "t") location.href = "../legal.html";
    else if (m === "d") delAcc();
    else if (m === "x") { await signOut(auth); location.href = "login.html"; }
  }));
}
