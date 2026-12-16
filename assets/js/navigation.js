/* navigation.js — announcement bar, menu overlay, theme, sound, back-to-top, clock */
(function () {
  "use strict";
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    var html = document.documentElement;

    /* announcement */
    var ann = document.querySelector(".announce");
    try { if (sessionStorage.getItem("pp_ann") === "0" && ann) ann.classList.add("is-hidden"); } catch (e) {}
    var annClose = document.querySelector(".announce__close");
    if (annClose) annClose.addEventListener("click", function () {
      ann.classList.add("is-hidden");
      try { sessionStorage.setItem("pp_ann", "0"); } catch (e) {}
    });

    /* menu overlay */
    var overlay = document.getElementById("site-menu");
    var openBtn = document.querySelector(".menu-btn");
    var closeBtn = overlay && overlay.querySelector(".menu-close");
    var lastFocus = null;
    function focusables() { return overlay.querySelectorAll("a[href], button:not([disabled])"); }
    function openMenu() {
      lastFocus = document.activeElement;
      overlay.classList.add("is-open");
      overlay.removeAttribute("inert");
      overlay.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      setTimeout(function () { closeBtn && closeBtn.focus(); }, 50);
    }
    function closeMenu() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("inert", "");
      overlay.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (lastFocus) lastFocus.focus();
    }
    if (overlay && openBtn) {
      openBtn.addEventListener("click", openMenu);
      closeBtn.addEventListener("click", closeMenu);
      overlay.addEventListener("click", function (e) { if (e.target.closest("a[href]")) closeMenu(); });
      document.addEventListener("keydown", function (e) {
        if (!overlay.classList.contains("is-open")) return;
        if (e.key === "Escape") closeMenu();
        if (e.key === "Tab") {
          var f = focusables(); if (!f.length) return;
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
    }

    /* clock (IST) */
    var clock = document.querySelector(".menu-clock [data-clock]");
    function tick() {
      if (!clock) return;
      try {
        clock.textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).toUpperCase() + " IST";
      } catch (e) { clock.textContent = ""; }
    }
    tick(); setInterval(tick, 30000);

    /* theme */
    var themeBtn = document.querySelector("[data-theme-toggle]");
    function setTheme(t) {
      if (t === "light") html.setAttribute("data-theme", "light"); else html.removeAttribute("data-theme");
      if (themeBtn) themeBtn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
      var m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute("content", t === "light" ? "#f7f5ef" : "#0b0906");
    }
    var saved = null; try { saved = localStorage.getItem("pp_theme"); } catch (e) {}
    setTheme(saved || "dark");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      var next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next);
      try { localStorage.setItem("pp_theme", next); } catch (e) {}
    });

    /* sound for the hero film */
    var soundBtn = document.querySelector("[data-sound]");
    var vid = document.querySelector(".hero video");
    if (soundBtn) {
      if (!vid) soundBtn.remove();
      else soundBtn.addEventListener("click", function () {
        vid.muted = !vid.muted;
        if (!vid.muted) vid.play().catch(function () {});
        soundBtn.setAttribute("aria-pressed", vid.muted ? "false" : "true");
        soundBtn.setAttribute("aria-label", vid.muted ? "Turn film sound on" : "Turn film sound off");
        soundBtn.innerHTML = vid.muted ? soundBtn.getAttribute("data-icon-off") : soundBtn.getAttribute("data-icon-on");
      });
    }

    /* back to top */
    var top = document.querySelector(".to-top");
    if (top) {
      var onScroll = function () { top.classList.toggle("is-visible", window.scrollY > 600); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
      top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    }
  });
})();
