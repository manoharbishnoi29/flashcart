// FlashCart language system: Hinglish (original), Hindi, English, Gujarati, Marwadi
// Rows: Hinglish text | English | Hindi | Gujarati | Marwadi (blank = Hindi use hoga)
const RAW = `
Dukaanein|Shops|दुकानें|દુકાનો|दुकानां
Cart|Cart|कार्ट|કાર્ટ
Mere orders|My orders|मेरे ऑर्डर|મારા ઓર્ડર|म्हारा ऑर्डर
Orders|Orders|ऑर्डर|ઓર્ડર
Dukaan|Shop|दुकान|દુકાન
Customer|Customer|ग्राहक|ગ્રાહક
Delivery|Delivery|डिलीवरी|ડિલિવરી
Settings|Settings|सेटिंग|સેટિંગ
Home|Home|होम|હોમ
Logout|Logout|लॉगआउट|લૉગઆઉટ
Naye orders|New orders|नए ऑर्डर|નવા ઓર્ડર|नूंवा ऑर्डर
Meri deliveries|My deliveries|मेरी डिलीवरी|મારી ડિલિવરી|म्हारी डिलीवरी
Ho gayi|Done|पूरी हुईं|પૂર્ણ થઈ|हुय गी
Products|Products|प्रोडक्ट|પ્રોડક્ટ
Meri dukaan|My shop|मेरी दुकान|મારી દુકાન|म्हारी दुकान
Loading...|Loading...|लोड हो रहा है...|લોડ થઈ રહ્યું છે...|लोड व्हे रियो है...
Dashboard|Dashboard|डैशबोर्ड|ડેશબોર્ડ
Login karo|Log in|लॉगिन करो|લૉગિન કરો
Account banao|Create account|अकाउंट बनाओ|એકાઉન્ટ બનાવો|अकाउंट बणाओ
Register karo|Register|रजिस्टर करो|રજિસ્ટર કરો
Email|Email|ईमेल|ઇમેઇલ
Password|Password|पासवर्ड|પાસવર્ડ
Password dobara|Confirm password|पासवर्ड दोबारा|પાસવર્ડ ફરીથી
Poora naam|Full name|पूरा नाम|પૂરું નામ
Mobile number|Mobile number|मोबाइल नंबर|મોબાઇલ નંબર
Show|Show|दिखाओ|બતાવો
Hide|Hide|छुपाओ|છુપાવો
Please wait...|Please wait...|कृपया रुकें...|કૃપા કરીને રાહ જુઓ...|थोड़ो रुको...
Wapas aaye, swagat hai|Welcome back|वापस आए, स्वागत है|પાછા આવ્યા, સ્વાગત છે|पाछा आया, पधारो सा
Apna account banao|Create your account|अपना अकाउंट बनाओ|તમારું એકાઉન્ટ બનાવો|थारो अकाउंट बणाओ
Dukaan register karo|Register your shop|दुकान रजिस्टर करो|દુકાન રજિસ્ટર કરો
Delivery partner login|Delivery partner login|डिलीवरी पार्टनर लॉगिन|ડિલિવરી પાર્ટનર લૉગિન
Admin login|Admin login|एडमिन लॉगिन|એડમિન લૉગિન
Dukaan panel mein login|Shop panel login|दुकान पैनल में लॉगिन|દુકાન પેનલમાં લૉગિન
Naye ho?|New here?|नए हो?|નવા છો?|नूंवा हो?
Pehle se account hai?|Already have an account?|पहले से अकाउंट है?|પહેલેથી એકાઉન્ટ છે?
Nayi dukaan?|New shop?|नई दुकान?|નવી દુકાન?
Pehle se registered?|Already registered?|पहले से रजिस्टर्ड?|પહેલેથી રજિસ્ટર્ડ?
Doosra panel chuno|Choose another panel|दूसरा पैनल चुनो|બીજું પેનલ પસંદ કરો
Dukaan ka saamaan, minutes mein aapke darwaze par.|Shop items at your door in minutes.|दुकान का सामान, मिनटों में आपके दरवाज़े पर।|દુકાનનો સામાન, મિનિટોમાં તમારા દરવાજે.|दुकान रो सामान, मिनटां में थारै दरवाजै माथै।
Apni dukaan online lao, delivery hum sambhalenge.|Take your shop online, we handle delivery.|अपनी दुकान ऑनलाइन लाओ, डिलीवरी हम संभालेंगे।|તમારી દુકાન ઓનલાઇન લાવો, ડિલિવરી અમે સંભાળીશું.
Order uthao, samay par pahunchao.|Pick up orders, deliver on time.|ऑर्डर उठाओ, समय पर पहुँचाओ।|ઓર્ડર ઉપાડો, સમયસર પહોંચાડો.
Poora FlashCart ek jagah se control karo.|Control all of FlashCart from one place.|पूरा FlashCart एक जगह से कंट्रोल करो।|આખું FlashCart એક જગ્યાએથી કંટ્રોલ કરો.
Login karke apni pasand ki dukaan se order karo.|Log in and order from your favourite shop.|लॉगिन करके अपनी पसंद की दुकान से ऑर्डर करो।|લૉગિન કરીને તમારી પસંદની દુકાનથી ઓર્ડર કરો.
Apne shehar ki dukaanon se order karna shuru karo.|Start ordering from shops in your city.|अपने शहर की दुकानों से ऑर्डर करना शुरू करो।|તમારા શહેરની દુકાનોથી ઓર્ડર કરવાનું શરૂ કરો.
Apne orders aur products yahan manage karo.|Manage your orders and products here.|अपने ऑर्डर और प्रोडक्ट यहाँ मैनेज करो।|તમારા ઓર્ડર અને પ્રોડક્ટ અહીં મેનેજ કરો.
Aapka account Admin ne banaya hai. Wahi email aur password use karo.|Your account was created by Admin. Use the same email and password.|आपका अकाउंट एडमिन ने बनाया है। वही ईमेल और पासवर्ड इस्तेमाल करो।|તમારું એકાઉન્ટ એડમિને બનાવ્યું છે. એ જ ઇમેઇલ અને પાસવર્ડ વાપરો.
Sirf authorised admin ke liye.|For authorised admin only.|सिर्फ़ अधिकृत एडमिन के लिए।|ફક્ત અધિકૃત એડમિન માટે.
Ye panel sirf Admin ke liye hai.|This panel is for Admin only.|यह पैनल सिर्फ़ एडमिन के लिए है।|આ પેનલ ફક્ત એડમિન માટે છે.
Account chahiye? Admin se sampark karo.|Need an account? Contact Admin.|अकाउंट चाहिए? एडमिन से संपर्क करो।|એકાઉન્ટ જોઈએ છે? એડમિનનો સંપર્ક કરો.
Aap kaun ho?|Who are you?|आप कौन हो?|તમે કોણ છો?|थे कुण हो?
Apna panel chuno aur aage badho.|Choose your panel and continue.|अपना पैनल चुनो और आगे बढ़ो।|તમારું પેનલ પસંદ કરો અને આગળ વધો.
Dukaandar|Shopkeeper|दुकानदार|દુકાનદાર
Delivery partner|Delivery partner|डिलीवरी पार्टनर|ડિલિવરી પાર્ટનર
Admin|Admin|एडमिन|એડમિન
Saamaan order karo|Order items|सामान ऑर्डर करो|સામાન ઓર્ડર કરો
Apni dukaan manage karo|Manage your shop|अपनी दुकान मैनेज करो|તમારી દુકાન મેનેજ કરો
Deliveries lo aur pahunchao|Take and complete deliveries|डिलीवरी लो और पहुँचाओ|ડિલિવરી લો અને પહોંચાડો
Poora control|Full control|पूरा कंट्रोल|સંપૂર્ણ કંટ્રોલ
Terms, Privacy & Policies|Terms, Privacy & Policies|नियम, प्राइवेसी और पॉलिसी|નિયમો, પ્રાઇવસી અને પોલિસી
placed|Placed|ऑर्डर मिला|ઓર્ડર મળ્યો
accepted|Accepted|स्वीकार|સ્વીકાર્યો
ready|Ready|तैयार|તૈયાર
picked|On the way|रास्ते में|રસ્તામાં
delivered|Delivered|डिलीवर हुआ|ડિલિવર થયો
cancelled|Cancelled|रद्द|રદ
approved|Approved|मंज़ूर|મંજૂર
pending|Pending|बाकी|બાકી
rejected|Rejected|अस्वीकृत|નામંજૂર
blocked|Blocked|ब्लॉक|બ્લૉક
active|Active|चालू|ચાલુ
Order mil gaya|Order received|ऑर्डर मिल गया|ઓર્ડર મળી ગયો|ऑर्डर मिल ग्यो
Dukaan ne accept kiya|Shop accepted|दुकान ने स्वीकार किया|દુકાને સ્વીકાર્યો
Packing ho gayi|Packed|पैकिंग हो गई|પૅકિંગ થઈ ગયું
Raste mein hai|On the way|रास्ते में है|રસ્તામાં છે|रस्तै में है
Deliver ho gaya|Delivered|डिलीवर हो गया|ડિલિવર થઈ ગયું
Cancel|Cancel|रद्द करो|રદ કરો
Aapke paas ki dukaanein|Shops near you|आपके पास की दुकानें|તમારી નજીકની દુકાનો|थारै नेड़ै री दुकानां
ADD|ADD|जोड़ें|ઉમેરો
Saamaan ka total|Items total|सामान का कुल|સામાનનો કુલ
Delivery charge|Delivery charge|डिलीवरी चार्ज|ડિલિવરી ચાર્જ
Kul dena hai|Total to pay|कुल देना है|કુલ ચૂકવવાના
Order karo|Place order|ऑर्डर करो|ઓર્ડર કરો
Cart khaali hai. Kisi dukaan se saamaan chuno.|Your cart is empty. Pick items from a shop.|कार्ट खाली है। किसी दुकान से सामान चुनो।|કાર્ટ ખાલી છે. કોઈ દુકાનમાંથી સામાન પસંદ કરો.
Order cancel karo|Cancel order|ऑर्डर रद्द करो|ઓર્ડર રદ કરો
Live track karo|Track live|लाइव ट्रैक करो|લાઇવ ટ્રૅક કરો
Payment ka tareeka|Payment method|भुगतान का तरीका|ચુકવણીની રીત
Cash on delivery|Cash on delivery|कैश ऑन डिलीवरी|કૅશ ઓન ડિલિવરી
Ghar number / landmark|House no. / landmark|घर नंबर / लैंडमार्क|ઘર નંબર / લૅન્ડમાર્ક
Aapka area|Your area|आपका एरिया|તમારો વિસ્તાર
Area chuno|Choose area|एरिया चुनो|વિસ્તાર પસંદ કરો
Abhi tak koi order nahi diya.|You haven't placed any order yet.|अभी तक कोई ऑर्डर नहीं दिया।|હજી સુધી કોઈ ઓર્ડર આપ્યો નથી.
Saari dukaanein|All shops|सारी दुकानें|બધી દુકાનો
Meri abhi ki location lo (GPS)|Use my current location (GPS)|मेरी अभी की लोकेशन लो (GPS)|મારું હાલનું લોકેશન લો (GPS)
Delivery location (map par pin lagao) *|Delivery location (drop a pin on the map) *|डिलीवरी लोकेशन (मैप पर पिन लगाओ) *|ડિલિવરી લોકેશન (નકશા પર પિન મૂકો) *
Order accept karo|Accept order|ऑर्डर स्वीकार करो|ઓર્ડર સ્વીકારો
Packing ho gayi (ready)|Packed (ready)|पैकिंग हो गई (तैयार)|પૅકિંગ થઈ ગયું (તૈયાર)
Product jodo|Add product|प्रोडक्ट जोड़ो|પ્રોડક્ટ ઉમેરો
Stock khatam|Out of stock|स्टॉक खत्म|સ્ટૉક ખતમ
Stock aa gaya|Back in stock|स्टॉक आ गया|સ્ટૉક આવી ગયો
Keemat badlo|Change price|कीमत बदलो|કિંમત બદલો
Delete|Delete|हटाओ|કાઢી નાખો
Abhi koi order nahi aaya.|No orders yet.|अभी कोई ऑर्डर नहीं आया।|હજી કોઈ ઓર્ડર આવ્યો નથી.
Product ka naam|Product name|प्रोडक्ट का नाम|પ્રોડક્ટનું નામ
Ab tak ki bikri (delivered orders)|Total sales so far (delivered orders)|अब तक की बिक्री (डिलीवर ऑर्डर)|અત્યાર સુધીનું વેચાણ (ડિલિવર ઓર્ડર)
UPI ID badlo|Change UPI ID|UPI ID बदलो|UPI ID બદલો
Dukaan par khade ho kar location set karo|Stand at your shop and set location|दुकान पर खड़े होकर लोकेशन सेट करो|દુકાન પર ઊભા રહીને લોકેશન સેટ કરો
Saamaan uthaya|Picked up items|सामान उठाया|સામાન ઉપાડ્યો
Deliver ho gaya, paisa le liya|Delivered, payment collected|डिलीवर हो गया, पैसा ले लिया|ડિલિવર થઈ ગયું, પૈસા લીધા
Refresh karo|Refresh|रिफ्रेश करो|રિફ્રેશ કરો
Abhi koi naya order nahi hai.|No new orders right now.|अभी कोई नया ऑर्डर नहीं है।|અત્યારે કોઈ નવો ઓર્ડર નથી.
Saamaan yahan se uthana hai:|Pick up from here:|सामान यहाँ से उठाना है:|સામાન અહીંથી ઉપાડવાનો છે:
Dukaan tak navigate karo|Navigate to shop|दुकान तक नेविगेट करो|દુકાન સુધી નેવિગેટ કરો
Call karo|Call|कॉल करो|કૉલ કરો
Navigate|Navigate|नेविगेट|નેવિગેટ
Is mahine ki salary maango|Request this month's salary|इस महीने की सैलरी माँगो|આ મહિનાનો પગાર માગો
Ho gayi deliveries|Completed deliveries|पूरी हुई डिलीवरी|પૂર્ણ થયેલી ડિલિવરી
Is mahine|This month|इस महीने|આ મહિને
Ab tak kul|Total so far|अब तक कुल|અત્યાર સુધી કુલ
Active dukaan|Active shops|चालू दुकानें|ચાલુ દુકાનો
Approval pending|Pending approval|अनुमोदन बाकी|મંજૂરી બાકી
Customers|Customers|ग्राहक|ગ્રાહકો
Delivery boys|Delivery boys|डिलीवरी बॉय|ડિલિવરી બૉય
Approve|Approve|मंज़ूर करो|મંજૂર કરો
Reject|Reject|अस्वीकार करो|નામંજૂર કરો
Block|Block|ब्लॉक करो|બ્લૉક કરો
Unblock|Unblock|अनब्लॉक करो|અનબ્લૉક કરો
Renew|Renew|रिन्यू करो|રિન્યૂ કરો
Save karo|Save|सेव करो|સેવ કરો
Documents dekho|View documents|डॉक्यूमेंट देखो|ડૉક્યુમેન્ટ જુઓ
Payment mil gaya|Payment received|पेमेंट मिल गया|પેમેન્ટ મળી ગયું
Nahi mila|Not received|नहीं मिला|મળ્યું નથી
Payout ho gaya|Payout done|पेआउट हो गया|પેઆઉટ થઈ ગયું
UPI se bhejo|Send via UPI|UPI से भेजो|UPI થી મોકલો
Delivery boy banao|Create delivery boy|डिलीवरी बॉय बनाओ|ડિલિવરી બૉય બનાવો
Zaroori documents|Required documents|ज़रूरी डॉक्यूमेंट|જરૂરી ડૉક્યુમેન્ટ
Saare orders|All orders|सारे ऑर्डर|બધા ઓર્ડર
Dhyan dene wali baatein|Things needing attention|ध्यान देने वाली बातें|ધ્યાન આપવા જેવી બાબતો
Mahine ki total salary|Total monthly salary|महीने की कुल सैलरी|મહિનાનો કુલ પગાર
Salary de di|Salary paid|सैलरी दे दी|પગાર આપી દીધો
Kirana / Grocery|Kirana / Grocery|किराना / ग्रोसरी|કિરાણા / ગ્રોસરી
Fruits & Vegetables|Fruits & Vegetables|फल और सब्ज़ियाँ|ફળ અને શાકભાજી
Dairy & Bakery|Dairy & Bakery|डेयरी और बेकरी|ડેરી અને બેકરી
Medical / Pharmacy|Medical / Pharmacy|मेडिकल / फार्मेसी|મેડિકલ / ફાર્મસી
Meat & Fish|Meat & Fish|मांस और मछली|માંસ અને માછલી
Stationery|Stationery|स्टेशनरी|સ્ટેશનરી
Electronics|Electronics|इलेक्ट्रॉनिक्स|ઇલેક્ટ્રોનિક્સ
Other|Other|अन्य|અન્ય
Email ya password galat hai.|Incorrect email or password.|ईमेल या पासवर्ड गलत है।|ઇમેઇલ અથવા પાસવર્ડ ખોટો છે.
Ye email pehle se registered hai. Login karo.|This email is already registered. Please log in.|यह ईमेल पहले से रजिस्टर्ड है। लॉगिन करो।|આ ઇમેઇલ પહેલેથી રજિસ્ટર્ડ છે. લૉગિન કરો.
Password kam se kam 6 akshar ka rakho.|Password must be at least 6 characters.|पासवर्ड कम से कम 6 अक्षर का रखो।|પાસવર્ડ ઓછામાં ઓછા 6 અક્ષરનો રાખો.
Aapka account abhi Admin approval ke wait mein hai.|Your account is awaiting Admin approval.|आपका अकाउंट अभी एडमिन की मंज़ूरी का इंतज़ार कर रहा है।|તમારું એકાઉન્ટ હાલ એડમિનની મંજૂરીની રાહ જુએ છે.
Ye account is panel ka nahi hai. Sahi panel se login karo.|This account doesn't belong to this panel. Log in from the right panel.|यह अकाउंट इस पैनल का नहीं है। सही पैनल से लॉगिन करो।|આ એકાઉન્ટ આ પેનલનું નથી. સાચા પેનલથી લૉગિન કરો.
Order ho gaya!|Order placed!|ऑर्डर हो गया!|ઓર્ડર થઈ ગયો!|ऑर्डर व्हे ग्यो!
Ho gaya|Done|हो गया|થઈ ગયું|व्हे ग्यो
Save ho gaya|Saved|सेव हो गया|સેવ થઈ ગયું
Order cancel karna hai?|Cancel this order?|ऑर्डर रद्द करना है?|ઓર્ડર રદ કરવો છે?
Aapka naam|Your name|आपका नाम|તમારું નામ
10 digit number|10 digit number|10 अंकों का नंबर|10 અંકનો નંબર
Kam se kam 6 akshar|At least 6 characters|कम से कम 6 अक्षर|ઓછામાં ઓછા 6 અક્ષર
`;
const LANGS = { hn: "Hinglish", hi: "हिन्दी", en: "English", gu: "ગુજરાતી", mw: "मारवाड़ी" };
const COL = { en: 0, hi: 1, gu: 2, mw: 3 };
const D = new Map(RAW.trim().split("\n").map((l) => { const p = l.split("|"); return [p[0], p.slice(1)]; }));
const SUB = [...D.keys()].filter((k) => k.length >= 10).sort((a, b) => b.length - a.length);
let lang = "hn";
try { lang = localStorage.getItem("fc_lang") || "hn"; } catch (e) {}
if (!LANGS[lang]) lang = "hn";

