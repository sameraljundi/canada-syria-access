(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  // The inline script in <head> has already set data-theme before first paint.
  function applyTheme(theme) {
    root.dataset.theme = theme;
    var next = theme === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
    themeBtn.title = "Switch to " + next + " theme";
    themeMeta.content = getComputedStyle(root).getPropertyValue("--surface").trim();
  }
  applyTheme(root.dataset.theme);
  themeBtn.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("si-theme", next); } catch (e) { /* storage blocked: theme lasts for this page only */ }
  });

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });

  // Marks the section being read in the side menu.
  var links = Array.from(document.querySelectorAll(".topics a"));
  if (links.length) {
    var sections = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    var queued = false;
    var mark = function () {
      queued = false;
      var current = sections.findIndex(function (el) { return !el.hidden; });
      sections.forEach(function (el, i) {
        if (!el.hidden && el.getBoundingClientRect().top < innerHeight * 0.35) current = i;
      });
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(mark); }
    }, { passive: true });
    mark();
  }

  var dialog = document.getElementById("search");
  var input = document.getElementById("searchInput");
  var status = document.getElementById("searchStatus");
  var list = document.getElementById("searchResults");
  var index = window.SI_SEARCH_INDEX;

  function runSearch() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.textContent = "";
    if (!words.length) {
      status.textContent = "Search page titles, section headings, FAQ questions and glossary terms.";
      return;
    }
    var hits = index.filter(function (row) {
      var text = (row[0] + " " + row[2] + " " + (row[3] || "")).toLowerCase();
      return words.every(function (w) { return text.includes(w); });
    });
    status.textContent = hits.length
      ? hits.length + (hits.length === 1 ? " result" : " results")
      : "No matches. Try one word, such as “bank” or “export”.";
    hits.forEach(function (row) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      var kind = document.createElement("span");
      a.href = row[1];
      a.textContent = row[0];
      kind.textContent = row[2];
      a.append(kind);
      li.append(a);
      list.append(li);
    });
  }
  document.getElementById("searchBtn").addEventListener("click", function () {
    setMenu(false);
    input.value = "";
    runSearch();
    dialog.showModal();
    input.focus();
  });
  document.getElementById("searchClose").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  input.addEventListener("input", runSearch);
})();
