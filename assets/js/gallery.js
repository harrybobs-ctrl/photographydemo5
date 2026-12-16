/* gallery.js — portfolio filters, masonry/editorial toggle, lightbox, testimonials slider */
(function () {
  "use strict";
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    /* ---------- filters ---------- */
    document.querySelectorAll("[data-gallery]").forEach(function (wrap) {
      var grid = wrap.querySelector(".grid-cards");
      var pills = wrap.querySelectorAll("[data-filter]");
      function apply(f) {
        pills.forEach(function (p) {
          var on = p.getAttribute("data-filter") === f;
          p.classList.toggle("is-active", on);
          p.setAttribute("aria-pressed", on ? "true" : "false");
        });
        grid.querySelectorAll(".card").forEach(function (card) {
          card.hidden = !(f === "all" || card.getAttribute("data-cat") === f);
        });
      }
      pills.forEach(function (p) { p.addEventListener("click", function () { apply(p.getAttribute("data-filter")); }); });
      var initial = new URLSearchParams(location.search).get("collection");
      if (initial && wrap.querySelector('[data-filter="' + initial + '"]')) apply(initial);

      wrap.querySelectorAll("[data-view]").forEach(function (b) {
        b.addEventListener("click", function () {
          var masonry = b.getAttribute("data-view") === "masonry";
          grid.classList.toggle("is-masonry", masonry);
          wrap.querySelectorAll("[data-view]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        });
      });
    });

    /* ---------- lightbox ---------- */
    var lb = document.getElementById("lightbox");
    if (lb) {
      var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
      var list = [], idx = 0, opener = null;
      function visibleItems() {
        return Array.prototype.filter.call(document.querySelectorAll("[data-lightbox]"), function (a) {
          var card = a.closest(".card"); return !card || !card.hidden;
        });
      }
      function show(i) {
        idx = (i + list.length) % list.length;
        var a = list[idx];
        lbImg.src = a.getAttribute("href");
        lbImg.alt = a.getAttribute("data-title") || "";
        lbCap.innerHTML = "<small></small><span></span>";
        lbCap.querySelector("small").textContent = a.getAttribute("data-cat-label") || "";
        lbCap.querySelector("span").textContent = a.getAttribute("data-title") || "";
      }
      function open(a) {
        list = visibleItems(); opener = a;
        show(list.indexOf(a));
        lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
        document.body.classList.add("menu-open");
        lb.querySelector(".lb-close").focus();
      }
      function close() {
        lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true");
        document.body.classList.remove("menu-open");
        lbImg.removeAttribute("src");
        if (opener) opener.focus();
      }
      document.addEventListener("click", function (e) {
        var a = e.target.closest("[data-lightbox]");
        if (a) { e.preventDefault(); open(a); }
      });
      lb.querySelector(".lb-close").addEventListener("click", close);
      lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
      lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
      lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(idx - 1);
        if (e.key === "ArrowRight") show(idx + 1);
      });
      var sx = 0;
      lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function (e) {
        var dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      });
    }

    /* ---------- testimonials (from config) ---------- */
    var slider = document.querySelector("[data-slider]");
    var grid = document.querySelector("[data-tgrid]");
    var C = window.SITE_CLIENT, CFG = window.SITE_CONFIG;
    if (C && (slider || grid)) {
      var own = C.data.testimonials && C.data.testimonials.length;
      var items = own ? C.data.testimonials : (CFG.sampleTestimonials || []);
      document.querySelectorAll("[data-sample-note]").forEach(function (n) { n.hidden = !!own; });
      if (slider && items.length) {
        var track = slider.querySelector("[data-slides]");
        var tpl = track.querySelector(".slide");
        track.innerHTML = "";
        items.forEach(function (t, i) {
          var s = tpl.cloneNode(true);
          s.classList.toggle("is-active", i === 0);
          var im = s.querySelector("img");
          im.src = C.img(t.image, 800); im.alt = t.name + " — " + t.category;
          s.querySelector(".reflection__tag b").textContent = t.category;
          s.querySelector(".reflection__tag span").textContent = t.location;
          s.querySelector("blockquote").textContent = "“" + t.quote + "”";
          s.querySelector("h4").textContent = t.name;
          s.querySelector(".reflection__role").textContent = t.role;
          s.setAttribute("aria-label", (i + 1) + " of " + items.length);
          track.appendChild(s);
        });
        var cur = 0, slides = track.querySelectorAll(".slide");
        var go = function (n) {
          slides[cur].classList.remove("is-active");
          cur = (n + slides.length) % slides.length;
          slides[cur].classList.add("is-active");
        };
        slider.addEventListener("click", function (e) {
          if (e.target.closest("[data-prev]")) go(cur - 1);
          if (e.target.closest("[data-next]")) go(cur + 1);
        });
        var timer = setInterval(function () { go(cur + 1); }, 8000);
        slider.addEventListener("pointerenter", function () { clearInterval(timer); });
      }
      if (grid) {
        grid.innerHTML = "";
        items.forEach(function (t) {
          var d = document.createElement("article");
          d.className = "t-card";
          d.innerHTML = "<p></p><h4></h4><span class='body-xs'></span>";
          d.querySelector("p").textContent = "“" + t.quote + "”";
          d.querySelector("h4").textContent = t.name;
          d.querySelector("span").textContent = t.role + " · " + t.location;
          grid.appendChild(d);
        });
      }
    }
  });
})();
