// Cinematic hero + premium card look for the four panels (customer, seller, delivery, admin). Loaded by splash.js.
// Performance rule: while scrolling only transform/opacity change (GPU); blur values are static.
(function () {
  var m = location.pathname.match(/\/(customer|seller|delivery|admin)\//);
  if (!m) return;
  var role = m[1], dash = /(home|dashboard)\.html$/.test(location.pathname);
  var C = {
    customer: { a: "#0c831f", word: "Order", line: "Your city, delivered.", cards: ["Cart", "Order", "Track"] },
    seller: { a: "#e8590c", word: "Sell", line: "Your shop, online.", cards: ["Products", "Orders", "Payout"] },
    delivery: { a: "#1c6ee8", word: "Ride", line: "Every mile counts.", cards: ["Pickup", "Route", "Deliver"] },
    admin: { a: "#3b4a61", word: "Control", line: "Everything, one view.", cards: ["Shops", "Riders", "Reports"] }
  }[role];
  var base = document.currentScript.src.replace(/cine\.js.*$/, "");
  var anchor = dash ? document.querySelector("main") : document.querySelector("main.sheet");
  var root = document.documentElement;
  root.classList.add("px"); root.style.setProperty("--a", C.a);

  var st = document.createElement("style");
  st.textContent =
    /* ---------- premium cards (all four panels) ---------- */
    ".px main .card,.px main .stat{background:linear-gradient(180deg,#fff,#fafbfa);border:1px solid #e5eae6;border-radius:20px;box-shadow:inset 0 1px 0 #fff,0 1px 2px #14201a0d,0 12px 28px -14px #14201a33;position:relative;transition:transform .15s ease}" +
    ".px main .card::before{content:'';position:absolute;left:20px;right:20px;top:0;height:2px;border-radius:0 0 3px 3px;background:linear-gradient(90deg,transparent,var(--a),transparent);opacity:.6;pointer-events:none}" +
    ".px main .card:active{transform:scale(.99)}" +
    ".px main .stat b{background:linear-gradient(90deg,#14201a,var(--a));-webkit-background-clip:text;background-clip:text;color:transparent}" +
    ".px main h2{letter-spacing:-.02em}" +
    ".px .acts button:not(.alt):not(.red),.px button.b,.px .big,.px .btn{background:linear-gradient(180deg,color-mix(in srgb,var(--a) 86%,#fff),var(--a));box-shadow:0 8px 16px -8px var(--a),inset 0 1px 0 #ffffff55;border:0}" +
    ".px .acts button,.px .add,.px .btn,.px .big{border-radius:12px}" +
    ".px .tag{letter-spacing:.06em;border:1px solid #0000000d}" +
    ".px .ico,.px .ic{background:linear-gradient(145deg,color-mix(in srgb,var(--a) 22%,#fff),color-mix(in srgb,var(--a) 8%,#fff));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--a) 22%,#fff)}" +
    ".px .pimg{border-radius:14px;box-shadow:0 6px 14px -8px #000a}" +
    ".px input:focus,.px select:focus,.px textarea:focus{border-color:var(--a);box-shadow:0 0 0 4px color-mix(in srgb,var(--a) 16%,transparent);outline:none}" +
    ".px nav{border-top:0;box-shadow:0 -10px 30px -14px #14201a55}" +
    ".px .sheet{box-shadow:0 -24px 60px -20px #000}" +
    /* ---------- hero ---------- */
    ".cn{position:relative;overflow:hidden;background:#07090c;color:#fff;isolation:isolate;z-index:0;contain:layout paint;--a:" + C.a + ";--ch:" + (dash ? "46svh" : "82svh") + ";height:var(--ch)}" +
    ".cn .L{position:absolute;inset:0;pointer-events:none;will-change:transform,opacity}" +
    ".cn .bg{background:radial-gradient(60% 50% at 90% 100%,color-mix(in srgb,var(--a) 45%,transparent),transparent 70%),linear-gradient(#07090c,#0b0e13)}" +
    ".cn .key{inset:-20% auto auto -10%;width:90vw;height:90%;background:radial-gradient(closest-side,#ffb34745,transparent)}" +
    ".cn .sky{top:auto;height:46%;filter:blur(3px);background-image:radial-gradient(#ffd93d88 1px,transparent 1.6px),linear-gradient(#10151d,#05070a);background-size:14px 18px,100% 100%;clip-path:polygon(0 100%,0 60%,7% 60%,7% 42%,13% 42%,13% 66%,20% 66%,20% 34%,26% 34%,26% 56%,33% 56%,33% 26%,39% 26%,39% 52%,47% 52%,47% 62%,54% 62%,54% 36%,61% 36%,61% 58%,68% 58%,68% 40%,75% 40%,75% 68%,82% 68%,82% 32%,89% 32%,89% 54%,95% 54%,95% 46%,100% 46%,100% 100%)}" +
    ".cn .bk{position:absolute;border-radius:50%;left:var(--x);top:var(--y);width:var(--s);height:var(--s);background:radial-gradient(circle,var(--c) 0,transparent 68%);opacity:var(--o)}" +
    ".cn .beam{inset:-30% -20%;background:linear-gradient(100deg,transparent 40%,#ffd93d1a 48%,#fff4c726 50%,#ffd93d1a 52%,transparent 60%)}" +
    ".cn .word{display:grid;place-items:center;font-weight:800;font-size:calc(var(--ch)*.5);line-height:1;letter-spacing:-.05em;text-transform:uppercase;color:transparent;-webkit-text-stroke:1.5px #ffffff2e}" +
    ".cn .logo{display:grid;justify-items:center;align-content:start;padding-top:calc(var(--ch)*.1)}.cn .logo img{width:min(62vw,300px);height:auto}" +
    ".cn .scene{display:grid;place-items:center;perspective:900px;padding-top:calc(var(--ch)*.1)}.cn .fl{animation:cnf 7s ease-in-out infinite alternate}@keyframes cnf{from{transform:translateY(-5px) rotateZ(-2deg)}to{transform:translateY(5px) rotateZ(2deg)}}" +
    ".cn.off *{animation-play-state:paused!important}" +
    ".cn .stack{position:relative;width:min(34vw,calc(var(--ch)*.3));aspect-ratio:9/16;transform-style:preserve-3d}" +
    ".cn .cc{position:absolute;inset:0;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:7px;background:linear-gradient(150deg,var(--cc),#0a0d12 125%);border:1px solid #ffffff2e;border-top-color:#ffffff60;box-shadow:0 18px 36px #000b;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}" +
    ".cn .cc:nth-child(1){filter:blur(1.4px)}.cn .cc:nth-child(2){filter:blur(.7px)}" +
    ".cn .cc i{display:block;height:7px;border-radius:6px;background:#ffffff26}.cn .cc i+i{width:66%}.cn .cc em{margin-top:auto;height:22px;border-radius:8px;background:#ffffff33}" +
    ".cn .near{filter:blur(10px)}.cn .far{filter:blur(5px)}" +
    ".cn .cap{display:grid;align-content:end;padding:0 6vw calc(var(--ch)*.12);font-size:clamp(24px,7vw,40px);font-weight:800;line-height:1;letter-spacing:-.03em;text-shadow:0 4px 26px #000}" +
    ".cn .fade{background:linear-gradient(transparent 60%,var(--pg,#f4f6f3))}" +
    (dash ? "" : ".cn+.sheet{position:relative;z-index:1}") +
    "@media (prefers-reduced-motion:reduce){.cn .fl{animation:none}}";
  document.head.appendChild(st);
  if (!anchor) return;

  var cn = document.createElement("section");
  cn.className = "cn"; cn.setAttribute("aria-hidden", "true");
  function L(c, h) { return '<div class="L ' + c + '">' + (h || "") + "</div>"; }
  var tones = ["color-mix(in srgb,var(--a) 35%,#1a2230)", "color-mix(in srgb,var(--a) 65%,#1a2230)", "var(--a)"];
  cn.innerHTML = L("bg") + L("key") + L("sky") + L("far") + L("beam") + L("word", "<span>" + C.word + "</span>") +
    L("logo", '<img src="' + base + 'logo.png" alt="">') +
    L("scene", '<div class="fl"><div class="stack">' + C.cards.map(function (t, i) { return '<div class="cc" style="--cc:' + tones[i] + '">' + t + "<i></i><i></i><em></em></div>"; }).join("") + "</div></div>") +
    L("near") + L("cap", "<span>" + C.line + "</span>") + L("fade");
  var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  function bokeh(el, n, a, b, cols, op) { for (var i = 0; i < n; i++) { var d = document.createElement("div"); d.className = "bk"; d.style.cssText = "--x:" + (rnd() * 100 - 6) + "%;--y:" + (rnd() * 120 - 10) + "%;--s:" + (a + rnd() * (b - a)) + "px;--o:" + (op * (0.5 + rnd() * 0.5)) + ";--c:" + cols[i % cols.length]; el.appendChild(d); } }
  var q = function (s) { return cn.querySelector(s); };
  var key = q(".key"), sky = q(".sky"), far = q(".far"), near = q(".near"), beam = q(".beam"), word = q(".word"), logo = q(".logo"), stack = q(".stack"), cap = q(".cap");
  bokeh(far, 7, 22, 60, ["#ffd93d", "#f70201", "#ffb347", "#fff4c7"], 0.5);
  bokeh(near, 3, 80, 150, ["#ffd93d", C.a], 0.26);
  var cards = [].slice.call(cn.querySelectorAll(".cc"));
  if (dash) { cn.style.setProperty("--pg", getComputedStyle(document.body).backgroundColor); anchor.before(cn); }
  else { var old = document.querySelector(".hero"); if (old) old.style.display = "none"; document.body.style.background = "#07090c"; anchor.before(cn); }

  var clamp = function (x) { return Math.min(1, Math.max(0, x)); }, ease = function (t) { return t * t * (3 - 2 * t); }, lerp = function (a, b, t) { return a + (b - a) * t; };
  function draw(p) {
    var ex = ease(clamp(p * 1.5));
    key.style.transform = "translate3d(" + p * 45 + "vw,0,0)";
    sky.style.transform = "translate3d(0," + -p * 6 + "vh,0) scale(" + (1 + p * 0.2) + ")";
    far.style.transform = "translate3d(0," + -p * 12 + "vh,0)";
    beam.style.transform = "rotate(" + lerp(-18, 10, p) + "deg) translate3d(" + lerp(-10, 16, p) + "vw,0,0)";
    word.style.transform = "translate3d(0," + -p * 18 + "vh,0) scale(" + (1 + p * 0.25) + ")"; word.style.opacity = 1 - p * 0.5;
    logo.style.transform = "translate3d(0," + -p * 10 + "vh,0) scale(" + (1 + p * 0.5) + ")"; logo.style.opacity = 1 - p * 0.75;
    stack.style.transform = "rotateX(" + lerp(14, 58, ex) + "deg) rotateZ(" + lerp(-6, -34, ex) + "deg) scale(" + lerp(1, 0.9, ex) + ")";
    cards.forEach(function (c, i) { c.style.transform = "translate3d(" + -i * ex * 10 + "px," + -i * ex * 4 + "px," + i * (4 + ex * 64) + "px)"; });
    near.style.transform = "translate3d(0," + -p * 60 + "vh,0)";
    cap.style.transform = "translate3d(0," + lerp(0, -24, p) + "px,0)"; cap.style.opacity = 1 - p * 0.9;
  }
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(0.4); return; }
  var tick = false, vis = true, last = -1;
  function on() {
    if (tick || !vis) return; tick = true;
    requestAnimationFrame(function () {
      var p = clamp(scrollY / Math.max(1, cn.offsetHeight * 0.9));
      if (Math.abs(p - last) > 0.003) { last = p; draw(p); }
      tick = false;
    });
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; cn.classList.toggle("off", !vis); if (vis) on(); }).observe(cn);
  addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); draw(0); on();
})();
