# MyWebsite

**Live at [pharelljay.me](https://pharelljay.me)**

My personal portfolio website, built from scratch with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no dependencies to install.

It shows my projects, scientific work, tech stack, education and contact links in a clean dark design with a light retro touch: a pixel-cube companion follows you through the page and changes its shape for each section.

![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

## Features

- **Content in one file**: everything on the page comes from `data.js`. Adding a project or paper takes just a few lines, no HTML needed.
- **Spotlight carousel**: the highlighted projects rotate with a picture each (screenshot, emulator screen or real code); swipe, arrows, dots or arrow keys switch by hand, and it pauses on hover, focus or off screen.
- **Projects by topic**: every project as a card, filterable by topic (`category` in `PROJECTS`, order in `PROJECT_CATEGORIES`).
- **Case studies**: long-form project pages under `projects/` (e.g. the NPC Workshop's Design Thinking process), with their content in `CASE_STUDIES` in `data.js`.
- **Numbered sections**: Projects, Scientific work, Stack, Education, About and Contact (01 to 06).
- **Voxel companion**: a figure made of small cubes that moves to the section you're reading and changes its shape for each one. There's also a hidden easter egg, so feel free to look around.
- **Live GitHub activity**: stats and a contribution graph loaded from the GitHub API.
- **Keyboard navigation**: press `1` to `6` to jump straight to a section.
- **Built-in PDF viewer**: papers open in a dialog on desktop and in the browser's own viewer on mobile.
- **Copy-to-clipboard email**: the email address in the Contact section is copied with a click.
- **Responsive and accessible**: works on phones, supports keyboard use and respects `prefers-reduced-motion`.
- **Link previews**: Open Graph tags and a preview image for nice previews on LinkedIn, WhatsApp and others.
- **Search-friendly**: every project, paper and case study is also written into the HTML as plain text, with structured data (schema.org `ProfilePage`, `Person`, `Article`, breadcrumbs), so search engines and AI crawlers that don't run JavaScript see the full content. Plus canonical URLs, a sitemap, per-page link preview images and a `noindex` 404 page.

## Project structure

```
MyWebsite/
├── index.html   # Page skeleton (sections, nav, PDF dialog)
├── data.js      # All content: profile, projects, papers, about, stack, education, contact
├── script.js    # Renders data.js into the page, plus all interactions and animations
├── styles.css   # All styling
├── imprint.html # Legal notice (Impressum)
├── privacy.html # Privacy policy (Datenschutzerklärung)
├── favicon.svg, favicon.ico, apple-touch-icon.png   # Pixel </> icon for browser tabs and home screens
├── og-image.png # Link preview image (1200 × 630)
├── sitemap.xml, robots.txt   # For search engines
├── 404.html     # Page for missing URLs (GitHub Pages serves it automatically)
├── tools/prerender.mjs   # Writes data.js into the HTML as plain text + structured data
├── projects/    # Case-study pages (frame only; content from CASE_STUDIES in data.js)
├── assets/      # Project pictures and case-study images and PDFs
└── papers/      # PDFs of scientific works, linked from data.js
```

## Running it locally

Since it's a static site, you can simply open `index.html` in your browser.

For the PDF viewer to work reliably, serving the folder over a local web server is recommended:

```bash
git clone https://github.com/PharellJay/MyWebsite.git
cd MyWebsite
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Editing the content

All text lives in `data.js`, and every block there is documented with comments explaining each field:

| Block        | What it controls                                                     |
| ------------ | -------------------------------------------------------------------- |
| `PROFILE`    | Name, tagline, intro, status badge, photo, social links, CV          |
| `PROJECTS`   | One `featured` project, `highlight` projects as large rows, the rest as a compact list |
| `PAPERS`     | Scientific works with abstract and an optional PDF                   |
| `ABOUT`      | The "About me" text and cards                                        |
| `TECH_STACK` | Technology groups shown with logos in the Stack section              |
| `EDUCATION`  | Timeline entries, newest first                                       |
| `CONTACT`    | Text shown in the Contact section                                    |

Example of a new project:

```js
{
  title: "My New Project",
  description: "One or two sentences about what it does.",
  tech: ["Python", "Docker"],
  repo: "https://github.com/PharellJay/MyNewProject",
  demo: "",
},
```

To add a paper, put the PDF into `papers/` (simple file name, no spaces or umlauts) and reference it via `pdf: "papers/your-file.pdf"`.

After editing `data.js`, run the prerender script so the plain HTML copy and the structured data stay in sync (needs only Node.js, nothing to install):

```bash
node tools/prerender.mjs
```

> **Tip:** after editing a file, bump the `?v=` numbers in `index.html` so browsers load the new version instead of a cached one.

## Deployment

The site is fully static, so it can be hosted anywhere that serves files, for example GitHub Pages, Netlify, Vercel or Cloudflare Pages. No build command is needed; the publish directory is the repository root.

## Credits

- Fonts: [Geist and Geist Mono](https://vercel.com/font) via Google Fonts
- Technology logos: [Devicon](https://devicon.dev/)
- Icons: [Lucide](https://lucide.dev/)

## License

This project is licensed under the [MIT License](LICENSE).
