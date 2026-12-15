# Taufiqul Islam Shrabon: portfolio

The personal portfolio of Taufiqul Islam Shrabon, Flutter developer. As you scroll, a winding trail draws itself down the page and a small phone icon rides along it, lighting up each chapter: Story → Journey → Work → Toolkit → Certificates → Contact.

It's plain HTML, CSS and JavaScript, so there's no build step. It works at every screen size from small phones (320px) to large desktops.

## Folder structure

```
trail/
├── index.html              Page shell: <head>, SEO tags, and a placeholder for each section
├── sections/               ← ONE FILE PER SECTION (edit your content here)
│   ├── navbar.html
│   ├── hero.html
│   ├── story.html          Chapter 01
│   ├── journey.html        Chapter 02
│   ├── work.html           Chapter 03 (projects)
│   ├── toolkit.html        Chapter 04 (skills)
│   ├── certificates.html   Chapter 05 (certificates + full-size viewer)
│   ├── contact.html        Chapter 06
│   └── footer.html
├── css/
│   ├── base.css            Theme colours (light + dark), fonts, buttons
│   ├── trail.css           The trail line, chapter dots and phone icon
│   └── sections/           One stylesheet per section (same names as above)
├── js/
│   ├── include.js          Loads the section files into index.html
│   ├── theme.js            Light/dark toggle (remembers the visitor's choice)
│   ├── navbar.js           Mobile menu, active link, progress bar, back-to-top
│   ├── hero.js             Typing animation (edit the ROLES list here)
│   ├── trail.js            Draws the trail as you scroll
│   ├── reveal.js           Fade-in on scroll
│   ├── work.js             Project filter buttons
│   ├── toolkit.js          Skill tabs
│   ├── certificates.js     Certificate viewer
│   └── contact.js          Form validation and the copy-email button
└── assets/                 Photo, CV, project images, favicon, link-preview image
```

## ⚠️ Open it through a local server

The sections are loaded from separate files, and browsers block that for pages opened by double-clicking `index.html` (the `file://` address). Use one of these instead:

- **VS Code:** install the **Live Server** extension, right-click `index.html`, then choose **Open with Live Server**.
- **Python:** in this folder run `python3 -m http.server 8000`, then open http://localhost:8000
- **Node:** run `npx serve .`

Once it's deployed online (below), it works normally.

## Make it yours

| What | Where |
|---|---|
| Name, headline, intro | `sections/hero.html` |
| Typing words | `ROLES` list at the top of `js/hero.js` |
| Bio, stats, photo | `sections/story.html` |
| Education and jobs | `sections/journey.html`: copy or delete `<li>` items |
| Projects | `sections/work.html`: copy an `<article>`; `data-category` must match a filter button's `data-filter` |
| Skills | `sections/toolkit.html`: add or remove `<li>` chips; `class="is-core"` highlights a main skill |
| Certificates | `sections/certificates.html`: copy a `<li>`; put the image in `assets/certificates/` (a full image plus a `-thumb` copy about 640px wide) |
| Email and social links | `sections/contact.html` and `sections/footer.html` |
| Colours | `css/base.css`: edit the `[data-theme="light"]` and `[data-theme="dark"]` blocks |
| Page title, description, link preview | the top of `index.html` |
| Photo, CV, project images | replace `assets/profile.jpg`, `assets/avatar.jpg`, `assets/Taufiqul-Islam-Shrabon-CV.pdf` and the files in `assets/projects/` |

### Make the contact form deliver email

1. Create a free form at [formspree.io](https://formspree.io).
2. Paste its URL into `data-endpoint=""` on the `<form>` in `sections/contact.html`.

Until you do this, sending the form opens the visitor's email app with the message ready.

## Deploy for free

**Vercel** (like the reference site)
1. Push this folder to a GitHub repository.
2. At [vercel.com/new](https://vercel.com/new), import the repo, set Framework Preset to **Other**, leave the build command empty, and click **Deploy**.

**Netlify**
Drag this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

**GitHub Pages**
Push this folder to a repo, then go to **Settings → Pages → Deploy from a branch → main / (root)**.

## What's built in

- Light and dark mode. It starts from the visitor's system setting, remembers their choice, and doesn't flash the wrong theme on load.
- A trail that's redrawn to fit the page whenever the layout changes size, so it lines up on every screen.
- A sticky navbar with a scroll-progress bar, active-section highlight, and a hamburger menu below 960px.
- Fully responsive layouts, checked at 320, 390, 768, 1024 and 1440px wide with no sideways scrolling.
- Accessibility: keyboard navigation (including arrow keys in the skill tabs), visible focus, ARIA labels, a skip link, good contrast in both themes, and reduced motion for visitors who ask for it.
