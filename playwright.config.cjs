const { defineConfig } = require("@playwright/test");
const baseURL = "http://127.0.0.1:8769";
const projects = [];
for (const [browserName, size, width, height] of [
  ["chromium", "desktop", 1440, 960],
  ["chromium", "phone", 390, 820],
  ["webkit", "desktop", 1440, 960],
  ["webkit", "phone", 390, 820],
]) {
  for (const colorScheme of ["light", "dark"]) {
    const mobile = size === "phone";
    projects.push({
      name: [browserName, size, colorScheme].join("-"),
      use: {
        browserName,
        viewport: { width, height },
        isMobile: mobile,
        hasTouch: mobile,
        colorScheme,
      },
    });
  }
}
module.exports = defineConfig({
  testDir: "./tests",
  testMatch: /.*\.spec\.cjs/,
  timeout: 45000,
  expect: { timeout: 4000 },
  workers: 3,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 5000,
  },
  webServer: {
    command: "python3 scripts/serve_tests.py",
    url: baseURL,
    stderr: "ignore",
    reuseExistingServer: false,
  },
  projects,
});
