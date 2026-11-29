(function () {
  "use strict";

  var invertBtn = document.getElementById("invert");
  var hitsEl = document.getElementById("hits");

  var copyButtons = document.querySelectorAll("button[data-copy]");
  Array.prototype.forEach.call(copyButtons, function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-copy"));
      if (!target) { return; }
      var text = target.textContent.trim();

      function done() {
        btn.textContent = "copied!";
        window.setTimeout(function () {
          btn.textContent = btn.getAttribute("data-label") || "copy";
        }, 1500);
      }

      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {
          btn.textContent = "select manually";
        }
        document.body.removeChild(ta);
      }

      if (!btn.getAttribute("data-label")) {
        btn.setAttribute("data-label", btn.textContent);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  invertBtn.addEventListener("click", function () {
    var on = document.body.classList.toggle("inverted");
    invertBtn.textContent = on ? "restore colors" : "invert colors";
  });

  var visits = 0;
  try {
    visits = parseInt(localStorage.getItem("zanno-visits") || "0", 10) + 1;
    localStorage.setItem("zanno-visits", String(visits));
  } catch (e) {
    visits = 1;
  }
  hitsEl.textContent = String(visits).padStart(6, "0");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
