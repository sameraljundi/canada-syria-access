(function () {
  var form = document.getElementById("supportForm");
  var summary = document.getElementById("supportErrors");
  var status = document.getElementById("supportStatus");
  var button = form.querySelector('button[type="submit"]');
  var connected = !/YOUR_FORM_ID/.test(form.action);

  function show(outcome, icon, title, text) {
    status.dataset.outcome = outcome;
    document.getElementById("statusIcon").setAttribute("href", "#" + icon);
    document.getElementById("statusTitle").textContent = title;
    document.getElementById("statusText").textContent = text;
    status.hidden = false;
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: "center" });
  }

  // Browser validation still works without JavaScript; with it, one clear list replaces the pop-ups.
  form.noValidate = true;
  SI_FORMS.clearWhenAnswered(form);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;
    if (!SI_FORMS.validate(form, summary)) return;
    if (!connected) {
      show("preview", "i-warn", "Preview only. Nothing was sent.", "This form is not connected to the form service yet. To reach us now, email hello@syriainsight.ca.");
      return;
    }
    button.disabled = true;
    button.textContent = "Sending…";
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        var email = form.elements.email.value;
        form.reset();
        form.hidden = true;
        show("sent", "i-check", "Your request was sent", "Replies go to " + email + ". We aim to answer within several business days, but cannot guarantee it.");
      })
      .catch(function () {
        show("failed", "i-stop", "Your request was not sent", "Your answers are still in the form. Try again, or email hello@syriainsight.ca.");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send request";
      });
  });
})();
