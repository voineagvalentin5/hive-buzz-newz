(function () {
  "use strict";
  var controls = document.querySelector(".prophecy-controls");
  var grid = document.getElementById("passage-cards");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".pcard"));

  if (controls) {
    controls.hidden = false;
    var pills = Array.prototype.slice.call(controls.querySelectorAll(".pill"));
    var sorts = Array.prototype.slice.call(controls.querySelectorAll("[data-sort]"));
    var status = controls.querySelector(".filter-status");
    var filter = "all";
    var sort = "canonical";

    function apply() {
      var shown = 0;
      cards.forEach(function (c) {
        var cats = (c.getAttribute("data-cats") || "").split("|");
        var ok = filter === "all" || cats.indexOf(filter) !== -1;
        c.hidden = !ok;
        if (ok) shown++;
      });
      var ordered = cards.slice().sort(function (a, b) {
        var na = +a.getAttribute("data-n"), nb = +b.getAttribute("data-n");
        if (sort === "score") {
          var d = +b.getAttribute("data-score") - +a.getAttribute("data-score");
          if (d) return d;
        }
        return na - nb;
      });
      ordered.forEach(function (c) { grid.appendChild(c); });
      pills.forEach(function (p) { p.setAttribute("aria-pressed", String(p.getAttribute("data-filter") === filter)); });
      sorts.forEach(function (s) { s.setAttribute("aria-pressed", String(s.getAttribute("data-sort") === sort)); });
      if (status) status.textContent = "Showing " + shown + " of " + cards.length + " passages";
    }
    pills.forEach(function (p) { p.addEventListener("click", function () { filter = p.getAttribute("data-filter"); apply(); }); });
    sorts.forEach(function (s) { s.addEventListener("click", function () { sort = s.getAttribute("data-sort"); apply(); }); });
    apply();
  }

  // Glossary: tap toggles; hover and keyboard focus are handled in CSS.
  var wraps = Array.prototype.slice.call(document.querySelectorAll(".gloss-wrap"));
  function place(w) {
    w.classList.remove("tip-right");
    var tip = w.querySelector(".gloss-tip");
    var was = tip.style.display;
    tip.style.visibility = "hidden"; tip.style.display = "block";
    var r = tip.getBoundingClientRect();
    tip.style.display = was; tip.style.visibility = "";
    if (r.right > window.innerWidth - 12) w.classList.add("tip-right");
    var r2 = null;
    tip.style.visibility = "hidden"; tip.style.display = "block";
    r2 = tip.getBoundingClientRect();
    tip.style.display = was; tip.style.visibility = "";
    tip.style.left = ""; tip.style.right = "";
    if (r2.left < 12) {
      var shift = 12 - r2.left;
      if (w.classList.contains("tip-right")) tip.style.right = (-shift) + "px";
      else tip.style.left = shift + "px";
    } else if (r2.right > window.innerWidth - 12) {
      var shift2 = r2.right - (window.innerWidth - 12);
      if (w.classList.contains("tip-right")) tip.style.right = shift2 + "px";
      else tip.style.left = (-shift2) + "px";
    }
  }
  function closeAll(except) {
    wraps.forEach(function (w) {
      if (w !== except) { w.classList.remove("open"); w.querySelector(".gloss").setAttribute("aria-expanded", "false"); }
    });
  }
  wraps.forEach(function (w) {
    var btn = w.querySelector(".gloss");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !w.classList.contains("open");
      closeAll(w);
      w.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) place(w);
    });
    w.addEventListener("mouseenter", function () { place(w); });
    btn.addEventListener("focus", function () { place(w); });
  });
  document.addEventListener("click", function () { closeAll(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var open = document.querySelector(".gloss-wrap.open .gloss");
      closeAll(null);
      if (open) open.focus();
    }
  });
})();
