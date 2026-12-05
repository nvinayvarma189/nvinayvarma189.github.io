(function () {
  var controls = document.querySelector(".work-log-controls");
  var root = document.querySelector(".work-log-filter");
  if (!controls || !root) return;

  var highlights = controls.querySelector(".work-log-highlights-only");
  var highlightsLink = controls.querySelector(".work-log-highlights a");
  var button = root.querySelector(".work-log-filter-button");
  var value = root.querySelector(".work-log-filter-value");
  var menu = root.querySelector(".work-log-filter-menu");
  var boxes = Array.prototype.slice.call(menu.querySelectorAll("input[type='checkbox']"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".work-log-card"));
  var empty = document.querySelector(".work-log-empty");

  // NOTE: Highlights stays out of the tag groups. Both go in the query so a copied link reopens the same view.
  function highlightsFromUrl() {
    var params = new URLSearchParams(window.location.search);
    if (!params.has("highlights")) return false;
    var flag = (params.get("highlights") || "").toLowerCase();
    return flag !== "0" && flag !== "false";
  }

  function tagsFromUrl() {
    var wanted = [];
    new URLSearchParams(window.location.search).getAll("tags").forEach(function (value) {
      value.split(",").forEach(function (part) {
        var tag = part.trim().toLowerCase();
        if (tag) wanted.push(tag);
      });
    });
    return wanted;
  }

  function applyTagsFromUrl() {
    var wanted = tagsFromUrl();
    boxes.forEach(function (box) {
      box.checked = wanted.indexOf(box.value.toLowerCase()) !== -1;
    });
  }

  function syncUrl() {
    var url = new URL(window.location.href);
    url.searchParams.delete("highlights");
    url.searchParams.delete("tags");
    if (highlights.checked) url.searchParams.set("highlights", "1");
    boxes.forEach(function (box) {
      if (box.checked) url.searchParams.append("tags", box.value);
    });
    var next = url.pathname + url.search + url.hash;
    var current = window.location.pathname + window.location.search + window.location.hash;
    if (next !== current) history.replaceState(null, "", next);
  }

  function apply() {
    var chosen = boxes.filter(function (box) { return box.checked; });
    var contexts = chosen.filter(function (box) { return box.getAttribute("data-group") === "context"; }).map(function (box) { return box.value; });
    var themes = chosen.filter(function (box) { return box.getAttribute("data-group") === "theme"; }).map(function (box) { return box.value; });
    var shown = 0;

    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split("|");
      var contextOk = !contexts.length || contexts.some(function (item) { return tags.indexOf(item) !== -1; });
      var themeOk = !themes.length || themes.some(function (item) { return tags.indexOf(item) !== -1; });
      var highlightOk = !highlights.checked || card.getAttribute("data-highlight") === "true";
      var match = contextOk && themeOk && highlightOk;
      card.hidden = !match;
      if (match) shown += 1;
    });

    if (empty) empty.textContent = shown ? "" : "No posts match.";
    var selections = chosen.map(function (box) { return box.value; }).join(", ");
    value.textContent = selections || "Tags";
    button.classList.toggle("is-active", chosen.length > 0);
    button.setAttribute("aria-label", selections ? "Tags, " + selections : "Tags");
  }

  function openMenu() {
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    (boxes.filter(function (box) { return box.checked; })[0] || boxes[0]).focus();
  }

  function closeMenu(restoreFocus) {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (restoreFocus) button.focus();
  }

  button.addEventListener("click", function () {
    if (menu.hidden) openMenu();
    else closeMenu(false);
  });

  button.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" && menu.hidden) {
      event.preventDefault();
      openMenu();
    }
  });

  controls.addEventListener("change", function () {
    apply();
    syncUrl();
  });

  if (highlightsLink) {
    highlightsLink.addEventListener("click", function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      highlights.checked = !highlights.checked;
      apply();
      syncUrl();
    });
  }

  menu.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    }
  });

  document.addEventListener("click", function (event) {
    if (!root.contains(event.target) && !menu.hidden) closeMenu(false);
  });

  highlights.checked = highlightsFromUrl();
  applyTagsFromUrl();
  apply();
  document.documentElement.classList.remove("work-log-highlights-pending");
  controls.hidden = false;
})();
