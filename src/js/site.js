// Postdocs in Boston: menu, pop-up windows, forms and the review switch.
(function () {
	const $ = (s, el = document) => el.querySelector(s);
	const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

	// Mobile menu
	const nav = $("#mainNav");
	const menuBtn = $("#menuBtn");
	if (menuBtn) {
		menuBtn.addEventListener("click", () => {
			const open = nav.classList.toggle("open");
			menuBtn.setAttribute("aria-expanded", open);
		});
	}

	// Pop-ups: any element with data-dialog="name" opens <dialog id="dlg-name">.
	function openDialog(name, trigger) {
		const d = document.getElementById("dlg-" + name);
		if (!d) return false;
		$$("dialog[open]").forEach((o) => o.close());
		if (trigger && trigger.dataset.category) {
			const sel = $("[data-category-select]", d);
			if (sel) {
				const want = trigger.dataset.category;
				const opt = Array.from(sel.options).find((o) => o.text === want);
				if (opt) sel.value = opt.value;
				const anon = $("[data-anon]", d);
				if (anon) {
					anon.checked = want === "Anonymous Contributions";
					anon.dispatchEvent(new Event("change", { bubbles: true }));
				}
			}
		}
		d.showModal();
		return true;
	}

	document.addEventListener("click", (e) => {
		const t = e.target.closest("[data-dialog]");
		if (t) {
			if (openDialog(t.dataset.dialog, t)) {
				e.preventDefault();
				if (nav) nav.classList.remove("open");
			}
			return;
		}
		if (e.target.closest("[data-close]")) {
			e.target.closest("dialog").close();
			return;
		}
		// A click on the dark backdrop closes the pop-up.
		if (e.target.tagName === "DIALOG") {
			const r = e.target.getBoundingClientRect();
			if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
		}
		if (nav && e.target.closest("#mainNav a")) nav.classList.remove("open");
	});

	// Links like page.html#join open that pop-up on arrival.
	const hash = location.hash.slice(1);
	if (hash && document.getElementById("dlg-" + hash)) openDialog(hash);

	// Anonymous Lab Notes: clear and lock the name field.
	document.addEventListener("change", (e) => {
		if (!e.target.matches("[data-anon]")) return;
		const n = $("[data-anon-name]", e.target.form);
		if (n) {
			n.disabled = e.target.checked;
			if (e.target.checked) n.value = "";
		}
	});

	// Forms: send through the form service, or say it isn't connected yet.
	document.addEventListener("submit", async (e) => {
		const f = e.target;
		if (!f.matches("form[data-form]")) return;
		e.preventDefault();
		const ok = $(".ok", f);
		const btn = $("button[type=submit]", f);
		const show = (msg, err) => {
			ok.textContent = msg;
			ok.classList.toggle("err", !!err);
			ok.style.display = "block";
		};
		if (f.dataset.connected !== "yes") {
			show("Thank you! This form isn't connected to our inbox yet. Please try again soon.");
			return;
		}
		btn.disabled = true;
		try {
			const res = await fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
			const data = await res.json().catch(() => ({}));
			if (res.ok && data.success !== false) {
				show("Thank you! Your message has been sent to the team.");
				$$("input,textarea,select", f).forEach((el) => (el.disabled = true));
			} else {
				show("Sorry, something went wrong. Please try again.", true);
				btn.disabled = false;
			}
		} catch (err) {
			show("Sorry, we couldn't send this. Check your connection and try again.", true);
			btn.disabled = false;
		}
	});

	// Review switch: shows the draft status labels (remembered per browser).
	const rt = $("#reviewToggle");
	if (rt) {
		const KEY = "pib-review";
		const apply = (on) => document.body.classList.toggle("review", on);
		rt.checked = localStorage.getItem(KEY) === "1";
		apply(rt.checked);
		rt.addEventListener("change", () => {
			localStorage.setItem(KEY, rt.checked ? "1" : "0");
			apply(rt.checked);
		});
	}
})();
