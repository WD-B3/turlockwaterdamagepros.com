(function () {
  var t = document.querySelector(".menutoggle"), m = document.getElementById("mobilemenu");
  if (t && m) {
    t.addEventListener("click", function () {
      var o = m.classList.toggle("open");
      t.setAttribute("aria-expanded", o ? "true" : "false");
    });
  }
  document.querySelectorAll(".dropbtn").forEach(function (b) {
    b.addEventListener("click", function (e) {
      var w = b.parentNode, o = w.classList.toggle("open");
      b.setAttribute("aria-expanded", o ? "true" : "false");
      e.stopPropagation();
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".dropwrap.open").forEach(function (w) { w.classList.remove("open"); });
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && m) { m.classList.remove("open"); }
  });
})();
