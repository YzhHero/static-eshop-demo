// i18n.js — bilingual dictionary loader and DOM applier.
// Source of truth: assets/data/i18n.json
// Lang stored in localStorage.lang ("en" | "zh"); dispatches "langchange" on switch.

(function () {
  const NS = (window.SE = window.SE || {});

  function rootUrl(p) {
    const root = (document.documentElement.dataset.root || "./").replace(/\/?$/, "/");
    return root + String(p || "").replace(/^\//, "");
  }
  NS.rootUrl = rootUrl;

  const I18N = {
    state: { lang: "en", dict: null, ready: null },

    init() {
      const saved = localStorage.getItem("lang");
      this.state.lang = saved === "zh" ? "zh" : "en";
      document.documentElement.lang = this.state.lang;
      this.state.ready = fetch(rootUrl("assets/data/i18n.json"))
        .then((r) => r.json())
        .then((dict) => {
          this.state.dict = dict;
          this.applyAll();
        })
        .catch((err) => {
          console.warn("i18n: failed to load dictionary", err);
        });
      return this.state.ready;
    },

    t(key) {
      const item = this.state.dict && this.state.dict[key];
      if (!item) return key;
      return item[this.state.lang] || item.en || key;
    },

    setLang(lang) {
      if (lang !== "en" && lang !== "zh") return;
      if (lang === this.state.lang) return;
      this.state.lang = lang;
      localStorage.setItem("lang", lang);
      document.documentElement.lang = lang;
      this.applyAll();
      window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
    },

    applyAll(scope) {
      const root = scope || document;
      root.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = this.t(el.dataset.i18n);
      });
      root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
        const pairs = el.dataset.i18nAttr.split(",");
        pairs.forEach((pair) => {
          const idx = pair.indexOf(":");
          if (idx === -1) return;
          const attr = pair.slice(0, idx).trim();
          const key = pair.slice(idx + 1).trim();
          if (attr && key) el.setAttribute(attr, this.t(key));
        });
      });
    },

    get lang() {
      return this.state.lang;
    },
  };

  NS.i18n = I18N;
})();
