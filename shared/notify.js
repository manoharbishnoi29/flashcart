import { db } from "./firebase.js";
import { collection, query, where, onSnapshot, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const T = (s) => (window.fcTx ? window.fcTx(s) : s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const muted = () => { try { return localStorage.getItem("fc_mute") === "1"; } catch (e) { return false; } };
let ctx, started = false, selfCancel = 0;

const audio = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } return ctx; };
["pointerdown", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, () => { const c = audio(); if (c && c.state === "suspended") c.resume(); }, { passive: true }));
document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('[data-s="cancelled"]')) selfCancel = Date.now(); }, true);

function tone(f, t, d, v, ty) {
  const c = ctx, o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
  o.type = ty || "sine"; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v || 0.25, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + d + 0.05);
}
const SND = {
  info: () => { tone(880, 0, 0.25); tone(1175, 0.18, 0.4); },
  order: () => { for (let i = 0; i < 3; i++) { tone(784, i * 0.9, 0.25, 0.3, "triangle"); tone(1047, i * 0.9 + 0.22, 0.25, 0.3, "triangle"); tone(1319, i * 0.9 + 0.44, 0.4, 0.3, "triangle"); } },
  alert: () => { for (let i = 0; i < 2; i++) { tone(660, i * 0.6, 0.2, 0.25, "square"); tone(880, i * 0.6 + 0.2, 0.3, 0.25, "square"); } }
};
function play(k) {
  if (muted()) return;
  const c = audio(); if (!c) return;
  const go = () => SND[k]();
  if (c.state === "suspended") c.resume().then(go).catch(() => {}); else go();
  try { navigator.vibrate && navigator.vibrate(k === "order" ? [300, 150, 300, 150, 300] : [200, 100, 200]); } catch (e) {}
}

async function sys(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted" || !document.hidden || !("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register(new URL("../sw.js", import.meta.url));
    const r = await navigator.serviceWorker.ready;
    r.showNotification(title, { body, icon: new URL("icon-192.png", import.meta.url).href, vibrate: [200, 100, 200], tag: "fc" + Date.now() });
  } catch (e) {}
}
function banner(t, b) {
  const d = document.createElement("div");
  d.style.cssText = "position:fixed;top:10px;left:10px;right:10px;z-index:100;background:#14201a;color:#fff;border-radius:14px;padding:12px 16px;font:600 14px system-ui,sans-serif;box-shadow:0 6px 24px #0006;cursor:pointer;max-width:520px;margin:0 auto";
  d.innerHTML = `<b>🔔 ${esc(t)}</b>${b ? `<div style="font-weight:400;font-size:13px;margin-top:2px">${esc(b)}</div>` : ""}`;
  d.onclick = () => d.remove(); document.body.append(d); setTimeout(() => d.remove(), 6500);
}
function ping(title, body, kind) { const t = T(title); play(kind || "info"); banner(t, body); sys(t, body); }

window.fcMuteToggle = () => {
  const m = !muted();
  try { localStorage.setItem("fc_mute", m ? "1" : "0"); } catch (e) {}
  banner(T(m ? "Sound band kar diya" : "Sound chalu kar diya"), "");
  if (!m) play("info");
};

function ask() {
  if (!("Notification" in window) || Notification.permission !== "default") return;
  const b = document.createElement("button");
  b.textContent = "🔔 Notification chalu karo";
  b.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:150px;z-index:99;background:#fff;color:#14201a;border:0;border-radius:99px;padding:10px 18px;font:700 13px system-ui,sans-serif;box-shadow:0 4px 18px #0005";
  b.onclick = async () => { b.remove(); try { await Notification.requestPermission(); } catch (e) {} audio(); play("info"); };
  document.body.append(b);
}

function watch(q, fn) {
  let first = true; const last = new Map();
  onSnapshot(q, (s) => {
    s.docChanges().forEach((c) => {
      const d = { id: c.doc.id, ...c.doc.data() }, p = last.get(d.id);
      last.set(d.id, d);
      if (!first) fn(c.type, d, p);
    });
    first = false;
    window.dispatchEvent(new Event("fc:orders"));
  }, (e) => console.warn("notify", e.code));
}
const O = (...w) => query(collection(db, "orders"), ...w);

export function initNotify({ role, uid }) {
  if (started) return; started = true;
  ask();
  if (role === "delivery") {
    watch(O(where("status", "==", "ready")), (t, d) => { if (t === "added" && !d.deliveryId) ping("Naya order ready hai!", d.shopName + " → " + (d.area || d.address || ""), "order"); });
  } else if (role === "seller") {
    watch(O(where("shopId", "==", uid)), (t, d, p) => {
      if (t === "added" && d.status === "placed") ping("Naya order aaya!", (d.customerName || "") + " • ₹" + d.itemsTotal, "order");
      else if (t === "modified" && p) {
        if (d.status === "cancelled" && p.status === "placed" && Date.now() - selfCancel > 6000) ping("Customer ne order cancel kar diya", d.customerName || "", "alert");
        else if (d.payStatus === "claimed" && p.payStatus !== "claimed") ping("Customer ne online payment kiya", (d.customerName || "") + " • ₹" + d.total, "info");
      }
    });
  } else if (role === "customer") {
    const CM = { accepted: ["Dukaan ne aapka order accept kar liya", "info"], ready: ["Aapka order pack ho gaya", "info"], picked: ["Delivery boy order le kar nikal gaya", "order"], delivered: ["Aapka order deliver ho gaya", "info"] };
    watch(O(where("customerId", "==", uid)), (t, d, p) => {
      if (t !== "modified" || !p) return;
      if (d.status !== p.status && CM[d.status]) ping(CM[d.status][0], d.shopName || "", CM[d.status][1]);
      if (d.payStatus !== p.payStatus && d.payStatus === "paid") ping("Payment mil gaya", "₹" + d.total, "info");
      if (d.payStatus !== p.payStatus && d.payStatus === "failed") ping("Payment nahi mila, customer care se baat karo", d.shopName || "", "alert");
    });
  } else if (role === "admin") {
    watch(query(collection(db, "shops"), where("status", "==", "pending")), (t, d) => { if (t === "added") ping("Nayi dukaan approval ke liye aayi", d.shopName || "", "alert"); });
    watch(query(collection(db, "salaryRequests"), where("status", "==", "pending")), (t, d) => { if (t === "added") ping("Salary ki request aayi", (d.name || "") + " • ₹" + d.amount, "alert"); });
    watch(O(where("payStatus", "==", "claimed")), (t, d) => { if (t === "added") ping("Online payment verify karo", "₹" + d.total + " • UTR " + (d.utr || ""), "alert"); });
    watch(O(where("status", "==", "placed")), (t, d) => { if (t === "added") ping("Naya order aaya!", (d.shopName || "") + " • ₹" + d.total, "info"); });
    const k = "fc_exp_" + new Date().toISOString().slice(0, 10);
    let done = false; try { done = !!localStorage.getItem(k); } catch (e) {}
    if (!done) getDocs(query(collection(db, "shops"), where("status", "==", "approved"))).then((s) => {
      const n = s.docs.filter((x) => { const e = x.data().planEnds; return e && (e.toDate ? e.toDate() : new Date(e)) < Date.now() + 3 * 864e5; }).length;
      if (n) { ping("Dukaanon ka plan khatam ho gaya ya hone wala hai", n + " dukaan", "alert"); try { localStorage.setItem(k, "1"); } catch (e) {} }
    }).catch(() => {});
  }
}
