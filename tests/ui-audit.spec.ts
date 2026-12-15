import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
    { name: "home", path: "/index.html", expectedHeading: "Where your finance transactions are protected" },
    { name: "accounts", path: "/pages/accounts.html", expectedHeading: "Accounts" },
    { name: "transactions", path: "/pages/transactions.html", expectedHeading: "Transactions" },
    { name: "alerts", path: "/pages/alerts.html", expectedHeading: "Alerts" },
    { name: "accessibility", path: "/pages/accessibility.html", expectedHeading: "Accessibility" },
    { name: "forgot-password", path: "/pages/forgot-password.html", expectedHeading: "Forgot your password?" }
];

const THEMES = ["light", "dark"] as const;
const VIEWPORTS = [
    { name: "desktop", width: 1280, height: 720 },
    { name: "mobile", width: 390, height: 844 }
] as const;

function attachErrorListeners(page: import("@playwright/test").Page) {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
        if (msg.type() === "error") {
            const locUrl = msg.location()?.url || "";
            const isExternalCdn = locUrl.includes("fonts.googleapis.com") || locUrl.includes("cdn.jsdelivr.net");
            const isTransientExternal = msg.text().includes("ERR_SOCKET_NOT_CONNECTED") && !locUrl.includes("127.0.0.1");
            if (!isExternalCdn && !isTransientExternal) {
                errors.push(`console.error: ${msg.text()} (${locUrl})`);
            }
        }
    });
    return errors;
}

