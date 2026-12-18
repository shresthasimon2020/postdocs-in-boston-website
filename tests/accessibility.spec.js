const fs = require("node:fs");
const path = require("node:path");
const { test, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");

const RESULTS_DIR = path.join(__dirname, "..", "axe-results");
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Each scan is a page state: the page itself, plus each modal opened (axe
// skips hidden content, so modals have to be shown to be checked).
const SCANS = [
	{ name: "home", path: "/" },
	{ name: "join-dialog", path: "/", modal: "dlg-join" },
	{ name: "community", path: "/community.html" },
	{ name: "lab-notes-dialog", path: "/community.html", modal: "dlg-lab-notes" },
	{ name: "open-mic", path: "/open-mic.html" },
	{ name: "open-mic-music-dialog", path: "/open-mic.html", modal: "dlg-om-music" },
	{ name: "research", path: "/research.html" },
	{ name: "careers", path: "/careers.html" },
	{ name: "coming-to-boston", path: "/coming-to-boston.html" },
	{ name: "our-team", path: "/our-team.html" },
	{ name: "member-dialog", path: "/our-team.html", modal: "dlg-member-1" },
	{ name: "partner-with-us", path: "/partner-with-us.html" },
	{ name: "past-event", path: "/past-event-opening-night.html" },
];

for (const scan of SCANS) {
	test(`${scan.name} has no axe violations`, async ({ page }, testInfo) => {
		await page.goto(scan.path);

		if (scan.modal) {
			// Same as clicking a [data-dialog] button (see src/js/site.js).
			await page.evaluate((id) => document.getElementById(id).showModal(), scan.modal);
			await expect(page.locator(`#${scan.modal}`)).toHaveAttribute("open", "");
		}

		const builder = new AxeBuilder({ page }).withTags(WCAG_TAGS);
		if (scan.modal) builder.include(`#${scan.modal}`);
		const results = await builder.analyze();

		// Raw results, turned into axe-report.md by scripts/axe-summary.js.
		fs.mkdirSync(RESULTS_DIR, { recursive: true });
		fs.writeFileSync(
			path.join(RESULTS_DIR, `${scan.name}--${testInfo.project.name}.json`),
			JSON.stringify(
				{
					scan: scan.name,
					project: testInfo.project.name,
					url: results.url,
					violations: results.violations,
					incomplete: results.incomplete.length,
					passes: results.passes.length,
				},
				null,
				2,
			),
		);

		const summary = results.violations.map((v) => ({
			id: v.id,
			impact: v.impact,
			help: v.help,
			targets: v.nodes.map((n) => n.target.join(" ")),
		}));
		expect(summary, "axe-core WCAG violations").toEqual([]);
	});
}
