(function printProofs() {
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => [...document.querySelectorAll(selector)];
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  q("#ah-replay").onclick = () => {
    artlessMotion.enter(q("#ah-motion-piece img"));
    q("#ah-motion-status").textContent = reduced()
      ? "Reduced motion is on."
      : "4px in " +
        getComputedStyle(document.documentElement)
          .getPropertyValue("--motion-enter")
          .trim() +
        ".";
  };
  const feedback = {
    info: "The print includes a 5 cm white border.",
    warm: "The paper is 40 cm tall. It won’t fit a 30 cm frame.",
    error:
      "The image is too small for this print size. Choose a smaller print or a larger file.",
    success: "The file is ready to print.",
  };
  const options = qa("[data-feedback]");
  artlessMotion.select(options, q('[data-feedback][aria-pressed="true"]'));
  options.forEach(
    (button) =>
      (button.onclick = () => {
        const options = qa("[data-feedback]");
        artlessMotion.select(
          options,
          q('[data-feedback][aria-pressed="true"]'),
        );
        options.forEach((choice) =>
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
    window.frameElement?.dispatchEvent(new Event("preview-modal"));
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
    if (dialog.open) return;
    window.frameElement?.dispatchEvent(new Event("preview-modal"));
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
