const yaml = require("js-yaml");
const markdownIt = require("markdown-it");
const md = new markdownIt();

function escapeHtml(value) {
	return String(value || "").replace(/[&<>"']/g, (c) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;",
	}[c]));
}

module.exports = function (eleventyConfig) {
	// _data/*.yaml -> global data (team, partners), keyed by filename.
	eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));
	eleventyConfig.addDataExtension("md", (contents) => md.render(contents));

	// eleventyConfig.setInputDirectory("src");
	// eleventyConfig.setOutputDirectory("dist");
	eleventyConfig.addPassthroughCopy("src/css");
	eleventyConfig.addPassthroughCopy("src/js");
	eleventyConfig.addPassthroughCopy("src/images");

	// Default avatar when a team member has no photo: a DiceBear "landscape"
	// avatar, seeded from name + ORCID so it's stable across rebuilds but
	// changes if either one does.
	eleventyConfig.addFilter("avatarUrl", function (member) {
		if (member.avatar) return member.avatar;
		const seed = member.orcid ? `${member.first_name}-${member.orcid}` : member.first_name;
		return `https://api.dicebear.com/10.x/landscape/svg?seed=${encodeURIComponent(seed)}`;
	});

	// Event helpers. Dates in YAML are "YYYY-MM-DD" strings.
	const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
	const toDateString = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d || ""));

	// Upcoming events only (today or later), soonest first. Optional limit.
	eleventyConfig.addFilter("upcoming", function (events, limit) {
		const today = new Date().toISOString().slice(0, 10);
		const list = (events || [])
			.filter((e) => toDateString(e.date) >= today)
			.sort((a, b) => toDateString(a.date).localeCompare(toDateString(b.date)));
		return limit ? list.slice(0, limit) : list;
	});

	// Newest first, for past events.
	eleventyConfig.addFilter("newestFirst", function (events) {
		// Events with no date yet ("") go last.
		return [...(events || [])].sort((a, b) => (toDateString(b.date) || "0").localeCompare(toDateString(a.date) || "0"));
	});

	eleventyConfig.addFilter("eventDay", (d) => String(Number(toDateString(d).slice(8, 10))));
	eleventyConfig.addFilter("eventMonth", (d) => MONTHS[Number(toDateString(d).slice(5, 7)) - 1] || "");
	eleventyConfig.addFilter("eventYear", (d) => toDateString(d).slice(0, 4));

	// Text with **bold** -> HTML (escaped first, so it is safe).
	eleventyConfig.addFilter("md", (text) =>
		String(text ?? "")
			.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))
			.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
	);

	// A photo spot from photos.yaml -> { src, alt, sample }.
	// Your own file when `file` is set, otherwise the placeholder (tagged "Sample photo").
	eleventyConfig.addFilter("photo", function (key, photos) {
		const p = (photos || {})[key];
		if (!p) return null;
		if (p.file) return { src: p.file, alt: p.alt || "", sample: false };
		if (p.placeholder) return { src: p.placeholder, alt: p.alt || "", sample: true };
		return null;
	});

	// Display date for a past event: date_label if set, else "Month D, YYYY".
	eleventyConfig.addFilter("eventLongDate", function (e) {
		if (e.date_label) return e.date_label;
		const d = toDateString(e.date);
		return d ? `${MONTHS_LONG[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}, ${d.slice(0, 4)}` : "";
	});

	// Look up an event type (label + color) by id from event_types.yaml.
	eleventyConfig.addFilter("eventType", function (id, types) {
		return (types || []).find((t) => t.id === id) || { label: id, tag: "is-light" };
	});

	return {
		dir: {
			input: "src",
			output: "dist",
		},
		markdownTemplateEngine: "false",
	};
};
