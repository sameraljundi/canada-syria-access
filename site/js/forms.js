(function () {
  // A question is any element with data-error. Native validity decides whether it is answered.
  function problem(q) {
    var bad = q.querySelector("input:invalid, select:invalid, textarea:invalid");
    if (!bad) return null;
    var wrongFormat = bad.validity.typeMismatch && q.dataset.errorFormat;
    return { q: q, control: bad, text: wrongFormat || q.dataset.error };
  }

  function clear(q) {
    var old = q.querySelector(".error");
    if (old) old.remove();
    q.classList.remove("has-error");
    q.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
      if (el.dataset.describedby) el.setAttribute("aria-describedby", el.dataset.describedby);
      else el.removeAttribute("aria-describedby");
    });
  }

  function mark(p) {
    clear(p.q);
    var note = document.createElement("p");
    note.className = "error";
    note.id = p.q.id + "-error";
    note.textContent = p.text;
    p.q.append(note);
    p.q.classList.add("has-error");
    p.q.querySelectorAll("input, select, textarea").forEach(function (el) {
      var described = el.getAttribute("aria-describedby") || "";
      el.dataset.describedby = described;
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", (described + " " + note.id).trim());
    });
  }

  window.SI_FORMS = {
    // Returns true when every question is answered. Otherwise lists the gaps and moves focus to the list.
    validate: function (form, summary) {
      var questions = Array.from(form.querySelectorAll("[data-error]"));
      questions.forEach(clear);
      var problems = questions.map(problem).filter(Boolean);
      summary.hidden = !problems.length;
      summary.textContent = "";
      if (!problems.length) return true;
      var title = document.createElement("h2");
      title.textContent = problems.length === 1 ? "One answer is missing or needs a fix" : problems.length + " answers are missing or need a fix";
      var list = document.createElement("ul");
      problems.forEach(function (p) {
        mark(p);
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + p.q.id;
        a.textContent = p.text;
        a.addEventListener("click", function (e) {
          e.preventDefault();
          p.control.focus({ preventScroll: true });
          p.q.scrollIntoView({ block: "start" });
        });
        li.append(a);
        list.append(li);
      });
      summary.append(title, list);
      summary.focus();
      return false;
    },
    clearWhenAnswered: function (form) {
      form.addEventListener("input", function (e) {
        var q = e.target.closest("[data-error]");
        if (q && q.classList.contains("has-error") && !problem(q)) clear(q);
      });
    }
  };
})();
