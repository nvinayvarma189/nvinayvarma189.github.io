(function () {
  var root = document.querySelector(".work-log-filter");
  if (!root) return;

  var highlights = root.querySelector(".work-log-highlights-only");
  var button = root.querySelector(".work-log-filter-button");
  var value = root.querySelector(".work-log-filter-value");
  var menu = root.querySelector(".work-log-filter-menu");
  var clearButton = root.querySelector(".work-log-filter-clear");
  var boxes = Array.prototype.slice.call(menu.querySelectorAll("input[type='checkbox']"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".work-log-card"));
  var empty = document.querySelector(".work-log-empty");

  // NOTE: Highlights narrow the selected categories. Within each category group, checks broaden the match.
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

    if (empty) empty.textContent = shown ? "" : "No posts match these filters.";
    var selections = chosen.map(function (box) { return box.value; }).join(", ");
    value.textContent = selections || "Filter";
    button.classList.toggle("is-active", chosen.length > 0);
    button.setAttribute("aria-label", selections ? "Filter work log, " + selections : "Filter work log");
    clearButton.classList.toggle("is-current", chosen.length === 0);
  }

  function openMenu() {
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    (boxes.filter(function (box) { return box.checked; })[0] || clearButton).focus();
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

  clearButton.addEventListener("click", function () {
    boxes.forEach(function (box) { box.checked = false; });
    apply();
    closeMenu(true);
  });

  root.addEventListener("change", apply);

  menu.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    }
  });

  document.addEventListener("click", function (event) {
    if (!root.contains(event.target) && !menu.hidden) closeMenu(false);
  });

  apply();
  root.hidden = false;
})();
