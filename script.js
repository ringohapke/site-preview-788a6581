/* Freunde des Döbelner Theaters e.V. – Interaktionen */
(function () {
  "use strict";

  /* ---- Mobile-Navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Menü schließen beim Klick auf einen Link
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Header-Schatten beim Scrollen ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Sanfte Einblend-Animationen ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Aktuelles Jahr im Footer ---- */
  var yr = document.getElementById("year");
  if (yr) { yr.textContent = new Date().getFullYear(); }

  /* ---- Kontaktformular: per E-Mail-Programm senden (kein Server nötig) ---- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var subject = (data.get("subject") || "Anfrage").toString();
      var message = (data.get("message") || "").toString().trim();
      var spam = (data.get("spam") || "").toString().trim().toUpperCase();

      var status = document.getElementById("form-status");
      if (spam !== "DL") {
        if (status) {
          status.textContent = "Bitte beantworten Sie die Sicherheitsfrage korrekt (Tipp: das KFZ-Kennzeichen für Döbeln).";
          status.className = "form-note error";
        }
        return;
      }

      var body =
        "Name: " + name + "\n" +
        "E-Mail: " + email + "\n" +
        "Telefon: " + phone + "\n\n" +
        "Nachricht:\n" + message + "\n";

      var href = "mailto:info@theaterverein-doebeln.de" +
        "?subject=" + encodeURIComponent("[" + subject + "] Anfrage von " + name) +
        "&body=" + encodeURIComponent(body);

      window.location.href = href;
      if (status) {
        status.textContent = "Vielen Dank! Ihr E-Mail-Programm öffnet sich – bitte schicken Sie die vorbereitete Nachricht ab.";
        status.className = "form-note success";
      }
    });
  }
})();
