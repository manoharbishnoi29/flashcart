// PROTOTYPE DATA: ye sirf demo hai. Real data Firestore se aayega (shared/firebase.js).
export const DB={
 areas:[{pin:'110001',name:'Connaught Place',city:'Delhi',status:'GREEN',fee:30,min:99,eta:35},
  {pin:'110002',name:'Daryaganj',city:'Delhi',status:'GREEN',fee:40,min:149,eta:45},
  {pin:'110003',name:'Lodhi Road',city:'Delhi',status:'YELLOW',fee:35,min:99,eta:40},
  {pin:'400001',name:'Fort',city:'Mumbai',status:'RED',fee:0,min:0,eta:0}],
 shops:[{id:'s1',name:'Sharma Kirana',cat:'Grocery',pins:['110001','110002'],open:true,rating:4.5,status:'approved',plan:'Standard',expiry:'2027-01-15'},
  {id:'s2',name:'Fresh Bakery',cat:'Bakery',pins:['110001'],open:true,rating:4.2,status:'approved',plan:'Basic',expiry:'2026-12-30'},
  {id:'s3',name:'City Medicals',cat:'Medical Stores',pins:['110002'],open:true,rating:4.7,status:'pending',plan:'-',expiry:'-'}],
 products:[{id:'p1',shop:'s1',name:'Aata 5kg',price:240,disc:220,stock:20,on:true},
  {id:'p2',shop:'s1',name:'Amul Doodh 1L',price:68,disc:66,stock:50,on:true},
  {id:'p3',shop:'s2',name:'Brown Bread',price:45,disc:40,stock:15,on:true}],
 plans:[{n:'Basic',p:199},{n:'Standard',p:299},{n:'Premium',p:499}],
 orders:[],
 cats:['Grocery','Fruits & Vegetables','Dairy','Medical','Electronics','Mobile Accessories','Clothing','Footwear','Stationery','Beauty','Home Essentials','Bakery','Other']
};
export const $=(s,r=document)=>r.querySelector(s);
export const inr=n=>'₹'+n;
export const areaOf=p=>DB.areas.find(a=>a.pin===String(p).trim());
export function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.append(t)}t.textContent=m;t.hidden=false;setTimeout(()=>t.hidden=true,2500)}
export function head(title){
 document.documentElement.dataset.theme=localStorage.th||'light';
 const h=document.createElement('header');
 h.innerHTML=`<b>${title}</b><button class="alt" style="color:#fff;border-color:#fff" id="th">🌓</button>`;
 document.body.prepend(h);
 $('#th').onclick=()=>{const d=document.documentElement;d.dataset.theme=localStorage.th=d.dataset.theme=='dark'?'light':'dark'};
 const f=document.createElement('footer');
 f.innerHTML='FlashCart • Your Local Shops, Just a Tap Away.<br>Grievance Officer: (naam, email, phone yahan daalo) • <a href="#">Terms</a> • <a href="#">Privacy</a> • <a href="#">Refund Policy</a><br>⚠ Prototype: payments, GPS, notifications abhi demo hain.';
 document.body.append(f);
}
export function nav(tabs){
 const n=document.createElement('nav');
 n.innerHTML=tabs.map(([i,l])=>`<button data-t="${i}">${l}</button>`).join('');
 document.body.append(n);
 const go=i=>{document.querySelectorAll('section').forEach(s=>s.hidden=s.id!=i);n.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t==i))};
 n.onclick=e=>e.target.dataset.t&&go(e.target.dataset.t);go(tabs[0][0]);return go;
}
export const tag=s=>`<span class="tag ${s}">${s}</span>`;
