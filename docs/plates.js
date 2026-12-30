(() => {
  const studies = window.artlessIllustrations;
  const gallery = get("#art-gallery");
  const template = get("#art-study");
  const dialog = get("#lightbox");
  const file = (item) => "assets/illustrations/" + item.file;
  const title = (item) => item.id + " · " + item.name;
  let visible = studies;
  let sequence, current, opener;

  function show(index) {
    current = (index + sequence.length) % sequence.length;
    const item = sequence[current];
    get("#art-title").textContent = title(item);
    get("#art-description").textContent = item.alt;
    get("#lightbox img").src = file(item);
    get("#lightbox img").alt = item.alt;
    get("#art-file").href = file(item);
  }
  function open(item, list, trigger) {
    sequence = list;
    opener = trigger;
    show(list.indexOf(item));
    dialog.showModal();
  }
  get("#close").onclick = () => dialog.close();
  dialog.onclose = () => opener.focus({ preventScroll: true });
  get("#art-prev").onclick = () => show(current - 1);
  get("#art-next").onclick = () => show(current + 1);
  dialog.onkeydown = (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  };
  const lead = get(".art-lead");
  lead.onclick = () =>
    open(
      studies.find((item) => item.id === lead.dataset.study),
      studies,
      lead,
    );

  const cards = studies.map((item) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const stage = card.querySelector("button");
    const image = card.querySelector("img");
    stage.setAttribute("aria-label", "Open " + title(item));
    stage.onclick = () => open(item, visible, stage);
    image.alt = item.alt;
    image.src = file(item);
    card.querySelector("figcaption").textContent = title(item);
    const [x, y, w, h] = item.bounds;
    card
      .querySelector("path")
      .setAttribute(
        "d",
        "M" +
          x +
          " " +
          y +
          "h" +
          w +
          "v" +
          h +
          "h-" +
          w +
          "Z M768 0V1024 M0 512H1536",
      );
    return card;
  });
  gallery.append(...cards);
  const search = get("#art-search");
  let series = "All";
  function filter() {
    const query = search.value.trim().toLowerCase();
    // Numeric searches include lettered variants but keep 77 distinct from 177.
    const number = /^\d+$/.test(query) ? query.padStart(2, "0") : null;
    visible = studies.filter((item, i) => {
      const match =
        (series === "All" || item.series === series) &&
        (number
          ? item.id.replace(/[A-Z]$/, "") === number
          : [item.id, item.name, item.series, item.alt].some((value) =>
              value.toLowerCase().includes(query),
            ));
      cards[i].hidden = !match;
      return match;
    });
    get("#art-count").textContent =
      visible.length === 0
        ? "No matches. Try another term or series."
        : visible.length +
          (visible.length === 1 ? " illustration" : " illustrations");
  }
  search.oninput = filter;
  for (const label of ["All", ...new Set(studies.map((item) => item.series))]) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.series = label;
    button.textContent = label;
    button.setAttribute("aria-controls", gallery.id);
    button.setAttribute("aria-pressed", String(series === label));
    button.onclick = () => {
      series = label;
      setPressed("[data-series]", button);
      filter();
    };
    get("#art-series").append(button);
  }
  for (const [selector, mode] of [
    ["#art-guides", "marked"],
    ["#art-small", "miniature"],
  ]) {
    const button = get(selector);
    button.onclick = () =>
      button.setAttribute(
        "aria-pressed",
        String(gallery.classList.toggle(mode)),
      );
  }
  filter();
})();
