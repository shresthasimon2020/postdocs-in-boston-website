# Postdocs in Boston website: content guide

This is the full website content (Jitendra's content draft) built on the
existing beta site's system (Eleventy + Nunjucks + YAML + Bulma), with the
same style, files and rules. Run `npm install` and `npm run build`.

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `src/index.njk` | Welcome, numbers, why we exist, "find your place" cards, coming up, past events, Coming to Boston, join |
| Events | `src/events.njk` | Upcoming events (with filters), first time at an event, past events, "more than events" |
| One page per past event | `src/past-event.njk` (all text in `past_events.yaml`) | Story, speakers, thank-yous, photo gallery. Address: `past-event-<id>.html` |
| For Postdocs | `src/for-postdocs.njk` | Community (peer support, friendships, belonging), Lab Notes, Research Collaboration, Career & Leadership, Innovation & Entrepreneurship |
| Open Mic | `src/open-mic.njk` | Music, Postdoc Stories, Creative Corner, each with its sign-up form |
| Coming to Boston | `src/coming-to-boston.njk` | Choosing a postdoc, Ask a Postdoc form, rents table, visas, first 90 days, Arrival Buddy |
| Partner With Us | `src/partner-with-us.njk` | Our approach, institutions, companies, sponsorship and partnership guidelines, startups, students, contact form |
| About | `src/about.njk` | Meet the team, board cards with "View profile", how we work, community guidelines, join our team |

## Where to edit what

| I want to change… | Edit this file |
|---|---|
| Menu, Home tab bar under the banner (`home_tabs`), contact emails, all form/button links, Home numbers, contact form key | `src/_data/site.yaml` |
| Page text (headlines, paragraphs) | `src/index.njk`, `src/events.njk`, `src/for-postdocs.njk`, `src/open-mic.njk`, `src/coming-to-boston.njk`, `src/partner-with-us.njk`, `src/about.njk` |
| "Find your place" cards (Community, Research, Careers, Open Mic, Coming to Boston) | `src/_data/programs.yaml` |
| Upcoming events | `src/_data/events.yaml` |
| Past events (cards and full story pages) | `src/_data/past_events.yaml` |
| Event categories and colours | `src/_data/event_types.yaml` |
| Rents and neighbourhood table (Coming to Boston) | `src/_data/neighborhoods.yaml` |
| Team cards, bios, full profiles and "outside the lab" | `src/_data/team.yaml` |
| Photos (where they go, sizes, placeholders) | `src/_data/photos.yaml`, see `PHOTO-GUIDE.md` |
| Pop-up forms (Lab Notes, Open Mic) | `src/_includes/form-modals.njk` |
| Board profile pop-ups | `src/_includes/member-modals.njk` (text comes from `team.yaml`) |
| Institutions | `src/_data/institutions.yaml` |
| Colours and spacing | `src/_scss/_content.scss` (navy `#001c41`, gold `#d4af37`) |
| Shared header/footer | `src/_includes/partials/navbar.njk`, `footer.njk` |

Page text lives in plain HTML inside each `.njk` file. Edit the words
between the tags; leave `{{ … }}` and `{% … %}` lines alone.

## Rules the code follows

- **Empty link = hidden button.** Any link in `site.yaml` left as `""` hides its button, so the site never shows a dead link. Paste a URL to make it appear.
- **Empty number = hidden number.** Home page stats with `value: ""` are not shown. Only publish real numbers.
- **Events sort themselves.** Events with a date before today drop off the upcoming list automatically. If there are none, a friendly "new events are on the way" message shows instead.
- **Past events sort themselves**, newest first. An event with no date yet (`date: ""`) goes last; `date_label` is shown instead of the date when set.
- **Placeholder photos are marked.** A photo spot with no `file` shows a free sample photo tagged "Sample photo".

## Adding an event

Open `src/_data/events.yaml`, copy the commented example and fill it in:

```yaml
- title: "Postdoc Social: Kendall Square"
  date: "2027-01-21"
  time: "6:00 to 8:00 PM"
  type: social            # social, collaborate, career, lab-notes, newcomers
  venue: "Venue name, Cambridge"
  cost: "Free"
  summary: "One or two sentences."
  rsvp_url: "https://…"   # optional
```

When it's over, delete it there and add a recap to `past_events.yaml`.

## Forms

The site is static, so every form (contact, Ask a Postdoc, partnerships,
Lab Notes, the three Open Mic sign-ups) uses Web3Forms (free, 250
messages a month). Create a key at https://web3forms.com with the team
inbox and paste it into `contact_form.access_key` in `site.yaml`. Until
then each Send button is disabled and a short note explains why.

## Still to confirm before launch ([TO CONFIRM])

- Team emails in `site.yaml` (general, partnerships, conduct).
- Form and sign-up links in `site.yaml` → `links` (join form, WhatsApp, mailing list, calendar, Collab Exchange, mentorship, peer support, offer a talk, career conversations, innovation list, arrival buddy, privacy policy).
- Member and event counts (Home stats).
- Board profiles: each member approves their text; add department/lab, LinkedIn, ORCID and email in `team.yaml`.
- Past events: Shakespeare Night year, Opening Night attendance, the three early gatherings. Speakers and GENEWIZ / Azenta approve their text and logo.
- "[two weeks]" reply time for Ask a Postdoc.
- Real photos for every spot in `PHOTO-GUIDE.md`, with permission from the people shown.

## Other notes

- The Leaflet institutions map is not used. The code is kept in `src/js/showcase.js` and runs only if a `<div id="institutions-visual">` exists.
- Accessibility tests cover every page and pop-up (`tests/accessibility.spec.js`); all pass axe checks.
