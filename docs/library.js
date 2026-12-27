(() => {
  const r = document.getElementById("ah-system"),
    q = (s) => r.querySelector(s),
    qa = (s) => [...r.querySelectorAll(s)];
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function enter(el) {
    if (!reduced())
      el.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 280, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
  }

  qa("details").forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open && !reduced()) {
        const p = d.querySelector("p");
        if (p)
          p.animate(
            [
              { opacity: 0, transform: "translateY(-4px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 200, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
      }
    }),
  );
  q("#ah-reveal").onclick = () => {
    const i = q("#ah-password"),
      show = i.type === "password";
    i.type = show ? "text" : "password";
    q("#ah-reveal").textContent = show ? "Hide" : "Show";
    q("#ah-reveal").setAttribute("aria-pressed", String(show));
  };
  q("#ah-search").oninput = (e) => {
    const found = ["Forms", "Navigation", "Feedback", "Motion"].filter((x) =>
      x.toLowerCase().includes(e.target.value.toLowerCase()),
    );
    q("#ah-search-result").textContent = found.length
      ? found.join(", ")
      : "No matching components.";
  };
  q("#ah-message").oninput = (e) =>
    (q("#ah-count").textContent = e.target.value.length + " / 300 characters");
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
    q("#ah-submit-status").textContent =
      "Valid example. Nothing was sent or saved.";
  }
  q("#ah-submit").addEventListener("click", submitExample);
  form.addEventListener("submit", submitExample);
  form.onreset = () => {
    email.removeAttribute("aria-invalid");
    q("#ah-email-error").hidden = true;
    q("#ah-error-summary").hidden = true;
    q("#ah-submit-status").textContent = "";
    q("#ah-count").textContent = "0 / 300 characters";
    q("#ah-range-out").textContent = "12 hours";
    q("#ah-search-result").textContent = "Forms, navigation, feedback, motion";
    q("#ah-password").type = "password";
    q("#ah-reveal").textContent = "Show";
    q("#ah-reveal").setAttribute("aria-pressed", "false");
  };
  const items = [
    ["Atlas", "Systems", "Shared design foundations"],
    ["AI shopping assistant", "Product", "Conversational discovery"],
    ["CROX", "Systems", "Research and conversion"],
    ["Fractured Light Studios", "Product", "Games and AI workflows"],
    ["Design principles", "Systems", "An illustrative library entry"],
    ["Product discovery", "Product", "An illustrative library entry"],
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
      h.textContent = x[0];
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
    toggle.textContent = open ? "Close" : "Menu";
  }
  toggle.onclick = () =>
    menuState(toggle.getAttribute("aria-expanded") !== "true");
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menuState(false);
      toggle.focus();
    }
  });
  const originalMobile = q("#ah-mobile-body").innerHTML;
  qa("[data-mobile-page]").forEach(
    (b) =>
      (b.onclick = () => {
        const name = b.dataset.mobilePage;
        q("#ah-mobile-title").textContent =
          name === "Work" ? "Selected work" : name;
        if (name === "Work") q("#ah-mobile-body").innerHTML = originalMobile;
        else
          q("#ah-mobile-body").textContent =
            name === "About"
              ? "Farzan Balkani works across product, design and AI."
              : "Discuss a product, a team or a difficult decision.";
        menuState(false);
        toggle.focus();
      }),
  );
  let applied = "All";
  function closeSheet() {
    r.ahReveal(q("#ah-mobile-sheet"), false);
    q("#ah-sheet-open").setAttribute("aria-expanded", "false");
    q("#ah-sheet-open").focus();
  }
  q("#ah-sheet-open").onclick = () => {
    r.ahReveal(q("#ah-mobile-sheet"), true);
    q("#ah-sheet-open").setAttribute("aria-expanded", "true");
    q("#ah-mobile-sheet input").focus();
  };
  q("#ah-sheet-cancel").onclick = () => {
    qa("[name=mobile-filter]").forEach(
      (x) => (x.checked = x.value === applied),
    );
    closeSheet();
  };
  q("#ah-sheet-apply").onclick = () => {
    applied = q("[name=mobile-filter]:checked").value;
    q("#ah-mobile-title").textContent = "Selected work";
    q("#ah-mobile-body").innerHTML = originalMobile;
    if (applied === "Systems") q("#ah-mobile-body").lastElementChild.remove();
    closeSheet();
  };
  q("#ah-mobile-sheet").addEventListener("keydown", (e) => {
    if (e.key === "Escape") q("#ah-sheet-cancel").click();
  });
  let saved = false;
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
        else if (name === "Saved")
          toolContent.textContent = saved
            ? "Your example enquiry is saved for this session."
            : "No saved enquiries yet.";
        else {
          const label = document.createElement("label");
          label.className = "ah-choice";
          const input = document.createElement("input");
          input.type = "checkbox";
          input.className = "ah-switch";
          input.setAttribute("role", "switch");
          label.append(input, document.createTextNode("Email updates"));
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
      saved = true;
      q("#ah-mobile-save-status").textContent =
        "Example saved for this session.";
    }
  };
  q("#ah-replay").onclick = () => {
    enter(q("#ah-motion-piece"));
    q("#ah-motion-status").textContent = reduced()
      ? "Reduced motion is active: no movement."
      : "Entrance: 280ms, 8px, ease out.";
  };
  const dialog = q("#ah-dialog");
  q("#ah-open-dialog").onclick = () => {
    dialog.showModal();
    dialog.scrollIntoView({ block: "center" });
    enter(dialog);
  };
  q("#ah-dialog-close").onclick = () => r.ahCloseDialog();
  q("#ah-dialog-confirm").onclick = () => {
    r.ahCloseDialog();
    q("#ah-motion-status").textContent =
      "Example saved. Nothing was published.";
  };
  dialog.addEventListener("close", () => q("#ah-open-dialog").focus());
  q("#ah-load").onclick = () => {
    const b = q("#ah-load"),
      area = q("#ah-loading-area");
    b.disabled = true;
    b.textContent = "Loading…";
    area.setAttribute("aria-busy", "true");
    area.replaceChildren();
    const label = document.createElement("p");
    label.textContent = "Loading example";
    area.append(label);
    for (let i = 0; i < 3; i++) {
      const sk = document.createElement("div");
      sk.className = "ah-skeleton";
      sk.setAttribute("aria-hidden", "true");
      area.append(sk);
    }
    setTimeout(() => {
      area.removeAttribute("aria-busy");
      area.textContent = "Example loaded. Your work is ready to review.";
      b.disabled = false;
      b.textContent = "Simulate loading";
      q("#ah-motion-status").textContent = "Loading complete.";
    }, 1000);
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
  function arrival(el) {
    play(
      el,
      [
        { opacity: 0.25, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 280 },
    );
  }
  root.ahArrival = arrival;
  root.ahReveal = (el, open) => {
    const previous = running.get(el);
    const start = el.hidden ? 0 : el.getBoundingClientRect().height;
    if (previous) previous.cancel();
    el.hidden = false;
    el.style.height = "auto";
    const end = open ? el.getBoundingClientRect().height : 0;
    if (reduce.matches) {
      el.hidden = !open;
      el.style.height = "";
      el.style.overflow = "";
      return;
    }
    el.style.overflow = "hidden";
    const a = play(
      el,
      [
        { height: start + "px", opacity: open ? 0.35 : 1 },
        { height: end + "px", opacity: open ? 1 : 0 },
      ],
      { duration: 200 },
    );
    a.finished
      .then(() => {
        el.hidden = !open;
        el.style.height = "";
        el.style.overflow = "";
      })
      .catch(() => {});
  };
  root.querySelectorAll("details").forEach((d) => {
    const summary = d.querySelector("summary");
    let goal = d.open;
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      goal = !goal;
      const start = d.getBoundingClientRect().height;
      const previous = running.get(d);
      if (previous) previous.cancel();
      d.open = true;
      d.style.height = "auto";
      const end = goal
        ? d.getBoundingClientRect().height
        : summary.getBoundingClientRect().height + 2;
      if (reduce.matches) {
        d.open = goal;
        d.style.height = "";
        d.style.overflow = "";
        return;
      }
      d.style.overflow = "hidden";
      const a = play(d, [{ height: start + "px" }, { height: end + "px" }], {
        duration: 200,
      });
      a.finished
        .then(() => {
          d.open = goal;
          d.style.height = "";
          d.style.overflow = "";
        })
        .catch(() => {});
    });
  });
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
  function validate() {
    let first = null;
    fields.forEach((name) => {
      const el = r.querySelector("#ah-contact-" + name),
        bad = !el.value.trim() || !el.validity.valid;
      el.setAttribute("aria-invalid", String(bad));
      r.querySelector("#ah-contact-" + name + "-error").hidden = !bad;
      if (bad && !first) first = el;
    });
    r.querySelector("#ah-contact-errors").hidden = !first;
    if (first) {
      first.focus();
      r.querySelector("#ah-contact-result").textContent = "";
    } else {
      r.querySelector("#ah-contact-result").textContent =
        "Your message is ready. This preview does not send it.";
    }
    return !first;
  }
  r.querySelector("#ah-contact-submit").addEventListener("click", validate);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    validate();
  });
  fields.forEach((name) =>
    r.querySelector("#ah-contact-" + name).addEventListener("input", (e) => {
      if (
        e.target.getAttribute("aria-invalid") === "true" &&
        e.target.validity.valid &&
        e.target.value.trim()
      ) {
        e.target.setAttribute("aria-invalid", "false");
        r.querySelector("#ah-contact-" + name + "-error").hidden = true;
      }
    }),
  );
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
  get("#ah-" + picker.value).hidden = false;
  document.title = picker.selectedOptions[0].textContent + " — Artless System";
  picker.onchange = () => navigate(picker.value);
  document
    .querySelectorAll("[data-go]")
    .forEach((button) => (button.onclick = () => navigate(button.dataset.go)));
  document
    .querySelectorAll("[data-demo]")
    .forEach(
      (button) =>
        (button.onclick = () =>
          (get("#ah-action-status").textContent = button.dataset.demo + ".")),
    );
  get("#ah-demo-form").onsubmit = (e) => {
    e.preventDefault();
    get("#ah-form-status").textContent = "Valid input. Nothing was sent.";
  };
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
    ["Design research", "Draft"],
    ["Interface library", "Published"],
    ["Mobile guidelines", "In review"],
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
    summary.textContent = visible.length
      ? selected.size + " selected · " + saved.size + " saved"
      : "No projects found. " + selected.size + " selected.";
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
    show.textContent = active ? "Show all" : "Show saved";
    render();
  };
  save.onclick = () => {
    selected.forEach((name) => saved.add(name));
    selected.clear();
    render();
  };
  render();
})();
