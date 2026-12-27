const js = require("@eslint/js");
const globals = require("globals");

// The public site uses classic scripts so the downloaded examples work without
// bundling. These are the shared bindings supplied by earlier script tags.
const browser = {
  ...globals.browser,
  ...Object.fromEntries(
    [
      "get",
      "all",
      "setPressed",
      "artlessMotion",
      "artlessIcons",
      "previewIndex",
      "findPreviews",
      "entries",
      "showFieldError",
      "notice",
    ].map((name) => [name, "readonly"]),
  ),
};
module.exports = [
  { ignores: [".agents/**", "dist/**", "docs/ai/**", "test-results/**"] },
  js.configs.recommended,
  {
    files: ["docs/**/*.js"],
    languageOptions: { sourceType: "script", globals: browser },
    rules: {
      "no-unused-vars": ["error", { vars: "local" }],
      "no-redeclare": ["error", { builtinGlobals: false }],
    },
  },
  {
    files: ["*.cjs", "scripts/*.cjs", "tests/**/*.cjs"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
];
