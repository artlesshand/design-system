(() => {
  const r = document.getElementById("ah-system"),
    q = (s) => r.querySelector(s),
    qa = (s) => [...r.querySelectorAll(s)];
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const enter = artlessMotion.enter;
  function passwordControl(show) {
    const button = q("#ah-reveal");
    button.title = show ? "Hide password" : "Show password";
    button.setAttribute("aria-label", button.title);
    button.replaceChildren(artlessIcons.create(show ? "eye-off" : "eye"));
  }
  q("#ah-reveal").onclick = () => {
    const i = q("#ah-password"),
      show = i.type === "password";
    i.type = show ? "text" : "password";
    passwordControl(show);
    artlessMotion.refresh(i, "fast");
  };

  const searchComponents = () => {
    const term = q("#ah-search").value.trim().toLowerCase();
    const names = qa("#preview-select option")
      .map((o) => o.textContent.trim())
      .filter((name) => name.toLowerCase().includes(term));
    const output = q("#ah-search-result");
    const result = term
      ? names.join(", ") || "No components found."
      : "Search all " + names.length + " previews.";
    if (output.textContent !== result) {
      output.textContent = result;
      artlessMotion.refresh(output, "fast");
    }
  };
  q("#ah-search").oninput = searchComponents;
  searchComponents();
  q("#ah-message").oninput = (e) =>
    (q("#ah-count").textContent =
      300 - e.target.value.length + " characters left");
  qa("[data-email-state]").forEach((input) => {
    input.oninput = () => {
      const valid = input.validity.valid;
      const hint = q("#" + input.getAttribute("aria-describedby"));
      input.setAttribute("aria-invalid", String(!valid));
      hint.className = valid ? "ah-success" : "ah-error";
      hint.textContent = valid
        ? "Valid email address."
        : "Enter a complete email address.";
    };
  });
  q("#ah-range").oninput = (e) =>
    (q("#ah-range-out").textContent = e.target.value + " hours");

  const form = q("#ah-complete-form"),
    email = q("#ah-full-email");
  function validate() {
    const bad = !email.validity.valid;
    email.setAttribute("aria-invalid", String(bad));
    q("#ah-email-help").hidden = bad;
    q("#ah-email-error").hidden = !bad;
    q("#ah-error-summary").hidden = !bad;
    return !bad;
  }
  email.onblur = () => {
    if (email.value) validate();
  };
  email.oninput = () => {
    if (email.getAttribute("aria-invalid") === "true") validate();
  };
  function submitExample(e) {
    e.preventDefault();
    if (!validate()) {
      email.focus();
      return;
    }
    if (!form.reportValidity()) return;
    q("#ah-submit-status").textContent = "Fields checked. Nothing sent.";
  }
  form.oninput = () => (q("#ah-submit-status").textContent = "");
  form.addEventListener("submit", submitExample);
  form.onreset = () => {
    email.removeAttribute("aria-invalid");
    q("#ah-email-help").hidden = false;
    q("#ah-email-error").hidden = true;
    q("#ah-error-summary").hidden = true;
    q("#ah-submit-status").textContent = "";
    q("#ah-count").textContent = "300 characters left";
    q("#ah-range-out").textContent = "12 hours";
    requestAnimationFrame(searchComponents);
    q("#ah-password").type = "password";
    passwordControl(false);
  };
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
  function renderPages() {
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
    artlessMotion.refresh(results);
    q(".ah-pagination").hidden = total < 2;
    q("#ah-page-label").textContent = "Page " + page + " of " + total;
    q("#ah-prev").disabled = page === 1;
    q("#ah-next").disabled = page === total;
    q("#ah-page-numbers").replaceChildren();
    for (let i = 1; i <= total; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = String(i);
      b.setAttribute("aria-label", "Page " + i);
      if (i === page) b.setAttribute("aria-current", "page");
      b.onclick = () => {
        if (page === i) return;
        page = i;
        renderPages();
        q("#ah-page-numbers [aria-current]").focus({ preventScroll: true });
      };
      q("#ah-page-numbers").append(b);
    }
  }
  q("#ah-prev").onclick = () => {
    page--;
    renderPages();
    if (page === 1) q("#ah-next").focus({ preventScroll: true });
  };
  q("#ah-next").onclick = () => {
    page++;
    renderPages();
    if (q("#ah-next").disabled) q("#ah-prev").focus({ preventScroll: true });
  };
  qa("[data-filter]").forEach(
    (b) =>
      (b.onclick = () => {
        if (filter === b.dataset.filter && page === 1) return;
        filter = b.dataset.filter;
        page = 1;
        qa("[data-filter]").forEach((x) =>
          x.setAttribute("aria-pressed", String(x === b)),
        );
        renderPages();
      }),
  );
  renderPages();
  const menu = q("#ah-mobile-menu"),
    toggle = q("#ah-menu-toggle");
  function menuState(open) {
    if (open && filterButton.getAttribute("aria-expanded") === "true")
      q("#ah-sheet-cancel").click();
    artlessMotion.disclose(menu, open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  toggle.onclick = () =>
    menuState(toggle.getAttribute("aria-expanded") !== "true");
  q("#ah-mobile").addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      q("#ah-sheet-open").getAttribute("aria-expanded") === "true"
    ) {
      q("#ah-sheet-cancel").click();
      return;
    }
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      menuState(false);
      toggle.focus();
    }
  });
  const work = q("#ah-mobile-body"),
    records = [...work.children],
    sheet = q("#ah-mobile-sheet"),
    filterButton = q("#ah-sheet-open");
  let applied = "All";
  function showWork() {
    work.replaceChildren(
      ...records.filter(
        (item, i) =>
          applied === "All" || applied === ["Systems", "Research"][i],
      ),
    );
    filterButton.textContent =
      applied === "All"
        ? "Filter work"
        : applied === "Systems"
          ? "Filter · Design systems"
          : "Filter · Research";
  }
  qa("[data-mobile-page]").forEach(
    (b) =>
      (b.onclick = () => {
        const name = b.dataset.mobilePage;
        q("#ah-mobile-title").textContent =
          name === "Work" ? "Selected work" : name;
        qa("[data-mobile-page]").forEach((entry) =>
          entry === b
            ? entry.setAttribute("aria-current", "page")
            : entry.removeAttribute("aria-current"),
        );
        if (!sheet.hidden) q("#ah-sheet-cancel").click();
        filterButton.hidden = name !== "Work";
        if (name === "Work") showWork();
        if (name === "About")
          work.textContent =
            "I’m Farzan Balkani, a product designer in Dubai. I’ve worked on travel bookings at Alibaba Travels and shopping at Digikala.";
        if (name === "Contact") {
          work.textContent =
            "Tell me about your project and the deadline you have in mind.";
          const action = document.createElement("button");
          action.className = "ah-linkbutton";
          action.textContent = "Project enquiry";
          action.onclick = () => q('[data-go="forms"]').click();
          work.append(document.createElement("br"), action);
        }
        artlessMotion.refresh(work);
        menuState(false);
        toggle.focus();
      }),
  );
  function closeSheet() {
    artlessMotion.disclose(q("#ah-mobile-sheet"), false);
    q("#ah-sheet-open").setAttribute("aria-expanded", "false");
    q("#ah-sheet-open").focus();
  }
  q("#ah-sheet-open").onclick = () => {
    if (filterButton.getAttribute("aria-expanded") === "true")
      return q("#ah-sheet-cancel").click();
    artlessMotion.disclose(q("#ah-mobile-sheet"), true);
    q("#ah-sheet-open").setAttribute("aria-expanded", "true");
    q("#ah-mobile-sheet input:checked").focus();
  };
  q("#ah-sheet-cancel").onclick = () => {
    qa("[name=mobile-filter]").forEach(
      (x) => (x.checked = x.value === applied),
    );
    closeSheet();
  };
  q("#ah-sheet-apply").onclick = () => {
    applied = q("[name=mobile-filter]:checked").value;
    showWork();
    artlessMotion.refresh(work);
    closeSheet();
  };

  let saved,
    showAddress = true;
  const toolContent = q("#ah-tool-content"),
    toolNodes = [...toolContent.childNodes];
  qa("[data-tool]").forEach(
    (b) =>
      (b.onclick = () => {
        qa("[data-tool]").forEach((x) =>
          x.setAttribute("aria-pressed", String(x === b)),
        );
        const name = b.dataset.tool;
        q("#ah-tool-title").textContent =
          name === "Enquiry" ? "New enquiry" : name;
        toolContent.replaceChildren();
        if (name === "Enquiry") toolContent.append(...toolNodes);
        else if (name === "Saved") {
          if (!saved)
            toolContent.textContent =
              "No drafts yet. Write an enquiry to save it here.";
          else {
            const title = document.createElement("h3"),
              address = document.createElement("p"),
              edit = document.createElement("button");
            title.textContent = saved.service;
            address.textContent = showAddress ? saved.email : "Email hidden";
            edit.className = "ah-linkbutton";
            edit.textContent = "Edit draft";
            edit.onclick = () => {
              q('[data-tool="Enquiry"]').click();
              q("#ah-mobile-email").value = saved.email;
              q("#ah-mobile-service").value = saved.service;
              q("#ah-mobile-save-status").textContent = "";
              q("#ah-mobile-email").removeAttribute("aria-invalid");
              q("#ah-mobile-email").focus();
            };
            toolContent.append(title, address, edit);
          }
        } else {
          const label = document.createElement("label");
          label.className = "ah-choice";
          const input = document.createElement("input");
          input.type = "checkbox";
          input.className = "ah-switch";
          input.setAttribute("role", "switch");
          input.checked = showAddress;
          input.onchange = () => (showAddress = input.checked);
          label.append(
            input,
            document.createTextNode("Show email in saved drafts"),
          );
          toolContent.append(label);
        }
        artlessMotion.refresh(toolContent);
      }),
  );
  q("#ah-mobile-save").onclick = () => {
    const input = q("#ah-mobile-email");
    if (!input.value || !input.validity.valid) {
      input.setAttribute("aria-invalid", "true");
      q("#ah-mobile-save-status").textContent = "Enter a valid email address.";
      input.focus();
    } else {
      input.removeAttribute("aria-invalid");
      saved = { email: input.value, service: q("#ah-mobile-service").value };
      q("#ah-mobile-save-status").textContent = "Draft saved.";
    }
  };
  q("#ah-mobile-email").oninput = (e) => {
    if (
      e.target.getAttribute("aria-invalid") === "true" &&
      !e.target.validity.valid
    )
      return;
    q("#ah-mobile-save-status").textContent = "";
    if (e.target.validity.valid) e.target.removeAttribute("aria-invalid");
  };
  q("#ah-mobile-service").onchange = () =>
    (q("#ah-mobile-save-status").textContent = "");
  q("#ah-replay").onclick = () => {
    enter(q("#ah-motion-piece"));
    q("#ah-motion-status").textContent = reduced()
      ? "Reduced motion is on."
      : "4px in " +
        getComputedStyle(document.documentElement)
          .getPropertyValue("--time-enter")
          .trim() +
        ".";
  };
  const feedback = {
    info: "The print includes a 5 cm white border.",
    warm: "The paper is 40 cm tall. It won’t fit a 30 cm frame.",
    error:
      "The image is too small for this print size. Choose a smaller print or a larger file.",
    success: "The contact strip is in your saved proofs.",
  };
  qa("[data-feedback]").forEach(
    (button) =>
      (button.onclick = () => {
        qa("[data-feedback]").forEach((choice) =>
          choice.setAttribute("aria-pressed", String(choice === button)),
        );
        const kind = button.dataset.feedback;
        const message = q("#proof-feedback");
        message.className = "ah-feedback " + kind;
        const loading = kind === "loading";
        message.hidden = loading;
        q("#proof-progress").hidden = !loading;
        if (!loading) message.textContent = feedback[kind];
        artlessMotion.refresh(loading ? q("#proof-progress") : message);
      }),
  );
  const dialog = q("#ah-dialog");
  q("#ah-open-dialog").onclick = () => {
    dialog.showModal();
    dialog.scrollIntoView({ block: "center", behavior: "instant" });
  };
  q("#ah-dialog-close").onclick = () => dialog.close();
  const area = q("#ah-loading-area"),
    load = q("#ah-load");
  const proofs = new Set();
  function listProofs() {
    area.replaceChildren();
    for (const name of proofs) {
      const row = document.createElement("div");
      row.className = "proof-row";
      row.textContent = name;
      const remove = document.createElement("button");
      remove.className = "ah-linkbutton";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + name);
      remove.onclick = () => {
        proofs.delete(name);
        listProofs();
        q("#ah-motion-status").textContent = name + " removed.";
        (area.querySelector("button") || load).focus({ preventScroll: true });
      };
      row.append(remove);
      area.append(row);
    }
    if (!proofs.size) area.textContent = "No saved proofs.";
    artlessMotion.refresh(area);
    load.textContent = samples.every((name) => proofs.has(name))
      ? "Remove sample proofs"
      : "Add sample proofs";
    q("#ah-open-dialog").disabled = proofs.has("Contact strip");
    q("#ah-open-dialog").textContent = proofs.has("Contact strip")
      ? "Saved"
      : "Save proof";
  }
  q("#ah-dialog-confirm").onclick = () => {
    dialog.close();
    proofs.add("Contact strip");
    listProofs();
    q("#ah-motion-status").textContent = "Contact strip saved.";
  };
  dialog.addEventListener("close", () => {
    if (dialog.closest("[hidden]")) return;
    (q("#ah-open-dialog").disabled
      ? area.querySelector("button")
      : q("#ah-open-dialog")
    ).focus();
  });
  const samples = ["Letterform", "Proofing", "Critique"];
  load.onclick = () => {
    const remove = samples.every((name) => proofs.has(name));
    for (const name of samples) remove ? proofs.delete(name) : proofs.add(name);
    listProofs();
  };
})();
(() => {
  const r = document.getElementById("ah-system");
  const f = r.querySelector("#ah-contact-form");
  const fields = ["name", "email", "message"];
  function checkField(el) {
    const bad = !el.value.trim() || !el.validity.valid;
    el.setAttribute("aria-invalid", String(bad));
    r.querySelector("#" + el.id + "-error").hidden = !bad;
    return !bad;
  }
  function validate() {
    let first = null;
    fields.forEach((name) => {
      const el = r.querySelector("#ah-contact-" + name);
      if (!checkField(el) && !first) first = el;
    });
    r.querySelector("#ah-contact-errors").hidden = !first;
    const preview = r.querySelector("#ah-contact-result");
    preview.hidden = !!first;
    if (first) first.focus();
    else {
      const value = (key) => r.querySelector("#ah-contact-" + key).value.trim();
      r.querySelector("#review-from").textContent = [
        value("name"),
        value("company"),
        value("email"),
      ]
        .filter(Boolean)
        .join(" · ");
      r.querySelector("#review-subject").textContent = value("subject");
      r.querySelector("#review-message").textContent = value("message");
      preview.focus();
    }
    return !first;
  }
  r.querySelector("#edit-message").onclick = () => {
    r.querySelector("#ah-contact-result").hidden = true;
    r.querySelector("#ah-contact-message").focus();
  };
  f.oninput = () => {
    r.querySelector("#ah-contact-result").hidden = true;
  };
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    validate();
  });
  fields.forEach((name) => {
    const el = r.querySelector("#ah-contact-" + name);
    el.addEventListener("blur", () => {
      if (el.value.length || el.hasAttribute("aria-invalid")) checkField(el);
    });
    el.addEventListener("input", () => {
      if (
        el.getAttribute("aria-invalid") === "true" &&
        checkField(el) &&
        !f.querySelector('[aria-invalid="true"]')
      )
        r.querySelector("#ah-contact-errors").hidden = true;
    });
  });
})();
(() => {
  const get = (s) => document.querySelector(s);
  const picker = get("#preview-select");
  const embedded = parent !== window;
  const host = embedded && window.frameElement;
  let active;
  function showPreview(id, moveFocus = false) {
    const page = document.getElementById("ah-" + id);
    if (!page?.matches("[data-preview]"))
      return showPreview("components", moveFocus);
    if (active === page) return;
    if (active) {
      active.querySelector("dialog[open]")?.close();
      active.hidden = true;
    }
    const changed = Boolean(active);
    active = page;
    picker.value = id;
    page.hidden = false;
    if (changed) artlessMotion.refresh(page);
    document.title =
      picker.selectedOptions[0].textContent + " — Artless System";
    if (!embedded) {
      const branded = !!page.querySelector(".ah-site-nav .ah-identity");
      get(".ah-top .ah-identity").hidden = branded;
      get("#catalogue-link").hidden = !branded;
    }
    if (moveFocus) {
      page.tabIndex = -1;
      page.focus({ preventScroll: true });
    }
    if (host) fitFrame();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
  function fitFrame() {
    const height = Math.ceil(document.body.getBoundingClientRect().height);
    if (height && height !== Number(host.height)) host.height = height;
  }
  function navigate(view, focus = true) {
    if (host)
      host.dispatchEvent(new CustomEvent("preview-navigate", { detail: view }));
    else {
      if (active?.dataset.preview !== view)
        history.pushState(null, "", "?view=" + view);
      showPreview(view, focus);
    }
  }
  const requested = () =>
    new URLSearchParams(location.search).get("view") || "components";
  if (host) {
    window.showPreview = showPreview;
    host.dispatchEvent(new Event("preview-ready"));
    new ResizeObserver(fitFrame).observe(document.body);
  } else
    window.addEventListener("popstate", () => showPreview(requested(), true));
  if (!active) showPreview(requested());
  picker.onchange = () => navigate(picker.value, false);
  document.querySelectorAll("[data-go]").forEach((button) => {
    button.onclick = (event) => {
      if (
        button.matches("a") &&
        (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      )
        return;
      event.preventDefault();
      navigate(button.dataset.go);
    };
  });
  const master = get("#ah-mixed"),
    disciplines = [
      ...document.querySelectorAll(
        "#ah-complete-form fieldset:first-of-type input[type=checkbox]",
      ),
    ].filter((x) => !x.disabled && x !== master && !x.matches(".ah-switch"));
  function sync() {
    const count = disciplines.filter((x) => x.checked).length;
    master.checked = count === disciplines.length;
    master.indeterminate = count > 0 && !master.checked;
  }
  master.onchange = () =>
    disciplines.forEach((x) => (x.checked = master.checked));
  disciplines.forEach((x) => (x.onchange = sync));
  sync();
  get("#ah-complete-form").addEventListener("reset", () =>
    requestAnimationFrame(sync),
  );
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
    const count = visible.filter(([name]) => selected.has(name)).length;
    select.checked = visible.length > 0 && count === visible.length;
    select.indeterminate = count > 0 && count < visible.length;
    select.disabled = !visible.length;
    save.disabled = !selected.size;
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
    for (const [name] of visible)
      projectRows.get(name).querySelector("input").checked = selected.has(name);
    update();
  }
  document.querySelectorAll("[data-sort]").forEach(
    (b) =>
      (b.onclick = () => {
        direction = column === Number(b.dataset.sort) ? -direction : 1;
        column = Number(b.dataset.sort);
        document
          .querySelector(".tracker [aria-sort]")
          .removeAttribute("aria-sort");
        b.parentElement.setAttribute(
          "aria-sort",
          direction === 1 ? "ascending" : "descending",
        );
        render();
      }),
  );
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
    const remove = [...selected].every((name) => saved.has(name));
    selected.forEach((name) => (remove ? saved.delete(name) : saved.add(name)));
    selected.clear();
    render();
  };
  render();
})();

(() => {
  const palette = document.querySelector("#theme-inks");
  const style = getComputedStyle(document.documentElement);
  function showPalette() {
    palette.replaceChildren();
    for (const [name, key] of [
      ["Signature blue", "signature"],
      ["Ink", "ink"],
      ["Signal orange", "accent"],
      ["Surface", "surface"],
      ["Muted text", "muted"],
      ["Paper", "paper"],
    ]) {
      const hex = style
        .getPropertyValue("--color-" + key)
        .trim()
        .toUpperCase();
      const item = document.createElement("div");
      item.innerHTML =
        '<div class="ah-swatch"></div><b>' +
        name +
        '</b><div class="ah-small">' +
        hex +
        "</div>";
      item.firstChild.style.backgroundColor = hex;
      palette.append(item);
    }
  }
  document.addEventListener("themechange", showPalette);
  showPalette();
})();
