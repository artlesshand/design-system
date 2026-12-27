// A field has one stable label. Only its description changes with validity.
function showFieldError(field, error, invalid, hint = null) {
  error.hidden = !invalid;
  if (hint) hint.hidden = invalid;
  const detail = invalid ? error : hint;
  if (detail) field.setAttribute("aria-describedby", detail.id);
  else field.removeAttribute("aria-describedby");
  if (invalid) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}
(function formControls() {
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => [...document.querySelectorAll(selector)];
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
    artlessMotion.refresh(q("#ah-reveal svg"));
  };

  function concealPassword() {
    const input = q("#ah-password");
    if (input.type === "password") return;
    input.type = "password";
    passwordControl(false);
  }
  q("#ah-fields").addEventListener("preview-leave", concealPassword);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) concealPassword();
  });
  window.addEventListener("pagehide", concealPassword);

  // Search has its own submit boundary. Results are true links, including
  // when opened in another tab from inside the catalogue.
  const search = q("#ah-search"),
    matches = q("#ah-matches");
  function searchComponents() {
    const term = search.value.trim();
    const ids = findPreviews(term);
    q("#ah-search-result").textContent = !term
      ? "Search all " + ids.length + " previews."
      : ids.length
        ? ids.length + (ids.length === 1 ? " match" : " matches")
        : "No components found.";
    matches.hidden = !term || !ids.length;
    matches.replaceChildren();
    if (matches.hidden) return;
    for (const id of ids) {
      const link = document.createElement("a");
      link.href = "library.html?view=" + id;
      link.dataset.go = id;
      link.textContent = previewIndex.get(id).label;
      matches.append(link);
    }
    artlessMotion.refresh(matches, "fast");
  }
  search.oninput = searchComponents;
  q("#ah-component-search").onsubmit = (event) => {
    event.preventDefault();
    matches.querySelector("a")?.click();
  };
  q("#ah-component-search").onkeydown = (event) => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    search.value = "";
    searchComponents();
    search.focus();
  };
  searchComponents();
  q("#ah-message").oninput = (e) =>
    (q("#ah-count").textContent =
      300 - e.target.value.length + " characters left");
  qa("[data-email-state]").forEach((input) => {
    input.oninput = () => {
      const valid = input.validity.valid;
      const hint = q("#" + input.getAttribute("aria-describedby"));
      const wasValid = input.getAttribute("aria-invalid") !== "true";
      if (valid === wasValid) return;
      input.setAttribute("aria-invalid", String(!valid));
      hint.className = valid ? "ah-success" : "ah-error";
      hint.textContent = valid
        ? "Valid email address."
        : "Enter a complete email address.";
    };
  });
  q("#ah-range").oninput = (e) =>
    (q("#ah-range-out").textContent = e.target.value + " hours");

  const form = q("#ah-complete-form");
  const fields = qa("#ah-complete-form .ah-field:has(.ah-error) input");
  const summary = q("#ah-error-summary"),
    links = q("#ah-error-links");
  const files = q("#ah-files"),
    removeFile = q("#ah-remove-file");
  files.onchange = () => {
    removeFile.hidden = !files.files.length;
  };
  removeFile.onclick = () => {
    files.value = "";
    files.dispatchEvent(new Event("input", { bubbles: true }));
    files.dispatchEvent(new Event("change", { bubbles: true }));
    files.focus();
  };
  function validateField(field, reset = false) {
    const error = field.closest(".ah-field").querySelector(".ah-error");
    const invalid = !reset && !field.validity.valid;
    showFieldError(
      field,
      error,
      invalid,
      field === q("#ah-full-email") ? q("#ah-email-help") : null,
    );
    return !invalid;
  }
  function updateSummary() {
    const invalid = fields.filter(
      (field) => field.getAttribute("aria-invalid") === "true",
    );
    links.replaceChildren();
    for (const field of invalid) {
      const link = document.createElement("a");
      link.href = "#" + field.id;
      link.textContent = field
        .closest(".ah-field")
        .querySelector(".ah-error")
        .textContent.trim();
      links.append(link);
    }
    summary.hidden = !invalid.length;
    return invalid[0];
  }
  for (const field of fields) {
    // Inserting an error on blur can move the next target between pointerdown
    // and click. Validate on submit and remove each error as it is corrected.
    field.oninput = () => {
      if (field.getAttribute("aria-invalid") === "true" && validateField(field))
        updateSummary();
    };
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    fields.forEach((field) => validateField(field));
    const first = updateSummary();
    if (first) return first.focus();
    if (form.reportValidity())
      q("#ah-submit-status").textContent = "Fields checked. Nothing sent.";
  };
  form.oninput = () => {
    q("#ah-submit-status").textContent = "";
  };
  form.onreset = () => {
    fields.forEach((field) => validateField(field, true));
    updateSummary();
    removeFile.hidden = true;
    q("#ah-submit-status").textContent = "";
    q("#ah-count").textContent = "300 characters left";
    q("#ah-range-out").textContent = "12 hours";
    concealPassword();
  };
  const master = q("#ah-mixed"),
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
  q("#ah-complete-form").addEventListener("reset", () =>
    requestAnimationFrame(sync),
  );
})();
(function contactForm() {
  const r = document.getElementById("ah-system");
  const f = r.querySelector("#ah-contact-form");
  const fields = ["name", "email", "message"];
  function checkField(el) {
    const bad = !el.value.trim() || !el.validity.valid;
    showFieldError(el, r.querySelector("#" + el.id + "-error"), bad);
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
