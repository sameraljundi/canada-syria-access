(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  // The inline script in <head> has already set data-theme before first paint.
  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeBtn.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
    themeMeta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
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
  }
  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });
})();
