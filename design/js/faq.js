(function () {
  var box = document.getElementById("faqSearch");
  var clearBtn = document.getElementById("faqClear");
  var count = document.getElementById("faqCount");
  var none = document.getElementById("faqNone");
  var items = Array.from(document.querySelectorAll(".qa"));
  var topics = Array.from(document.querySelectorAll(".topic"));
  var openedBySearch = new Set();
  var texts = items.map(function (el) {
    return (el.textContent + " " + (el.dataset.also || "")).toLowerCase().replace(/’/g, "'");
  });

  function highlight(words) {
    if (!window.Highlight || !CSS.highlights) return;
    CSS.highlights.delete("faq");
    if (!words.length) return;
    var ranges = [];
    items.forEach(function (el) {
      if (el.hidden) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var text = node.data.toLowerCase().replace(/’/g, "'");
        words.forEach(function (w) {
          for (var at = text.indexOf(w); at !== -1; at = text.indexOf(w, at + w.length)) {
            var range = new Range();
            range.setStart(node, at);
            range.setEnd(node, at + w.length);
            ranges.push(range);
          }
        });
      }
    });
    var h = new Highlight();
    ranges.forEach(function (r) { h.add(r); });
    CSS.highlights.set("faq", h);
  }

  function search() {
    var words = box.value.toLowerCase().replace(/’/g, "'").split(/\s+/).filter(Boolean);
    var shown = 0;
    openedBySearch.forEach(function (el) { el.open = false; });
    openedBySearch.clear();
    items.forEach(function (el, i) {
      el.hidden = !words.every(function (w) { return texts[i].includes(w); });
      if (!el.hidden) shown++;
    });
    topics.forEach(function (t) {
      t.hidden = !t.querySelector(".qa:not([hidden])");
      document.querySelector('.topics a[href="#' + t.id + '"]').parentElement.hidden = t.hidden;
    });
    if (words.length && shown <= 3) {
      items.forEach(function (el) {
        if (!el.hidden && !el.open) { el.open = true; openedBySearch.add(el); }
      });
    }
    clearBtn.hidden = !words.length;
    none.hidden = shown > 0;
    document.querySelector(".topics").hidden = !shown;
    count.textContent = words.length ? shown + " of " + items.length + " questions match" : items.length + " questions";
    highlight(words);
  }

  function reset() {
    box.value = "";
    search();
    box.focus();
  }

  function openFromHash() {
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (!target || !target.closest(".faq-list")) return;
    if (target.hidden || (target.closest(".topic") || target).hidden) { box.value = ""; search(); }
    if (target.classList.contains("qa")) target.open = true;
    target.scrollIntoView({ block: "start" });
  }

  box.addEventListener("input", search);
  clearBtn.addEventListener("click", reset);
  document.getElementById("faqReset").addEventListener("click", reset);
  window.addEventListener("hashchange", openFromHash);
  box.value = "";
  search();
  openFromHash();
})();
