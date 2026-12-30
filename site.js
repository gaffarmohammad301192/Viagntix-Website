/* Theme switch and small-screen menu, shared by every page. The apps read the same "wl-theme" key. */
(function () {
  var root = document.documentElement, nav = document.querySelector(".nav"), menu = nav.querySelector(".menu");
  function paint() {
    document.querySelector('meta[name="theme-color"]').content = root.dataset.theme === "dark" ? "#0f1419" : "#ffffff";
  }
  document.getElementById("tog").addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("wl-theme", root.dataset.theme); } catch (e) {}
    paint();
  });
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  nav.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });
  paint();
})();
