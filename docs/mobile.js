(function mobileExamples() {
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => [...document.querySelectorAll(selector)];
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
  // WebKit may put focus on the document after a radio is tapped.
  document.addEventListener("keydown", (e) => {
    if (q("#ah-mobile").hidden) return;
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
          const action = document.createElement("a");
          action.className = "ah-linkbutton";
          action.textContent = "Project enquiry";
          action.href = "library.html?view=forms";
          action.dataset.go = "forms";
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

  // Keep the working form mounted. Opening Saved never writes into it.
  const draft = q("#ah-draft"),
    email = q("#ah-mobile-email"),
    service = q("#ah-mobile-service");
  const status = q("#ah-mobile-save-status"),
    error = q("#ah-draft-error");
  const savedView = q("#ah-saved"),
    savedEmail = q("#ah-saved-email");
  const resume = q("#ah-edit-draft"),
    restore = q("#ah-restore-draft");
  let saved;
  function showSaved() {
    const dirty =
      saved && (email.value !== saved.email || service.value !== saved.service);
    q("#ah-no-draft").hidden = !!saved;
    savedView.hidden = !saved;
    if (!saved) return;
    q("#ah-saved-service").textContent = saved.service;
    savedEmail.textContent = q("#ah-show-email").checked
      ? saved.email
      : "Email hidden";
    resume.textContent = dirty ? "Continue editing" : "Edit draft";
    restore.hidden = !dirty;
    q("#ah-unsaved").hidden = !dirty;
  }
  const panels = {
    Enquiry: draft,
    Saved: q("#ah-drafts"),
    Settings: q("#ah-settings"),
  };
  const tools = qa("[data-tool]");
  artlessMotion.select(tools, tools[0]);
  function openPanel(name) {
    const next = tools.find((b) => b.dataset.tool === name);
    if (next.getAttribute("aria-pressed") === "true") return;
    const direction = artlessMotion.select(tools, next);
    for (const [key, panel] of Object.entries(panels))
      panel.hidden = key !== name;
    q("#ah-tool-title").textContent =
      name === "Enquiry" ? (saved ? "Edit enquiry" : "New enquiry") : name;
    if (name === "Saved") showSaved();
    artlessMotion.refresh(panels[name], "change", direction);
  }
  tools.forEach(
    (button) => (button.onclick = () => openPanel(button.dataset.tool)),
  );
  resume.onclick = () => {
    openPanel("Enquiry");
    email.focus();
  };
  restore.onclick = () => {
    email.value = saved.email;
    service.value = saved.service;
    showFieldError(email, error, false);
    resume.click();
    status.textContent = "Saved version restored.";
  };
  draft.onsubmit = (event) => {
    event.preventDefault();
    const invalid = !email.validity.valid;
    showFieldError(email, error, invalid);
    if (invalid) {
      status.textContent = "";
      return email.focus();
    }
    saved = { email: email.value, service: service.value };
    status.textContent = "Draft saved.";
  };
  draft.oninput = () => {
    status.textContent = "";
  };
  email.oninput = () => {
    if (!error.hidden && email.validity.valid)
      showFieldError(email, error, false);
  };
})();
