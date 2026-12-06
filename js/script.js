(function () {
  "use strict";
  var WA = "94765353013",
    $ = function (s, r) {
      return (r || document).querySelector(s);
    };
  var header = $("#header"),
    burger = $("#burger"),
    top = $("#top");

  function setMenu(open) {
    header.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () {
    setMenu(!header.classList.contains("open"));
  });
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      setMenu(false);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeLb();
    }
  });

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("solid", y > 40);
    top.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* subtle reveal on section headings and cards */
  var targets = document.querySelectorAll(".card,.quote,.why li,.gal .ph");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    targets.forEach(function (t) {
      t.classList.add("reveal");
      io.observe(t);
    });
  }

  /* hero video: respect reduced motion, hide if it fails to load */
  var hv = $("#heroVideo");
  if (hv) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hv.removeAttribute("autoplay");
      hv.pause();
    }
    hv.addEventListener(
      "error",
      function () {
        hv.closest(".hero-media").style.display = "none";
      },
      true,
    );
  }

  /* service buttons pre-select the form */
  var form = $("#form");
  document.querySelectorAll("[data-service]").forEach(function (b) {
    b.addEventListener("click", function () {
      form.service.value = b.dataset.service;
      $("#book").scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        form.name.focus({ preventScroll: true });
      }, 600);
    });
  });
  var today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  form.date.min = today.toISOString().slice(0, 10);

  /* appointment inquiry -> WhatsApp */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#err"),
      bad = [];
    ["name", "phone", "service", "date", "time"].forEach(function (n) {
      var f = form[n],
        v = f.value.trim();
      var ok = !!v;
      if (n === "phone") ok = /^[+\d][\d\s-]{8,}$/.test(v);
      f.classList.toggle("bad", !ok);
      if (!ok) bad.push(f);
    });
    if (bad.length) {
      err.textContent =
        "Please complete the highlighted fields" +
        (bad[0] === form.phone ? " (enter a valid phone number)" : "") +
        ".";
      bad[0].focus();
      return;
    }
    err.textContent = "";
    var f = function (n) {
      return form[n].value.trim();
    };
    var msg =
      "Hello A La Mode Salon, I would like to make an appointment inquiry.\n\n" +
      "Name: " +
      f("name") +
      "\nContact number: " +
      f("phone") +
      "\nService: " +
      f("service") +
      "\nPreferred date: " +
      f("date") +
      "\nPreferred time: " +
      f("time") +
      (f("message") ? "\nMessage: " + f("message") : "") +
      "\n\nPlease let me know if this time is available. Thank you.";
    window.open(
      "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
  });

  /* lightbox */
  var lb = $("#lb"),
    lastFocus;
  function closeLb() {
    if (!lb.hidden) {
      lb.hidden = true;
      if (lastFocus) lastFocus.focus();
    }
  }
  document.querySelectorAll("#gal .ph").forEach(function (b) {
    b.addEventListener("click", function () {
      lastFocus = b;
      $("#lbcap").textContent = b.dataset.cap;
      $("#lbimg").style.background = getComputedStyle(b).backgroundImage;
      lb.hidden = false;
      $("#lbx").focus();
    });
  });
  $("#lbx").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) {
    if (e.target === lb) closeLb();
  });
})();
