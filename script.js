(function () {
  var STORAGE_KEY = "lang";
  var DEFAULT_LANG = "en";
  var SK_LIKE = ["sk", "cs"];

  var translations = {
    sk: {
      title: "Hello World",
      subtitle: "Vitajte na našej úvodnej stránke.",
    },
    en: {
      title: "Hello World",
      subtitle: "Welcome to our landing page.",
    },
  };

  function isSupported(lang) {
    return lang === "sk" || lang === "en";
  }

  function readStoredLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return isSupported(stored) ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage nemusí byť dostupný (súkromný režim) */
    }
  }

  function detectBrowserLang() {
    var languages =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language];
    var primary = String(languages[0] || "").toLowerCase().split("-")[0];
    if (SK_LIKE.indexOf(primary) !== -1) {
      return "sk";
    }
    return DEFAULT_LANG;
  }

  function applyLang(lang) {
    var dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  applyLang(readStoredLang() || detectBrowserLang());

  document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      if (!isSupported(lang)) {
        return;
      }
      storeLang(lang);
      applyLang(lang);
    });
  });
})();
