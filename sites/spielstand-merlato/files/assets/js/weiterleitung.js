/* Spielstand · Weiterleitung von der Startseite in den passenden Store
   iPhone/iPad -> App Store, Android -> Google Play. Ziel = href des passenden Buttons
   (ids spielstand-appstore / spielstand-googleplay auf index.html).
   - Kein echter Store-Link eingetragen (z. B. Platzhalter) -> keine Weiterleitung.
   - Kommt jemand von einer anderen Seite dieser Website (Klick auf „Start“) -> keine Weiterleitung,
     damit die Startseite lesbar bleibt.
   - Desktop und ohne JavaScript: Seite mit beiden Buttons.
   Es wird nichts gespeichert und nichts übertragen. */
(function () {
  "use strict";
  var ref = document.referrer || "";
  if (ref && ref.indexOf(window.location.origin + "/") === 0) { return; }

  var ua = navigator.userAgent || "";
  var id = "";
  var prefix = "";
  if (/Android/i.test(ua)) {
    id = "spielstand-googleplay";
    prefix = "https://play.google.com/";
  } else if (/iPhone|iPad|iPod/.test(ua)) {
    id = "spielstand-appstore";
    prefix = "https://apps.apple.com/";
  } else if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) {
    /* iPadOS meldet sich als Mac; nur Touch-Geräte gelten als iPad */
    id = "spielstand-appstore";
    prefix = "https://apps.apple.com/";
  }
  if (!id) { return; }

  var link = document.getElementById(id);
  var ziel = link ? (link.getAttribute("href") || "") : "";
  if (ziel.indexOf(prefix) !== 0) { return; }
  window.location.replace(ziel);
})();
