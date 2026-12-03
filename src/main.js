/* Surat Binusa — custom title bar logic (Tauri global API, no bundler needed) */
(function () {
  "use strict";

  var HOME_URL = "https://surat.binusa.my.id/dashboard";

  var iframe = document.getElementById("webview");
  var splash = document.getElementById("splash");
  var btnRefresh = document.getElementById("btn-refresh");
  var btnMin = document.getElementById("btn-min");
  var btnMax = document.getElementById("btn-max");
  var btnClose = document.getElementById("btn-close");
  var iconMax = document.getElementById("icon-maximize");
  var iconRestore = document.getElementById("icon-restore");

  function tauriWindow() {
    if (window.__TAURI__ && window.__TAURI__.window) {
      return window.__TAURI__.window.getCurrentWindow();
    }
    return null;
  }

  var appWindow = tauriWindow();

  /* ---------- splash ---------- */
  var splashHidden = false;
  function hideSplash() {
    if (!splashHidden) {
      splashHidden = true;
      splash.classList.add("hidden");
      setTimeout(function () {
        splash.style.display = "none";
      }, 300);
    }
  }
  iframe.addEventListener("load", hideSplash);
  // Fallback: never trap the user behind the splash
  setTimeout(hideSplash, 15000);

  /* ---------- refresh ---------- */
  var refreshing = false;
  function refresh() {
    if (refreshing) return;
    refreshing = true;
    btnRefresh.classList.remove("spinning");
    // restart CSS animation
    void btnRefresh.offsetWidth;
    btnRefresh.classList.add("spinning");
    try {
      // Same-origin would allow .contentWindow.location.reload(); the site is
      // cross-origin, so resetting src is the reliable reload.
      if (iframe.src && iframe.src !== "about:blank") {
        // force a real reload even if the URL is identical
        iframe.src = iframe.src;
      } else {
        iframe.src = HOME_URL;
      }
    } catch (e) {
      iframe.src = HOME_URL;
    }
    setTimeout(function () {
      refreshing = false;
    }, 800);
  }
  btnRefresh.addEventListener("click", refresh);
  window.addEventListener("keydown", function (e) {
    if (e.key === "F5" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r")) {
      e.preventDefault();
      refresh();
    }
  });

  /* ---------- window controls ---------- */
  if (appWindow) {
    btnMin.addEventListener("click", function () {
      appWindow.minimize();
    });
    btnClose.addEventListener("click", function () {
      appWindow.close();
    });

    btnMax.addEventListener("click", function () {
      appWindow.toggleMaximize();
    });

    // Double-click the drag area toggles maximize, like the native bar
    document.getElementById("drag-region").addEventListener("dblclick", function () {
      appWindow.toggleMaximize();
    });

    // Keep maximize/restore glyph in sync (Windows tiling, Win+arrows, drag-to-snap)
    function syncMaxIcon() {
      appWindow
        .isMaximized()
        .then(function (maxed) {
          iconMax.style.display = maxed ? "none" : "";
          iconRestore.style.display = maxed ? "" : "none";
          btnMax.title = maxed ? "Restore" : "Maximize";
        })
        .catch(function () {});
    }
    if (window.__TAURI__ && window.__TAURI__.event) {
      window.__TAURI__.event.listen("tauri://resize", syncMaxIcon).catch(function () {});
    }
    window.addEventListener("resize", syncMaxIcon);
    syncMaxIcon();
  } else {
    // Running in a plain browser (e.g. `npx serve src` preview): degrade gracefully
    btnMin.style.display = "none";
    btnMax.style.display = "none";
    btnClose.style.display = "none";
  }
})();
