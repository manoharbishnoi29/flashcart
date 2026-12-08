import {auth,db} from './firebase.js';
import {signInWithEmailAndPassword,createUserWithEmailAndPassword,onAuthStateChanged,signOut,sendPasswordResetEmail} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {doc,setDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Role sirf Firebase "custom claim" se aata hai (backend set karta hai). Claim nahi = customer.
export const roleOf=async u=>(await u.getIdTokenResult(true)).claims.role||'customer';
export const login=(e,p)=>signInWithEmailAndPassword(auth,e,p);
export const reset=e=>sendPasswordResetEmail(auth,e);
export const logout=()=>signOut(auth).then(()=>location.replace(new URL('../login.html',location.href)));

// Signup: koi bhi admin nahi ban sakta. Seller/Delivery sirf "application" bhejte hain; admin approve kare tab role milta hai.
export async function signup(name,email,pass,want){
 const {user}=await createUserWithEmailAndPassword(auth,email,pass);
 await setDoc(doc(db,'users',user.uid),{name,email,createdAt:serverTimestamp()});
 if(want==='seller'||want==='delivery')
  await setDoc(doc(db,'applications',user.uid),{userId:user.uid,type:want,name,email,status:'pending',createdAt:serverTimestamp()});
 return user;
}

// Har panel ke upar chalta hai. Galat role = page khulta hi nahi.
// NOTE: ye sirf UX guard hai. Asli security firestore.rules + Cloud Functions se aati hai.
export function guard(need){return new Promise(res=>onAuthStateChanged(auth,async u=>{
 if(!u){location.replace(new URL('../login.html',location.href));return}
 const r=await roleOf(u);
 document.body.hidden=false;
 if(r!==need){document.body.innerHTML=`<main><div class="card">⛔ Is panel ka access aapke account ko nahi hai (aapka role: ${r}).<br><br><a class="btn" href="../login.html">Login page</a> <button id="lo" class="alt">Logout</button></div></main>`;document.getElementById('lo').onclick=logout;return}
 res(u)}))}

export function addLogout(){const b=document.createElement('button');b.className='alt';b.style.cssText='color:#fff;border-color:#fff';b.textContent='Logout';b.onclick=logout;document.querySelector('header').append(b)}
