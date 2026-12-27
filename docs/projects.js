(function workPages() {
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => [...document.querySelectorAll(selector)];
  const items = [
    [
      "Atlas",
      "Systems",
      "Flight and hotel bookings at Alibaba Travels",
      "case-study-atlas",
    ],
    [
      "Shopping assistant",
      "Product",
      "Product recommendations at Digikala",
      "case-study-ai-assistant",
    ],
    ["CROX", "Systems", "Research into abandoned bookings", "case-study-crox"],
    [
      "Fractured Light Studios",
      "Product",
      "Building a mobile games studio",
      "case-study-studio",
    ],
  ];
  let page = 1,
    filter = "All";
  const filters = qa("[data-filter]");
  artlessMotion.select(filters, filters[0]);
  function renderPages(direction = 0) {
    const results = q("#ah-results");
    const list = items.filter((x) => filter === "All" || x[1] === filter),
      total = Math.max(1, Math.ceil(list.length / 2));
    page = Math.min(page, total);
    results.replaceChildren();
    list.slice((page - 1) * 2, page * 2).forEach((x) => {
      const a = document.createElement("article");
      a.className = "ah-list-item";
      const h = document.createElement("h3");
      const link = document.createElement("a");
      link.href = "https://artlesshand.com/" + x[3] + ".html";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = x[0];
      h.append(link);
      const p = document.createElement("p");
      p.className = "ah-muted";
      p.textContent = x[2];
      a.append(h, p);
      results.append(a);
    });
    artlessMotion.refresh(results, "change", direction);
    q(".ah-pagination").hidden = total < 2;
    q("#ah-page-label").textContent = "Page " + page + " of " + total;
    q("#ah-prev").disabled = page === 1;
    q("#ah-next").disabled = page === total;
    const numbers = q("#ah-page-numbers");
    while (numbers.children.length > total) numbers.lastElementChild.remove();
    for (let i = 1; i <= total; i++) {
      if (numbers.children[i - 1]) continue;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = String(i);
      b.setAttribute("aria-label", "Page " + i);

      b.onclick = () => {
        if (page === i) return;
        const delta = i - page;
        page = i;
        renderPages(delta);
        q("#ah-page-numbers [aria-current]").focus({ preventScroll: true });
      };
      numbers.append(b);
    }
    artlessMotion.select(
      numbers.children,
      numbers.children[page - 1],
      "aria-current",
    );
  }
  q("#ah-prev").onclick = () => {
    page--;
    renderPages(-1);
    if (page === 1) q("#ah-page-numbers [aria-current]").focus();
  };
  q("#ah-next").onclick = () => {
    page++;
    renderPages(1);
    if (q("#ah-next").disabled) q("#ah-page-numbers [aria-current]").focus();
  };
  filters.forEach(
    (b) =>
      (b.onclick = () => {
        if (filter === b.dataset.filter && page === 1) return;
        filter = b.dataset.filter;
        page = 1;
        renderPages(artlessMotion.select(filters, b));
      }),
  );
  renderPages();
})();
(function projectTracker() {
  const get = (selector) => document.querySelector(selector);
  const projects = [
    ["Atlas", "In review"],
    ["CROX", "Published"],
    ["Print shop redesign", "Draft"],
    ["Fractured Light Studios", "Published"],
    ["Shopping assistant", "In review"],
  ];
  const saved = new Set(),
    selected = new Set();
  const search = get("#find-project"),
    rows = get("#rows"),
    select = get("#select-visible"),
    summary = get("#selection"),
    save = get("#save-rows"),
    show = get("#show-saved");
  let column = 0,
    direction = 1,
    visible = [];
  function update() {
    const count = selected.size;
    select.checked = visible.length > 0 && count === visible.length;
    select.indeterminate = count > 0 && count < visible.length;
    select.disabled = !visible.length;
    save.disabled = !count;
    save.textContent =
      selected.size && [...selected].every((name) => saved.has(name))
        ? "Remove from shortlist"
        : "Add to shortlist";
    summary.textContent = visible.length
      ? selected.size + " selected · " + saved.size + " on shortlist"
      : !saved.size && show.getAttribute("aria-pressed") === "true"
        ? "Your shortlist is empty. Choose Show all to add projects."
        : "No matching projects.";
  }
  const projectRows = new Map();
  function render() {
    const previous = visible;
    visible = projects
      .filter(
        (row) =>
          row
            .join(" ")
            .toLowerCase()
            .includes(search.value.toLowerCase().trim()) &&
          (show.getAttribute("aria-pressed") === "false" || saved.has(row[0])),
      )
      .sort((a, b) => direction * a[column].localeCompare(b[column]));
    if (
      previous.length !== visible.length ||
      visible.some((item, i) => item !== previous[i])
    ) {
      artlessMotion.reorder(
        rows,
        visible.map(([name, status]) => {
          if (projectRows.has(name)) return projectRows.get(name);
          const row = document.createElement("tr");
          const input = document.createElement("input");
          input.type = "checkbox";
          input.checked = selected.has(name);
          input.setAttribute("aria-label", "Select " + name);
          input.onchange = () => {
            if (input.checked) selected.add(name);
            else selected.delete(name);
            update();
          };
          const label = document.createElement("label");
          label.append(input);
          row.insertCell().append(label);
          row.insertCell().textContent = name;
          row.insertCell().textContent = status;
          projectRows.set(name, row);
          return row;
        }),
      );
    }
    // Filtering drops hidden selections. Sorting preserves them by project key.
    const shown = new Set(visible.map(([name]) => name));
    for (const name of selected) if (!shown.has(name)) selected.delete(name);
    for (const [name] of visible)
      projectRows.get(name).querySelector("input").checked = selected.has(name);
    update();
  }

  const sortPicker = get("#sort-projects");
  function sortBy(index, order) {
    column = index;
    direction = order;
    sortPicker.value = column + ":" + direction;
    get(".tracker [aria-sort]").removeAttribute("aria-sort");
    get('[data-sort="' + column + '"]').parentElement.setAttribute(
      "aria-sort",
      direction === 1 ? "ascending" : "descending",
    );
    render();
  }
  sortPicker.onchange = () =>
    sortBy(...sortPicker.value.split(":").map(Number));
  document.querySelectorAll("[data-sort]").forEach((button) => {
    const index = Number(button.dataset.sort);
    button.onclick = () => sortBy(index, index === column ? -direction : 1);
  });
  select.onchange = () => {
    for (const [name] of visible) {
      if (select.checked) selected.add(name);
      else selected.delete(name);
    }
    render();
  };
  search.oninput = render;
  show.onclick = () => {
    const active = show.getAttribute("aria-pressed") === "false";
    show.setAttribute("aria-pressed", String(active));
    show.textContent = active ? "Show all" : "Shortlist";
    render();
  };
  save.onclick = () => {
    if (!selected.size) return;
    const remove = [...selected].every((name) => saved.has(name));
    const count = remove
      ? selected.size
      : [...selected].filter((name) => !saved.has(name)).length;
    selected.forEach((name) => (remove ? saved.delete(name) : saved.add(name)));
    selected.clear();
    render();
    summary.textContent =
      count +
      (count === 1 ? " project" : " projects") +
      (remove ? " removed from shortlist. " : " added to shortlist. ") +
      summary.textContent;
    artlessMotion.refresh(summary);
    show.focus({ preventScroll: true });
  };
  render();
})();
