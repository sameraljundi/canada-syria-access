(function () {
  var form = document.getElementById("caseForm");
  var summary = document.getElementById("caseErrors");
  var progress = document.getElementById("progress");
  var result = document.getElementById("result");
  var asked = ["segment", "sector", "issue", "listed", "cross"];

  var LAW = ["the current Schedule 1 on Justice Laws", "https://laws.justice.gc.ca/eng/regulations/SOR-2011-114/index.html"];
  var GUIDANCE = ["Global Affairs Canada’s sanctions guidance", "https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/guidance-orientation.aspx?lang=eng"];
  var MEASURES = ["Canada’s list of countries under an arms embargo", "https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/types.aspx?lang=eng"];
  var TERRORISTS = ["list of terrorist entities", "https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/terrorists-terroristes.aspx?lang=eng"];
  var briefs = {
    banking: ["the banking and payments brief", "/sectors/banking"],
    energy: ["the energy brief", "/sectors/energy"],
    telecom: ["the telecom and technology brief", "/sectors/telecom"],
    "real-estate": ["the real estate and construction brief", "/sectors/real-estate"],
    compliance: ["the compliance tools brief", "/sectors/compliance"],
    "aml-cft-kyc": ["the due-diligence brief", "/sectors/aml-cft-kyc"],
    "mega-projects": ["the mega-projects brief", "/sectors/mega-projects"],
    "agri-food": ["the agri-food brief", "/sectors/agri-food"],
    wash: ["the water and sanitation brief", "/sectors/wash"],
    humanitarian: ["the aid and recovery answers", "/faq#ngo"],
    "cross-cutting": ["the sector overview", "/sectors"]
  };

  // Steps are [text before link, [link text, href], text after link] or a plain string.
  function assess(a) {
    var why = [];
    var next = [];
    if (a.listed === "yes" || a.issue === "arms") {
      if (a.listed === "yes") why.push("You said someone involved is, or may be, on Canada’s sanctions list.");
      if (a.issue === "arms") why.push("Canada lists an arms embargo on Syria. It covers exports and imports of arms and related material.");
      return {
        outcome: "stop",
        icon: "i-stop",
        title: "This may be prohibited. Stop and get advice.",
        text: "Your answers point to something Canada still bans, unless an exception or permit applies.",
        why: why,
        next: [
          "Do not send money, goods or services while this is open.",
          ["Compare full names, aliases and birth dates with ", LAW, "."]
        ].concat(a.issue === "arms" ? [["Read ", MEASURES, "."]] : [], [
          ["Speak to qualified counsel about exceptions and permits. Start from ", GUIDANCE, "."]
        ])
      };
    }

    if (a.listed === "unsure") {
      why.push("Nobody has checked the people and organizations involved against Canada’s sanctions list yet.");
      next.push(["Check every person, company, owner and bank against ", LAW, "."]);
    }
    if (a.issue === "chemicals") {
      why.push("Canada kept controls on certain chemicals and related technical help.");
      next.push(["Classify the goods, then read the chemical restrictions in ", ["the Syria Regulations", LAW[1]], "."]);
    }
    if (a.cross !== "no") {
      why.push(a.cross === "yes"
        ? "US, EU or UK rules may also apply, and they are separate from Canada’s."
        : "You are not sure whether US, EU or UK rules apply. They are separate from Canada’s.");
      next.push(["List every link to those countries, including US-dollar payments. See ", ["what US rules still cover", "/sanctions#us-overlay"], "."]);
    }
    if (a.issue === "other") why.push("Your activity is outside the common cases this tool covers.");
    if (a.issue === "humanitarian" && a.segment !== "ngo") why.push("Aid and recovery work often carries donor and partner rules on top of Canadian law.");
    if (a.issue === "banking" && a.segment !== "ngo") why.push("Each bank decides for itself whether to handle a payment, even a lawful one.");

    var terrorStep = ["Also check everyone against Canada’s ", TERRORISTS, ". Activity that benefits a listed group is still banned, apart from humanitarian exceptions."];
    var bankStep = "Ask your bank in writing whether it will handle the payment route.";
    var recordStep = "Keep a dated record of who you checked, where, and what you found.";
    if (why.length) {
      return {
        outcome: "review",
        icon: "i-warn",
        title: "Needs review before you act",
        text: "This may be lawful in Canada, but something in your answers needs a closer look first.",
        why: why,
        next: next.concat([terrorStep, bankStep, recordStep, "For large sums or any doubt, speak to qualified counsel."])
      };
    }
    return {
      outcome: "eased",
      icon: "i-info",
      title: "Likely within Canada’s eased rules. Verify first.",
      text: "Canada repealed most of its Syria trade, investment and financial services bans in February 2026. Nothing in your answers points to a remaining ban.",
      why: [
        "You said nobody involved is on Canada’s sanctions list.",
        "You said there is no link to the US, EU or UK.",
        a.issue === "trade" ? "Most trade, investment and services are no longer banned." : "Aid and recovery work has more legal room since the February 2026 changes."
      ],
      next: [
        ["Check the names again on the day you act, using ", LAW, "."],
        terrorStep,
        bankStep,
        recordStep
      ]
    };
  }

  function fill(list, items) {
    list.textContent = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      if (typeof item === "string") li.textContent = item;
      else {
        var link = document.createElement("a");
        link.textContent = item[1][0];
        link.href = item[1][1];
        if (/^http/.test(link.getAttribute("href"))) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
        li.append(item[0], link, item[2]);
      }
      list.append(li);
    });
  }

  function answerText(name) {
    var field = form.elements[name];
    if (field.tagName === "SELECT") return field.selectedOptions[0].textContent;
    return form.querySelector('input[name="' + name + '"]:checked').parentElement.textContent.trim();
  }

  function row(list, label, value) {
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    list.append(dt, dd);
  }

  function updateProgress() {
    var done = asked.filter(function (n) { return form.elements[n].value; }).length;
    progress.textContent = done === asked.length ? "All five questions answered." : done + " of 5 questions answered. All five are needed for a result.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    result.hidden = true;
    if (!SI_FORMS.validate(form, summary)) return;
    var answers = {};
    asked.forEach(function (n) { answers[n] = form.elements[n].value; });
    var r = assess(answers);
    result.dataset.outcome = r.outcome;
    document.getElementById("resultIcon").setAttribute("href", "/images/icons.svg#" + r.icon);
    document.getElementById("resultTitle").textContent = r.title;
    document.getElementById("resultText").textContent = r.text;
    fill(document.getElementById("resultWhy"), r.why);
    fill(document.getElementById("resultNext"), r.next.concat([["For background, read ", briefs[answers.sector], "."]]));
    var record = document.getElementById("resultRecord");
    record.textContent = "";
    row(record, "Checked on", new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
    row(record, "You are", answerText("segment"));
    row(record, "Sector", answerText("sector"));
    row(record, "Activity", answerText("issue"));
    row(record, "On Canada’s list", answerText("listed"));
    row(record, "US, EU or UK link", answerText("cross"));
    if (form.elements.notes.value.trim()) row(record, "Your notes", form.elements.notes.value.trim());
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: "start" });
  });

  form.addEventListener("input", function () {
    updateProgress();
    // A result must never sit beside answers it was not based on.
    if (!result.hidden) {
      result.hidden = true;
      progress.textContent = "You changed an answer, so the earlier result was removed. Run the check again.";
    }
  });
  document.getElementById("printBtn").addEventListener("click", function () { window.print(); });
  document.getElementById("againBtn").addEventListener("click", function () {
    form.reset();
    result.hidden = true;
    updateProgress();
    form.scrollIntoView({ block: "start" });
    form.querySelector("input").focus({ preventScroll: true });
  });

  SI_FORMS.clearWhenAnswered(form);
  form.reset();
  updateProgress();
})();
