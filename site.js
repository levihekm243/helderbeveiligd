/* HelderBeveiligd — het kleine beetje javascript dat de pagina gebruikt.
   Staat in een eigen bestand zodat de CSP "script-src 'self'" kan zijn:
   geen inline script, dus een geïnjecteerd <script> wordt niet uitgevoerd. */
(function () {
  "use strict";

  var menuBtn = document.getElementById("menu-toggle");
  var panel = document.getElementById("mobile-panel");
  menuBtn.addEventListener("click", function () {
    var open = panel.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  panel.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { panel.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); });
  });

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
