# Alex Morgan Portfolio

A responsive, single-page portfolio demo built with HTML, CSS, and vanilla JavaScript.

**Live demo:** https://kizeki.github.io/portfolio-template/

## Features

- Responsive layout with mobile navigation
- Filterable project cards and keyboard-accessible image previews
- Contact form validation and email-app handoff
- Semantic HTML, descriptive image text, and reduced-motion support

## Run locally

Open `index.html` in a browser. The site has no build step or package dependencies. Project photos and web fonts are loaded from external services.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Push a commit to the `main` branch, or manually run the **Deploy portfolio to GitHub Pages** workflow from the **Actions** tab.
3. After the workflow succeeds, visit https://kizeki.github.io/portfolio-template/.

The workflow publishes `index.html`, `style.css`, and `script.js` directly; no build is required.

## Customize

- Replace the sample profile, project content, and photos in `index.html`.
- Replace `hello@example.com` in `index.html` and `script.js` with the portfolio owner's email address. The form opens the visitor's email app; it does not send mail through a server.
