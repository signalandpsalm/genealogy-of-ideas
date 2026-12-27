/* Talks to the Windows app when the page runs inside it; does nothing in a browser.
   Sends the current theme colours so the native title bar matches the page. */
(function () {
  "use strict";
  var host = window.chrome && window.chrome.webview;
  if (!host) return;

  var root = document.documentElement;
  root.classList.add("is-desktop");

  function sendTheme() {
    var css = getComputedStyle(root);
    host.postMessage({
      type: "theme",
      dark: root.dataset.theme === "dark",
      background: css.getPropertyValue("--surface").trim(),
      text: css.getPropertyValue("--ink").trim(),
    });
  }

  new MutationObserver(sendTheme).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  sendTheme();

  document.addEventListener("keydown", function (e) {
    if (e.key === "F11") {
      e.preventDefault();
      host.postMessage({ type: "fullscreen" });
    }
  });
})();
