// Apply a saved preference before CSS is evaluated. English remains the default.
(() => {
  "use strict";
  let language = "en";
  try {
    const saved = window.localStorage.getItem("jm-site-language");
    if (saved === "ko") language = "ko";
  } catch (_) {
    // Language selection still works for this page without persistent storage.
  }
  document.documentElement.lang = language;
})();
