/* HelderBeveiligd — het kleine beetje javascript dat de site gebruikt.
   Staat in een eigen bestand zodat de CSP "script-src 'self'" kan zijn: geen inline script,
   dus een geïnjecteerd <script> wordt niet uitgevoerd.

   Hij draait op meer dan één pagina, en niet elke pagina heeft alles. Daarom eerst kijken
   of iets bestaat: een ontbrekend element hoort geen foutmelding te geven die de rest van
   het bestand stillegt. */
(function () {
  "use strict";

  var menuBtn = document.getElementById("menu-toggle");
  var panel = document.getElementById("mobile-panel");
  if (menuBtn && panel) {
    menuBtn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        panel.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    // Met Escape weer dicht: een opengeklapt menu moet je kwijt kunnen zonder te mikken.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        panel.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Het pilotformulier is vervangen door een rechtstreekse mailto-link:
  // geen externe verwerker, dus ook geen verwerkersovereenkomst nodig.
})();