const get = (k) => { const v = D.get(k); return v ? v[COL[lang]] || (lang === "mw" ? v[1] : "") || "" : ""; };
function tx(s) {
  if (lang === "hn" || !s) return s;
  const t = s.trim();
  if (!t) return s;
  const e = get(t);
  if (e) return s.replace(t, () => e);
  let o = s;
  for (const k of SUB) if (o.includes(k)) { const v = get(k); if (v) o = o.split(k).join(v); }
  return o;
}

const skip = (n) => { const p = n.parentElement; return !p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName) || p.closest("#fcLang"); };
function apply(n) {
  if (n.__t !== n.data) n.__o = n.data;
  const t = tx(n.__o);
  if (n.data !== t) n.data = t;
  n.__t = n.data;
}
function attrs(el) {
  for (const a of ["placeholder", "title"]) {
    if (!el.hasAttribute || !el.hasAttribute(a)) continue;
    const cur = el.getAttribute(a), ok = "__a" + a, tk = "__t" + a;
    if (el[tk] !== cur) el[ok] = cur;
    const t = tx(el[ok]);
    if (cur !== t) el.setAttribute(a, t);
    el[tk] = el.getAttribute(a);
  }
}
function walk(root) {
  if (root.nodeType === 3) { if (!skip(root)) apply(root); return; }
  if (root.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(root.tagName) || root.closest("#fcLang")) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  attrs(root);
  for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) { if (!skip(n)) apply(n); } else attrs(n); }
}

