# Postdocs in Boston website

The website of **Postdocs in Boston**, a volunteer community run by postdocs.

- **Preview:** https://shresthasimon2020.github.io/postdocs-in-boston-website/
- **Current public site:** https://postdocsinboston.github.io/website/ (built from [postdocsinboston/website](https://github.com/postdocsinboston/website))

This repository is the full new site, built on the same tools as the public one (Eleventy, Sass, GitHub Pages, automatic accessibility checks), so it can replace it when the board approves.

Built by Matt Chourrout ([@chourroutm](https://github.com/chourroutm), original site and tooling) and Jitendra Shrestha (content, design and this version).

---

## Site map

| Page | File it builds | Text lives in |
|---|---|---|
| Home | `index.html` | `src/_data/home.yaml` |
| Community (events, past events, peer support, guidelines, Lab Notes, Open Mic) | `community.html` | `src/_data/pages/community.yaml` |
| Open Mic (own page, same text as on Community) | `open-mic.html` | `pages/community.yaml`, section `open-mic` |
| Research Collaboration | `research.html` | `src/_data/pages/research.yaml` |
| Careers & Innovation | `careers.html` | `src/_data/pages/careers.yaml` |
| Coming to Boston (incl. rent table, Ask a Postdoc form) | `coming-to-boston.html` | `src/_data/pages/boston.yaml`, `rents.yaml` |
| Our Team (board cards and profiles) | `our-team.html` | `src/_data/pages/team.yaml`, `team.yaml` |
| Partner with Us (incl. contact form) | `partner-with-us.html` | `src/_data/pages/partner.yaml` |
| One page per past event | `past-event-<id>.html` | `src/_data/past_events.yaml` |

Pop-up windows: Join, Lab Notes, the three Open Mic sign-ups, board profiles, "coming soon", Accessibility statement and Terms of service.

## How to change text (no coding needed)

All words on the site live in the YAML files in `src/_data/`. Edit a file on GitHub (pencil icon), change the text between the quotes, and click **Commit changes**. The site rebuilds itself in about 2 minutes.

- `**bold**` makes text bold.
- Each section has a `status`: `READY`, `SOON`, `PROPOSED` or `CONFIRM`. Visitors only see "Coming soon". The team can see all of them with the **Show draft status labels** switch at the bottom right. Turn the switch off for launch with `review_mode: false` in `site.yaml`.
- Anything in `[square brackets]` is a placeholder still to be confirmed.
- Menus, emails, sign-up links and the form key are in `src/_data/site.yaml`. A button whose link is empty says "coming soon" instead of breaking.
- Upcoming events: `events.yaml`. When an event is over, move it to `past_events.yaml` with a short recap.

## Photos

See **[PHOTO-GUIDE.md](PHOTO-GUIDE.md)** for every photo spot, its size and what to put there.

## Forms

Forms (Join, Ask a Postdoc, Partnerships, Lab Notes, Open Mic) send through [Web3Forms](https://web3forms.com), which is free up to 250 messages a month. Paste the team's access key into `site.yaml` → `forms.access_key`. Until then a form says it isn't connected yet, and nothing is lost silently.

## Running it on your computer (for designers)

Needs Node.js 24.

```bash
npm ci
npm start          # builds and serves at http://localhost:8080
npm run build      # builds the site into dist/
npm run test:a11y  # accessibility check (axe-core, WCAG 2.2 AA)
```

Code layout:

```
src/_data/              all text, photos and settings (YAML)
src/_includes/layouts/  page frame (header, footer, pop-ups)
src/_includes/macros.njk  building blocks: sections, cards, Open Mic, past events
src/_includes/forms.njk   all forms
src/_scss/site.scss     design system: colors and fonts at the top (:root)
src/js/site.js          menu, pop-ups, forms, review switch
src/index.njk, page.njk, open-mic.njk, past-event.njk   page templates
```

## Publishing

Every push to `main` runs `.github/workflows/build.yml`, which builds the site and publishes it to GitHub Pages. Pull requests run the accessibility check in `.github/workflows/accessibility.yml`.

To move this site to the public address later, open a pull request from this repository into `postdocsinboston/website`. Both use the same build, so it publishes there as soon as it is merged.

## Before launch: checklist

- [ ] Board members approve their profiles, and LinkedIn, ORCID and email links are added (`team.yaml`).
- [ ] Past events: Shakespeare Night year, Opening Night attendance, early gatherings details. Speakers and GENEWIZ / Azenta approve their text and logo.
- [ ] Real photos in every photo spot, with permission.
- [ ] Team email addresses and the Web3Forms key in `site.yaml`.
- [ ] Sign-up links in `site.yaml` → `links`.
- [ ] Privacy policy link.
- [ ] `review_mode: false`.

## License

Code: MIT. Content: CC BY-NC-SA 4.0.
