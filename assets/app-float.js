/* ==========================================================================
   app-float.js — floating iOS app-download card (bottom-right)

   Enabled per page via <body data-app-float="always|bottom">:
     - "always": card is fixed bottom-right for the whole visit
     - "bottom": card only appears when the visitor reaches the page bottom
   Dismissal lasts for the browser session only (sessionStorage), so the
   card reappears on each new visit. Requires app-float.css.
   ========================================================================== */
(function () {
  "use strict";

  var DISMISS_KEY = "bqs_appfloat_dismissed_v1";
  var APP_STORE_URL = "https://apps.apple.com/sa/app/baseball-quotespark/id6824148004";
  var BOTTOM_THRESHOLD = 160; // px from page bottom that counts as "reached bottom"

  function asset(relPath) {
    var prefix = document.body.getAttribute("data-root") || "";
    return prefix + relPath;
  }

  function dismissed() {
    try { return sessionStorage.getItem(DISMISS_KEY) === "1"; } catch (_) { return false; }
  }

  function buildCard() {
    var card = document.createElement("aside");
    card.className = "app-float-card";
    card.setAttribute("role", "complementary");
    card.setAttribute("aria-label", "Download Baseball QuoteSpark on the App Store");
    card.innerHTML =
      '<button type="button" class="app-float-close" aria-label="Dismiss app download card">×</button>' +
      '<a class="app-float-cta" href="' + APP_STORE_URL + '" target="_blank" rel="noopener noreferrer">Try Baseball QuoteSpark Free on iOS for Baseball Quotes - Click Here</a>' +
      '<img class="app-float-hero" src="' + asset("images/BaseballSmashBack2.jpeg") + '" alt="Baseball stadium scene — Baseball QuoteSpark app background" />' +
      '<div class="app-float-body">' +
        '<a class="app-float-badge" href="' + APP_STORE_URL + '" target="_blank" rel="noopener noreferrer" aria-label="Download Baseball QuoteSpark on the App Store">' +
          '<img src="' + asset("images/app-store-badge.png") + '" alt="Download on the App Store" width="400" height="120" />' +
        "</a>" +
      "</div>";

    card.querySelector(".app-float-close").addEventListener("click", function () {
      try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch (_) {}
      card.remove();
    });
    return card;
  }

  function nearBottom() {
    var doc = document.documentElement;
    return window.scrollY + window.innerHeight >= doc.scrollHeight - BOTTOM_THRESHOLD;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var mode = document.body.getAttribute("data-app-float");
    if (!mode || dismissed()) return;

    var card = buildCard();
    document.body.appendChild(card);

    if (mode === "bottom") {
      // Reveal only when the visitor reaches the bottom of the page
      function update() {
        card.classList.toggle("show", nearBottom());
        card.classList.toggle("hide", !nearBottom());
      }
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    } else {
      // "always" — gentle slide-in shortly after load
      setTimeout(function () { card.classList.add("show"); }, 900);
    }
  });
})();
