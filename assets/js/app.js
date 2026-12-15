(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BASE = window.SITE_BASEURL || "";
  function esc(s) { return (s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- in-page card filtering (home / notes / writeups) ---------- */
  (function () {
    var grid = document.getElementById("grid");
    if (!grid) return;
    var q = document.getElementById("q");
    var chips = document.getElementById("chips");
    var field = chips ? (chips.getAttribute("data-field") || "group") : "group";
    var cards = $$(".ccard", grid);
    var nores = document.getElementById("noresults");
    var active = "all";

    function apply() {
      var term = (q && q.value ? q.value : "").trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var fv = c.getAttribute("data-" + field) || "";
        var okF = active === "all" || fv === active;
        var okT = !term || (c.getAttribute("data-text") || "").indexOf(term) !== -1;
        var vis = okF && okT;
        c.hidden = !vis;
        if (vis) shown++;
      });
      if (nores) nores.hidden = shown !== 0;
    }
    if (q) q.addEventListener("input", apply);
    if (chips) chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      active = b.getAttribute("data-f");
      $$(".chip", chips).forEach(function (x) { x.classList.toggle("active", x === b); });
      apply();
    });
    apply();
  })();

  /* ---------- auto "contents" on long articles ---------- */
  (function () {
    var body = document.querySelector(".post-body");
    var toc = document.getElementById("toc");
    if (!body || !toc) return;
    var heads = $$("h1, h2, h3", body).filter(function (h) {
      return !h.closest("details") && !h.closest(".callout");
    });
    if (heads.length < 4) return;
    function slug(s) { return s.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, ""); }
    var used = {};
    var ul = document.createElement("ul");
    heads.forEach(function (h) {
      if (!h.id) { var base = slug(h.textContent) || "s"; var id = base, n = 1; while (used[id]) { id = base + "-" + (n++); } used[id] = 1; h.id = id; }
      else used[h.id] = 1;
      var li = document.createElement("li");
      li.className = "toc-" + h.tagName.toLowerCase();
      var a = document.createElement("a");
      a.href = "#" + h.id; a.textContent = h.textContent;
      li.appendChild(a); ul.appendChild(li);
    });
    var head = document.createElement("div");
    head.className = "toc-head"; head.textContent = "// contents";
    toc.appendChild(head); toc.appendChild(ul); toc.hidden = false;

    // highlight current section while scrolling
    var links = $$("a", ul);
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (l) { l.classList.remove("cur"); });
            if (map[en.target.id]) map[en.target.id].classList.add("cur");
          }
        });
      }, { rootMargin: "0px 0px -75% 0px", threshold: 0 });
      heads.forEach(function (h) { io.observe(h); });
    }
  })();

  /* ---------- global command palette ---------- */
  (function () {
    var data = null, items = [], sel = 0, open = false;
    var pal = document.createElement("div");
    pal.className = "palette"; pal.hidden = true;
    pal.innerHTML =
      '<div class="palette-box">' +
      '<input class="palette-input" type="text" placeholder="Search writeups, notes & their contents…" autocomplete="off" spellcheck="false">' +
      '<div class="palette-results"></div>' +
      '<div class="palette-hint"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div>' +
      '</div>';
    document.body.appendChild(pal);
    var pin = $(".palette-input", pal);
    var pres = $(".palette-results", pal);

    function load() {
      if (data) return Promise.resolve();
      return fetch(BASE + "/search.json").then(function (r) { return r.json(); })
        .then(function (d) { data = d; }).catch(function () { data = []; });
    }
    function openPal() { open = true; pal.hidden = false; document.body.style.overflow = "hidden"; load().then(function () { pin.value = ""; render(""); pin.focus(); }); }
    function closePal() { open = false; pal.hidden = true; document.body.style.overflow = ""; }
    function blob(d) { return (d.title + " " + d.group + " " + (d.section || "") + " " + (Array.isArray(d.tags) ? d.tags.join(" ") : d.tags || "") + " " + (d.description || "") + " " + (d.body || "")).toLowerCase(); }
    function render(term) {
      term = term.trim().toLowerCase();
      items = !data ? [] : data.filter(function (d) { return !term || blob(d).indexOf(term) !== -1; }).slice(0, 40);
      sel = 0;
      if (!items.length) { pres.innerHTML = '<div class="palette-empty">No matches</div>'; return; }
      pres.innerHTML = items.map(function (d, i) {
        return '<a class="palette-item' + (i === 0 ? " sel" : "") + '" href="' + d.url + '">' +
          '<span class="palette-badge ' + (d.type === "writeup" ? "b-writeup" : "b-note") + '">' + d.type + "</span>" +
          '<span class="palette-t">' + esc(d.title) + "</span>" +
          '<span class="palette-g">' + esc(d.group || "") + "</span></a>";
      }).join("");
      $$(".palette-item", pres).forEach(function (el, i) { el.addEventListener("mousemove", function () { setSel(i); }); });
    }
    function setSel(i) { sel = i; $$(".palette-item", pres).forEach(function (el, j) { el.classList.toggle("sel", j === i); }); }
    function ensure() { var el = pres.children[sel]; if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); }
    function go() { var el = items[sel]; if (el) location.href = el.url; }

    pin.addEventListener("input", function (e) { render(e.target.value); });
    document.addEventListener("keydown", function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (!open && e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); openPal(); return; }
      if (!open && (e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openPal(); return; }
      if (!open) return;
      if (e.key === "Escape") { closePal(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); setSel(Math.min(sel + 1, items.length - 1)); ensure(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setSel(Math.max(sel - 1, 0)); ensure(); }
      else if (e.key === "Enter") { e.preventDefault(); go(); }
    });
    pal.addEventListener("click", function (e) { if (e.target === pal) closePal(); });
    $$("[data-open-search]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openPal(); }); });
  })();
})();
