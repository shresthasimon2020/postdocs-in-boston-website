# Postdocs in Boston website (beta)

The beta of the new Postdocs in Boston website: the full content draft built on the
existing site's system (Eleventy, Nunjucks, YAML, Bulma) from
[postdocsinboston/website](https://github.com/postdocsinboston/website).

- **Beta preview:** https://shresthasimon2020.github.io/postdocs-in-boston-website/
- **How to edit text, events, team and links:** [CONTENT-GUIDE.md](CONTENT-GUIDE.md)
- **Where photos go:** [PHOTO-GUIDE.md](PHOTO-GUIDE.md)

Designed by Matt Chourrout ([@chourroutm](https://github.com/chourroutm)) and Jitendra Shrestha.

```bash
npm ci
npm run build      # Sass + Eleventy -> dist/
npm run test:a11y  # axe accessibility checks on every page
```

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/build.yml`). Because it uses the same system as the public
site, it can go to postdocsinboston/website as a pull request when the board approves.

Code: MIT. Content: CC BY-NC-SA 4.0.
