import { db } from "./firebase.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function loadLeaflet() {
  if (window.L) return window.L;
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  document.head.append(css);
  await new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.onload = ok; s.onerror = no;
    document.head.append(s);
  });
  return window.L;
}

const LABEL = { placed: "Order mil gaya", accepted: "Dukaan ne accept kiya", ready: "Packing ho gayi", picked: "Raste mein hai", delivered: "Deliver ho gaya", cancelled: "Cancel" };

export async function openTrack(orderId) {
  let L;
  try { L = await loadLeaflet(); } catch (e) { alert("Map load nahi hua. Internet check karo."); return; }
  const ov = document.createElement("div");
  ov.style.cssText = "position:fixed;inset:0;z-index:50;background:#fff;display:flex;flex-direction:column;font-family:system-ui,sans-serif";
  ov.innerHTML = `<div style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:16px"><span>Order track</span><button id="tc" style="border:0;background:#eee;border-radius:10px;padding:8px 14px;font:inherit">Band karo</button></div><div id="tm" style="flex:1"></div><div id="ti" style="padding:12px 16px;font-size:14px;line-height:1.6;white-space:pre-line"></div>`;
  document.body.append(ov);
  const map = L.map(ov.querySelector("#tm")).setView([22.5, 79], 5);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(map);
  setTimeout(() => map.invalidateSize(), 250);
  const mk = (e) => L.divIcon({ html: `<div style="font-size:30px;line-height:30px">${e}</div>`, className: "", iconSize: [30, 30], iconAnchor: [15, 15] });
  const m = {}; let fitted = false, hadRider = false;
  const put = (k, lat, lng, e) => { if (lat == null) return; if (m[k]) m[k].setLatLng([lat, lng]); else m[k] = L.marker([lat, lng], { icon: mk(e) }).addTo(map); };
  const un = onSnapshot(doc(db, "orders", orderId), (s) => {
    const o = s.data(); if (!o) return;
    put("c", o.lat, o.lng, "🏠"); put("s", o.shopLat, o.shopLng, "🏪"); put("r", o.riderLat, o.riderLng, "🛵");
    if (!fitted || (o.riderLat != null && !hadRider)) {
      const pts = Object.values(m).map((x) => x.getLatLng());
      if (pts.length) { map.fitBounds(L.latLngBounds(pts).pad(0.3), { maxZoom: 17 }); fitted = true; hadRider = o.riderLat != null; }
    }
    const ago = o.riderAt && o.riderAt.toDate ? Math.round((Date.now() - o.riderAt.toDate()) / 1000) : null;
    ov.querySelector("#ti").textContent = (LABEL[o.status] || o.status) + "\n" +
      (o.riderLat != null && o.status === "picked" ? "🛵 " + (o.riderName || "Delivery boy") + (ago != null ? " (" + ago + " sec pehle ki location)" : "") : "Delivery boy abhi raste mein nahi hai") +
      "\n🏠 " + (o.address || "") + "\n🏠 = customer, 🏪 = dukaan, 🛵 = delivery boy";
  });
  ov.querySelector("#tc").onclick = () => { un(); map.remove(); ov.remove(); };
}
