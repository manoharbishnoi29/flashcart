# FlashCart: setup (GitHub + Firebase)
1. Firebase Console: project banao > Authentication on > Firestore (asia-south1) > Storage > Functions (Blaze plan chahiye).
2. `shared/firebase.js` mein apna web config paste karo.
3. `npm i -g firebase-tools` > `firebase login` > `firebase deploy --only firestore:rules,functions`
4. Firebase Console > Authentication > Sign-in method mein **Email/Password** ON karo.
5. Apne email se `login.html` par account banao. Phir apne computer par `cd backend && npm i firebase-admin && node make-admin.js apna@email.com` (serviceAccount.json GitHub par mat daalna). Ye hi admin banane ka akela tareeka hai.
5b. Seller/Delivery signup karte hain to admin panel ke "Requests" tab mein Approve karna padta hai; uske baad unka panel khulta hai.
5. GitHub par saari files upload karo > Settings > Pages > main branch. Firebase Auth > Authorized domains mein `username.github.io` add karo.
6. Abhi frontend demo data (shared/app.js) use karta hai. Real Firestore/Auth/payment/FCM/GPS jodna baaki hai; tab tak inhe "working" mat bolna.

## India compliance checklist (CA/vakeel se confirm karo)
- Consumer Protection (E-Commerce) Rules 2020: seller details, grievance officer (naam+contact), price + delivery charge payment se pehle clear, return/refund policy, country of origin.
- DPDP Act 2023: data lene se pehle consent + privacy policy, sirf zaroori data, delete request ka option.
- FSSAI licence (khana/dairy/bakery), Drug licence (medicine; prescription wali dawai bina valid prescription ke nahi), GST jahan lagu ho.
- Payments: RBI-authorised gateway (Razorpay/Cashfree/PayU); card/UPI PIN kabhi store mat karo; server par signature verify.
- Terms, Privacy, Refund pages aur GST invoice. Marketplace TCS/TDS rules CA se check karo.

## Firebase se connect (pehli baar)
1. `shared/firebase.js` mein config paste karo. Authentication mein Email/Password ON.
2. Firestore database banao (region asia-south1). `firebase deploy --only firestore:rules,functions`
3. Apna account banao, `node backend/make-admin.js email` se admin bano, logout/login.
4. Admin > Areas mein PIN add karo (GREEN). Admin > Plans mein "Cash on Delivery chalu" tick karke Settings save karo.
5. Seller signup > admin Requests mein Approve > seller dobara login > "Shop" tab mein shop register > admin Shops mein Approve (PIN + plan).
6. Seller products daale > customer us PIN se order kare. Online payment abhi nahi, sirf COD.
