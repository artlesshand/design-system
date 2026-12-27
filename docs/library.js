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
  };

  const searchComponents = () => {
    const term = q("#ah-search").value.trim().toLowerCase();
    const names = qa("#preview-select option")
      .map((o) => o.textContent.trim())
      .filter((name) => name.toLowerCase().includes(term));
    q("#ah-search-result").textContent = term
      ? names.join(", ") || "No components found."
      : "Search all " + names.length + " previews.";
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
      q("#ah-submit-status").textContent = "Please correct the email field.";
      email.focus();
      return;
    }
    if (!form.reportValidity()) return;
    q("#ah-submit-status").textContent =
      "The fields are valid. Nothing was sent.";
  }
  form.oninput = () => (q("#ah-submit-status").textContent = "");
  form.addEventListener("submit", submitExample);
  form.onreset = () => {
    email.removeAttribute("aria-invalid");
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
    const list = items.filter((x) => filter === "All" || x[1] === filter),
      total = Math.max(1, Math.ceil(list.length / 2));
    page = Math.min(page, total);
    q("#ah-results").replaceChildren();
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
      q("#ah-results").append(a);
    });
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
  };
  q("#ah-next").onclick = () => {
    page++;
    renderPages();
  };
  qa("[data-filter]").forEach(
    (b) =>
      (b.onclick = () => {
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
    r.ahReveal(menu, open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  toggle.onclick = () =>
    menuState(toggle.getAttribute("aria-expanded") !== "true");
  q("#ah-mobile").addEventListener("keydown", (e) => {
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
        menuState(false);
        toggle.focus();
      }),
  );
  function closeSheet() {
    r.ahReveal(q("#ah-mobile-sheet"), false);
    q("#ah-sheet-open").setAttribute("aria-expanded", "false");
    q("#ah-sheet-open").focus();
  }
  q("#ah-sheet-open").onclick = () => {
    r.ahReveal(q("#ah-mobile-sheet"), true);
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
    closeSheet();
  };
  q("#ah-mobile-sheet").addEventListener("keydown", (e) => {
    if (e.key === "Escape") q("#ah-sheet-cancel").click();
  });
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
    q("#ah-mobile-save-status").textContent = "";
    if (e.target.validity.valid) e.target.removeAttribute("aria-invalid");
  };
  q("#ah-mobile-service").onchange = () =>
    (q("#ah-mobile-save-status").textContent = "");
  q("#ah-replay").onclick = () => {
    enter(q("#ah-motion-piece"));
    q("#ah-motion-status").textContent = reduced()
      ? "Reduced motion is on."
      : "The proof rose 8px in 280 ms.";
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
        message.textContent = feedback[kind];
      }),
  );
  const dialog = q("#ah-dialog");
  q("#ah-open-dialog").onclick = () => {
    dialog.showModal();
    dialog.scrollIntoView({ block: "center" });
    enter(dialog);
  };
  q("#ah-dialog-close").onclick = () => r.ahCloseDialog();
  const area = q("#ah-loading-area"),
    load = q("#ah-load"),
    progress = q("#ah-progress");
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
    if (!proofs.size)
      area.textContent = "Save the contact strip above to add it here.";
    q("#ah-open-dialog").disabled = proofs.has("Contact strip");
    q("#ah-open-dialog").textContent = proofs.has("Contact strip")
      ? "Saved"
      : "Save proof";
  }
  q("#ah-dialog-confirm").onclick = () => {
    r.ahCloseDialog();
    proofs.add("Contact strip");
    listProofs();
    q("#ah-motion-status").textContent = "Contact strip saved.";
  };
  dialog.addEventListener("close", () => {
    (q("#ah-open-dialog").disabled
      ? area.querySelector("button")
      : q("#ah-open-dialog")
    ).focus();
  });
  load.onclick = () => {
    const samples = ["Letterform", "Proofing", "Critique"];
    load.disabled = true;
    load.textContent = "Loading";
    area.setAttribute("aria-busy", "true");
    q("#proof-progress").hidden = false;
    progress.value = 0;
    const skeleton = document.createElement("div");
    skeleton.className = "ah-skeleton";
    skeleton.setAttribute("aria-hidden", "true");
    area.append(skeleton);
    const timer = setInterval(() => {
      proofs.add(samples[progress.value]);
      progress.value++;
      listProofs();
      if (progress.value === samples.length) {
        clearInterval(timer);
        area.removeAttribute("aria-busy");
        q("#proof-progress").hidden = true;
        load.disabled = false;
        load.textContent = "Reload sample proofs";
      }
    }, 350);
  };
})();
(() => {
  const root = document.getElementById("ah-system"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    running = new Map();
  function play(el, frames, options) {
    if (!el || reduce.matches) return null;
    const prior = running.get(el);
    if (prior) prior.cancel();
    const anim = el.animate(frames, {
      duration: 200,
      easing: "cubic-bezier(.2,.8,.2,1)",
      ...options,
    });
    running.set(el, anim);
    anim.finished
      .catch(() => {})
      .finally(() => {
        if (running.get(el) === anim) running.delete(el);
      });
    return anim;
  }
  const arrival = artlessMotion.enter;
  root.ahReveal = (el, open) => artlessMotion.disclose(el, open);
  root.addEventListener("change", (e) => {
    if (e.target.matches(".ah-choice input:not(.ah-switch)"))
      play(e.target, [{ transform: "scale(.85)" }, { transform: "scale(1)" }], {
        duration: 120,
      });
  });
  root
    .querySelectorAll("#ah-results,#ah-tool-content,#ah-mobile-body")
    .forEach((el) =>
      new MutationObserver(() => arrival(el)).observe(el, { childList: true }),
    );
  root
    .querySelectorAll(".ah-status,#ah-email-error,#ah-error-summary")
    .forEach((el) =>
      new MutationObserver(() => {
        if (el.textContent && !el.hidden)
          play(
            el,
            [
              { opacity: 0, transform: "translateY(4px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 120 },
          );
      }).observe(el, {
        childList: true,
        attributes: true,
        attributeFilter: ["hidden"],
      }),
    );
  root.ahCloseDialog = () => {
    const d = root.querySelector("#ah-dialog");
    if (!d.open) return;
    if (reduce.matches) {
      d.close();
      return;
    }
    const a = play(
      d,
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(8px)" },
      ],
      { duration: 120 },
    );
    a.finished.then(() => d.close()).catch(() => {});
  };
  const d = root.querySelector("#ah-dialog");
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    root.ahCloseDialog();
  });
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      for (const a of running.values()) a.finish();
    }
  });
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
      artlessMotion.enter(preview);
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
  function navigate(view) {
    if (embedded)
      parent.postMessage({ type: "navigate", view }, location.origin);
    else location.search = "?view=" + view;
  }
  picker.value =
    new URLSearchParams(location.search).get("view") || "components";
  if (!picker.value) picker.selectedIndex = 0;
  const page = get("#ah-" + picker.value);
  page.hidden = false;
  if (page.querySelector(".ah-site-nav .ah-identity")) {
    get(".ah-top .ah-identity").hidden = true;
    get("#catalogue-link").hidden = false;
  }
  artlessMotion.enter(page);
  artlessMotion.once(
    page.querySelectorAll(".case-story, .ah-work, .ah-banner"),
  );
  document.title = picker.selectedOptions[0].textContent + " — Artless System";
  picker.onchange = () => navigate(picker.value);
  document.querySelectorAll("[data-go]").forEach(
    (button) =>
      (button.onclick = (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        navigate(button.dataset.go);
      }),
  );
  if (embedded)
    new ResizeObserver(() =>
      parent.postMessage(
        {
          type: "artlesshand-size",
          height: document.body.getBoundingClientRect().height,
        },
        location.origin,
      ),
    ).observe(document.body);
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
  function render() {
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
    rows.replaceChildren();
    for (const [name, status] of visible) {
      const row = rows.insertRow();
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = selected.has(name);
      input.setAttribute("aria-label", "Select " + name);
      input.onchange = () => {
        if (input.checked) selected.add(name);
        else selected.delete(name);
        update();
      };
      row.insertCell().append(input);
      row.insertCell().textContent = name;
      row.insertCell().textContent = status;
    }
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
