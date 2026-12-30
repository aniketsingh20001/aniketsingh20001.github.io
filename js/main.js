(function ($) {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Words typed on the home screen. Change them here.
  var words = ["SQL & BigQuery", "Power BI Dashboards", "Python Automation", "E-commerce Analytics"];
  var box = document.getElementById("typing-animation");

  function typeWord(w, n) {
    box.textContent = words[w].slice(0, n);
    if (n < words[w].length) {
      setTimeout(function () { typeWord(w, n + 1); }, 90);
    } else {
      setTimeout(function () { typeWord((w + 1) % words.length, 0); }, 1500);
    }
  }
  if (reduceMotion) { box.textContent = words.join(", "); } else { typeWord(0, 0); }

  // Smooth scroll, and close the phone menu after a tap
  $(document).on("click", '#ftco-nav a[href^="#"], a.js-scroll', function (event) {
    event.preventDefault();
    var top = $($(this).attr("href")).offset().top - 70;
    $("#ftco-nav").collapse("hide");
    $("html, body").animate({ scrollTop: top }, reduceMotion ? 0 : 500);
  });

  // Menu bar follows the page
  $(window).on("scroll", function () {
    var top = $(this).scrollTop();
    $(".ftco_navbar").toggleClass("scrolled", top > 150).toggleClass("awake", top > 350);
  });

  if (reduceMotion) { return; }

  // Fade sections in
  $(".ftco-animate").waypoint(function () {
    $(this.element).addClass("fadeInUp ftco-animated");
    this.destroy();
  }, { offset: "95%" });

  // Count numbers up once
  $("#section-counter").waypoint(function () {
    var commas = $.animateNumber.numberStepFactories.separator(",");
    $(".number").each(function () {
      $(this).prop("number", 0).animateNumber({ number: $(this).data("number"), numberStep: commas }, 2000);
    });
    this.destroy();
  }, { offset: "80%" });
})(jQuery);
