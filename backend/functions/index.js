const {onCall,HttpsError}=require('firebase-functions/v2/https');
const admin=require('firebase-admin');const {randomInt}=require('crypto');admin.initializeApp();
const db=admin.firestore(),FV=admin.firestore.FieldValue,opt={region:'asia-south1'};
const bad=(c,m)=>{throw new HttpsError(c,m)};

// Order: area, shop, subscription, price, stock sab SERVER par check hota hai. Client par bharosa nahi.
exports.placeOrder=onCall(opt,async({auth,data})=>{
 if(!auth)bad('unauthenticated','Login karo');
 const {shopId,items,pin,address,payMethod}=data||{};
 if(typeof shopId!=='string'||!Array.isArray(items)||!items.length||items.length>50||!/^\d{6}$/.test(pin)||typeof address!=='string'||address.length<8||address.length>300)bad('invalid-argument','Request sahi nahi hai');
 if(items.some(i=>typeof i.id!=='string'||!Number.isInteger(i.qty)||i.qty<1||i.qty>20)||new Set(items.map(i=>i.id)).size!==items.length)bad('invalid-argument','Items sahi nahi hain');
 const [aS,sS,cS]=await Promise.all([db.doc('areas/'+pin).get(),db.doc('shops/'+shopId).get(),db.doc('settings/global').get()]);
 const area=aS.data(),shop=sS.data(),cfg=cS.data()||{};
 if(!area||area.status!=='GREEN')bad('failed-precondition','Is area mein delivery available nahi hai');
 if(!shop||shop.status!=='approved'||!shop.open||!(shop.servicePins||[]).includes(pin))bad('failed-precondition','Ye shop is area ko serve nahi karti');
 if(!shop.subExpiry||shop.subExpiry.toDate()<new Date())bad('failed-precondition','Shop abhi band hai');
 if(payMethod!=='COD')bad('failed-precondition','Abhi sirf Cash on Delivery chalu hai (online payment jodna baaki hai)');
 if(!cfg.codEnabled)bad('failed-precondition','Cash on Delivery abhi band hai');
 const oref=db.collection('orders').doc();
 return db.runTransaction(async t=>{
  const refs=items.map(i=>db.doc('products/'+i.id)),snaps=await t.getAll(...refs);
  let sub=0;const lines=[];
  snaps.forEach((s,k)=>{const p=s.data(),q=items[k].qty;
   if(!p||p.shopId!==shopId||!p.enabled||p.stock<q)bad('failed-precondition','Koi product available nahi hai');
   sub+=p.discPrice*q;lines.push({id:s.id,name:p.name,qty:q,price:p.discPrice});});
  if(sub<area.minOrder)bad('failed-precondition','Minimum order ₹'+area.minOrder);
  const fee=(cfg.freeAbove&&sub>=cfg.freeAbove)?0:area.fee;
  snaps.forEach((s,k)=>t.update(refs[k],{stock:FV.increment(-items[k].qty)}));
  t.set(oref,{customerId:auth.uid,shopId,shopName:shop.name,shopAddress:shop.address,pin,address,lines,subtotal:sub,deliveryFee:fee,total:sub+fee,payMethod,status:'PLACED',createdAt:FV.serverTimestamp()});
  t.set(db.doc('orderSecrets/'+oref.id),{customerId:auth.uid,otp:String(randomInt(100000,1000000))}); // OTP alag doc mein, delivery boy ko nahi dikhta
  return {orderId:oref.id,total:sub+fee};
 });
});

// Order status: seller / delivery / customer apna kaam yahin se karte hain (client seedha orders nahi badal sakta)
exports.setStatus=onCall(opt,async({auth,data})=>{
 if(!auth)bad('unauthenticated','Login karo');
 const role=auth.token.role||'customer',{orderId,action,reason,otp}=data||{};
 if(typeof orderId!=='string'||typeof action!=='string')bad('invalid-argument','Request sahi nahi hai');
 const ref=db.doc('orders/'+orderId);
 return db.runTransaction(async t=>{
  const s=await t.get(ref);if(!s.exists)bad('not-found','Order nahi mila');const o=s.data();
  const sec=action==='deliver'?await t.get(db.doc('orderSecrets/'+orderId)):null;
  const cfg=action==='deliver'?((await t.get(db.doc('settings/global'))).data()||{}):{};
  const to=(status,x={})=>t.update(ref,{status,...x,updatedAt:FV.serverTimestamp()});
  const restore=()=>o.lines.forEach(l=>t.update(db.doc('products/'+l.id),{stock:FV.increment(l.qty)}));
  if(role==='seller'&&o.shopId===auth.uid){
   if(action==='accept'&&o.status==='PLACED')to('ACCEPTED');
   else if(action==='reject'&&o.status==='PLACED'){restore();to('REJECTED',{reason:String(reason||'').slice(0,200)})}
   else if(action==='ready'&&o.status==='ACCEPTED')to('READY');
   else bad('failed-precondition','Ye action abhi allowed nahi');
  }else if(role==='delivery'){
   if(action==='accept'&&o.status==='READY'&&!o.deliveryId)to('ASSIGNED',{deliveryId:auth.uid});
   else if(o.deliveryId===auth.uid&&action==='pickup'&&o.status==='ASSIGNED')to('PICKED');
   else if(o.deliveryId===auth.uid&&action==='deliver'&&o.status==='PICKED'){
    if(!sec.exists||String(otp)!==sec.data().otp)bad('permission-denied','OTP galat hai');
    to('DELIVERED',{partnerPay:cfg.deliveryPay||30});
   }else bad('failed-precondition','Ye action abhi allowed nahi');
  }else if(role==='customer'&&o.customerId===auth.uid&&action==='cancel'&&o.status==='PLACED'){restore();to('CANCELLED')}
  else bad('permission-denied','Allowed nahi');
  return {ok:true};
 });
});

exports.approveApplication=onCall(opt,async({auth,data})=>{
 if(!auth||auth.token.role!=='admin')bad('permission-denied','Sirf admin');
 if(typeof data?.id!=='string')bad('invalid-argument','id chahiye');
 const ref=db.doc('applications/'+data.id),a=(await ref.get()).data();
 if(!a||a.status!=='pending'||!['seller','delivery'].includes(a.type))bad('failed-precondition','Application sahi nahi hai');
 await admin.auth().setCustomUserClaims(a.userId,{role:a.type});
 await ref.update({status:'approved'});return {ok:true};
});
