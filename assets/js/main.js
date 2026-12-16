/* =========================================================
   main.js — picks the customer (tenant) from ?client=<id> and fills
   every page with that customer's details from site-config.js.

   Markup hooks (written into the HTML pages):
     data-t="Text with {tokens}"          -> element text
     data-t-<attr>="... {tokens} ..."     -> attribute (href, content, alt, src, aria-label, title)
     data-hide-empty="instagram"          -> element removed when that field is empty
     data-logo                            -> logo slot (image or camera icon)
     data-areas                           -> list of service areas
   ========================================================= */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || { clients: {} };
  var KEY = "pp_client";

  /* ---------- 1. resolve the client ---------- */
  var params = new URLSearchParams(window.location.search);
  var asked = (params.get("client") || "").trim().toLowerCase();
  var stored = null;
  try { stored = sessionStorage.getItem(KEY); } catch (e) {}
  var id = CFG.defaultClient;
  var unknown = false;
  if (asked) {
    if (CFG.clients[asked]) id = asked; else unknown = true;
  } else if (stored && CFG.clients[stored]) {
    id = stored;
  }
  try { sessionStorage.setItem(KEY, id); } catch (e) {}
  var c = CFG.clients[id];
  var isDefault = id === CFG.defaultClient;

  /* ---------- 2. derived values ---------- */
  function img(idOrUrl, w) {
    if (!idOrUrl) return "";
    if (/^https?:\/\//.test(idOrUrl)) return idOrUrl;
    return CFG.imageBase + "f_auto,q_auto:good,c_limit,w_" + (w || 1200) + "/" + idOrUrl;
  }
  function fmtPhone(d) {
    d = String(d || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) return "+91 " + d.slice(2, 7) + " " + d.slice(7);
    return d ? "+" + d : "";
  }
  var greet = "Hello " + (c.shortName || c.businessName) + "! I visited your photography portfolio and I would like to book a session. Could you please share details?";
  var v = {};
  for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) v[k] = c[k];
  v.phoneDisplay = fmtPhone(c.phone);
  v.whatsappDisplay = fmtPhone(c.whatsapp);
  v.telHref = "tel:+" + String(c.phone).replace(/\D/g, "");
  v.mailHref = "mailto:" + c.email;
  v.waHref = "https://wa.me/" + String(c.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(greet);
  v.fullAddress = [c.address, c.city + (c.pincode ? " - " + c.pincode : ""), c.state].filter(Boolean).join(", ");
  v.areas = (c.areasServed || []).join(", ");
  v.year = new Date().getFullYear();
  v.yearsActive = c.foundedYear ? (new Date().getFullYear() - c.foundedYear) + "+" : "10+";
  v.logoUrl = img(c.logo, 120);
  v.aboutImageUrl = img(c.aboutImage, 1000);
  v.heroPosterUrl = img(c.heroPoster, 1920);
  v.creditLabel = (CFG.credit || {}).label || "";
  v.creditUrl = (CFG.credit || {}).url || "#";
  window.SITE_CLIENT = { id: id, data: c, values: v, img: img };

  function fill(tpl) {
    return String(tpl).replace(/\{(\w+)\}/g, function (_, key) { return v[key] == null ? "" : String(v[key]); });
  }

  /* ---------- 3. apply ---------- */
  function apply() {
    var root = document;
    root.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = fill(el.getAttribute("data-t")); });
    ["href", "content", "alt", "src", "aria-label", "title", "poster", "placeholder"].forEach(function (attr) {
      root.querySelectorAll("[data-t-" + attr + "]").forEach(function (el) {
        el.setAttribute(attr, fill(el.getAttribute("data-t-" + attr)));
      });
    });
    root.querySelectorAll("[data-hide-empty]").forEach(function (el) {
      var key = el.getAttribute("data-hide-empty");
      if (!c[key]) el.remove();
    });
    root.querySelectorAll("[data-logo]").forEach(function (el) {
      if (v.logoUrl) {
        el.innerHTML = '<img src="' + v.logoUrl + '" alt="" width="34" height="34">';
      } else {
        el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.8"/></svg>';
      }
    });
    root.querySelectorAll("[data-areas]").forEach(function (el) {
      el.innerHTML = "";
      (c.areasServed || []).forEach(function (a) {
        var s = document.createElement("span");
        s.className = "pill pill--sm";
        s.textContent = a;
        el.appendChild(s);
      });
    });
    root.querySelectorAll("[data-stats]").forEach(function (el) {
      var items = el.querySelectorAll(".stat");
      (c.stats || []).forEach(function (s, i) {
        if (!items[i]) return;
        items[i].querySelector("b").textContent = s[0];
        items[i].querySelector(".label").textContent = s[1];
      });
    });
    var vid = document.querySelector(".hero video");
    if (vid && c.heroVideo && vid.getAttribute("src") !== c.heroVideo) {
      vid.setAttribute("src", c.heroVideo);
      vid.load();
    }

    /* structured data for the active business */
    var ld = document.getElementById("ld-business");
    if (ld) {
      var site = ld.getAttribute("data-site") || "";
      var sameAs = ["facebook", "instagram", "youtube", "pinterest"].map(function (s) { return c[s]; }).filter(Boolean);
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": site + "#business",
        name: c.businessName,
        slogan: c.tagline,
        url: site,
        image: v.heroPosterUrl,
        logo: v.logoUrl || undefined,
        telephone: "+" + String(c.phone).replace(/\D/g, ""),
        email: c.email,
        founder: { "@type": "Person", name: c.photographerName },
        address: { "@type": "PostalAddress", streetAddress: c.address, addressLocality: c.city, addressRegion: c.state, postalCode: c.pincode || undefined, addressCountry: "IN" },
        areaServed: (c.areasServed || []).map(function (a) { return { "@type": "City", name: a }; }),
        hasMap: c.googleMapsUrl,
        sameAs: sameAs,
        priceRange: "₹₹"
      });
    }

    /* keep the client on every internal link so shared links stay correct */
    if (!isDefault || asked) {
      document.querySelectorAll("a[href]").forEach(function (a) {
        var h = a.getAttribute("href");
        if (!h || /^(https?:|mailto:|tel:|#|javascript:)/i.test(h)) return;
        var hash = "";
        var i = h.indexOf("#");
        if (i > -1) { hash = h.slice(i); h = h.slice(0, i); }
        h += (h.indexOf("?") > -1 ? "&" : "?") + "client=" + encodeURIComponent(id);
        a.setAttribute("href", h + hash);
      });
    }

    if (unknown) {
      var bar = document.createElement("div");
      bar.className = "demo-warning";
      bar.setAttribute("role", "status");
      bar.textContent = "Demo link not recognised (" + asked + "). Showing the default studio.";
      document.body.insertBefore(bar, document.body.firstChild);
    }
    document.documentElement.setAttribute("data-client", id);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();

  /* ---------- 4. reveal-on-scroll ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });

    /* contact form -> WhatsApp message (no server needed) */
    var form = document.getElementById("enquiry-form");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var f = new FormData(form);
        var lines = [
          "Name: " + (f.get("name") || ""),
          "Phone: " + (f.get("phone") || ""),
          "Service: " + (f.get("service") || ""),
          "Event date: " + (f.get("date") || ""),
          "Location: " + (f.get("location") || ""),
          "Message: " + (f.get("message") || "")
        ];
        var text = encodeURIComponent("Hello " + (c.shortName || c.businessName) + "! New enquiry from your website:\n" + lines.join("\n"));
        window.open("https://wa.me/" + String(c.whatsapp).replace(/\D/g, "") + "?text=" + text, "_blank", "noopener");
      });
    }
  });
})();
