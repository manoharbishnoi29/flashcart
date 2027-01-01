// Cinematic hero for the four panels (customer, seller, delivery, admin): full-bleed hero, low-key light,
// type in the scene, depth of field, scroll camera and an exploded view. Loaded automatically by splash.js.
(function () {
  var m = location.pathname.match(/\/(customer|seller|delivery|admin)\//);
  if (!m) return;
  var role = m[1], dash = /(home|dashboard)\.html$/.test(location.pathname);
  var C = {
    customer: { a: "#0c831f", word: "Order", line: "Your city, delivered.", cards: ["Cart", "Order", "Track"] },
    seller: { a: "#e8590c", word: "Sell", line: "Your shop, online.", cards: ["Products", "Orders", "Payout"] },
    delivery: { a: "#1c6ee8", word: "Ride", line: "Every mile counts.", cards: ["Pickup", "Route", "Deliver"] },
    admin: { a: "#5b6b82", word: "Control", line: "Everything, one view.", cards: ["Shops", "Riders", "Reports"] }
  }[role];
  var base = document.currentScript.src.replace(/cine\.js.*$/, "");
  var anchor = dash ? document.querySelector("main") : document.querySelector("main.sheet");
  if (!anchor) return;
  var st = document.createElement("style");
  st.textContent = ".cn{position:relative;overflow:hidden;background:#07090c;color:#fff;isolation:isolate;z-index:0;--a:" + C.a + ";--ch:" + (dash ? "46svh" : "82svh") + ";height:var(--ch);--lx:25%}" +
    ".cn .L{position:absolute;inset:0;pointer-events:none;will-change:transform,filter,opacity}" +
    ".cn .bg{background:radial-gradient(50% 45% at var(--lx) 18%,#ffb34738,transparent 70%),radial-gradient(60% 50% at 90% 100%,color-mix(in srgb,var(--a) 45%,transparent),transparent 70%),linear-gradient(#07090c,#0b0e13)}" +
    ".cn .sky{top:auto;height:46%;background-image:radial-gradient(#ffd93d88 1px,transparent 1.6px),linear-gradient(#10151d,#05070a);background-size:14px 18px,100% 100%;clip-path:polygon(0 100%,0 60%,7% 60%,7% 42%,13% 42%,13% 66%,20% 66%,20% 34%,26% 34%,26% 56%,33% 56%,33% 26%,39% 26%,39% 52%,47% 52%,47% 62%,54% 62%,54% 36%,61% 36%,61% 58%,68% 58%,68% 40%,75% 40%,75% 68%,82% 68%,82% 32%,89% 32%,89% 54%,95% 54%,95% 46%,100% 46%,100% 100%)}" +
    ".cn .bk{position:absolute;border-radius:50%;left:var(--x);top:var(--y);width:var(--s);height:var(--s);background:radial-gradient(circle,var(--c) 0,transparent 68%);opacity:var(--o);animation:cnd 9s ease-in-out infinite alternate}" +
    "@keyframes cnd{from{transform:translateY(-10px)}to{transform:translateY(12px)}}" +
    ".cn .beam{inset:-30% -20%;background:linear-gradient(100deg,transparent 40%,#ffd93d1f 48%,#fff4c730 50%,#ffd93d1f 52%,transparent 60%);mix-blend-mode:screen}" +
    ".cn .word{display:grid;place-items:center;font-weight:800;font-size:calc(var(--ch)*.5);line-height:1;letter-spacing:-.05em;text-transform:uppercase;color:transparent;-webkit-text-stroke:1.5px #ffffff2e}" +
    ".cn .logo{display:grid;justify-items:center;align-content:start;padding-top:calc(var(--ch)*.1)}.cn .logo img{width:min(62vw,300px);height:auto;filter:drop-shadow(0 0 24px #f7020166) drop-shadow(0 10px 20px #000)}" +
    ".cn .scene{display:grid;place-items:center;perspective:900px;padding-top:calc(var(--ch)*.1)}.cn .fl{animation:cnf 7s ease-in-out infinite alternate}@keyframes cnf{from{transform:translateY(-5px) rotateZ(-2deg)}to{transform:translateY(5px) rotateZ(2deg)}}" +
    ".cn .stack{position:relative;width:min(34vw,calc(var(--ch)*.3));aspect-ratio:9/16;transform-style:preserve-3d}" +
    ".cn .card{position:absolute;inset:0;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:7px;background:linear-gradient(150deg,var(--cc),#0a0d12 125%);border:1px solid #ffffff2e;border-top-color:#ffffff60;box-shadow:0 18px 36px #000b;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}" +
    ".cn .card i{display:block;height:7px;border-radius:6px;background:#ffffff26}.cn .card i+i{width:66%}.cn .card em{margin-top:auto;height:22px;border-radius:8px;background:#ffffff33}" +
    ".cn .cap{display:grid;align-content:end;padding:0 6vw calc(var(--ch)*.12);font-size:clamp(24px,7vw,40px);font-weight:800;line-height:1;letter-spacing:-.03em;text-shadow:0 4px 26px #000}" +
    ".cn .fade{background:linear-gradient(transparent 60%,var(--pg,#f4f6f3))}" +
    (dash ? "" : ".cn+.sheet{position:relative;z-index:1}") +
    "@media (prefers-reduced-motion:reduce){.cn .bk,.cn .fl{animation:none}}";
  document.head.appendChild(st);

  var cn = document.createElement("section");
  cn.className = "cn";
  cn.setAttribute("aria-hidden", "true");
  function L(c, h) { return '<div class="L ' + c + '">' + (h || "") + "</div>"; }
  var tones = ["color-mix(in srgb,var(--a) 35%,#1a2230)", "color-mix(in srgb,var(--a) 65%,#1a2230)", "var(--a)"];
  cn.innerHTML = L("bg") + L("sky") + L("far") + L("beam") + L("word", "<span>" + C.word + "</span>") +
    L("logo", '<img src="' + base + 'logo.png" alt="">') +
    L("scene", '<div class="fl"><div class="stack">' + C.cards.map(function (t, i) { return '<div class="card" style="--cc:' + tones[i] + '">' + t + "<i></i><i></i><em></em></div>"; }).join("") + "</div></div>") +
    L("near") + L("cap", "<span>" + C.line + "</span>") + L("fade");
  var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  function bokeh(el, n, a, b, cols, op) { for (var i = 0; i < n; i++) { var d = document.createElement("div"); d.className = "bk"; d.style.cssText = "--x:" + (rnd() * 100 - 6) + "%;--y:" + (rnd() * 120 - 10) + "%;--s:" + (a + rnd() * (b - a)) + "px;--o:" + (op * (0.5 + rnd() * 0.5)) + ";--c:" + cols[i % cols.length] + ";animation-delay:-" + (rnd() * 9) + "s"; el.appendChild(d); } }
  var q = function (s) { return cn.querySelector(s); };
  var sky = q(".sky"), far = q(".far"), near = q(".near"), beam = q(".beam"), word = q(".word"), logo = q(".logo"), stack = q(".stack"), cap = q(".cap"), bg = q(".bg");
  bokeh(far, 10, 22, 60, ["#ffd93d", "#f70201", "#ffb347", "#fff4c7"], 0.5);
  bokeh(near, 4, 80, 160, ["#ffd93d", C.a], 0.28);
  var cards = [].slice.call(cn.querySelectorAll(".card"));
  var bodyBg = getComputedStyle(document.body).backgroundColor;
  if (dash) { cn.style.setProperty("--pg", bodyBg); anchor.before(cn); }
  else { var old = document.querySelector(".hero"); if (old) old.style.display = "none"; document.body.style.background = "#07090c"; anchor.before(cn); }

  var clamp = function (x) { return Math.min(1, Math.max(0, x)); }, ease = function (t) { return t * t * (3 - 2 * t); }, lerp = function (a, b, t) { return a + (b - a) * t; };
  function draw(p) {
    var ex = ease(clamp(p * 1.5)), focus = 2 - p * 2;
    cn.style.setProperty("--lx", 20 + p * 60 + "%");
    sky.style.transform = "translate3d(0," + -p * 6 + "vh,0) scale(" + (1 + p * 0.2) + ")"; sky.style.filter = "blur(" + lerp(3, 8, p) + "px)";
    far.style.transform = "translate3d(0," + -p * 12 + "vh,0)"; far.style.filter = "blur(" + lerp(4, 8, p) + "px)";
    beam.style.transform = "rotate(" + lerp(-18, 10, p) + "deg) translate3d(" + lerp(-10, 16, p) + "vw,0,0)";
    word.style.transform = "translate3d(0," + -p * 18 + "vh,0) scale(" + (1 + p * 0.25) + ")"; word.style.opacity = 1 - p * 0.5;
    logo.style.transform = "translate3d(0," + -p * 10 + "vh,0) scale(" + (1 + p * 0.5) + ")"; logo.style.opacity = 1 - p * 0.7; logo.style.filter = "blur(" + p * 8 + "px)";
    stack.style.transform = "rotateX(" + lerp(14, 58, ex) + "deg) rotateZ(" + lerp(-6, -34, ex) + "deg) scale(" + lerp(1, 0.9, ex) + ")";
    cards.forEach(function (c, i) { c.style.transform = "translate3d(" + -i * ex * 10 + "px," + -i * ex * 4 + "px," + i * (4 + ex * 64) + "px)"; c.style.filter = "blur(" + (Math.abs(i - focus) * 1.2 * ex).toFixed(2) + "px)"; });
    near.style.transform = "translate3d(0," + -p * 60 + "vh,0)"; near.style.filter = "blur(12px)";
    cap.style.transform = "translate3d(0," + lerp(0, -24, p) + "px,0)"; cap.style.opacity = 1 - p * 0.9;
  }
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(0.4); return; }
  var tick = false;
  function on() { if (tick) return; tick = true; requestAnimationFrame(function () { draw(clamp(scrollY / Math.max(1, cn.offsetHeight * 0.9))); tick = false; }); }
  addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); on();
})();

