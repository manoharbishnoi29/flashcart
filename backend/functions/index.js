const {onCall,HttpsError}=require('firebase-functions/v2/https');
const admin=require('firebase-admin');admin.initializeApp();
const db=admin.firestore(),opt={region:'asia-south1'};

// Order: area, shop, price, stock sab SERVER par verify hota hai (client par bharosa nahi).
exports.placeOrder=onCall(opt,async({auth,data})=>{
 if(!auth)throw new HttpsError('unauthenticated','Login karo');
 const {shopId,items,pin,address,payMethod}=data;
 if(!Array.isArray(items)||!items.length||!/^\d{6}$/.test(pin))throw new HttpsError('invalid-argument','Bad request');
 const area=(await db.doc('areas/'+pin).get()).data();
 if(!area||area.status!=='GREEN')throw new HttpsError('failed-precondition','Is area mein delivery available nahi');
 const shop=(await db.doc('shops/'+shopId).get()).data();
 if(!shop||shop.status!=='approved'||!shop.open||!(shop.servicePins||[]).includes(pin))throw new HttpsError('failed-precondition','Shop is area ko serve nahi karti');
 if(!shop.subExpiry||shop.subExpiry.toDate()<new Date())throw new HttpsError('failed-precondition','Shop subscription inactive');
 const cfg=(await db.doc('settings/global').get()).data()||{};
 if(payMethod==='COD'&&!cfg.codEnabled)throw new HttpsError('failed-precondition','COD band hai');
 let sub=0;const lines=[];
 for(const i of items){
  const p=(await db.doc('products/'+i.id).get()).data();
  if(!p||p.shopId!==shopId||!p.enabled||!(i.qty>=1)||p.stock<i.qty)throw new HttpsError('failed-precondition','Product unavailable');
  sub+=p.discPrice*i.qty;lines.push({id:i.id,name:p.name,qty:i.qty,price:p.discPrice});}
 if(sub<area.minOrder)throw new HttpsError('failed-precondition','Minimum order '+area.minOrder);
 const fee=(cfg.freeAbove&&sub>=cfg.freeAbove)?0:area.fee;
 const ref=db.collection('orders').doc();
 await ref.set({customerId:auth.uid,shopId,pin,address,lines,subtotal:sub,deliveryFee:fee,total:sub+fee,payMethod,
  status:'PLACED',otp:String(Math.floor(1000+Math.random()*9000)),createdAt:admin.firestore.FieldValue.serverTimestamp()});
 // TODO: Razorpay order create + webhook signature verify, stock decrement (transaction), FCM notification.
 return {orderId:ref.id,total:sub+fee};
});

// Admin KYC approve -> role claim set (frontend role kabhi set nahi kar sakta)
exports.approveApplication=onCall(opt,async({auth,data})=>{
 if(!auth||auth.token.role!=='admin')throw new HttpsError('permission-denied','Admin only');
 const a=(await db.doc('applications/'+data.id).get()).data();
 await admin.auth().setCustomUserClaims(a.userId,{role:a.type}); // 'seller' | 'delivery'
 await db.doc('applications/'+data.id).update({status:'approved'});
 return {ok:true};
});
// Pehla admin: Admin SDK script se ek baar setCustomUserClaims(uid,{role:'admin'}) chalao.
