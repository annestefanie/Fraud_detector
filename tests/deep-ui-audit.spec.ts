import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
    { name: "home", path: "/index.html" },
    { name: "accounts", path: "/pages/accounts.html" },
    { name: "transactions", path: "/pages/transactions.html" },
    { name: "alerts", path: "/pages/alerts.html" },
    { name: "accessibility", path: "/pages/accessibility.html" },
    { name: "forgot-password", path: "/pages/forgot-password.html" }
];

const THEMES = ["light", "dark"] as const;
const VIEWPORTS = [
    { name: "desktop", width: 1280, height: 720 },
    { name: "mobile", width: 390, height: 844 }
] as const;

function trackErrors(page: import("@playwright/test").Page) {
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

test.describe("Deep A11y QA — Crawler, Keyboard Navigation, Axe Best-Practice & Visual Lock", () => {
    for (const theme of THEMES) {
        test.describe(`Theme: ${theme}`, () => {
            test.use({ colorScheme: theme });

            for (const viewport of VIEWPORTS) {
                for (const route of ROUTES) {
                    test(`Deep Axe + bounding box crawler: ${route.name} (${theme} / ${viewport.name})`, async ({ page }) => {
                        const errors = trackErrors(page);
                        await page.setViewportSize({ width: viewport.width, height: viewport.height });
                        await page.goto(route.path, { waitUntil: "domcontentloaded" });
                        await page.evaluate(() => document.fonts.ready);

                        // Full WCAG 2.1 A/AA + best-practice Axe audit
                        const axeResults = await new AxeBuilder({ page })
                            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
                            .analyze();
                        expect(axeResults.violations, JSON.stringify(axeResults.violations, null, 2)).toEqual([]);

                        // Crawler: inspect every visible interactive control for bounding box overlap, clipping & size
                        const crawlerReport = await page.evaluate((isMobile) => {
                            const issues: string[] = [];
                            const minTouch = isMobile ? 32 : 24;
                            const headerHeight = document.querySelector("#header-container")?.getBoundingClientRect().height || 0;
                            const els = Array.from(
                                document.querySelectorAll<HTMLElement>(
                                    "button, [role='button'], a[href], input:not([type='hidden']), select, textarea"
                                )
                            ).filter((el) => {
                                const style = getComputedStyle(el);
                                return (
                                    style.display !== "none" &&
                                    style.visibility !== "hidden" &&
                                    !el.hasAttribute("hidden") &&
                                    !el.classList.contains("skip-link") &&
                                    !el.closest("[aria-hidden='true']") &&
                                    !el.closest(".toggle-element:not(.active)")
                                );
                            });

                            const rects: { label: string; rect: DOMRect }[] = [];

                            for (const el of els) {
                                const rect = el.getBoundingClientRect();
                                if (rect.width === 0 || rect.height === 0) continue;
                                const label = `${el.tagName.toLowerCase()}#${el.id || "no-id"}.${el.className || "no-class"}`;

                                if (rect.left < -1 || rect.right > window.innerWidth + 1) {
                                    issues.push(`Off-screen horizontal: ${label}`);
                                }

                                if (el.tagName !== "A" && (rect.width < minTouch || rect.height < minTouch)) {
                                    issues.push(
                                        `Below min touch (${Math.round(rect.width)}x${Math.round(rect.height)} < ${minTouch}): ${label}`
                                    );
                                }

                                // Check clipping by overflow:hidden parent (except scrollable list containers)
                                let parent = el.parentElement;
                                while (parent && parent !== document.body) {
                                    const pStyle = getComputedStyle(parent);
                                    if (pStyle.overflowX === "hidden" || pStyle.overflowY === "hidden") {
                                        const pRect = parent.getBoundingClientRect();
                                        if (rect.right > pRect.right + 2 || rect.left < pRect.left - 2) {
                                            issues.push(`Clipped by overflow:hidden parent (${parent.id || parent.className}): ${label}`);
                                        }
                                    }
                                    parent = parent.parentElement;
                                }

                                // Only check overlap among elements in the same layer (header vs main)
                                const inHeader = Boolean(el.closest("#header-container"));
                                if (!inHeader && rect.top >= headerHeight) {
                                    for (const prev of rects) {
                                        const overlapX = Math.min(rect.right, prev.rect.right) - Math.max(rect.left, prev.rect.left);
                                        const overlapY = Math.min(rect.bottom, prev.rect.bottom) - Math.max(rect.top, prev.rect.top);
                                        if (overlapX > 2 && overlapY > 2) {
                                            issues.push(`Overlap (${Math.round(overlapX)}x${Math.round(overlapY)}) between ${prev.label} and ${label}`);
                                        }
                                    }
                                    rects.push({ label, rect });
                                }
                            }
                            return issues;
                        }, viewport.name === "mobile");

                        expect(crawlerReport).toEqual([]);
                        expect(errors).toEqual([]);

                        await expect(page).toHaveScreenshot(`deep-${route.name}-${theme}-${viewport.name}.png`, {
                            fullPage: false
                        });
                    });
                }
            }
        });
    }

    test("Interactive state transitions: modals, Info Card, alert status, accessibility & error state", async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize({ width: 1280, height: 720 });

        // 1. Login modal + error state + Esc close + focus return
        await page.goto("/index.html", { waitUntil: "domcontentloaded" });
        await page.locator("#login-btn").click();
        await expect(page.locator("#login-container")).toHaveClass(/active/);
        await expect(page.locator("#login-container")).toHaveAttribute("aria-hidden", "false");

        await page.locator("#login-email").fill("wrong@example.com");
        await page.locator("#login-password").fill("invalid");
        await page.locator("#login-card button[type='submit']").click();
        await expect(page.locator(".login-error")).toHaveAttribute("role", "alert");
        await expect(page.locator(".login-error")).toContainText("Invalid email or password.");

        // Switch to Sign Up & back
        await page.locator("#switch-login").click();
        await expect(page.locator("#login-title")).toHaveText("Welcome");
        await page.keyboard.press("Escape");
        await expect(page.locator("#login-container")).toHaveAttribute("aria-hidden", "true");

        // 2. Analyse transaction modal on home page
        await page.locator("#analyse-transaction-btn").click();
        await expect(page.locator("#add-transaction-container")).toHaveClass(/active/);
        await page.locator("#add-transaction .modal-close").click();
        await expect(page.locator("#add-transaction-container")).not.toHaveClass(/active/);

        // 3. Accounts page: add account modal + Info Card
        await page.goto("/pages/accounts.html", { waitUntil: "domcontentloaded" });
        await page.locator("#add-account-btn").click();
        await expect(page.locator("#add-account-container")).toHaveClass(/active/);
        await page.locator("#cancel-account-btn").click();
        await expect(page.locator("#add-account-container")).not.toHaveClass(/active/);

        await page.locator(".account-result").first().click();
        await expect(page.locator(".info-card")).toHaveClass(/active/);
        await page.keyboard.press("Escape");
        await expect(page.locator(".info-card")).not.toHaveClass(/active/);

        // 4. Alerts page: filters & status transition inside Info Card
        await page.goto("/pages/alerts.html", { waitUntil: "domcontentloaded" });
        await page.locator(".alert-result").first().click();
        await expect(page.locator(".info-card")).toHaveClass(/active/);
        await page.locator("[data-alert-status='Resolved']").click();
        await expect(page.locator(".info-card")).toContainText("Resolved");
        await page.locator(".info-card-close").click();

        // 5. Accessibility page controls & ARIA states
        await page.goto("/pages/accessibility.html", { waitUntil: "domcontentloaded" });
        const largeBtn = page.locator("[data-text-size='large']");
        await largeBtn.click();
        await expect(largeBtn).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator("html")).toHaveClass(/large-text/);

        const contrastCheckbox = page.locator("[data-accessibility='high-contrast']");
        await contrastCheckbox.check({ force: true });
        await expect(page.locator("html")).toHaveClass(/high-contrast/);
        await page.locator("#reset-accessibility-btn").click();
        await expect(page.locator("html")).not.toHaveClass(/high-contrast|large-text/);

        // 6. Mobile hamburger menu ARIA expanded state
        await page.setViewportSize({ width: 390, height: 844 });
        const menuToggle = page.locator("#menu-toggle");
        await menuToggle.click();
        await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
        await expect(page.locator("#main-navigation")).toHaveClass(/is-open/);
        await menuToggle.click();
        await expect(menuToggle).toHaveAttribute("aria-expanded", "false");

        expect(errors).toEqual([]);
    });

    test("Blind keyboard navigation: Tab progression, no traps, visible focus rings", async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.goto("/pages/alerts.html", { waitUntil: "domcontentloaded" });

        const visited: string[] = [];
        for (let i = 0; i < 15; i += 1) {
            await page.keyboard.press("Tab");
            const activeInfo = await page.evaluate(() => {
                const el = document.activeElement as HTMLElement | null;
                if (!el || el === document.body) return null;
                const style = getComputedStyle(el);
                const aria = el.getAttribute("aria-label") || el.dataset.filterType || "";
                return {
                    key: `${el.tagName}#${el.id}.${el.className}[${aria}]`,
                    outlineStyle: style.outlineStyle,
                    outlineWidth: style.outlineWidth,
                    boxShadow: style.boxShadow
                };
            });
            if (activeInfo) {
                visited.push(activeInfo.key);
                const hasFocusIndicator =
                    (activeInfo.outlineStyle !== "none" && parseFloat(activeInfo.outlineWidth) > 0) ||
                    activeInfo.boxShadow !== "none";
                expect(hasFocusIndicator, `Missing focus indicator on ${activeInfo.key}`).toBe(true);
            }
        }

        // Ensure Tab moves forward across distinct elements without getting trapped
        const uniqueVisited = new Set(visited);
        expect(uniqueVisited.size).toBeGreaterThanOrEqual(8);

        // Shift+Tab moves backward cleanly
        const beforeShiftTab = visited[visited.length - 1];
        await page.keyboard.press("Shift+Tab");
        const afterShiftTab = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el) return "";
            const aria = el.getAttribute("aria-label") || el.dataset.filterType || "";
            return `${el.tagName}#${el.id}.${el.className}[${aria}]`;
        });
        expect(afterShiftTab).not.toBe(beforeShiftTab);

        expect(errors).toEqual([]);
    });
});
