/* Talks to the Windows or Android app when the page runs inside one; does nothing in a browser.
   Sends the current theme colours so the native title or status bar matches the page. */
(function () {
  "use strict";
  var windows = window.chrome && window.chrome.webview;
  var android = window.GenealogyAndroid;
  if (!windows && !android) return;

  var root = document.documentElement;
  root.classList.add(android ? "is-android" : "is-desktop");

  function sendTheme() {
    var css = getComputedStyle(root);
    var dark = root.dataset.theme === "dark";
    if (android) {
      // The page runs right up to the status bar, so match the page itself.
      android.setTheme(dark, css.getPropertyValue("--bg").trim());
      return;
    }
    windows.postMessage({
      type: "theme",
      dark: dark,
      background: css.getPropertyValue("--surface").trim(),
      text: css.getPropertyValue("--ink").trim(),
    });
  }

  new MutationObserver(sendTheme).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  sendTheme();

  if (!windows) return;
  document.addEventListener("keydown", function (e) {
    if (e.key === "F11") {
      e.preventDefault();
      windows.postMessage({ type: "fullscreen" });
    }
  });
})();
