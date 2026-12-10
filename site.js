// Mobile menu
(function () {
  var btn = document.querySelector(".menu-btn"), nav = document.querySelector("header.top nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// Events: fill any <ol class="list" data-events="N"> with upcoming events from events.js
(function () {
  var lists = document.querySelectorAll("[data-events]");
  if (!lists.length || !window.EVENTS) return;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var MONTH = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DAY = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  function esc(s) { var d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; }
  var upcoming = window.EVENTS.map(function (e) {
    var p = e.date.split("-"); return Object.assign({ d: new Date(+p[0], p[1] - 1, +p[2]) }, e);
  }).filter(function (e) { return e.d >= today; }).sort(function (a, b) { return a.d - b.d; });

  lists.forEach(function (ol) {
    var n = parseInt(ol.getAttribute("data-events"), 10) || upcoming.length;
    var grouped = ol.hasAttribute("data-by-month");
    var items = upcoming.slice(0, n);
    if (!items.length) { ol.outerHTML = '<p class="note">New events will be posted soon.</p>'; return; }
    var html = "", lastKey = "";
    items.forEach(function (e) {
      var key = e.d.getFullYear() + "-" + e.d.getMonth();
      if (grouped && key !== lastKey) {
        if (html) html += "</ol>";
        html += '<h3 class="month sc">' + MONTH[e.d.getMonth()] + " " + e.d.getFullYear() + '</h3><ol class="list">';
        lastKey = key;
      }
      html += '<li><div class="when sc"><b>' + e.d.getDate() + "</b><span>" + MON[e.d.getMonth()] + "<br>" + DAY[e.d.getDay()] +
        "</span></div><div><h3>" + esc(e.title) + '</h3><p class="sc meta">' + esc(e.time) + "</p><p>" + esc(e.text) + "</p></div></li>";
    });
    if (grouped) { var wrap = document.createElement("div"); wrap.innerHTML = html + "</ol>"; ol.replaceWith.apply(ol, Array.from(wrap.childNodes)); }
    else ol.innerHTML = html;
  });
})();

// Respect reduced-motion: stop background videos and show their poster frame
(function () {
  if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("video.bg").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); });
})();
