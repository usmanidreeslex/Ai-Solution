// Website portfolio on the main page: filters and "Show all". The list itself is in js/sites.js.
(() => {
  const FIRST = matchMedia("(max-width: 640px)").matches ? 4 : 8; // cards shown before "Show all"
  const grid = document.querySelector(".site-grid");
  if (!grid) return;
  const filters = document.querySelector(".filters");
  const more = document.querySelector("#more-sites");

  // mix the categories so the "All" view does not start with only one of them
  const groups = Object.entries(SITES);
  const cards = [];
  for (let i = 0; groups.some(([, list]) => i < list.length); i++) {
    groups.forEach(([category, list]) => { if (list[i]) cards.push(siteCard(list[i], category)); });
  }
  grid.append(...cards);

  let current = "All";
  let expanded = false;

  function render() {
    const matches = cards.filter(c => current === "All" || c.dataset.category === current);
    cards.forEach(c => { c.hidden = true; });
    matches.slice(0, expanded ? matches.length : FIRST).forEach(c => { c.hidden = false; });
    more.hidden = matches.length <= FIRST;
    more.textContent = expanded ? "Show fewer" : `Show all ${matches.length} websites`;
    [...filters.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.category === current));
  }

  [["All", cards.length], ...groups.map(([category, list]) => [category, list.length])].forEach(([category, count]) => {
    const button = document.createElement("button");
    const number = document.createElement("small");
    button.type = "button";
    button.textContent = category;
    button.dataset.category = category;
    number.textContent = count;
    button.append(number);
    button.addEventListener("click", () => { current = category; expanded = false; render(); });
    filters.append(button);
  });

  more.addEventListener("click", () => {
    expanded = !expanded;
    render();
    if (!expanded) document.querySelector("#websites").scrollIntoView();
  });

  render();
})();