test.describe("UI Audit — Accessibility, Interactions, Layout & Visual Regression", () => {
    for (const theme of THEMES) {
        test.describe(`Theme: ${theme}`, () => {
            test.use({ colorScheme: theme });

            for (const route of ROUTES) {
                test(`WCAG 2.1 AA Axe audit on ${route.name} (${theme})`, async ({ page }) => {
                    const errors = attachErrorListeners(page);
                    await page.goto(route.path, { waitUntil: "domcontentloaded" });
                    await expect(page.locator("h1")).toContainText(route.expectedHeading);

                    const results = await new AxeBuilder({ page })
                        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
                        .analyze();

                    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
                    expect(errors).toEqual([]);
                });
            }

            for (const viewport of VIEWPORTS) {
                for (const route of ROUTES) {
                    test(`Visual regression & layout bounds: ${route.name} (${theme} / ${viewport.name})`, async ({ page }) => {
                        const errors = attachErrorListeners(page);
                        await page.setViewportSize({ width: viewport.width, height: viewport.height });
                        await page.goto(route.path, { waitUntil: "domcontentloaded" });
                        await page.evaluate(() => document.fonts.ready);

                        // No horizontal overflow
                        const hasOverflow = await page.evaluate(
                            () => document.documentElement.scrollWidth > window.innerWidth + 1
                        );
                        expect(hasOverflow).toBe(false);

                        // Check interactive buttons/controls are visible, unclipped, and meet min clickable size
                        const interactiveIssues = await page.evaluate((isMobile) => {
                            const issues: string[] = [];
                            const minSize = isMobile ? 32 : 24;
                            const selectors = "button, [role='button'], a[href], select, input:not([type='hidden'])";
                            const els = Array.from(document.querySelectorAll<HTMLElement>(selectors));

                            for (const el of els) {
                                const style = getComputedStyle(el);
                                if (
                                    style.display === "none" ||
                                    style.visibility === "hidden" ||
                                    el.closest("[aria-hidden='true']") ||
                                    el.closest(".toggle-element:not(.active)") ||
                                    el.hasAttribute("hidden") ||
                                    el.classList.contains("skip-link")
                                ) {
                                    continue;
                                }
                                const rect = el.getBoundingClientRect();
                                if (rect.width === 0 || rect.height === 0) continue;

                                if (rect.right > window.innerWidth + 2 || rect.left < -2) {
                                    issues.push(`Out of viewport horizontally: ${el.tagName}#${el.id}.${el.className}`);
                                }
                                if (el.tagName !== "A" && (rect.width < minSize || rect.height < minSize)) {
                                    issues.push(
                                        `Too small (${Math.round(rect.width)}x${Math.round(rect.height)} < ${minSize}): ${el.tagName}#${el.id}.${el.className}`
                                    );
                                }
                            }
                            return issues;
                        }, viewport.name === "mobile");

                        expect(interactiveIssues).toEqual([]);
                        expect(errors).toEqual([]);

                        await expect(page).toHaveScreenshot(`${route.name}-${theme}-${viewport.name}.png`, {
                            fullPage: false
                        });
                    });
                }
            }
        });
    }

    test("Theme toggle, global Portuguese translation, standard scroll, and unified section width", async ({ page }) => {
        const errors = attachErrorListeners(page);
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.goto("/pages/accounts.html", { waitUntil: "domcontentloaded" });

        // 1. No pagination exists; standard scroll is used
        await expect(page.locator(".pagination")).toHaveCount(0);
        const containerOverflowY = await page.locator(".accounts-container").evaluate(
            (el) => getComputedStyle(el).overflowY
        );
        expect(["auto", "scroll"]).toContain(containerOverflowY);

        // 2. All sections match #search-results width (none wider than #search-results)
        for (const path of ["/pages/accounts.html", "/pages/transactions.html", "/pages/alerts.html"]) {
            await page.goto(path, { waitUntil: "domcontentloaded" });
            const widths = await page.evaluate(() => {
                const sr = document.querySelector("#search-results")?.getBoundingClientRect();
                const ph = document.querySelector("#page-header")?.getBoundingClientRect();
                const cc = document.querySelector("#cards-container")?.getBoundingClientRect();
                const tc = document.querySelector("#toolbar-container")?.getBoundingClientRect();
                return {
                    searchResults: sr?.width || 0,
                    pageHeader: ph?.width || 0,
                    cardsContainer: cc?.width || 0,
                    toolbarContainer: tc?.width || 0
                };
            });
            expect(widths.searchResults).toBeGreaterThan(0);
            expect(widths.pageHeader).toBeLessThanOrEqual(widths.searchResults + 1);
            expect(widths.cardsContainer).toBeLessThanOrEqual(widths.searchResults + 1);
            if (widths.toolbarContainer > 0) {
                expect(widths.toolbarContainer).toBeLessThanOrEqual(widths.searchResults + 1);
            }
        }

        // 3. Info Card open does NOT truncate Total Balance value
        await page.goto("/pages/accounts.html", { waitUntil: "domcontentloaded" });
        await page.locator(".account-result").first().click();
        await expect(page.locator(".info-card")).toHaveClass(/active/);
        const balanceTruncated = await page.evaluate(() => {
            const values = Array.from(document.querySelectorAll<HTMLElement>(".statsCard .stats-value"));
            return values.some((el) => el.scrollWidth > el.clientWidth + 1);
        });
        expect(balanceTruncated).toBe(false);
        await page.locator(".info-card-close").click();

        // 4. Theme toggle works cleanly
        const initialIsLight = await page.evaluate(() => document.documentElement.classList.contains("light-theme"));
        await page.locator("#darkmode-btn").click();
        const toggledIsLight = await page.evaluate(() => document.documentElement.classList.contains("light-theme"));
        expect(toggledIsLight).toBe(!initialIsLight);

        // 5. Global Portuguese button translates ALL pages (not only forgot-password)
        await page.locator("#header-language-toggle").click();
        await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
        await expect(page.locator("#page-header h1")).toHaveText("Contas");
        await expect(page.locator("#search-results h2")).toHaveText("Contas Principais");

        await page.goto("/index.html", { waitUntil: "domcontentloaded" });
        await expect(page.locator("#hero h1")).toHaveText("Onde suas transações financeiras estão protegidas");
        await expect(page.locator("#contact-us-title")).toHaveText("Como podemos ajudar?");

        await page.goto("/pages/transactions.html", { waitUntil: "domcontentloaded" });
        await expect(page.locator("#page-header h1")).toHaveText("Transações");

        await page.goto("/pages/alerts.html", { waitUntil: "domcontentloaded" });
        await expect(page.locator("#page-header h1")).toHaveText("Alertas");

        await page.goto("/pages/accessibility.html", { waitUntil: "domcontentloaded" });
        await expect(page.locator("#page-header h1")).toHaveText("Acessibilidade");

        await page.goto("/pages/forgot-password.html", { waitUntil: "domcontentloaded" });
        await expect(page.locator("#forgot-password-title")).toHaveText("Esqueceu sua senha?");

        expect(errors).toEqual([]);
    });
});
