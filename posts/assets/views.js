/* Visual explorer for posts: tabs for the 16 views, prev/next, deep links (#v-timeline),
   the 3D cube, exploded-view toggle and annotation highlights. Without this script every view is shown in a row. */
(function () {
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setupExplorer(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll(".vx-tab"));
    var panels = Array.prototype.slice.call(root.querySelectorAll(".vx-panel"));
    var count = root.querySelector(".vx-count");
    var bar = root.querySelector(".vx-tabs");
    if (!tabs.length || tabs.length !== panels.length) return;
    root.classList.add("vx-on");
    var current = 0;

    panels.forEach(function (p, i) {
      var nav = document.createElement("div");
      nav.className = "vx-nav";
      if (i > 0) nav.appendChild(navBtn("← " + tabs[i - 1].getAttribute("data-label"), i - 1));
      if (i < panels.length - 1) { var nb = navBtn(tabs[i + 1].getAttribute("data-label") + " →", i + 1); nb.className = "next"; nav.appendChild(nb); }
      p.appendChild(nav);
    });
    function navBtn(text, to) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = text;
      b.addEventListener("click", function () { select(to, true, true); root.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); });
      return b;
    }

    function select(i, focus, push) {
      current = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) {
        var on = k === current;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (count) count.textContent = "View " + (current + 1) + " of " + tabs.length;
      var t = tabs[current];
      if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = t.offsetLeft - bar.clientWidth / 2 + t.offsetWidth / 2;
      if (focus) t.focus({ preventScroll: true });
      if (push && history.replaceState) history.replaceState(null, "", "#" + panels[current].id);
    }

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false, true); });
      t.addEventListener("keydown", function (e) {
        var k = e.key;
        if (k === "ArrowRight") { select(current + 1, true, true); e.preventDefault(); }
        else if (k === "ArrowLeft") { select(current - 1, true, true); e.preventDefault(); }
        else if (k === "Home") { select(0, true, true); e.preventDefault(); }
        else if (k === "End") { select(tabs.length - 1, true, true); e.preventDefault(); }
      });
    });

    var start = 0, h = (location.hash || "").slice(1);
    panels.forEach(function (p, i) { if (p.id === h) start = i; });
    select(start, false, false);
    if (h && panels[start].id === h) setTimeout(function () { root.scrollIntoView({ block: "start" }); }, 60);
  }

  function setupCube(wrap) {
    var cube = wrap.querySelector(".vx-cube");
    var scene = wrap.querySelector(".vx-scene");
    if (!cube || !scene) return;
    var faces = { front: [0, 0], right: [0, -90], back: [0, -180], left: [0, 90], top: [-90, 0], bottom: [90, 0] };
    var rx = -18, ry = -28;
    var btns = Array.prototype.slice.call(wrap.querySelectorAll("[data-face]"));
    var spinBtn = wrap.querySelector("[data-spin]");
    function apply() { cube.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)"; }
    function stopSpin() { cube.classList.remove("spin"); if (spinBtn) spinBtn.setAttribute("aria-pressed", "false"); }
    function mark(name) { btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-face") === name ? "true" : "false"); }); }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = faces[b.getAttribute("data-face")];
        stopSpin(); rx = f[0] === 0 ? -10 : f[0]; ry = f[1] + (f[0] === 0 ? -8 : 0); apply(); mark(b.getAttribute("data-face"));
      });
    });
    if (spinBtn) spinBtn.addEventListener("click", function () {
      var on = !cube.classList.contains("spin");
      if (on) { cube.style.transform = ""; cube.classList.add("spin"); mark(""); }
      else stopSpin();
      spinBtn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (!reduce) { cube.classList.add("spin"); if (spinBtn) spinBtn.setAttribute("aria-pressed", "true"); }
    else apply();
    var drag = null;
    scene.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, y: e.clientY, rx: rx, ry: ry }; if (cube.classList.contains("spin")) stopSpin(); cube.style.transition = "none"; scene.setPointerCapture && scene.setPointerCapture(e.pointerId); mark(""); });
    scene.addEventListener("pointermove", function (e) { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * 0.6; rx = Math.max(-80, Math.min(80, drag.rx - (e.clientY - drag.y) * 0.6)); apply(); });
    function end() { if (!drag) return; drag = null; cube.style.transition = ""; }
    scene.addEventListener("pointerup", end); scene.addEventListener("pointercancel", end);
  }

  function setupExplode(el) {
    var core = el.querySelector(".vx-ex-core");
    if (!core) return;
    core.setAttribute("role", "button"); core.tabIndex = 0;
    function toggle() { el.classList.toggle("assembled"); }
    core.addEventListener("click", toggle);
    core.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  }

  function setupAnnot(el) {
    var marks = el.querySelectorAll("mark[data-n]"), notes = el.querySelectorAll(".vx-notes li[data-n]");
    function on(n, v) {
      Array.prototype.forEach.call(marks, function (m) { if (m.getAttribute("data-n") === n) m.classList.toggle("on", v); });
      Array.prototype.forEach.call(notes, function (m) { if (m.getAttribute("data-n") === n) m.classList.toggle("on", v); });
    }
    Array.prototype.forEach.call(Array.prototype.concat.call([], Array.prototype.slice.call(marks), Array.prototype.slice.call(notes)), function (x) {
      var n = x.getAttribute("data-n");
      x.addEventListener("mouseenter", function () { on(n, true); });
      x.addEventListener("mouseleave", function () { on(n, false); });
    });
  }

  ready(function () {
    if (document.documentElement.getAttribute("data-vx-ready")) return;
    document.documentElement.setAttribute("data-vx-ready", "1");
    Array.prototype.forEach.call(document.querySelectorAll("[data-vx]"), setupExplorer);
    Array.prototype.forEach.call(document.querySelectorAll(".vx-cube-wrap"), setupCube);
    Array.prototype.forEach.call(document.querySelectorAll(".vx-explode"), setupExplode);
    Array.prototype.forEach.call(document.querySelectorAll(".vx-annot"), setupAnnot);
  });
})();
