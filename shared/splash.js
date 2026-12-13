(function () {
  try {
    if (sessionStorage.getItem("fc_splash")) return;
    sessionStorage.setItem("fc_splash", "1");
  } catch (e) {}
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var base = document.currentScript.src.replace(/splash\.js.*$/, "");
  var lang = "hn"; try { lang = localStorage.getItem("fc_lang") || "hn"; } catch (e) {}
  var tag = { hn: "Aapke shehar ki dukaanein, ek app mein", hi: "आपके शहर की दुकानें, एक ऐप में", en: "Your city's shops, in one app", gu: "તમારા શહેરની દુકાનો, એક એપમાં", mw: "थारै शहर री दुकानां, एक ऐप में" }[lang] || "";
  var st = document.createElement("style");
  st.textContent = "#fcSp{position:fixed;inset:0;z-index:2147483647;background:#f70201;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:opacity .45s ease}" +
    "#fcSp.out{opacity:0}" +
    "#fcSp .lg{position:relative;width:min(80vw,440px);aspect-ratio:820/143;animation:fcPop 2.4s ease both}" +
    "#fcSp .lg img{position:absolute;inset:0;width:100%;height:100%}" +
    "#fcSp .f{animation:fcL .75s cubic-bezier(.2,.9,.3,1.15) both}" +
    "#fcSp .c{animation:fcR .75s .22s cubic-bezier(.2,.9,.3,1.15) both}" +
    "#fcSp .bolt{position:absolute;width:64px;height:64px;left:50%;top:50%;margin:-32px 0 0 -32px;opacity:0;animation:fcB .7s 1s ease both;filter:drop-shadow(0 0 14px #ffe000)}" +
    "#fcSp .fx{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#fff 0,#ffe40099 35%,#f7020100 70%);opacity:0;animation:fcF .5s .95s ease-out both}" +
    "#fcSp p{position:absolute;bottom:22%;color:#fff;font:600 15px system-ui,sans-serif;letter-spacing:.02em;opacity:0;animation:fcT .6s 1.35s ease both;padding:0 24px;text-align:center}" +
    "#fcSp .bar{position:absolute;bottom:12%;width:min(50vw,240px);height:5px;border-radius:9px;background:#ffffff40;overflow:hidden}" +
    "#fcSp .bar i{display:block;height:100%;background:#ffe000;border-radius:9px;animation:fcP 2.3s .2s ease-in-out both}" +
    "@keyframes fcL{from{transform:translateX(-70%) skewX(-14deg);opacity:0}to{transform:none;opacity:1}}" +
    "@keyframes fcR{from{transform:translateX(70%) skewX(-14deg);opacity:0}to{transform:none;opacity:1}}" +
    "@keyframes fcPop{0%,38%{transform:scale(1)}50%{transform:scale(1.1)}62%,100%{transform:scale(1)}}" +
    "@keyframes fcB{0%{opacity:0;transform:scale(.2) rotate(-25deg)}40%{opacity:1;transform:scale(1.5) rotate(8deg)}100%{opacity:0;transform:scale(2.4) rotate(0)}}" +
    "@keyframes fcF{0%{opacity:0}30%{opacity:.9}100%{opacity:0}}" +
    "@keyframes fcT{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}" +
    "@keyframes fcP{from{width:0}to{width:100%}}";
  var d = document.createElement("div");
  d.id = "fcSp";
  d.innerHTML = '<div class="fx"></div><div class="lg"><img class="f" src="' + base + 'logo-flash.png" alt=""><img class="c" src="' + base + 'logo-cart.png" alt="FlashCart">' +
    '<svg class="bolt" viewBox="0 0 100 100"><polygon fill="#ffe000" points="58,4 27,56 46,56 40,96 74,42 54,42"/></svg></div>' +
    "<p>" + tag + '</p><div class="bar"><i></i></div>';
  d.setAttribute("aria-hidden", "true");
  document.documentElement.appendChild(st);
  document.documentElement.appendChild(d);
  var gone = false;
  function bye() { if (gone) return; gone = true; d.classList.add("out"); setTimeout(function () { d.remove(); st.remove(); }, 500); }
  setTimeout(bye, 2700);
  d.addEventListener("click", bye);
})();
