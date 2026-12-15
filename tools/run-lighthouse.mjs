import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PORT = 4174;
const ROUTES = [
    "/index.html",
    "/pages/accounts.html",
    "/pages/transactions.html",
    "/pages/alerts.html",
    "/pages/accessibility.html",
    "/pages/forgot-password.html"
];

const server = spawn(process.execPath, [path.join(__dirname, "dev-server.mjs")], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(PORT) },
    stdio: "ignore"
});

async function waitForServer(url, attempts = 30) {
    for (let i = 0; i < attempts; i += 1) {
        try {
            const res = await fetch(url);
            if (res.ok) return;
        } catch {
            // retry
        }
        await new Promise((r) => setTimeout(r, 250));
    }
    throw new Error(`Server failed to start at ${url}`);
}

let browser;
try {
    await waitForServer(`http://127.0.0.1:${PORT}/index.html`);
    const debuggingPort = 9223;
    browser = await chromium.launch({
        headless: true,
        args: [`--remote-debugging-port=${debuggingPort}`, "--no-sandbox"]
    });

    const summary = [];
    for (const route of ROUTES) {
        const url = `http://127.0.0.1:${PORT}${route}`;
        const result = await lighthouse(url, {
            port: debuggingPort,
            output: "json",
            onlyCategories: ["accessibility", "best-practices", "performance"],
            logLevel: "error",
            disableStorageReset: false
        });

        const cats = result.lhr.categories;
        const scores = {
            route,
            accessibility: Math.round((cats.accessibility?.score || 0) * 100),
            bestPractices: Math.round((cats["best-practices"]?.score || 0) * 100),
            performance: Math.round((cats.performance?.score || 0) * 100)
        };
        summary.push(scores);
        console.log(
            `[Lighthouse] ${route} -> Accessibility: ${scores.accessibility}, Best Practices: ${scores.bestPractices}, Performance: ${scores.performance}`
        );

        if (scores.accessibility < 95) {
            throw new Error(`Accessibility score too low on ${route}: ${scores.accessibility}`);
        }
        if (scores.bestPractices < 90) {
            throw new Error(`Best Practices score too low on ${route}: ${scores.bestPractices}`);
        }
    }

    console.log("Lighthouse audit passed for all routes:", JSON.stringify(summary));
} finally {
    await browser?.close();
    server.kill();
}
