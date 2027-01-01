// FlashCart language system: English (default), Hindi, Gujarati, Marwadi
// Rows: English text | Hindi | Gujarati | Marwadi (Marwadi blank = Hindi is used)
const RAW = `
Your city, delivered.|आपका शहर, आपके दरवाज़े पर।|તમારું શહેર, તમારા દરવાજે.
Your shop, online.|आपकी दुकान, ऑनलाइन।|તમારી દુકાન, ઓનલાઇન.
Every mile counts.|हर किलोमीटर मायने रखता है।|દરેક કિલોમીટર મહત્વનો છે.
Everything, one view.|सब कुछ, एक नज़र में।|બધું, એક નજરમાં.
Order|ऑर्डर|ઓર્ડર
Track|ट्रैक|ટ્રૅક
Payout|पेआउट|પેઆઉટ
Pickup|पिकअप|પિકઅપ
Route|रूट|રૂટ
Deliver|डिलीवर|ડિલિવર
Shops|दुकानें|દુકાનો
Riders|राइडर|રાઇડર
Reports|रिपोर्ट|રિપોર્ટ
Sell|बेचो|વેચો
Ride|सवारी|સવારી
Control|कंट्रोल|કંટ્રોલ
Scroll to explore|एक्सप्लोर करने के लिए स्क्रॉल करो|એક્સપ્લોર કરવા સ્ક્રોલ કરો
Get started|शुरू करो|શરૂ કરો
Every order is built in layers.|हर ऑर्डर परतों में बनता है।|દરેક ઓર્ડર સ્તરોમાં બને છે.
Four panels. One flash.|चार पैनल। एक फ्लैश।|ચાર પેનલ. એક ફ્લેશ.
Pick yours.|अपना चुनो।|તમારું પસંદ કરો.
Order in minutes|मिनटों में ऑर्डर|મિનિટોમાં ઓર્ડર
Run your shop|अपनी दुकान चलाओ|તમારી દુકાન ચલાવો
Deliver on time|समय पर डिलीवर करो|સમયસર ડિલિવર કરો
Control everything|सब कुछ कंट्रोल करो|બધું કંટ્રોલ કરો
At least 8 characters, letters + numbers|कम से कम 8 अक्षर, अक्षर + अंक|ઓછામાં ઓછા 8 અક્ષર, અક્ષર + અંક
Password must be at least 8 characters with letters and numbers.|पासवर्ड कम से कम 8 अक्षर का हो, अक्षर और अंक दोनों के साथ।|પાસવર્ડ ઓછામાં ઓછા 8 અક્ષરનો, અક્ષર અને અંક સાથે હોવો જોઈએ.
Too many attempts. Try again in 30 seconds.|बहुत ज़्यादा कोशिशें। 30 सेकंड बाद फिर कोशिश करो।|ઘણા પ્રયત્નો. 30 સેકન્ડ પછી ફરી પ્રયત્ન કરો.
Password must be at least 8 characters.|पासवर्ड कम से कम 8 अक्षर का रखो।|પાસવર્ડ ઓછામાં ઓછા 8 અક્ષરનો રાખો.
Price (₹)|कीमत (₹)|કિંમત (₹)
Your products|आपके प्रोडक्ट|તમારા પ્રોડક્ટ
Shop location:|दुकान की लोकेशन:|દુકાનનું લોકેશન:
Shop:|दुकान:|દુકાન:
Items|सामान|સામાન
Submit|भेजो|મોકલો
All delivery boys|सारे डिलीवरी बॉय|બધા ડિલિવરી બૉય
Distance this month:|इस महीने की दूरी:|આ મહિનાનું અંતર:
Please allow GPS permission|GPS की अनुमति दो|GPS ની પરવાનગી આપો
Shops|दुकानें|દુકાનો|दुकानां
Cart|कार्ट|કાર્ટ
My orders|मेरे ऑर्डर|મારા ઓર્ડર|म्हारा ऑर्डर
Orders|ऑर्डर|ઓર્ડર
Shop|दुकान|દુકાન
Customer|ग्राहक|ગ્રાહક
Delivery|डिलीवरी|ડિલિવરી
Settings|सेटिंग|સેટિંગ
Home|होम|હોમ
Logout|लॉगआउट|લૉગઆઉટ
New orders|नए ऑर्डर|નવા ઓર્ડર|नूंवा ऑर्डर
My deliveries|मेरी डिलीवरी|મારી ડિલિવરી|म्हारी डिलीवरी
Done|हो गया|થઈ ગયું|व्हे ग्यो
Products|प्रोडक्ट|પ્રોડક્ટ
My shop|मेरी दुकान|મારી દુકાન|म्हारी दुकान
Loading...|लोड हो रहा है...|લોડ થઈ રહ્યું છે...|लोड व्हे रियो है...
Dashboard|डैशबोर्ड|ડેશબોર્ડ
Log in|लॉगिन करो|લૉગિન કરો
Create account|अकाउंट बनाओ|એકાઉન્ટ બનાવો|अकाउंट बणाओ
Register|रजिस्टर करो|રજિસ્ટર કરો
Email|ईमेल|ઇમેઇલ
Password|पासवर्ड|પાસવર્ડ
Confirm password|पासवर्ड दोबारा|પાસવર્ડ ફરીથી
Full name|पूरा नाम|પૂરું નામ
Mobile number|मोबाइल नंबर|મોબાઇલ નંબર
Show|दिखाओ|બતાવો
Hide|छुपाओ|છુપાવો
Please wait...|कृपया रुकें...|કૃપા કરીને રાહ જુઓ...|थोड़ो रुको...
Welcome back|वापस आए, स्वागत है|પાછા આવ્યા, સ્વાગત છે|पाछा आया, पधारो सा
Create your account|अपना अकाउंट बनाओ|તમારું એકાઉન્ટ બનાવો|थारो अकाउंट बणाओ
Register your shop|दुकान रजिस्टर करो|દુકાન રજિસ્ટર કરો
Delivery partner login|डिलीवरी पार्टनर लॉगिन|ડિલિવરી પાર્ટનર લૉગિન
Admin login|एडमिन लॉगिन|એડમિન લૉગિન
Shop panel login|दुकान पैनल में लॉगिन|દુકાન પેનલમાં લૉગિન
New here?|नए हो?|નવા છો?|नूंवा हो?
Already have an account?|पहले से अकाउंट है?|પહેલેથી એકાઉન્ટ છે?
New shop?|नई दुकान?|નવી દુકાન?
Already registered?|पहले से रजिस्टर्ड?|પહેલેથી રજિસ્ટર્ડ?
Choose another panel|दूसरा पैनल चुनो|બીજું પેનલ પસંદ કરો
Shop items at your door in minutes.|दुकान का सामान, मिनटों में आपके दरवाज़े पर।|દુકાનનો સામાન, મિનિટોમાં તમારા દરવાજે.|दुकान रो सामान, मिनटां में थारै दरवाजै माथै।
Take your shop online, we handle delivery.|अपनी दुकान ऑनलाइन लाओ, डिलीवरी हम संभालेंगे।|તમારી દુકાન ઓનલાઇન લાવો, ડિલિવરી અમે સંભાળીશું.
Pick up orders, deliver on time.|ऑर्डर उठाओ, समय पर पहुँचाओ।|ઓર્ડર ઉપાડો, સમયસર પહોંચાડો.
Control all of FlashCart from one place.|पूरा FlashCart एक जगह से कंट्रोल करो।|આખું FlashCart એક જગ્યાએથી કંટ્રોલ કરો.
Log in and order from your favourite shop.|लॉगिन करके अपनी पसंद की दुकान से ऑर्डर करो।|લૉગિન કરીને તમારી પસંદની દુકાનથી ઓર્ડર કરો.
Start ordering from shops in your city.|अपने शहर की दुकानों से ऑर्डर करना शुरू करो।|તમારા શહેરની દુકાનોથી ઓર્ડર કરવાનું શરૂ કરો.
Manage your orders and products here.|अपने ऑर्डर और प्रोडक्ट यहाँ मैनेज करो।|તમારા ઓર્ડર અને પ્રોડક્ટ અહીં મેનેજ કરો.
Your account was created by Admin. Use the same email and password.|आपका अकाउंट एडमिन ने बनाया है। वही ईमेल और पासवर्ड इस्तेमाल करो।|તમારું એકાઉન્ટ એડમિને બનાવ્યું છે. એ જ ઇમેઇલ અને પાસવર્ડ વાપરો.
For authorised admin only.|सिर्फ़ अधिकृत एडमिन के लिए।|ફક્ત અધિકૃત એડમિન માટે.
This panel is for Admin only.|यह पैनल सिर्फ़ एडमिन के लिए है।|આ પેનલ ફક્ત એડમિન માટે છે.
Need an account? Contact Admin.|अकाउंट चाहिए? एडमिन से संपर्क करो।|એકાઉન્ટ જોઈએ છે? એડમિનનો સંપર્ક કરો.
Who are you?|आप कौन हो?|તમે કોણ છો?|थे कुण हो?
Choose your panel and continue.|अपना पैनल चुनो और आगे बढ़ो।|તમારું પેનલ પસંદ કરો અને આગળ વધો.
Shopkeeper|दुकानदार|દુકાનદાર
Delivery partner|डिलीवरी पार्टनर|ડિલિવરી પાર્ટનર
Admin|एडमिन|એડમિન
Order items|सामान ऑर्डर करो|સામાન ઓર્ડર કરો
Manage your shop|अपनी दुकान मैनेज करो|તમારી દુકાન મેનેજ કરો
Take and complete deliveries|डिलीवरी लो और पहुँचाओ|ડિલિવરી લો અને પહોંચાડો
Full control|पूरा कंट्रोल|સંપૂર્ણ કંટ્રોલ
Terms, Privacy & Policies|नियम, प्राइवेसी और पॉलिसी|નિયમો, પ્રાઇવસી અને પોલિસી
Placed|ऑर्डर मिला|ઓર્ડર મળ્યો
Accepted|स्वीकार|સ્વીકાર્યો
Ready|तैयार|તૈયાર
On the way|रास्ते में है|રસ્તામાં છે|रस्तै में है
Delivered|डिलीवर हो गया|ડિલિવર થઈ ગયું
Cancelled|रद्द|રદ
Approved|मंज़ूर|મંજૂર
Pending|बाकी|બાકી
Rejected|अस्वीकृत|નામંજૂર
Blocked|ब्लॉक|બ્લૉક
Active|चालू|ચાલુ
Order received|ऑर्डर मिल गया|ઓર્ડર મળી ગયો|ऑर्डर मिल ग्यो
Shop accepted|दुकान ने स्वीकार किया|દુકાને સ્વીકાર્યો
Packed|पैकिंग हो गई|પૅકિંગ થઈ ગયું
Cancel|रद्द करो|રદ કરો
Shops near you|आपके पास की दुकानें|તમારી નજીકની દુકાનો|थारै नेड़ै री दुकानां
ADD|जोड़ें|ઉમેરો
Items total|सामान का कुल|સામાનનો કુલ
Delivery charge|डिलीवरी चार्ज|ડિલિવરી ચાર્જ
Total to pay|कुल देना है|કુલ ચૂકવવાના
Place order|ऑर्डर करो|ઓર્ડર કરો
Your cart is empty. Pick items from a shop.|कार्ट खाली है। किसी दुकान से सामान चुनो।|કાર્ટ ખાલી છે. કોઈ દુકાનમાંથી સામાન પસંદ કરો.
Cancel order|ऑर्डर रद्द करो|ઓર્ડર રદ કરો
Track live|लाइव ट्रैक करो|લાઇવ ટ્રૅક કરો
Payment method|भुगतान का तरीका|ચુકવણીની રીત
Cash on delivery|कैश ऑन डिलीवरी|કૅશ ઓન ડિલિવરી
House no. / landmark|घर नंबर / लैंडमार्क|ઘર નંબર / લૅન્ડમાર્ક
Your area|आपका एरिया|તમારો વિસ્તાર
Choose area|एरिया चुनो|વિસ્તાર પસંદ કરો
You haven't placed any order yet.|अभी तक कोई ऑर्डर नहीं दिया।|હજી સુધી કોઈ ઓર્ડર આપ્યો નથી.
All shops|सारी दुकानें|બધી દુકાનો
Use my current location (GPS)|मेरी अभी की लोकेशन लो (GPS)|મારું હાલનું લોકેશન લો (GPS)
Delivery location (drop a pin on the map) *|डिलीवरी लोकेशन (मैप पर पिन लगाओ) *|ડિલિવરી લોકેશન (નકશા પર પિન મૂકો) *
Accept order|ऑर्डर स्वीकार करो|ઓર્ડર સ્વીકારો
Packed (ready)|पैकिंग हो गई (तैयार)|પૅકિંગ થઈ ગયું (તૈયાર)
Add product|प्रोडक्ट जोड़ो|પ્રોડક્ટ ઉમેરો
Out of stock|स्टॉक खत्म|સ્ટૉક ખતમ
Back in stock|स्टॉक आ गया|સ્ટૉક આવી ગયો
Change price|कीमत बदलो|કિંમત બદલો
Delete|हटाओ|કાઢી નાખો
No orders yet.|अभी कोई ऑर्डर नहीं आया।|હજી કોઈ ઓર્ડર આવ્યો નથી.
Product name|प्रोडक्ट का नाम|પ્રોડક્ટનું નામ
Total sales so far (delivered orders)|अब तक की बिक्री (डिलीवर ऑर्डर)|અત્યાર સુધીનું વેચાણ (ડિલિવર ઓર્ડર)
Change UPI ID|UPI ID बदलो|UPI ID બદલો
Stand at your shop and set location|दुकान पर खड़े होकर लोकेशन सेट करो|દુકાન પર ઊભા રહીને લોકેશન સેટ કરો
Picked up items|सामान उठाया|સામાન ઉપાડ્યો
Delivered, payment collected|डिलीवर हो गया, पैसा ले लिया|ડિલિવર થઈ ગયું, પૈસા લીધા
Refresh|रिफ्रेश करो|રિફ્રેશ કરો
No new orders right now.|अभी कोई नया ऑर्डर नहीं है।|અત્યારે કોઈ નવો ઓર્ડર નથી.
Pick up from here:|सामान यहाँ से उठाना है:|સામાન અહીંથી ઉપાડવાનો છે:
Navigate to shop|दुकान तक नेविगेट करो|દુકાન સુધી નેવિગેટ કરો
Call|कॉल करो|કૉલ કરો
Navigate|नेविगेट|નેવિગેટ
Request this month's salary|इस महीने की सैलरी माँगो|આ મહિનાનો પગાર માગો
Completed deliveries|पूरी हुई डिलीवरी|પૂર્ણ થયેલી ડિલિવરી
This month|इस महीने|આ મહિને
Total so far|अब तक कुल|અત્યાર સુધી કુલ
Active shops|चालू दुकानें|ચાલુ દુકાનો
Pending approval|अनुमोदन बाकी|મંજૂરી બાકી
Customers|ग्राहक|ગ્રાહકો
Delivery boys|डिलीवरी बॉय|ડિલિવરી બૉય
Approve|मंज़ूर करो|મંજૂર કરો
Reject|अस्वीकार करो|નામંજૂર કરો
Block|ब्लॉक करो|બ્લૉક કરો
Unblock|अनब्लॉक करो|અનબ્લૉક કરો
Renew|रिन्यू करो|રિન્યૂ કરો
Save|सेव करो|સેવ કરો
View documents|डॉक्यूमेंट देखो|ડૉક્યુમેન્ટ જુઓ
Payment received|पेमेंट मिल गया|પેમેન્ટ મળી ગયું
Not received|नहीं मिला|મળ્યું નથી
Payout done|पेआउट हो गया|પેઆઉટ થઈ ગયું
Send via UPI|UPI से भेजो|UPI થી મોકલો
Create delivery boy|डिलीवरी बॉय बनाओ|ડિલિવરી બૉય બનાવો
Required documents|ज़रूरी डॉक्यूमेंट|જરૂરી ડૉક્યુમેન્ટ
All orders|सारे ऑर्डर|બધા ઓર્ડર
Things needing attention|ध्यान देने वाली बातें|ધ્યાન આપવા જેવી બાબતો
Total monthly salary|महीने की कुल सैलरी|મહિનાનો કુલ પગાર
Salary paid|सैलरी दी|પગાર આપ્યો
Kirana / Grocery|किराना / ग्रोसरी|કિરાણા / ગ્રોસરી
Fruits & Vegetables|फल और सब्ज़ियाँ|ફળ અને શાકભાજી
Dairy & Bakery|डेयरी और बेकरी|ડેરી અને બેકરી
Medical / Pharmacy|मेडिकल / फार्मेसी|મેડિકલ / ફાર્મસી
Meat & Fish|मांस और मछली|માંસ અને માછલી
Stationery|स्टेशनरी|સ્ટેશનરી
Electronics|इलेक्ट्रॉनिक्स|ઇલેક્ટ્રોનિક્સ
Other|अन्य|અન્ય
Incorrect email or password.|ईमेल या पासवर्ड गलत है।|ઇમેઇલ અથવા પાસવર્ડ ખોટો છે.
This email is already registered. Please log in.|यह ईमेल पहले से रजिस्टर्ड है। लॉगिन करो।|આ ઇમેઇલ પહેલેથી રજિસ્ટર્ડ છે. લૉગિન કરો.
Password must be at least 6 characters.|पासवर्ड कम से कम 6 अक्षर का रखो।|પાસવર્ડ ઓછામાં ઓછા 6 અક્ષરનો રાખો.
Your account is awaiting Admin approval.|आपका अकाउंट अभी एडमिन की मंज़ूरी का इंतज़ार कर रहा है।|તમારું એકાઉન્ટ હાલ એડમિનની મંજૂરીની રાહ જુએ છે.
This account doesn't belong to this panel. Log in from the right panel.|यह अकाउंट इस पैनल का नहीं है। सही पैनल से लॉगिन करो।|આ એકાઉન્ટ આ પેનલનું નથી. સાચા પેનલથી લૉગિન કરો.
Order placed!|ऑर्डर हो गया!|ઓર્ડર થઈ ગયો!|ऑर्डर व्हे ग्यो!
Saved|सेव हो गया|સેવ થઈ ગયું
Cancel this order?|ऑर्डर रद्द करना है?|ઓર્ડર રદ કરવો છે?
Your name|आपका नाम|તમારું નામ
10 digit number|10 अंकों का नंबर|10 અંકનો નંબર
At least 6 characters|कम से कम 6 अक्षर|ઓછામાં ઓછા 6 અક્ષર
Profile|प्रोफ़ाइल|પ્રોફાઇલ
My profile|मेरा प्रोफ़ाइल|મારી પ્રોફાઇલ
Order history|ऑर्डर हिस्ट्री|ઓર્ડર હિસ્ટ્રી
Payment history|पेमेंट हिस्ट्री|પેમેન્ટ હિસ્ટ્રી
Change language|भाषा बदलो|ભાષા બદલો|भाषा बदळो
Close|बंद करो|બંધ કરો
Home address (optional)|घर का पता (वैकल्पिक)|ઘરનું સરનામું (વૈકલ્પિક)
Shop name|दुकान का नाम|દુકાનનું નામ
Shop address|दुकान का पता|દુકાનનું સરનામું
UPI ID (for payouts)|UPI ID (पेआउट के लिए)|UPI ID (પેઆઉટ માટે)
UPI ID (for salary)|UPI ID (सैलरी के लिए)|UPI ID (પગાર માટે)
Shop category|दुकान की श्रेणी|દુકાનની શ્રેણી
Monthly salary (₹)|महीने की सैलरी (₹)|મહિનાનો પગાર (₹)
Change password (link sent by email)|पासवर्ड बदलो (ईमेल पर लिंक आएगा)|પાસવર્ડ બદલો (ઇમેઇલ પર લિંક આવશે)
Profile saved|प्रोफ़ाइल सेव हो गई|પ્રોફાઇલ સેવ થઈ
Password reset link sent to your email|पासवर्ड बदलने का लिंक ईमेल पर भेज दिया|પાસવર્ડ બદલવાની લિંક ઇમેઇલ પર મોકલી
Name cannot be empty|नाम खाली नहीं हो सकता|નામ ખાલી ન હોઈ શકે
Enter a valid 10-digit mobile number|10 अंकों का सही मोबाइल नंबर डालो|10 અંકનો સાચો મોબાઇલ નંબર નાખો
No orders found.|कोई ऑर्डर नहीं है।|કોઈ ઓર્ડર નથી.
No payment records.|कोई पेमेंट रिकॉर्ड नहीं है।|કોઈ પેમેન્ટ રેકોર્ડ નથી.
Cash paid|कैश दिया|કૅશ આપ્યા
To pay on delivery|डिलीवरी पर देना है|ડિલિવરી પર આપવાના છે
Paid online|ऑनलाइन चुकाया|ઓનલાઇન ચૂકવ્યા
Being verified|वेरिफ़ाई हो रहा है|વેરિફાય થઈ રહ્યું છે
Payment pending|पेमेंट बाकी है|પેમેન્ટ બાકી છે
Payout due|पेआउट बाकी|પેઆઉટ બાકી
Payout received|पेआउट मिला|પેઆઉટ મળ્યો
Salary received|सैलरी मिली|પગાર મળ્યો
(until the shop accepts)|(दुकान के स्वीकार करने से पहले तक)|(દુકાન સ્વીકારે તે પહેલાં સુધી)
Already paid online, contact customer care to cancel|ऑनलाइन पेमेंट हो चुका है, रद्द करने के लिए कस्टमर केयर से बात करो|ઓનલાઇન ચૂકવણી થઈ ગઈ છે, રદ કરવા કસ્ટમર કેર સાથે વાત કરો
The shop has accepted the order, it can no longer be cancelled|दुकान ने ऑर्डर स्वीकार कर लिया, अब रद्द नहीं हो सकता|દુકાને ઓર્ડર સ્વીકારી લીધો છે, હવે રદ થઈ શકતો નથી
New order received!|नया ऑर्डर आया!|નવો ઓર્ડર આવ્યો!|नूंवो ऑर्डर आयो!
New order is ready!|नया ऑर्डर तैयार है!|નવો ઓર્ડર તૈયાર છે!
The shop accepted your order|दुकान ने आपका ऑर्डर स्वीकार कर लिया|દુકાને તમારો ઓર્ડર સ્વીકારી લીધો
Your order is packed|आपका ऑर्डर पैक हो गया|તમારો ઓર્ડર પૅક થઈ ગયો
Delivery boy is on the way|डिलीवरी बॉय ऑर्डर लेकर निकल गया|ડિલિવરી બૉય ઓર્ડર લઈને નીકળી ગયો
Your order has been delivered|आपका ऑर्डर डिलीवर हो गया|તમારો ઓર્ડર ડિલિવર થઈ ગયો
Payment not received, contact customer care|पेमेंट नहीं मिला, कस्टमर केयर से बात करो|પેમેન્ટ મળ્યું નથી, કસ્ટમર કેર સાથે વાત કરો
Customer paid online|ग्राहक ने ऑनलाइन पेमेंट किया|ગ્રાહકે ઓનલાઇન પેમેન્ટ કર્યું
Customer cancelled the order|ग्राहक ने ऑर्डर रद्द कर दिया|ગ્રાહકે ઓર્ડર રદ કર્યો
New shop awaiting approval|नई दुकान मंज़ूरी के लिए आई|નવી દુકાન મંજૂરી માટે આવી
Salary request received|सैलरी की रिक्वेस्ट आई|પગારની વિનંતી આવી
Verify online payment|ऑनलाइन पेमेंट वेरिफ़ाई करो|ઓનલાઇન પેમેન્ટ વેરિફાય કરો
Shop plans have expired or are about to|दुकानों का प्लान खत्म हो गया या होने वाला है|દુકાનોનો પ્લાન પૂરો થયો છે અથવા થવાનો છે
Sound & notifications|साउंड और नोटिफ़िकेशन|સાઉન્ડ અને નોટિફિકેશન
Sound turned off|साउंड बंद कर दिया|સાઉન્ડ બંધ કર્યો
Sound turned on|साउंड चालू कर दिया|સાઉન્ડ ચાલુ કર્યો
Turn on notifications|नोटिफ़िकेशन चालू करो|નોટિફિકેશન ચાલુ કરો
Forgot password?|पासवर्ड भूल गए?|પાસવર્ડ ભૂલી ગયા?
Enter your email|अपना ईमेल लिखो|તમારો ઇમેઇલ લખો
Password reset link sent to your email (check Spam too)|पासवर्ड बदलने का लिंक ईमेल पर भेज दिया (स्पैम भी देखो)|પાસવર્ડ બદલવાની લિંક ઇમેઇલ પર મોકલી (સ્પામ પણ જુઓ)
Delete account|अकाउंट डिलीट करो|એકાઉન્ટ ડિલીટ કરો
View bill|बिल देखो|બિલ જુઓ
Change stock count|स्टॉक गिनती बदलो|સ્ટૉક ગણતરી બદલો
Order waiting to be accepted|ऑर्डर स्वीकार करना बाकी है|ઓર્ડર સ્વીકારવાનો બાકી છે
Shop is not accepting the order|दुकान ऑर्डर स्वीकार नहीं कर रही|દુકાન ઓર્ડર સ્વીકારતી નથી
Shop did not accept, order cancelled|दुकान ने ऑर्डर स्वीकार नहीं किया, ऑर्डर रद्द हो गया|દુકાને ઓર્ડર સ્વીકાર્યો નહીં, ઓર્ડર રદ થયો
No delivery boy is online|कोई डिलीवरी बॉय ऑनलाइन नहीं है|કોઈ ડિલિવરી બૉય ઓનલાઇન નથી
No delivery boy is picking up the order|ऑर्डर को कोई डिलीवरी बॉय नहीं उठा रहा|ઓર્ડર કોઈ ડિલિવરી બૉય ઉપાડતો નથી
Not enough stock|इतना स्टॉक नहीं है|આટલો સ્ટૉક નથી
Delivery OTP:|डिलीवरी OTP:|ડિલિવરી OTP:
Tell this code to the delivery boy only when you receive the items.|यह कोड डिलीवरी बॉय को तभी बताओ जब सामान मिल जाए।|આ કોડ ડિલિવરી બૉયને ત્યારે જ કહો જ્યારે સામાન મળી જાય.
Give rating|रेटिंग दो|રેટિંગ આપો
You have rated this order|आपने रेटिंग दे दी है|તમે રેટિંગ આપી દીધી છે
Search shop or category|दुकान या श्रेणी ढूँढो|દુકાન અથવા શ્રેણી શોધો
Search items|सामान ढूँढो|સામાન શોધો
Closed now|अभी बंद है|હમણાં બંધ છે
Change timing|समय बदलो|સમય બદલો
Shop timing|दुकान का समय|દુકાનનો સમય
Customer rating|ग्राहक रेटिंग|ગ્રાહક રેટિંગ
Wrong OTP, try again|OTP गलत है, दोबारा कोशिश करो|OTP ખોટો છે, ફરી પ્રયત્ન કરો
OTP is required|OTP ज़रूरी है|OTP જરૂરી છે
Ask the customer for the 6-digit OTP and enter it|ग्राहक से 4 अंकों का OTP पूछो और लिखो|ગ્રાહક પાસેથી 4 અંકનો OTP પૂછીને લખો
Apply|लगाओ|લાગુ કરો
Coupon code (optional)|कूपन कोड (वैकल्पिक)|કૂપન કોડ (વૈકલ્પિક)
Tip for delivery boy (cash, optional)|डिलीवरी बॉय को टिप (कैश में, वैकल्पिक)|ડિલિવરી બૉયને ટિપ (કૅશમાં, વૈકલ્પિક)
No tip|कोई टिप नहीं|કોઈ ટિપ નહીં
Saved addresses|सेव किए पते|સેવ કરેલા સરનામાં
New address|नया पता|નવું સરનામું
Remove|हटाओ|હટાવો
Save this address|इस पते को सेव करो|આ સરનામું સેવ કરો
Order again|दोबारा ऑर्डर करो|ફરીથી ઓર્ડર કરો
Create coupon|कूपन बनाओ|કૂપન બનાવો
Download orders CSV|ऑर्डर CSV डाउनलोड|ઓર્ડર CSV ડાઉનલોડ
Last 30 days report|पिछले 30 दिन की रिपोर्ट|છેલ્લા 30 દિવસનો રિપોર્ટ
Top shops|टॉप दुकानें|ટોચની દુકાનો
Top delivery boys|टॉप डिलीवरी बॉय|ટોચના ડિલિવરી બૉય
Go off duty|ड्यूटी बंद करो|ડ્યૂટી બંધ કરો
Go on duty|ड्यूटी चालू करो|ડ્યૂટી ચાલુ કરો
`;
const LANGS = { en: "English", hi: "हिन्दी", gu: "ગુજરાતી", mw: "मारवाड़ी" };
const COL = { hi: 0, gu: 1, mw: 2 };
const D = new Map(RAW.trim().split("\n").map((l) => { const p = l.split("|"); return [p[0], p.slice(1)]; }));
const SUB = [...D.keys()].filter((k) => k.length >= 10).sort((a, b) => b.length - a.length);
let lang = "en";
try { lang = localStorage.getItem("fc_lang") || "en"; } catch (e) {}
if (!LANGS[lang]) lang = "en";

const get = (k) => { const v = D.get(k); return v ? v[COL[lang]] || (lang === "mw" ? v[0] : "") || "" : ""; };
function tx(s) {
  if (lang === "en" || !s) return s;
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
window.fcTx = tx;
window.fcLangOpen = () => {
  box.classList.add("o");
  setTimeout(() => document.addEventListener("click", function h(e) { if (!box.contains(e.target)) { box.classList.remove("o"); document.removeEventListener("click", h); } }), 0);
};
setLang(lang);
