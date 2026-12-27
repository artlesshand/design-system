const entries = [
  ["Controls"],
  [
    "components",
    "Buttons & links",
    "action primary secondary disabled input message",
  ],
  ["forms", "Contact form", "email subject message validation review"],
  [
    "fields",
    "Form controls",
    "labels password phone url search date time number select file upload suggestions checkbox radio range toggle switch states invalid",
  ],
  [
    "navigation",
    "Navigation",
    "header pagination breadcrumbs filters tabs breadcrumb",
  ],
  ["mobile", "Mobile patterns", "sheet menu bottom navigation saved enquiry"],
  [
    "motion",
    "Motion & feedback",
    "dialog modal alert progress loading skeleton empty error notification",
  ],
  ["Content"],
  ["data", "Data table", "sort select rows search filter status"],
  ["structure", "Tables & accordion", "spacing disclosure details"],
  ["work", "Work & metrics", "atlas interviews statistics"],
  ["type", "Type & colour", "typography palette text colours"],
  ["Templates"],
  ["home", "Homepage", "portfolio"],
  ["case", "Case study", "atlas"],
  ["document", "Working paper", "document print google docs word brief letter"],
  ["proposal", "Proposal", "document print google docs word scope fees table"],

  ["FLS and review"],
  [
    "fls",
    "FLS buttons",
    "studio primary outline white contact navigation form submit secondary state variations",
  ],

  ["audit", "Component checks", "coverage accessibility benchmark guidelines"],
];

// Both search fields use the same names, keywords and group headings.
const previewIndex = new Map();
let heading;
for (const [id, label, tags] of entries) {
  if (!label) heading = id;
  else
    previewIndex.set(id, {
      label,
      terms: [label, tags, heading].join(" ").toLowerCase(),
    });
}
function findPreviews(value) {
  const query = value.trim().toLowerCase();
  return [...previewIndex.keys()].filter((id) =>
    previewIndex.get(id).terms.includes(query),
  );
}
