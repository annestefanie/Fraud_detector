import { defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./tests",
    testMatch: "**/*.spec.ts",
    fullyParallel: false,
    workers: 1,
    retries: 0,
    timeout: 45_000,
    expect: {
        timeout: 10_000,
        toHaveScreenshot: {
            maxDiffPixelRatio: 0.02,
            animations: "disabled"
        }
    },
    reporter: [["list"], ["html", { open: "never" }]],
    use: {
        baseURL: "http://127.0.0.1:4173",
        trace: "on-first-retry",
        reducedMotion: "reduce"
    },
    webServer: {
        command: "node tools/dev-server.mjs",
        url: "http://127.0.0.1:4173/index.html",
        reuseExistingServer: false,
        timeout: 15_000
    }
});
