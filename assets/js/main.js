// Portfolio Allégresse CAKPO — scripts minimaux (aucune dépendance)
(function () {
  "use strict";

  // Année du copyright
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Ombre de la barre de navigation au scroll
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Lien de navigation actif, d'après le nom du fichier courant
  var ici = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav .nav-link").forEach(function (lien) {
    var cible = lien.getAttribute("href");
    if (cible === ici || (ici.indexOf("projet-") === 0 && cible === "projets.html")) {
      lien.classList.add("active");
      lien.setAttribute("aria-current", "page");
    }
  });

  // Fermer le menu mobile après un clic sur un lien
  var menu = document.getElementById("menu");
  if (menu) {
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show") && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }
})();
