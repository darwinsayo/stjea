// Mobile menu
(function () {
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (!btn || !nav) return;
  function set(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function () { set(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !btn.contains(e.target)) set(false);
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
  var WEEKDAY = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  function esc(s) { var d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; }
  var upcoming = window.EVENTS.map(function (e) {
    var p = e.date.split("-"); return Object.assign({ d: new Date(+p[0], p[1] - 1, +p[2]) }, e);
  }).filter(function (e) { return e.d >= today; }).sort(function (a, b) { return a.d - b.d; });

  lists.forEach(function (ol) {
    var n = parseInt(ol.getAttribute("data-events"), 10) || upcoming.length;
    var grouped = ol.hasAttribute("data-by-month");
    var items = upcoming.slice(0, n);
    if (!items.length) { ol.outerHTML = '<p class="note">New events will be posted soon.</p>'; return; }
    var h = "h" + (ol.getAttribute("data-level") || (grouped ? "4" : "3"));
    var html = "", lastKey = "";
    items.forEach(function (e) {
      var key = e.d.getFullYear() + "-" + e.d.getMonth();
      if (grouped && key !== lastKey) {
        if (html) html += "</ol>";
        html += '<h3 class="month sc">' + MONTH[e.d.getMonth()] + " " + e.d.getFullYear() + '</h3><ol class="list">';
        lastKey = key;
      }
      // Screen readers get the full date; the large numeral block is for sighted readers.
      var spoken = WEEKDAY[e.d.getDay()] + ", " + MONTH[e.d.getMonth()] + " " + e.d.getDate() + ", " + e.d.getFullYear();
      html += '<li><time class="when sc" datetime="' + esc(e.date) + '" aria-label="' + spoken + '"><b>' + e.d.getDate() + "</b><span>" +
        MON[e.d.getMonth()] + "<br>" + DAY[e.d.getDay()] + "</span></time><div><" + h + ">" + esc(e.title) + "</" + h +
        '><p class="sc meta">' + esc(e.time) + "</p><p>" + esc(e.text) + "</p></div></li>";
    });
    if (grouped) { var wrap = document.createElement("div"); wrap.innerHTML = html + "</ol>"; ol.replaceWith.apply(ol, Array.from(wrap.childNodes)); }
    else ol.innerHTML = html;
  });
})();

// News: fill <ul data-news="N"> with the newest stories from events.js
(function () {
  var lists = document.querySelectorAll("[data-news]");
  if (!lists.length || !window.NEWS) return;
  var MONTH = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function esc(s) { var d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; }
  var items = window.NEWS.map(function (e) {
    var p = e.date.split("-"); return Object.assign({ d: new Date(+p[0], p[1] - 1, +p[2]) }, e);
  }).filter(function (e) { return e.d <= today; }).sort(function (a, b) { return b.d - a.d; });
  lists.forEach(function (ul) {
    var n = parseInt(ul.getAttribute("data-news"), 10) || items.length;
    if (!items.length) { ul.outerHTML = '<p class="note">News will be posted soon.</p>'; return; }
    ul.innerHTML = items.slice(0, n).map(function (e) {
      return '<li><time class="sc meta" datetime="' + esc(e.date) + '">' + MONTH[e.d.getMonth()] + " " + e.d.getDate() + ", " + e.d.getFullYear() +
        "</time><h4>" + esc(e.title) + "</h4><p>" + esc(e.text) + "</p></li>";
    }).join("");
  });
})();

// Background video: stays paused for visitors who prefer reduced motion, and anyone can pause it.
(function () {
  var v = document.querySelector("video.bg"), btn = document.querySelector(".video-toggle");
  if (!v) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { v.removeAttribute("autoplay"); v.pause(); }
  if (!btn) return;
  function show() {
    btn.textContent = v.paused ? "Play video" : "Pause video";
    btn.setAttribute("aria-pressed", v.paused ? "true" : "false");
  }
  btn.hidden = false;
  btn.addEventListener("click", function () { if (v.paused) v.play(); else v.pause(); });
  v.addEventListener("play", show); v.addEventListener("pause", show);
  show();
})();