for (const f of ["alert", "confirm", "prompt"]) { const o = window[f].bind(window); window[f] = (m, ...r) => o(tx(String(m)), ...r); }

new MutationObserver((ms) => {
  for (const m of ms) {
    if (m.type === "characterData") { if (!skip(m.target)) apply(m.target); }
    else if (m.type === "attributes") attrs(m.target);
    else m.addedNodes.forEach(walk);
  }
}).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title"] });

function setLang(l) {
  lang = l;
  try { localStorage.setItem("fc_lang", l); } catch (e) {}
  document.documentElement.lang = l === "en" ? "en" : l === "gu" ? "gu" : "hi";
  walk(document.documentElement);
  $btn.textContent = "\uD83C\uDF10 " + LANGS[lang];
  box.classList.remove("o");
  [...menu.children].forEach((b) => b.classList.toggle("on", b.dataset.l === l));
}

const st = document.createElement("style");
st.textContent = `#fcLang{position:fixed;left:12px;bottom:${document.getElementById("nav") ? 92 : 16}px;z-index:70;font:600 13px system-ui,sans-serif}
#fcLang .bt{background:#14201a;color:#fff;border:0;border-radius:99px;padding:9px 14px;box-shadow:0 2px 10px #0004;font:inherit;cursor:pointer}
#fcLang .m{display:none;position:absolute;bottom:44px;left:0;background:#fff;border-radius:14px;box-shadow:0 4px 20px #0005;overflow:hidden;min-width:150px}
#fcLang.o .m{display:block}
#fcLang .m button{display:block;width:100%;text-align:left;border:0;background:#fff;padding:12px 16px;font:inherit;color:#14201a;cursor:pointer}
#fcLang .m button.on{background:#e7f5ea;font-weight:800}`;
document.head.append(st);
const box = document.createElement("div"); box.id = "fcLang";
const $btn = document.createElement("button"); $btn.className = "bt"; $btn.type = "button";
const menu = document.createElement("div"); menu.className = "m";
for (const [c, n] of Object.entries(LANGS)) {
  const b = document.createElement("button"); b.type = "button"; b.dataset.l = c; b.textContent = n;
  b.onclick = () => setLang(c); menu.append(b);
}
$btn.onclick = () => box.classList.toggle("o");
box.append($btn, menu); document.body.append(box);
setLang(lang);
