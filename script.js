/* ============================================================
   Younes Houradi — Portfolio
   Interactions : menu mobile, barre de progression,
   header au scroll, apparitions, lien de nav actif.
   ============================================================ */

(function () {
  "use strict";

  var doc = document;
  var header = doc.querySelector(".site-header");
  var nav = doc.getElementById("nav");
  var menuToggle = doc.getElementById("menuToggle");
  var scrollBar = doc.querySelector(".scroll-bar");
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu mobile ---------- */

  function setMenu(open) {
    if (!nav || !menuToggle) return;
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    doc.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && nav.classList.contains("open")) setMenu(false);
    });
  }

  /* ---------- Barre de progression ---------- */

  var ticking = false;

  function onScroll() {
    var scrollTop = window.scrollY || doc.documentElement.scrollTop;
    var docHeight = doc.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (scrollBar) scrollBar.style.transform = "scaleX(" + progress + ")";
    if (header) header.classList.toggle("scrolled", scrollTop > 12);

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );

  onScroll();

  /* ---------- Apparitions au scroll ---------- */

  var revealItems = doc.querySelectorAll(".reveal");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    // léger décalage pour les groupes d'éléments proches
    doc.querySelectorAll(
      ".hero-main .reveal, .hero-side.reveal, .stats .reveal, .projects .reveal, .watch-grid .reveal, .watch-sources, .certs .reveal, .journey-col, .facts-grid .reveal"
    ).forEach(function (el, index) {
      el.style.setProperty("--delay", Math.min(index * 0.07, 0.35) + "s");
    });

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Lien de navigation actif ---------- */

  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav a[href^='#']"));
  var sections = navLinks
    .map(function (link) {
      return doc.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var visibleSections = new Set();

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visibleSections.add(entry.target.id);
          else visibleSections.delete(entry.target.id);
        });

        var current = null;
        sections.forEach(function (section) {
          if (visibleSections.has(section.id)) current = section.id;
        });

        navLinks.forEach(function (link) {
          link.classList.toggle("active", current !== null && link.getAttribute("href") === "#" + current);
          if (current !== null && link.getAttribute("href") === "#" + current) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- Année du footer ---------- */

  var year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
