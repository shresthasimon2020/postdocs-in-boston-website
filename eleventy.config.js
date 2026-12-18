const yaml = require("js-yaml");
const markdownIt = require("markdown-it");
const md = new markdownIt();

function escapeHtml(value) {
	return String(value ?? "").replace(/[&<>"']/g, (c) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;",
	}[c]));
}

module.exports = function (eleventyConfig) {
	// _data/*.yaml -> global data, keyed by file name (pages/community.yaml -> pages.community).
	eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));
	eleventyConfig.addDataExtension("md", (contents) => md.render(contents));

	eleventyConfig.addPassthroughCopy("src/css");
	eleventyConfig.addPassthroughCopy("src/js");
	eleventyConfig.addPassthroughCopy("src/images");
	eleventyConfig.addPassthroughCopy({ "src/images/favicon.png": "favicon.png" });

	// Content text: escape it, then turn **bold** into <strong>.
	eleventyConfig.addFilter("md", (text) =>
		escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
	);
	// "**Week 1:** Do this" -> "Week 1"
	eleventyConfig.addFilter("plainLabel", (text) =>
		String(text || "").split(":")[0].replace(/\*\*/g, "")
	);

	// Photo spot -> { src, alt, sample }. Uses your own file when set,
	// otherwise the placeholder (marked "Sample photo").
	eleventyConfig.addFilter("photo", function (key, photos) {
		const p = (photos || {})[key];
		if (!p) return null;
		if (p.file) return { src: p.file, alt: p.alt || "", sample: false };
		if (p.placeholder) return { src: p.placeholder, alt: p.alt || "", sample: true };
		return null;
	});

	// Button link spec -> { href, kind }.
	//   "join"            -> opens the Join form
	//   "form:<name>"     -> opens that form
	//   "#id"             -> jumps to a section on this page
	//   "links.<name>"    -> a link from site.yaml (empty = "coming soon")
	//   anything else     -> used as a normal link
	eleventyConfig.addFilter("buttonLink", function (spec, site) {
		site = site || {};
		spec = String(spec || "join");
		if (spec === "join") return { href: "#join", dialog: "join" };
		if (spec.startsWith("form:")) return { href: "#" + spec.slice(5), dialog: spec.slice(5) };
		if (spec.startsWith("links.")) {
			const url = (site.links || {})[spec.slice(6)];
			return url ? { href: url, external: true } : { href: "#soon", dialog: "soon" };
		}
		return { href: spec };
	});

	eleventyConfig.addFilter("allSections", (p) =>
		p.groups ? p.groups.flatMap((g) => g.sections) : p.sections || []
	);
	eleventyConfig.addFilter("initial", (name) => String(name || "?").trim()[0]);
	eleventyConfig.addFilter("findSection", (sections, key) => (sections || []).find((s) => s[key]));

	return {
		dir: {
			input: "src",
			output: "dist",
		},
		markdownTemplateEngine: false,
	};
};
