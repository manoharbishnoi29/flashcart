import {db,auth,call} from './firebase.js';
import * as F from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
export const {collection,doc,getDocs,getDoc,setDoc,addDoc,updateDoc,deleteDoc,query,where,onSnapshot,serverTimestamp,Timestamp}=F;
export {db,auth,call};
export const list=async(c,...w)=>(await getDocs(w.length?query(collection(db,c),...w):collection(db,c))).docs.map(d=>({id:d.id,...d.data()}));
export const watch=(c,w,cb)=>onSnapshot(query(collection(db,c),...w),s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),e=>console.error(c,e.code));
export const act=(orderId,action,extra={})=>call('setStatus')({orderId,action,...extra});
// User ka likha text innerHTML mein jaane se pehle hamesha esc() se guzaro (XSS se bachav)
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const when=o=>o.createdAt?.seconds||0;
