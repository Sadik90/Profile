/* Shared script for posts/ pages: light/dark mode (same setting as the homepage) and the footer year. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("site-mode"); } catch (e) {}
  if (saved === "dark") root.setAttribute("data-mode", "dark");
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("mode-btn");
    function label() { if (btn) btn.textContent = root.getAttribute("data-mode") === "dark" ? "☀️ Light" : "🌙 Dark"; }
    label();
    if (btn) btn.addEventListener("click", function () {
      var next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
      if (next === "dark") root.setAttribute("data-mode", "dark"); else root.removeAttribute("data-mode");
      try { localStorage.setItem("site-mode", next); } catch (e) {}
      label();
    });
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();

/* Language menu (posts/assets/lang.js), loaded on every page that uses this file. */
(function () {
  var me = document.currentScript && document.currentScript.src;
  if (!me || window.__sbLang) return;
  var s = document.createElement("script");
  s.src = me.replace(/post\.js(\?.*)?$/, "lang.js?v=3");
  s.defer = true;
  document.head.appendChild(s);
})();
