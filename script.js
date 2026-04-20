/* script.js — Scroll-triggered animations */

(function () {
  "use strict";

  /**
   * Observes all [data-animate] elements and adds
   * the 'is-visible' class when they enter the viewport.
   * Uses transition-delay from data-delay attribute (ms).
   */
  function initAnimations() {
    var elements = document.querySelectorAll("[data-animate]");

    if (!elements.length) return;

    // Apply delay from data attribute
    elements.forEach(function (el) {
      var delay = el.getAttribute("data-delay");
      if (delay) {
        el.style.transitionDelay = delay + "ms";
      }
    });

    // IntersectionObserver — trigger at 15% visibility
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target); // animate only once
            }
          });
        },
        { threshold: 0.15 }
      );

      elements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback: show all immediately if no IntersectionObserver
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  /**
   * Smooth scroll for any anchor links pointing to sections
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var target = document.querySelector(this.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /**
   * Adds a subtle parallax scroll effect on the hero circles
   */
  function initParallax() {
    var hero = document.getElementById("hero");
    var circles = document.querySelectorAll(".hero__bg-circles .circle");

    if (!hero || !circles.length) return;

    // Only run on non-mobile (performance concern)
    if (window.innerWidth < 600) return;

    window.addEventListener(
      "scroll",
      function () {
        var scrollY = window.scrollY;
        var heroH = hero.offsetHeight;
        if (scrollY > heroH) return;

        var progress = scrollY / heroH;

        circles.forEach(function (circle, i) {
          var speed = (i + 1) * 0.04;
          var offset = scrollY * speed;
          circle.style.transform = "translateY(" + offset + "px)";
        });
      },
      { passive: true }
    );
  }

  /**
   * Phone number click tracking (console log, extend as needed)
   */
  function initPhoneTracking() {
    document.querySelectorAll('a[href^="tel:"]').forEach(function (el) {
      el.addEventListener("click", function () {
        var number = this.getAttribute("href").replace("tel:", "");
        console.log("Call initiated:", number);
        // Extend: send to analytics if needed
      });
    });
  }

  // ── Entry point ──
  document.addEventListener("DOMContentLoaded", function () {
    initAnimations();
    initSmoothScroll();
    initParallax();
    initPhoneTracking();
  });
})();