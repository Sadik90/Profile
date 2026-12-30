/* Language menu for every page of the site (added 2026-12-30).
   English is the original. Korean, Chinese, Japanese, Spanish and Nepali come from Google's
   website translator, loaded only after a visitor picks one of those languages.
   The menu labels and the top menu links are translated by hand (Google turns "Book" into "a book").
   The choice is remembered (localStorage "site-lang") and can be set by link: ?lang=ko, zh, ja, es, ne or en. */
(function () {
  if (window.__sbLang) return;
  window.__sbLang = true;

  var LANGS = [
    { code: "en", g: "en", name: "English", short: "EN" },
    { code: "ko", g: "ko", name: "한국어", short: "KO" },
    { code: "zh", g: "zh-CN", name: "中文", short: "ZH" },
    { code: "ja", g: "ja", name: "日本語", short: "JA" },
    { code: "es", g: "es", name: "Español", short: "ES" },
    { code: "ne", g: "ne", name: "नेपाली", short: "NE" }
  ];

  /* Hand-made labels for the menu links (by href) and a few buttons. */
  var T = {
    "#trending":   { ko: "트렌딩 트윗", zh: "热门推文", ja: "トレンド投稿", es: "Tendencias", ne: "ट्रेन्डिङ ट्विट" },
    "#services":   { ko: "서비스", zh: "服务", ja: "サービス", es: "Servicios", ne: "सेवाहरू" },
    "#book":       { ko: "예약", zh: "预约", ja: "予約", es: "Reservar", ne: "बुकिङ" },
    "#work":       { ko: "연구", zh: "研究", ja: "研究", es: "Investigación", ne: "अनुसन्धान" },
    "#about":      { ko: "소개", zh: "关于我", ja: "プロフィール", es: "Sobre mí", ne: "परिचय" },
    "#media":      { ko: "미디어", zh: "媒体", ja: "メディア", es: "Medios", ne: "मिडिया" },
    "#awards":     { ko: "수상", zh: "荣誉", ja: "受賞", es: "Reconocimientos", ne: "सम्मान" },
    "#modelling":  { ko: "모델", zh: "模特", ja: "モデル", es: "Modelaje", ne: "मोडलिङ" },
    "#references": { ko: "추천인", zh: "推荐人", ja: "推薦者", es: "Referencias", ne: "सिफारिसकर्ता" },
    "#contact":    { ko: "연락처", zh: "联系", ja: "お問い合わせ", es: "Contacto", ne: "सम्पर्क" },
    "collaborate": { ko: "협업하기", zh: "合作", ja: "共同研究", es: "Colaborar", ne: "सहकार्य" },
    "allposts":    { ko: "전체 글", zh: "全部文章", ja: "すべての投稿", es: "Todas las entradas", ne: "सबै पोस्ट" },
    "language":    { en: "Language", ko: "언어", zh: "语言", ja: "言語", es: "Idioma", ne: "भाषा" },
    "note":        { en: "Other languages are translated automatically by Google.", ko: "Google 자동 번역입니다. 원문은 영어입니다.", zh: "由 Google 自动翻译，原文为英文。", ja: "Google による自動翻訳です。原文は英語です。", es: "Traducción automática de Google. El original está en inglés.", ne: "Google द्वारा स्वचालित अनुवाद। मूल भाषा अङ्ग्रेजी हो।" }
  };

  function find(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code || LANGS[i].g === code) return LANGS[i];
    return null;
  }
  function store(code) { try { localStorage.setItem("site-lang", code); } catch (e) {} }
  function saved() { try { return localStorage.getItem("site-lang"); } catch (e) { return null; } }
  function cookieLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function setCookie(g) {
    document.cookie = "googtrans=/en/" + g + ";path=/;max-age=31536000;SameSite=Lax";
  }
  function clearCookie() {
    var h = location.hostname, past = ";expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "googtrans=" + past + ";path=/";
    document.cookie = "googtrans=" + past + ";path=/;domain=" + h;
    document.cookie = "googtrans=" + past + ";path=/;domain=." + h;
  }

  /* Work out the current language: ?lang= link first, then the saved choice, then the cookie. */
  var cur = null;
  var qp = (location.search.match(/[?&]lang=([a-zA-Z-]+)/) || [])[1];
  if (qp && find(qp)) { cur = find(qp); store(cur.code); }
  if (!cur && saved()) cur = find(saved());
  if (!cur && cookieLang()) cur = find(cookieLang());
  if (!cur) cur = LANGS[0];
  if (cur.code === "en") { if (cookieLang()) clearCookie(); }
  else setCookie(cur.g);

  /* Styles (kept here so one file serves the homepage and every sub-page). */
  var css = "" +
    ".sb-lang{position:relative;flex:none;font-family:var(--font,system-ui,sans-serif)}" +
    ".sb-lang-btn{display:inline-flex;align-items:center;gap:6px;height:42px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font:600 13px/1 var(--font,system-ui,sans-serif);letter-spacing:0;text-transform:none;cursor:pointer;white-space:nowrap}" +
    ".sb-lang-btn:hover,.sb-lang-btn[aria-expanded=true]{border-color:var(--accent)}" +
    ".sb-lang-btn svg{width:17px;height:17px;flex:none}" +
    ".sb-lang-btn .sb-caret{font-size:9px;opacity:.7}" +
    ".top .sb-lang-btn{height:auto;padding:.35rem .75rem;background:var(--panel,transparent)}" +
    ".sb-lang-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:1000;min-width:200px;margin:0;padding:6px;list-style:none;background:var(--surface,var(--bg,#fff));color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 32px -12px rgba(11,37,69,.35)}" +
    ".sb-lang-menu[hidden]{display:none}" +
    ".sb-lang-menu .sb-lang-h{padding:6px 10px 4px;font:600 11px/1.3 var(--mono,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}" +
    ".sb-lang-menu button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;border:0;border-radius:9px;background:transparent;color:inherit;font:500 15px/1.2 var(--font,system-ui,sans-serif);text-align:left;cursor:pointer;letter-spacing:0;text-transform:none}" +
    ".sb-lang-menu button:hover,.sb-lang-menu button:focus-visible{background:var(--soft,rgba(11,92,148,.08));outline:none}" +
    ".sb-lang-menu button[aria-checked=true]{color:var(--accent);font-weight:700}" +
    ".sb-lang-menu button[aria-checked=true]::after{content:'✓'}" +
    ".sb-lang-menu .sb-lang-en{font:500 11px/1 var(--mono,monospace);color:var(--muted);letter-spacing:.06em}" +
    ".sb-lang-note{margin:4px 10px 6px;padding-top:8px;border-top:1px solid var(--line);font:400 12px/1.45 var(--font,system-ui,sans-serif);color:var(--muted);letter-spacing:0;text-transform:none}" +
    ".sb-lang-float{position:fixed;right:14px;bottom:14px;z-index:1000}" +
    ".sb-lang-float .sb-lang-menu{top:auto;bottom:calc(100% + 8px)}" +
    "@media (min-width:1181px) and (max-width:1560px){.site-header .nav{gap:10px}.site-header .nav-links{gap:10px}.site-header .sb-lang-btn{padding:0 10px;gap:5px}.site-header .sb-lang-btn .sb-caret{display:none}}" +
    "@media (min-width:1181px) and (max-width:1359px){.site-header .nav .cta{display:none}}" +
    "@media (max-width:640px){.site-header .sb-lang-btn{padding:0 10px}.site-header .sb-lang-btn .sb-caret{display:none}.top .sb-lang-btn{padding:.35rem .6rem}}" +
    /* Hide Google's own bar, tooltip and highlight; keep the page where it was. */
    "#sb-gt,.goog-te-banner-frame,iframe.skiptranslate,body>.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-yAWNEb-L7lbkb{display:none!important}" +
    "html.translated-ltr body,html.translated-rtl body,body{top:0!important}" +
    ".goog-text-highlight,font[style]{background:none!important;box-shadow:none!important}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';

  function label(key, code) {
    var e = T[key];
    if (!e) return null;
    return e[code] || e.en || null;
  }

  /* Swap the menu links to the hand-made labels and keep Google away from them. */
  function relabel(code) {
    var links = document.querySelectorAll(".nav-links a[href^='#'], .site-header .cta, .top nav a[href='index.html']");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var key = a.classList.contains("cta") ? "collaborate" : (a.getAttribute("href") === "index.html" ? "allposts" : a.getAttribute("href"));
      if (!T[key]) continue;
      if (!a.hasAttribute("data-en")) a.setAttribute("data-en", a.textContent);
      var txt = code === "en" ? a.getAttribute("data-en") : (T[key][code] || a.getAttribute("data-en"));
      a.textContent = txt;
      if (code === "en") a.classList.remove("notranslate"); else a.classList.add("notranslate");
    }
  }

  /* Things Google should never touch: the name, code, email pieces, the menu itself. */
  function protect() {
    var sel = ".brand b, .site-header .brand, .top .brand, .logo, code, pre, kbd, .sb-lang, [data-u], .ref-mail, #email-text, .contact-lines i, .contact-lines a, .stats b, script, style";
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) els[i].classList.add("notranslate");
  }

  var gtLoaded = false;
  function loadGoogle() {
    if (gtLoaded) return;
    gtLoaded = true;
    var holder = document.createElement("div");
    holder.id = "sb-gt";
    holder.className = "notranslate";
    document.body.appendChild(holder);
    window.__sbGtInit = function () {
      try {
        new google.translate.TranslateElement({
          pageLanguage: "en",
          includedLanguages: "en,ko,zh-CN,ja,es,ne",
          autoDisplay: false
        }, "sb-gt");
      } catch (e) {}
    };
    var s = document.createElement("script");
    s.src = "https://translate.googleapis.com/translate_a/element.js?cb=__sbGtInit";
    s.async = true;
    document.body.appendChild(s);
  }

  /* After the widget is ready, switching between non-English languages needs no reload. */
  function applyViaCombo(g, tries) {
    var combo = document.querySelector("#sb-gt select.goog-te-combo, select.goog-te-combo");
    if (combo) {
      combo.value = g;
      combo.dispatchEvent(new Event("change"));
      return;
    }
    if ((tries || 0) < 40) setTimeout(function () { applyViaCombo(g, (tries || 0) + 1); }, 150);
  }

  function choose(lang) {
    if (lang.code === cur.code) return;
    var wasEn = cur.code === "en";
    store(lang.code);
    if (lang.code === "en") {
      clearCookie();
      location.reload();
      return;
    }
    setCookie(lang.g);
    cur = lang;
    paint();
    relabel(lang.code);
    document.documentElement.setAttribute("data-site-lang", lang.code);
    if (wasEn && !gtLoaded) loadGoogle(); else applyViaCombo(lang.g);
  }

  var btn, menu, items = [], note, head;
  function paint() {
    if (!btn) return;
    btn.querySelector(".sb-cur").textContent = cur.short;
    btn.setAttribute("aria-label", label("language", cur.code) + ": " + cur.name);
    btn.setAttribute("title", label("language", cur.code));
    head.textContent = label("language", cur.code) + " · Language";
    if (cur.code === "en") head.textContent = "Language";
    note.textContent = label("note", cur.code);
    for (var i = 0; i < items.length; i++) items[i].setAttribute("aria-checked", items[i].getAttribute("data-code") === cur.code ? "true" : "false");
  }

  function build() {
    var wrap = document.createElement("div");
    wrap.className = "sb-lang notranslate";
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sb-lang-btn";
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "sb-lang-menu");
    btn.innerHTML = GLOBE + '<span class="sb-cur"></span><span class="sb-caret" aria-hidden="true">▼</span>';
    menu = document.createElement("div");
    menu.className = "sb-lang-menu";
    menu.id = "sb-lang-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    head = document.createElement("div");
    head.className = "sb-lang-h";
    menu.appendChild(head);
    LANGS.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "menuitemradio");
      b.setAttribute("data-code", l.code);
      b.setAttribute("lang", l.g);
      b.innerHTML = '<span>' + l.name + '</span>';
      b.addEventListener("click", function () { close(); choose(l); });
      items.push(b);
      menu.appendChild(b);
    });
    note = document.createElement("p");
    note.className = "sb-lang-note";
    menu.appendChild(note);
    wrap.appendChild(btn);
    wrap.appendChild(menu);

    function open() { menu.hidden = false; btn.setAttribute("aria-expanded", "true"); var c = menu.querySelector("[aria-checked=true]") || items[0]; c.focus(); }
    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); if (menu.hidden) open(); else close(); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") { close(); btn.focus(); }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var i = items.indexOf(document.activeElement);
        i = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
        items[i].focus();
      }
    });

    /* Place it: homepage header (before the light/dark button), sub-page header, or a floating button. */
    var theme = document.getElementById("theme-btn");
    var mode = document.getElementById("mode-btn");
    if (theme && theme.parentNode) theme.parentNode.insertBefore(wrap, theme);
    else if (mode && mode.parentNode) mode.parentNode.insertBefore(wrap, mode);
    else { wrap.classList.add("sb-lang-float"); document.body.appendChild(wrap); }
    paint();
  }

  function start() {
    build();
    protect();
    document.documentElement.setAttribute("data-site-lang", cur.code);
    if (cur.code !== "en") { relabel(cur.code); loadGoogle(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
