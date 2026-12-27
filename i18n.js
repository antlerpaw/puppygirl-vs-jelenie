// PawI18n: real in-game PL | EN | SZ language toggle (no string dump page).
// Language: ?lang=pl|en|sz wins, else localStorage paw-lang, else en.
// Translation happens in place on DOM text nodes plus placeholder, title
// and aria-label attributes. Original English is kept per node, so EN
// restores exactly. A debounced MutationObserver retranslates dynamic
// menus, HUD, toasts and dialogs as the game rewrites them.
// Canvas-drawn text cannot be DOM-translated. This game draws no HUD text on canvas (the only fillText is the bug-report screenshot stamp), so the DOM pass covers the whole UI.
// SZ cipher legend: c = the player subject, act symbols + start/play,
// ~ pause/hold, > resume/next/load, @ restart/retry, . end/save,
// ! win/important, x lose/close, ? help/search, - less/remove,
// : value/label, = is. Topic codes: S3 Snake 3D, PJ Puppygirl vs
// Jelenie, MD modes, RM rhythm, UI interface, MB mobile, LK link,
// GH GitHub, K key/thing. Icons and numbers carry the rest. SZ values
// contain no English or Polish words, only codes, symbols and icons.
// Mode names and descriptions are game content and stay as authored;
// every static UI string and the common dynamic strings are covered.
(function () {
  "use strict";

  var DICT = {
    "Puppygirl vs Jelenie 3D 🐾🦌": {
      "pl": "Puppygirl vs Jelenie 3D 🐾🦌",
      "sz": "🐾PJ🦌"
    },
    "🐾 Puppygirl vs Jelenie 3D": {
      "pl": "🐾 Puppygirl vs Jelenie 3D",
      "sz": "🐾PJ🦌"
    },
    "🐾 Puppygirl vs Jelenie 🦌": {
      "pl": "🐾 Puppygirl vs Jelenie 🦌",
      "sz": "🐾PJ🦌"
    },
    "Antler & Paw Labs - collect the bones, do not get trampled!": {
      "pl": "Antler & Paw Labs - zbieraj kości, nie daj się stratować!",
      "sz": "🦌🐾 🦴c+ c-PJ"
    },
    "DASH": {
      "pl": "DASH",
      "sz": "💨c:"
    },
    "The deer herd defends the meadow and the puppygirl wants the": {
      "pl": "Stado jeleni broni łąki, a puppygirl chce",
      "sz": "🦌c~ 🌿 🐾c+"
    },
    "bones": {
      "pl": "kości",
      "sz": "🦴"
    },
    ". Deer chase you and periodically": {
      "pl": ". Jelenie Cię gonią i co jakiś czas",
      "sz": ". 🦌c>"
    },
    "charge": {
      "pl": "szarżują",
      "sz": "🦌💨"
    },
    "- watch for the head-down telegraph!": {
      "pl": "- uważaj na sygnał opuszczonej głowy!",
      "sz": "- 🦌⬇️c!"
    },
    "move  ·": {
      "pl": "ruch ·",
      "sz": "c> ·"
    },
    "Shift": {
      "pl": "Shift",
      "sz": "Shift"
    },
    "Space": {
      "pl": "Spacja",
      "sz": "Space"
    },
    "dash  ·": {
      "pl": "dash ·",
      "sz": "💨 ·"
    },
    "pause  ·": {
      "pl": "pauza ·",
      "sz": "c~PJ ·"
    },
    "restart": {
      "pl": "od nowa",
      "sz": "c@PJ"
    },
    "On mobile: joystick + 💨 button": {
      "pl": "Na telefonie: joystick + przycisk 💨",
      "sz": "📱MB 🕹️+💨"
    },
    "▶ PLAY": {
      "pl": "▶ GRAJ",
      "sz": "c+PJ"
    },
    "↻ PLAY AGAIN": {
      "pl": "↻ GRAJ PONOWNIE",
      "sz": "c@PJ"
    },
    "🎲 Random mode": {
      "pl": "🎲 Losowy tryb",
      "sz": "🎲MD"
    },
    "👑 Mode of the Day": {
      "pl": "👑 Tryb dnia",
      "sz": "👑MD"
    },
    "👑 Play today's mode": {
      "pl": "👑 Zagraj w dzisiejszy tryb",
      "sz": "👑c+MD"
    },
    "📋 Copy share card": {
      "pl": "📋 Kopiuj kartę udostępniania",
      "sz": "📋c."
    },
    "📚 Browse all modes": {
      "pl": "📚 Przeglądaj wszystkie tryby",
      "sz": "📚MD"
    },
    "✨ New era handcrafted": {
      "pl": "✨ Nowa era, robione ręcznie",
      "sz": "✨MD"
    },
    "New era handcrafted": {
      "pl": "Nowa era, robione ręcznie",
      "sz": "✨MD"
    },
    "◀ Prev": {
      "pl": "◀ Poprzednia",
      "sz": "◀c-"
    },
    "Next ▶": {
      "pl": "Następna ▶",
      "sz": "c>▶"
    },
    "Go": {
      "pl": "Idź",
      "sz": "c>"
    },
    "🔎 Search modes...": {
      "pl": "🔎 Szukaj trybów...",
      "sz": "🔎MD..."
    },
    "Mode of the Day card": {
      "pl": "Karta trybu dnia",
      "sz": "👑MD"
    },
    "Hand-drawn crown": {
      "pl": "Korona rysowana ręcznie",
      "sz": "👑🖐️"
    },
    "Browse filter": {
      "pl": "Filtr przeglądania",
      "sz": "📚c:"
    },
    "Jump to page": {
      "pl": "Skocz do strony",
      "sz": "📄c>"
    },
    "🏆 Puppygirl wins! 🐾": {
      "pl": "🏆 Puppygirl wygrywa! 🐾",
      "sz": "🏆c!PJ 🐾"
    },
    "🦌 The deer win!": {
      "pl": "🦌 Jelenie wygrywają!",
      "sz": "🦌c!PJ"
    },
    "🦌💨 Charge!": {
      "pl": "🦌💨 Szarża!",
      "sz": "🦌💨c!"
    },
    "💨 Dash!": {
      "pl": "💨 Dash!",
      "sz": "💨c>"
    },
    "📋 Share card copied!": {
      "pl": "📋 Karta udostępniania skopiowana!",
      "sz": "📋c."
    },
    "· same for everyone": {
      "pl": "· tak samo dla wszystkich",
      "sz": "·c:"
    },
    "✨ NEW ERA ·": {
      "pl": "✨ NOWA ERA ·",
      "sz": "✨MD ·"
    },
    "👑 MODE OF THE DAY ·": {
      "pl": "👑 TRYB DNIA ·",
      "sz": "👑MD ·"
    },
    "Mode:": {
      "pl": "Tryb:",
      "sz": "MD:"
    },
    "Game could not start": {
      "pl": "Gra nie mogła się uruchomić",
      "sz": "c-PJ"
    },
    "The 3D engine did not load on this device. This is a known mobile issue we are fixing, it is not your fault.": {
      "pl": "Silnik 3D nie wczytał się na tym urządzeniu. To znany problem mobilny, który naprawiamy, to nie Twoja wina.",
      "sz": "c-PJ 📱 c?"
    },
    "Reload game": {
      "pl": "Wczytaj grę ponownie",
      "sz": "c@PJ"
    },
    "Still blank after reload? Tap the ladybug button and send a report, it helps the DAO fix your exact phone.": {
      "pl": "Nadal pusto po ponownym wczytaniu? Stuknij przycisk biedronki i wyślij raport, pomoże to DAO naprawić dokładnie Twój telefon.",
      "sz": "🐞c> 📱c?"
    },
    "Report a bug (B) - no account needed": {
      "pl": "Zgłoś błąd (B) - konto nie jest potrzebne",
      "sz": "🐞B"
    },
    "Report a bug": {
      "pl": "Zgłoś błąd",
      "sz": "🐞c>"
    },
    "What happened? What did you expect instead?": {
      "pl": "Co się stało? Czego się spodziewałeś zamiast tego?",
      "sz": "🐞c?"
    },
    "Copied. Paste it anywhere the herd will see it. 🦌": {
      "pl": "Skopiowano. Wklej to gdziekolwiek, gdzie stado to zobaczy. 🦌",
      "sz": "📋c. 🦌"
    },
    "Copy failed in this browser. Use Send or Share instead.": {
      "pl": "Kopiowanie nie udało się w tej przeglądarce. Użyj Wyślij albo Udostępnij.",
      "sz": "📋c- c>"
    },
    "Copying images is not allowed here. Use Download or Share instead.": {
      "pl": "Kopiowanie obrazów jest tu niedozwolone. Użyj Pobierz albo Udostępnij.",
      "sz": "🖼️c- c>"
    },
    "No share sheet here, so we copied the report and downloaded the screenshot. 📋📸": {
      "pl": "Brak arkusza udostępniania, więc skopiowaliśmy raport i pobraliśmy zrzut ekranu. 📋📸",
      "sz": "📋c. 📸c."
    },
    "Screenshot copied. Paste it into any chat or mail. 🖼": {
      "pl": "Zrzut ekranu skopiowany. Wklej go do dowolnego czatu albo maila. 🖼",
      "sz": "📸c."
    },
    "Sending report to the herd… 🦌": {
      "pl": "Wysyłanie raportu do stada… 🦌",
      "sz": "🐞c>… 🦌"
    },
    "Sent! The herd has your report and screenshot. Thank you 🐾🦌": {
      "pl": "Wysłano! Stado ma Twój raport i zrzut ekranu. Dziękujemy 🐾🦌",
      "sz": "🐞c! 🐾🦌"
    },
    "Sharing is not available in this browser.": {
      "pl": "Udostępnianie jest niedostępne w tej przeglądarce.",
      "sz": "📤c-"
    },
    "Choose mascot": {
      "pl": "Wybierz maskotkę",
      "sz": "🐾c:"
    },
    "SKIN": {
      "pl": "SKIN",
      "sz": "🎨"
    },
    "Pause": {
      "pl": "Pauza",
      "sz": "c~PJ"
    },
    "Paused": {
      "pl": "Zapauzowano",
      "sz": "c~PJ"
    },
    "Resume": {
      "pl": "Wznów",
      "sz": "c>PJ"
    },
    "Restart": {
      "pl": "Od nowa",
      "sz": "c@PJ"
    },
    "Play": {
      "pl": "Graj",
      "sz": "c+PJ"
    },
    "Score": {
      "pl": "Wynik",
      "sz": "c:"
    },
    "Lives": {
      "pl": "Życia",
      "sz": "❤️"
    },
    "Level": {
      "pl": "Poziom",
      "sz": "🌲c:"
    },
    "Settings": {
      "pl": "Ustawienia",
      "sz": "⚙️c:"
    },
    "Sound": {
      "pl": "Dźwięk",
      "sz": "🔊c:"
    },
    "Main menu": {
      "pl": "Menu główne",
      "sz": "🏠c:"
    },
    "Browse modes": {
      "pl": "Przeglądaj tryby",
      "sz": "📚MD"
    },
    "Save": {
      "pl": "Zapisz",
      "sz": "💾c."
    },
    "Load": {
      "pl": "Wczytaj",
      "sz": "📂c>"
    },
    "Game over": {
      "pl": "Koniec gry",
      "sz": "c.PJ"
    },
    "You win": {
      "pl": "Wygrywasz",
      "sz": "c!PJ"
    },
    "All": {
      "pl": "Wszystkie",
      "sz": "c:"
    },
    "collected in": {
      "pl": "zebrane w",
      "sz": "🦴c."
    }
  };
  var PATTERNS = [
    { re: /^Page ([\d,]+) of ([\d,]+) · ([\d,]+) modes$/, pl: "Strona $1 z $2 · trybów: $3", sz: "📄$1/$2 · MD $3" },
    { re: /^([\d,]+) modes match your search\. Clear the search to browse all ([\d,]+)\.$/, pl: "Trybów pasujących do wyszukiwania: $1. Wyczyść wyszukiwanie, aby przeglądać wszystkie ($2).", sz: "🔎MD $1/$2" },
    { re: /^Browse all ([\d,]+) modes page by page, or search by name\. ✨ NEW ERA badge marks the ([\d,]+) rewritten per-mode file modes\.$/, pl: "Przeglądaj wszystkie tryby ($1) strona po stronie albo szukaj po nazwie. Znaczek ✨ NOWA ERA oznacza przepisane tryby z osobnym plikiem ($2).", sz: "📚MD $1 ✨MD $2" },
    { re: /^✨ New era handcrafted: ([\d,]+) rewritten modes with a long separate rules file each, almost a separate game\. Old modes stay under Browse all modes\.$/, pl: "✨ Nowa era, robione ręcznie: $1 przepisanych trybów, każdy z długim osobnym plikiem zasad, prawie osobna gra. Stare tryby zostają w Przeglądaj wszystkie tryby.", sz: "✨MD $1 📚MD" },
    { re: /^✨ New era handcrafted \(([\d,]+) per-mode files\)$/, pl: "✨ Nowa era, robione ręcznie ($1 osobnych plików)", sz: "✨MD ($1)" },
    { re: /^🔎 Search ([\d,]+) modes\.\.\.$/, pl: "🔎 Szukaj wśród $1 trybów...", sz: "🔎MD $1..." },
    { re: /^👑 MODE OF THE DAY · (.+) · same for everyone$/, pl: "👑 TRYB DNIA · $1 · tak samo dla wszystkich", sz: "👑MD · $1 · c:" },
    { re: /^✨ NEW ERA · (.+)$/, pl: "✨ NOWA ERA · $1", sz: "✨MD · $1" },
    { re: /^✨ New era handcrafted - long separate rules file, almost a separate game\. (.+)$/, pl: "✨ Nowa era, robione ręcznie - długi osobny plik zasad, prawie osobna gra. $1", sz: "✨MD c:" },
    { re: /^Mode: (.+) \u2014 (.+)$/, pl: "Tryb: $1 - $2", sz: "MD: $1" },
    { re: /^([\d,]+) bones$/, pl: "kości: $1", sz: "🦴$1" },
    { re: /^\. The herd bows to the new queen of the meadow\. It escaped, but it shipped\.$/, pl: ". Stado kłania się nowej królowej łąki. Uciekło, ale się wydało.", sz: ". 🦌c~ 👑🌿 c!PJ" },
    { re: /^Trampled after collecting$/, pl: "Stratowana po zebraniu", sz: "🦌c. 🦴" },
    { re: /^bones\. Dash through the charge, not away from it!$/, pl: "kości. Dashuj przez szarżę, nie od niej!", sz: "🦴. 💨🦌c>" },
    { re: /^Sending failed \((.+)$/, pl: "Wysyłanie nieudane ($1", sz: "🐞c-" },
    { re: /^(.+) Dash back!$/, pl: "$1 Dash wraca!", sz: "💨c>" },
    { re: /^(.+) returns your dash!$/, pl: "$1 zwraca Twój dash!", sz: "💨c>" },
    { re: /^(.+) returns your dash back!$/, pl: "$1 zwraca Twój dash!", sz: "💨c>" },
    { re: /^(.+) Dash to disarm!$/, pl: "$1 Dashuj, aby rozbroić!", sz: "💨c>" },
  ];
  var LANGS = ["pl", "en", "sz"];
  var lang = "en";
  var toggleEl = null;
  var observer = null;
  var applying = false;
  var debounceTimer = null;
  var nodeState = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  var attrState = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CANVAS: 1, TEXTAREA: 1, NOSCRIPT: 1 };

  function translate(text, toLang) {
    var target = toLang || lang;
    if (target === "en" || typeof text !== "string") return text;
    var trimmed = text.trim();
    if (!trimmed) return text;
    var lead = text.slice(0, text.length - text.trimStart().length);
    var trail = text.slice(text.trimEnd().length);
    var hit = DICT[trimmed];
    if (hit && hit[target]) return lead + hit[target] + trail;
    for (var i = 0; i < PATTERNS.length; i++) {
      var p = PATTERNS[i];
      if (p.re.test(trimmed)) {
        return lead + trimmed.replace(p.re, p[target]) + trail;
      }
    }
    return text;
  }

  function inToggle(node) {
    return !!(toggleEl && node && toggleEl.contains(node.nodeType === 1 ? node : node.parentNode));
  }
  function skipped(node) {
    var el = node.nodeType === 1 ? node : node.parentNode;
    while (el && el !== document.body) {
      if (SKIP_TAGS[el.tagName]) return true;
      if (el.isContentEditable) return true;
      el = el.parentNode;
    }
    return false;
  }

  function applyTextNode(node) {
    if (inToggle(node) || skipped(node)) return;
    var current = node.nodeValue;
    if (!current || !current.trim()) return;
    var st = nodeState.get(node);
    var original;
    if (st && current === st.applied) original = st.original;
    else original = current;
    var next = lang === "en" ? original : translate(original, lang);
    nodeState.set(node, { original: original, applied: next });
    if (next !== current) node.nodeValue = next;
  }

  function applyAttr(el, attr) {
    if (inToggle(el) || skipped(el)) return;
    var current = el.getAttribute(attr);
    if (!current || !current.trim()) return;
    var all = attrState.get(el) || {};
    var st = all[attr];
    var original = st && current === st.applied ? st.original : current;
    var next = lang === "en" ? original : translate(original, lang);
    all[attr] = { original: original, applied: next };
    attrState.set(el, all);
    if (next !== current) el.setAttribute(attr, next);
  }

  function apply() {
    if (typeof document === "undefined" || !document.body || applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(applyTextNode);
      var els = document.body.querySelectorAll("[placeholder],[title],[aria-label]");
      els.forEach(function (el) {
        ["placeholder", "title", "aria-label"].forEach(function (attr) {
          if (el.hasAttribute(attr)) applyAttr(el, attr);
        });
      });
      if (document.title) {
        var t = document.title;
        var tst = apply._title;
        var torig = tst && t === tst.applied ? tst.original : t;
        var tnext = lang === "en" ? torig : translate(torig, lang);
        apply._title = { original: torig, applied: tnext };
        if (tnext !== t) document.title = tnext;
      }
    } finally {
      applying = false;
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label"] });
      }
    }
  }

  function scheduleApply() {
    if (applying) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { debounceTimer = null; apply(); }, 120);
  }

  function syncButtons() {
    if (!toggleEl) return;
    toggleEl.querySelectorAll("button[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.style.background = active ? "#ffd23f" : "rgba(17,17,17,.82)";
      btn.style.color = active ? "#111" : "#eee";
      btn.style.fontWeight = active ? "800" : "600";
    });
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0) return lang;
    lang = next;
    try { localStorage.setItem("paw-lang", lang); } catch (e) {}
    if (typeof document !== "undefined") document.documentElement.lang = lang;
    syncButtons();
    apply();
    return lang;
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (LANGS.indexOf(q) >= 0) return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem("paw-lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    return "en";
  }

  function injectToggle() {
    if (toggleEl || !document.body) return;
    toggleEl = document.createElement("div");
    toggleEl.id = "paw-lang-toggle";
    toggleEl.setAttribute("role", "group");
    toggleEl.setAttribute("aria-label", "PL EN SZ");
    toggleEl.style.cssText = "position:fixed;top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));z-index:999999;display:flex;gap:4px;pointer-events:none;font-family:system-ui,sans-serif";
    LANGS.forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = code.toUpperCase();
      btn.setAttribute("data-lang", code);
      btn.setAttribute("aria-pressed", "false");
      btn.style.cssText = "pointer-events:auto;min-width:38px;min-height:32px;padding:4px 8px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:rgba(17,17,17,.82);color:#eee;font-size:13px;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35)";
      btn.addEventListener("click", function () { setLang(code); });
      toggleEl.appendChild(btn);
    });
    document.body.appendChild(toggleEl);
    syncButtons();
  }

  function init() {
    lang = initialLang();
    document.documentElement.lang = lang;
    injectToggle();
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(scheduleApply);
    }
    apply();
  }

  var api = {
    dict: DICT,
    patterns: PATTERNS,
    translate: translate,
    setLang: setLang,
    apply: apply,
    get lang() { return lang; }
  };
  var root = typeof window !== "undefined" ? window : globalThis;
  root.PawI18n = api;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})();
